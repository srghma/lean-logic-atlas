/**
 * Arktype schemas for runtime validation of data payloads.
 * These ensure generated data matches expected types at runtime.
 *
 * All schemas are defined in a single scope to allow cross-references.
 */
import { type } from 'arktype';

// ─────────────────────────────────────────────────────────────────────────────
// Schema scope with all types
// ─────────────────────────────────────────────────────────────────────────────

const schemas = type.scope({
	// ─────────────────────────────────────────────────────────────────────────
	// Base enums
	// ─────────────────────────────────────────────────────────────────────────
	RepoId:
		"'CSwL' | 'Foundation' | 'Foundation-pre-855' | 'alc' | 'cslib' | 'cslib-frontier' | 'manyvalued' | 'unity-of-logic'",
	DeclKind:
		"'inductive' | 'structure' | 'class' | 'abbrev' | 'def' | 'theorem' | 'lemma' | 'instance' | 'opaque' | 'axiom'",
	LogicCategory:
		"'propositional' | 'linear' | 'first-second-order' | 'modal-provability' | 'temporal-process' | 'many-valued' | 'program-arithmetic'",
	ImplStatus: "'verified' | 'partial' | 'unverified' | 'todo' | 'removed' | 'pedagogical'",
	ZooEdgeType:
		"'eq' | 'sub' | 'ssub' | 'translation' | 'glivenko-translation' | 'conservative-extension' | 'axiomatic-extension' | 'interpretation' | 'formulated-in' | 'specialization' | 'fragment-of' | 'proof-calculus-for' | 'p-simulates' | 'separates' | 'provability-logic-of' | 'assertion-language' | 'algebraic-classification' | 'uses-predicates-over' | 'captures'",
	ZooCluster:
		"'arithmetic' | 'propositional-linear' | 'fol-sol-hol' | 'modal-provability' | 'temporal-manyvalued'",
	ZooEdgeSource:
		"'arithmetic.json' | 'foundation-provability' | 'unity-of-logic' | 'cslib-hierarchy' | 'cross-library'",
	LinkMode: "'github' | 'antigravity'",

	// ─────────────────────────────────────────────────────────────────────────
	// Scanned projects payload
	// ─────────────────────────────────────────────────────────────────────────
	DeclHit: {
		line: 'number',
		kind: 'DeclKind',
		name: 'string'
	},
	FileEntry: {
		name: 'string',
		relPath: 'string',
		lineCount: 'number',
		decls: 'DeclHit[]'
	},
	DirNode: {
		name: 'string',
		relPath: 'string',
		fileCount: 'number',
		files: 'FileEntry[]',
		dirs: 'DirNode[]'
	},
	RepoTree: {
		id: 'RepoId',
		rootPath: 'string',
		codeRoot: 'string',
		remoteUrl: 'string',
		branch: 'string',
		commit: 'string',
		totalLeanFiles: 'number',
		logicFileCount: 'number',
		logicRoots: 'DirNode[]'
	},
	ScannedProjectsPayload: {
		generatedAt: 'string',
		sourceRoot: 'string',
		repos: 'Record<RepoId, RepoTree>'
	},

	// ─────────────────────────────────────────────────────────────────────────
	// Logic info payload
	// ─────────────────────────────────────────────────────────────────────────
	CategoryMeta: {
		id: 'LogicCategory',
		label: 'string',
		description: 'string'
	},
	GrammarLink: {
		label: 'string',
		symbol: 'string',
		kind: 'DeclKind | "doc"',
		file: 'string',
		line: 'number',
		gist: 'string',
		'status?': 'ImplStatus'
	},
	RepoLogicCell: {
		present: 'boolean',
		files: 'FileEntry[]',
		'status?': 'ImplStatus',
		'note?': 'string',
		grammars: 'GrammarLink[]'
	},
	LogicFamilyInfo: {
		id: 'string',
		shortName: 'string',
		fullName: 'string',
		family: 'LogicCategory',
		description: 'string',
		differences: 'string',
		repos: 'Record<RepoId, RepoLogicCell>'
	},
	LogicInfoPayload: {
		schemaVersion: 'number',
		updatedAt: 'string',
		categories: 'CategoryMeta[]',
		logics: 'LogicFamilyInfo[]'
	},

	// ─────────────────────────────────────────────────────────────────────────
	// Logic zoo payload
	// ─────────────────────────────────────────────────────────────────────────
	EvidenceRef: {
		repo: 'RepoId',
		file: 'string',
		line: 'number',
		'definitionOnly?': 'boolean'
	},
	LogicZooNode: {
		id: 'string',
		label: 'string',
		subtitle: 'string',
		family: 'LogicCategory',
		cluster: 'ZooCluster',
		repos: 'RepoId[]',
		sourceNote: 'string',
		kind: 'NodeKind',
		'noLeanImplementation?': 'boolean'
	},
	LogicZooEdge: {
		id: 'string',
		from: 'string',
		to: 'string',
		type: 'ZooEdgeType',
		source: 'ZooEdgeSource',
		label: 'string',
		note: 'string',
		status: "'lean-verified' | 'partial' | 'literature-only' | 'unverified' | 'unsupported'",
		evidence: 'EvidenceRef[]',
		reference: 'string',
		'strictStatus?': 'RelationStatus',
		'strictCitation?': {
			author: 'string',
			work: 'string',
			year: 'number'
		}
	},
	LogicZooPayload: {
		schemaVersion: 'number',
		generatedAt: 'string',
		nodes: 'LogicZooNode[]',
		edges: 'LogicZooEdge[]'
	},

	// ─────────────────────────────────────────────────────────────────────────
	// Catalog schema
	// ─────────────────────────────────────────────────────────────────────────
	NodeKind:
		"'logic' | 'theory' | 'calculus' | 'proof-system' | 'semantics' | 'framework' | 'pedagogical' | 'tool'",
	RelationStatus: "'lean-verified' | 'partial' | 'literature-only' | 'unverified' | 'unsupported'"
});

// Export the module with all schemas
export const schemaModule = schemas.export();
