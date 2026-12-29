import { readdirSync, readFileSync } from 'node:fs';
import { extname, relative, resolve } from 'node:path';
import { classifyGroup } from './groups.ts';
import { requireFileNote } from './notes/index.ts';
import type { DepEdge, DepNode, DepsSnapshot } from './types.ts';

const MODULE_PREFIX = 'Foundation.';
const IGNORED_TOP_DIRS = new Set(['Vorspiel', 'Meta']);

const toPosix = (p: string): string => p.split('\\').join('/');

const walkLean = (rootDir: string, dir: string): string[] =>
	readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const full = resolve(dir, entry.name);
		const rel = toPosix(relative(rootDir, full));
		if (entry.isDirectory()) {
			const top = rel.split('/')[0] ?? '';
			return IGNORED_TOP_DIRS.has(top) ? [] : walkLean(rootDir, full);
		}
		if (!entry.isFile() || extname(entry.name) !== '.lean') return [];
		return [rel];
	});

export const extractLeanImports = (source: string): string[] => {
	const re = /(?:^|\n)\s*(?:public\s+)?import\s+([\p{L}\p{N}_.]+)/gu;
	const found: string[] = [];
	for (const match of source.matchAll(re)) {
		const spec = match[1];
		if (spec) found.push(spec);
	}
	return [...new Set(found)];
};

export const resolveLeanImport = (
	rootDir: string,
	fromFile: string,
	spec: string,
	fileSet: ReadonlySet<string>
): { internal?: string; external?: string } => {
	if (!spec.startsWith(MODULE_PREFIX)) return { external: spec };
	const relNoExt = spec.slice(MODULE_PREFIX.length).replaceAll('.', '/');
	const top = relNoExt.split('/')[0] ?? '';
	if (IGNORED_TOP_DIRS.has(top)) return { external: spec };
	const candidate = `${relNoExt}.lean`;
	if (!fileSet.has(candidate)) {
		throw new Error(
			`Unresolved internal import "${spec}" in "${fromFile}". Expected "${candidate}" inside ${rootDir}.`
		);
	}
	return { internal: candidate };
};

export const scanFoundation = (rootDir: string): DepsSnapshot => {
	const files = walkLean(rootDir, rootDir).sort();
	const fileSet = new Set(files);

	const rawNodes = files.map((id) => {
		const content = readFileSync(resolve(rootDir, id), 'utf8');
		const note = requireFileNote(id);
		const internal = new Set<string>();
		const external = new Set<string>();

		for (const spec of extractLeanImports(content)) {
			const res = resolveLeanImport(rootDir, id, spec, fileSet);
			if (res.internal && res.internal !== id) internal.add(res.internal);
			if (res.external) external.add(res.external);
		}

		return {
			id,
			group: classifyGroup(id),
			lines: content.split('\n').length,
			summary: note.idea,
			eli5: note.eli5,
			imports: [...internal].sort(),
			externalImports: [...external].sort()
		};
	});

	const importedByMap = new Map<string, Set<string>>(files.map((f) => [f, new Set<string>()]));
	const edges: DepEdge[] = [];

	for (const node of rawNodes) {
		for (const target of node.imports) {
			const bucket = importedByMap.get(target);
			if (!bucket) throw new Error(`Invariant violated: missing target node "${target}"`);
			bucket.add(node.id);
			edges.push({ from: node.id, to: target });
		}
	}

	const nodes: DepNode[] = rawNodes.map((n) => ({
		...n,
		importedBy: [...(importedByMap.get(n.id) ?? [])].sort()
	}));

	return {
		generatedAt: new Date().toISOString(),
		rootDir: toPosix(rootDir),
		nodes,
		edges
	};
};
