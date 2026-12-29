export type GroupId =
	| 'syntax'
	| 'semantics'
	| 'entailment'
	| 'logic'
	| 'calculus'
	| 'interpretation';

export interface GroupMeta {
	id: GroupId;
	label: string;
	color: string;
	bg: string;
	border: string;
	description: string;
}

export const GROUPS: readonly GroupMeta[] = [
	{
		id: 'syntax',
		label: 'Syntax',
		color: '#2dd4bf',
		bg: 'rgba(45, 212, 191, 0.14)',
		border: 'rgba(45, 212, 191, 0.45)',
		description: 'Formula ASTs (standard Formula and negation normal form NNFormula)'
	},
	{
		id: 'semantics',
		label: 'Semantics',
		color: '#4ade80',
		bg: 'rgba(74, 222, 128, 0.14)',
		border: 'rgba(74, 222, 128, 0.45)',
		description: 'Boolean/Tarski truth valuations and Heyting algebra models'
	},
	{
		id: 'entailment',
		label: 'Entailment',
		color: '#a855f7',
		bg: 'rgba(168, 85, 247, 0.14)',
		border: 'rgba(168, 85, 247, 0.45)',
		description: 'Minimal → Intuitionistic → Classical abstract entailment hierarchy'
	},
	{
		id: 'logic',
		label: 'Logic',
		color: '#facc15',
		bg: 'rgba(250, 204, 21, 0.14)',
		border: 'rgba(250, 204, 21, 0.45)',
		description: 'Abstract Logic structure, triviality, and extensions'
	},
	{
		id: 'calculus',
		label: 'Calculus',
		color: '#f472b6',
		bg: 'rgba(244, 114, 182, 0.14)',
		border: 'rgba(244, 114, 182, 0.45)',
		description: 'Proof systems: Hilbert, Gentzen LK, and Tait completeness bridge'
	},
	{
		id: 'interpretation',
		label: 'Interpretation',
		color: '#fb923c',
		bg: 'rgba(251, 146, 60, 0.14)',
		border: 'rgba(251, 146, 60, 0.45)',
		description: 'Alternative interpretations (Gödel Dialectica game semantics)'
	}
] as const;

export const GROUP_BY_ID: Readonly<Record<GroupId, GroupMeta>> = Object.fromEntries(
	GROUPS.map((g) => [g.id, g])
) as Record<GroupId, GroupMeta>;

export interface DepNode {
	id: string;
	group: GroupId;
	lines: number;
	summary: string;
	imports: string[];
	importedBy: string[];
	externalImports: string[];
}

export interface DepEdge {
	from: string;
	to: string;
}

export interface DepsSnapshot {
	generatedAt: string;
	rootDir: string;
	nodes: DepNode[];
	edges: DepEdge[];
}
