import {
	REPO_IDS,
	type DirNode,
	type FileEntry,
	type GrammarLink,
	type LinkMode,
	type RepoId,
	type RepoTree,
	type ScannedProjectsPayload
} from '#lib/data/types';
import { buildFileUrl, resolveRef, joinRepoPath } from '#lib/utils/urls';

export const REPO_ORDER: readonly RepoId[] = REPO_IDS;

export const REPO_LABELS: Record<RepoId, string> = {
	CSwL: 'CSwL',
	Foundation: 'Foundation (current)',
	'Foundation-pre-855': 'Foundation (pre-#855)',
	alc: 'alc',
	cslib: 'cslib',
	'cslib-frontier': 'cslib-frontier',
	manyvalued: 'manyvalued',
	'unity-of-logic': 'Unity of Logic'
};

export function buildGrammarHref(
	repo: RepoTree | undefined,
	grammar: GrammarLink,
	mode: LinkMode
): string {
	return buildFileHref(repo, grammar.file, Math.max(1, grammar.line || 1), mode);
}

export function buildFileHref(
	repo: RepoTree | undefined,
	relPath: string,
	line = 1,
	mode: LinkMode = 'github'
): string {
	const safeLine = Math.max(1, line);

	if (mode === 'antigravity') {
		if (!repo?.rootPath) {
			throw new Error('Cannot open a local file without a repository root path.');
		}
		const absolutePath = joinRepoPath(repo.rootPath, relPath);
		return buildFileUrl(
			{
				scheme: 'local',
				remoteUrl: repo.rootPath,
				ref: '',
				endpoint: '/open-local'
			},
			absolutePath,
			safeLine
		);
	}

	if (!repo) throw new Error('Cannot build GitHub link without repository metadata.');
	if (!repo.remoteUrl) throw new Error(`Missing remoteUrl for repository ${repo.id}.`);

	// On the published static build, link to the exact scanned commit instead
	// of the branch tip; the dev server keeps branch links.
	const ref = import.meta.env.DEV ? resolveRef(repo) : repo.commit || resolveRef(repo);

	return buildFileUrl(
		{
			scheme: 'github',
			remoteUrl: repo.remoteUrl,
			ref
		},
		relPath,
		safeLine
	);
}

export function handleLocalLinkClick(event: MouseEvent, mode: LinkMode): void {
	if (mode !== 'antigravity') return;
	event.preventDefault();
	const anchor = event.currentTarget;
	if (!(anchor instanceof HTMLAnchorElement))
		throw new Error('Local file link did not originate from an anchor.');
	void fetch(anchor.href)
		.then(async (response) => {
			if (response.ok) return;
			if (response.status === 404) {
				// The /open-local endpoint only exists on the dev server; the
				// published static site has no backend.
				window.alert(
					'Local IDE links need the dev server (bun run dev). On the published static site, switch "Links open" to GitHub instead.'
				);
				return;
			}
			const body = (await response.json().catch(() => null)) as { message?: string } | null;
			throw new Error(body?.message ?? `Antigravity launch failed (${response.status}).`);
		})
		.catch((cause: unknown) => {
			const message = cause instanceof Error ? cause.message : String(cause);
			window.alert(message);
		});
}

function flattenDirFiles(nodes: DirNode[]): FileEntry[] {
	const out: FileEntry[] = [];
	const seen = new Set<string>();
	function walk(list: DirNode[]) {
		for (const node of list) {
			for (const file of node.files) {
				if (!seen.has(file.relPath)) {
					seen.add(file.relPath);
					out.push(file);
				}
			}
			walk(node.dirs);
		}
	}
	walk(nodes);
	return out;
}

export function findFilesInDirs(repo: RepoTree | undefined, dirs: string[]): FileEntry[] {
	if (!repo || dirs.length === 0) return [];
	const all = flattenDirFiles(repo.logicRoots);
	return all.filter((file) =>
		dirs.some(
			(dir) =>
				file.relPath === dir || file.relPath === `${dir}.lean` || file.relPath.startsWith(`${dir}/`)
		)
	);
}

export function checkGrammarSync(
	treeData: ScannedProjectsPayload,
	repoId: RepoId,
	grammar: GrammarLink
): { ok: boolean; reason?: string } {
	const repo = treeData.repos[repoId];
	if (!repo) return { ok: false, reason: 'Repo missing from scan JSON' };
	const files = flattenDirFiles(repo.logicRoots);
	const match = files.find((file) => file.relPath === grammar.file);
	if (!match) return { ok: false, reason: 'File not indexed in tree scan' };
	if (grammar.kind === 'doc') return { ok: true };
	const decl = match.decls.find(
		(item) =>
			(item.name === grammar.symbol || item.name.endsWith(`.${grammar.symbol}`)) &&
			item.line === grammar.line
	);
	if (!decl) {
		const moved = match.decls.find(
			(item) => item.name === grammar.symbol || item.name.endsWith(`.${grammar.symbol}`)
		);
		if (moved) return { ok: false, reason: `Symbol moved to L${moved.line}` };
		return { ok: false, reason: `Declaration not found: ${grammar.symbol}` };
	}
	return { ok: true };
}
