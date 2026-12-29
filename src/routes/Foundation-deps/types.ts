export type GroupId =
	| 'syntax'
	| 'semantics'
	| 'entailment'
	| 'logic'
	| 'calculus'
	| 'interpretation'
	| 'theories'
	| 'coding'
	| 'metatheorems';

export interface GroupMeta {
	id: GroupId;
	label: string;
	color: string;
	bg: string;
	border: string;
	question: string;
	description: string;
	diff: string;
}

export interface DepNode {
	id: string;
	group: GroupId;
	lines: number;
	summary: string;
	eli5: string;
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
