/**
 * Non-empty string. Enforced at runtime by scripts/validate-logic-catalog.ts.
 * Use `string` only where an empty string is valid (e.g. optional notes).
 */
export type NonEmptyString = string;

export const REPO_IDS = [
	'CSwL',
	'Foundation',
	'Foundation-pre-855',
	'alc',
	'cslib',
	'cslib-frontier',
	'manyvalued',
	'unity-of-logic'
] as const;

export type RepoId = (typeof REPO_IDS)[number];

export type DeclKind =
	| 'inductive'
	| 'structure'
	| 'class'
	| 'abbrev'
	| 'def'
	| 'theorem'
	| 'lemma'
	| 'instance'
	| 'opaque'
	| 'axiom';

export interface DeclHit {
	line: number;
	kind: DeclKind;
	name: string;
}

export interface FileEntry {
	name: string;
	relPath: string;
	lineCount: number;
	decls: DeclHit[];
}

export interface DirNode {
	name: string;
	relPath: string;
	fileCount: number;
	files: FileEntry[];
	dirs: DirNode[];
}

export interface RepoTree {
	id: RepoId;
	rootPath: string;
	codeRoot: string;
	remoteUrl: string;
	branch: string;
	commit: string;
	totalLeanFiles: number;
	logicFileCount: number;
	logicRoots: DirNode[];
}

export interface ScannedProjectsPayload {
	generatedAt: string;
	sourceRoot: string;
	repos: Record<RepoId, RepoTree>;
}

export type LogicCategory =
	| 'propositional'
	| 'linear'
	| 'first-second-order'
	| 'modal-provability'
	| 'temporal-process'
	| 'many-valued'
	| 'program-arithmetic';

export interface CategoryMeta {
	id: LogicCategory;
	label: string;
	description: string;
}

export type ImplStatus =
	| 'verified'
	| 'partial'
	| 'unverified'
	| 'todo'
	| 'removed'
	| 'pedagogical';

export interface GrammarLink {
	label: string;
	symbol: string;
	kind: DeclKind | 'doc';
	file: string;
	line: number;
	gist: string;
	status?: ImplStatus;
}

export interface RepoLogicCell {
	present: boolean;
	files: FileEntry[];
	status?: ImplStatus;
	note?: string;
	grammars: GrammarLink[];
}

export interface LogicFamilyInfo {
	id: string;
	shortName: string;
	fullName: string;
	family: LogicCategory;
	description: string;
	differences: string;
	repos: Record<RepoId, RepoLogicCell>;
}

export interface LogicInfoPayload {
	schemaVersion: number;
	updatedAt: string;
	categories: CategoryMeta[];
	logics: LogicFamilyInfo[];
}

export type LinkMode = 'github' | 'antigravity';

export type ZooEdgeType =
	| 'eq'
	| 'sub'
	| 'ssub'
	| 'translation'
	| 'glivenko-translation'
	| 'conservative-extension'
	| 'axiomatic-extension'
	| 'interpretation'
	| 'formulated-in'
	| 'specialization'
	| 'fragment-of'
	| 'proof-calculus-for'
	| 'p-simulates'
	| 'separates'
	| 'provability-logic-of'
	| 'assertion-language'
	| 'algebraic-classification'
	| 'uses-predicates-over'
	| 'captures';

export type ZooCluster =
	| 'arithmetic'
	| 'propositional-linear'
	| 'fol-sol-hol'
	| 'modal-provability'
	| 'temporal-manyvalued';

export type ZooEdgeSource =
	| 'arithmetic.json'
	| 'foundation-provability'
	| 'unity-of-logic'
	| 'cslib-hierarchy'
	| 'cross-library';

export interface LogicZooNode {
	id: NonEmptyString;
	label: NonEmptyString;
	subtitle: NonEmptyString;
	family: LogicCategory;
	cluster: ZooCluster;
	repos: RepoId[];
	sourceNote: NonEmptyString;
	/** Node kind from the catalog (logic, theory, framework, tool, etc.) */
	kind: NodeKind;
	/** True when the node has no Lean implementation (literature-only node). */
	noLeanImplementation?: boolean;
}

export interface LogicZooEdge {
	id: NonEmptyString;
	from: NonEmptyString;
	to: NonEmptyString;
	type: ZooEdgeType;
	source: ZooEdgeSource;
	label: NonEmptyString;
	note: NonEmptyString;
	/** Verification status of the relation */
	status: RelationStatus;
	/** Evidence references (file:line) for this relation */
	evidence: EvidenceRef[];
	/** Literature reference (Wikipedia, paper) for 'literature-only' status edges */
	reference: string;
	/**
	 * Verification tier of the strictness claim (strength edges only). Present when
	 * `type` is 'ssub' and the main `status`/`evidence` only covers the non-strict
	 * inclusion — e.g. lean-verified inclusion with literature-only strictness.
	 */
	strictStatus?: RelationStatus;
	/** Structured citation for strictness when `strictStatus` is 'literature-only'. */
	strictCitation?: Citation;
}

export interface LogicZooPayload {
	schemaVersion: number;
	generatedAt: string;
	nodes: LogicZooNode[];
	edges: LogicZooEdge[];
}

// ─────────────────────────────────────────────────────────────────────────────
// Catalog schema (milestone 1): curated nodes, implementations, relations
// ─────────────────────────────────────────────────────────────────────────────

export type NodeKind =
	| 'logic'
	| 'theory'
	| 'calculus'
	| 'proof-system'
	| 'semantics'
	| 'framework'
	| 'pedagogical'
	| 'tool';

export type LanguageClass =
	| 'propositional'
	| 'first-order'
	| 'second-order'
	| 'higher-order'
	| 'modal'
	| 'temporal'
	| 'linear'
	| 'many-valued'
	| 'arithmetic'
	| 'set-theory'
	| 'type-theory'
	| 'program'
	| 'description'
	| 'process'
	| 'other';

export type ImplementationStatus = ImplStatus;

/**
 * Direction conventions per relation kind (from → to):
 * - weaker-than: weaker → stronger (fields `weaker`/`stronger`); `strict: true` = proper inclusion
 * - equivalent: symmetric, no direction
 * - interpretation: semantics/model → logic it models
 * - translation: source logic → target logic
 * - glivenko-translation: classical → intuitionistic
 * - fragment-of: fragment → ambient logic
 * - captures: logic → complexity class it captures
 * - proof-calculus-for: calculus → logic/semantics it is a calculus for
 * - p-simulates: simulator → simulated (OPPOSITE of weaker → stronger)
 * - specialization: special case → general case
 * - formulated-in: object → logic language it is formulated in
 * - axiomatic-extension / conservative-extension: base → extension
 * - provability-logic-of: provability logic → theory
 * - separates / assertion-language / algebraic-classification / uses-predicates-over: see notes
 */
export type RelationKind =
	| 'equivalent'
	| 'weaker-than'
	| 'translation'
	| 'glivenko-translation'
	| 'conservative-extension'
	| 'axiomatic-extension'
	| 'interpretation'
	| 'formulated-in'
	| 'specialization'
	| 'fragment-of'
	| 'proof-calculus-for'
	| 'p-simulates'
	| 'separates'
	| 'provability-logic-of'
	| 'assertion-language'
	| 'algebraic-classification'
	| 'uses-predicates-over'
	| 'captures';

/**
 * Verification tier of a catalog relation / zoo edge:
 * - 'lean-verified': theorem/instance-level Lean evidence relates the two nodes.
 * - 'partial': definition-level only — either a definitional fact (e.g. inclusion by
 *   union or type alias) or Lean evidence citing declaration lines (`definitionOnly`)
 *   rather than a theorem relating the nodes.
 * - 'literature-only': no Lean proof; a structured literature citation is required.
 * - 'unverified': no Lean proof and no checked literature source.
 * - 'unsupported': claimed to be false or invalid; hidden from the default graph.
 */
export type RelationStatus =
	'lean-verified' | 'partial' | 'literature-only' | 'unverified' | 'unsupported';

export type StrengthRelationKind = 'weaker-than';

export function isStrengthRelation(
	rel: CatalogRelation
): rel is Extract<CatalogRelation, { kind: StrengthRelationKind }> {
	return rel.kind === 'weaker-than';
}

export interface EvidenceRef {
	repo: RepoId;
	file: NonEmptyString;
	line: number;
	/** True when the cited line is a declaration/header, not a theorem relating the two nodes. */
	definitionOnly?: boolean;
}

export interface Implementation {
	repo: RepoId;
	file: NonEmptyString;
	line: number;
	status: ImplementationStatus;
	note?: string;
}

/** Verification status for Gödel-theorem applicability (G1/G2) checks. */
export type GuidanceStatus =
	| 'not-applicable'
	| 'lean-verified'
	| 'partial'
	| 'literature-only'
	| 'unverified'
	| 'unsupported';

export interface CatalogNode {
	id: NonEmptyString;
	label: NonEmptyString;
	subtitle: NonEmptyString;
	kind: NodeKind;
	language: LanguageClass;
	family: LogicCategory;
	cluster: ZooCluster;
	implementations: Implementation[];
	/** Theory is essentially undecidable (interprets Q / has undecidable theoremhood). Verified. */
	essentiallyUndecidable?: boolean;
	/**
	 * Gödel's first incompleteness theorem applies. Standard sufficient condition:
	 * theory is r.e., consistent, and interprets Q. Also applies via essential
	 * undecidability for theories too weak to interpret Q (e.g. R₀).
	 * 'lean-verified' = Lean instance decision; 'literature-only'/'unverified' =
	 * no Lean instance decision. A failed instance search is NOT evidence of
	 * non-applicability.
	 */
	g1Status: GuidanceStatus;
	/**
	 * Gödel's second incompleteness theorem applies (theory can formalize its own
	 * provability and Con(T) is unprovable in T, given consistency).
	 * 'lean-verified' = Lean instance decision; 'literature-only'/'unverified' =
	 * no Lean instance decision. A failed instance search is NOT evidence of
	 * non-applicability.
	 */
	g2Status: GuidanceStatus;
	/** True when the node intentionally has no Lean implementation (literature-only node). */
	noLeanImplementation?: boolean;
	notes?: string;
}

export interface Citation {
	author: string;
	work: string;
	year: number;
}

interface CatalogRelationBase {
	id: NonEmptyString;
	evidence: EvidenceRef[];
	status: RelationStatus;
	note: NonEmptyString;
	/** Literature reference (Wikipedia, paper) for 'literature-only' status relations. Empty for 'lean-verified' (evidence is the reference). */
	reference: string;
	/** Structured citation for 'literature-only' relations: author, work and year. */
	citation?: Citation;
}

export type CatalogRelation =
	| (CatalogRelationBase & {
			kind: StrengthRelationKind;
			weaker: NonEmptyString;
			stronger: NonEmptyString;
			/** True when the inclusion is proper (strict). False/absent = inclusion, possibly equal. */
			strict?: boolean;
			/**
			 * Verification tier of the strictness claim, required when `strict` is true and the
			 * main `status`/`evidence` only covers the non-strict inclusion (e.g. lean-verified
			 * inclusion with literature-only strictness). 'lean-verified' means the cited Lean
			 * evidence also proves strictness.
			 */
			strictStatus?: RelationStatus;
			/** Structured citation for strictness when `strictStatus` is 'literature-only'. */
			strictCitation?: Citation;
	  })
	| (CatalogRelationBase & {
			kind: Exclude<RelationKind, StrengthRelationKind>;
			from: NonEmptyString;
			to: NonEmptyString;
	  });

export interface LogicCatalog {
	schemaVersion: number;
	nodes: CatalogNode[];
	relations: CatalogRelation[];
}

// ─────────────────────────────────────────────────────────────────────────────
// Validation report types
// ─────────────────────────────────────────────────────────────────────────────

export type ValidationSeverity = 'error' | 'warning' | 'info';

export type ValidationCategory =
	| 'repository'
	| 'missing-evidence'
	| 'evidence-strength'
	| 'citation-structure'
	| 'direction'
	| 'compatibility'
	| 'strictness'
	| 'duplicate'
	| 'self-loop'
	| 'cycle';

export interface ValidationIssue {
	severity: ValidationSeverity;
	category: ValidationCategory;
	message: string;
	nodeId?: string;
	relationId?: string;
}
