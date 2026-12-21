import { join } from 'node:path';

function requireNonEmpty(name: string, value: string): string {
	const trimmed = value.trim();
	if (!trimmed) throw new Error(`Missing required config value: ${name}`);
	return trimmed;
}

export const LEAN_PROJECTS_ROOT = requireNonEmpty(
	'LEAN_PROJECTS_ROOT',
	'/home/srghma/projects/lean-projects-that-can-have-linear-logics'
);
export const FOUNDATION_PRE_855_ROOT = requireNonEmpty(
	'FOUNDATION_PRE_855_ROOT',
	'/home/srghma/projects/lean-projects-that-can-have-linear-logics/Foundation-pre-855'
);
export const UNITY_LOGIC_REPO_ROOT = requireNonEmpty(
	'UNITY_LOGIC_REPO_ROOT',
	'/home/srghma/projects/lean-melearning-2001.06138-sequent-calculi-for-a-unity-of-logic'
);
export const REPO_ROOT_PATHS = {
	CSwL: join(LEAN_PROJECTS_ROOT, 'CSwL'),
	Foundation: join(LEAN_PROJECTS_ROOT, 'Foundation'),
	'Foundation-pre-855': FOUNDATION_PRE_855_ROOT,
	alc: join(LEAN_PROJECTS_ROOT, 'alc'),
	cslib: join(LEAN_PROJECTS_ROOT, 'cslib'),
	'cslib-frontier': join(LEAN_PROJECTS_ROOT, 'cslib-frontier'),
	manyvalued: join(LEAN_PROJECTS_ROOT, 'manyvalued'),
	'unity-of-logic': UNITY_LOGIC_REPO_ROOT
} as const;

export const ANTIGRAVITY_IDE_EXECUTABLE = requireNonEmpty(
	'ANTIGRAVITY_IDE_EXECUTABLE',
	'/home/srghma/.nix-profile/bin/antigravity-ide'
);
