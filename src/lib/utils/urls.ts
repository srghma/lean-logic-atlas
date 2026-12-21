/**
 * Generic URL and path building utilities.
 * Provides reusable builders for different URL schemes (GitHub, local files, etc.)
 */
import { joinURL, withoutLeadingSlash } from 'ufo';

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

interface RepoMetadata {
	id: string;
	rootPath: string;
	remoteUrl: string;
	branch: string;
	commit: string;
}

type UrlScheme = 'github' | 'local' | 'gitlab' | 'bitbucket';

// ─────────────────────────────────────────────────────────────────────────────
// Path utilities
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Validates and cleans a repository-relative file path.
 * Throws if the path contains directory traversal attempts.
 */
function cleanRepoPath(filePath: string): string {
	const clean = withoutLeadingSlash(filePath);
	if (!clean || clean.split('/').includes('..')) {
		throw new Error(`Invalid repository-relative file path: ${filePath}`);
	}
	return clean;
}

/**
 * Joins a root path with a relative path, handling trailing slashes.
 */
export function joinRepoPath(root: string, relative: string): string {
	const cleanRoot = root.replace(/[/\\]+$/, '');
	return joinURL(cleanRoot, relative);
}

// ─────────────────────────────────────────────────────────────────────────────
// Internal URL builders
// ─────────────────────────────────────────────────────────────────────────────

function githubBlobUrl(remoteUrl: string, ref: string, filePath: string, line?: number): string {
	const clean = cleanRepoPath(filePath);
	let url = joinURL(remoteUrl, 'blob', ref, clean);
	if (line !== undefined && line > 0) {
		url += `#L${line}`;
	}
	return url;
}

function gitlabBlobUrl(remoteUrl: string, ref: string, filePath: string, line?: number): string {
	const clean = cleanRepoPath(filePath);
	let url = joinURL(remoteUrl, '-/blob', ref, clean);
	if (line !== undefined && line > 0) {
		url += `#L${line}`;
	}
	return url;
}

function localOpenUrl(endpoint: string, absolutePath: string, line?: number): string {
	const params = new URLSearchParams();
	params.set('file', absolutePath);
	if (line !== undefined && line > 0) {
		params.set('line', String(line));
	}
	return `${endpoint}?${params.toString()}`;
}

// ─────────────────────────────────────────────────────────────────────────────
// Generic URL builder
// ─────────────────────────────────────────────────────────────────────────────

export function resolveRef(repo: Pick<RepoMetadata, 'branch' | 'commit'>): string {
	const ref = repo.branch === 'HEAD' ? repo.commit : repo.branch;
	if (!ref) throw new Error('Missing branch/commit for repository');
	return ref;
}

interface UrlBuilderConfig {
	scheme: UrlScheme;
	remoteUrl: string;
	ref: string;
	endpoint?: string; // for local scheme
}

/**
 * Builds a file URL using the specified scheme.
 */
export function buildFileUrl(config: UrlBuilderConfig, filePath: string, line?: number): string {
	const clean = cleanRepoPath(filePath);

	switch (config.scheme) {
		case 'github':
			return githubBlobUrl(config.remoteUrl, config.ref, clean, line);
		case 'gitlab':
			return gitlabBlobUrl(config.remoteUrl, config.ref, clean, line);
		case 'local': {
			if (!config.endpoint) throw new Error('Local scheme requires an endpoint');
			const absPath = joinRepoPath(config.remoteUrl, clean);
			return localOpenUrl(config.endpoint, absPath, line);
		}
		case 'bitbucket': {
			// Bitbucket uses a similar pattern to GitHub
			let url = joinURL(config.remoteUrl, 'src', config.ref, clean);
			if (line !== undefined && line > 0) {
				url += `#${line}`;
			}
			return url;
		}
		default: {
			const _exhaustive: never = config.scheme;
			throw new Error(`Unknown URL scheme: ${String(_exhaustive)}`);
		}
	}
}
