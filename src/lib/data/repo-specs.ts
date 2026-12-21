import specsJson from '../../../data/repo-specs.json';
import { REPO_ROOT_PATHS } from '../../config';
import type { RepoId } from './types';

export interface RepoSpec {
	id: RepoId;
	rootPath: string;
	codeRoot: string;
	logicTargets: string[];
	/** Exact files to index without recursively scanning their sibling directories. */
	logicFiles?: string[];
}

interface RepoSpecJson {
	id: string;
	codeRoot: string;
	logicTargets: string[];
	logicFiles?: string[];
}

/**
 * Structural repo specs live in data/repo-specs.json — the single source
 * shared with the Lean catalogue pipeline (CatalogueCreator/Basic.lean).
 * Machine-specific root paths stay in src/config.ts.
 */
export const REPO_SPECS: RepoSpec[] = (specsJson as RepoSpecJson[]).map((spec) => ({
	id: spec.id as RepoId,
	rootPath: REPO_ROOT_PATHS[spec.id as RepoId],
	codeRoot: spec.codeRoot,
	logicTargets: spec.logicTargets,
	logicFiles: spec.logicFiles
}));
