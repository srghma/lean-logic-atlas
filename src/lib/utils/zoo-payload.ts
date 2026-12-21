/** Pure catalog-to-zoo adapter shared by the SQLite server and validation tools. */
import {
	isStrengthRelation,
	type CatalogRelation,
	type LogicCatalog,
	type LogicZooEdge,
	type LogicZooNode,
	type LogicZooPayload,
	type RepoId,
	type ZooEdgeType
} from '../data/types';
import { filterMap } from './transforms';

// Map new relation kinds to old ZooEdgeType for UI compatibility
function mapRelationKindToEdgeType(kind: CatalogRelation['kind']): ZooEdgeType {
	switch (kind) {
		case 'equivalent':
			return 'eq';
		case 'weaker-than':
			return 'sub';
		case 'translation':
			return 'translation';
		case 'glivenko-translation':
			return 'glivenko-translation';
		case 'conservative-extension':
			return 'conservative-extension';
		case 'axiomatic-extension':
			return 'axiomatic-extension';
		case 'interpretation':
			return 'interpretation';
		case 'formulated-in':
			return 'formulated-in';
		case 'specialization':
			return 'specialization';
		case 'fragment-of':
			return 'fragment-of';
		case 'proof-calculus-for':
			return 'proof-calculus-for';
		case 'p-simulates':
			return 'p-simulates';
		case 'separates':
			return 'separates';
		case 'provability-logic-of':
			return 'provability-logic-of';
		case 'assertion-language':
			return 'assertion-language';
		case 'algebraic-classification':
			return 'algebraic-classification';
		case 'uses-predicates-over':
			return 'uses-predicates-over';
		case 'captures':
			return 'captures';
		default: {
			const _exhaustive: never = kind;
			throw new Error(`Unhandled relation kind: ${String(_exhaustive)}`);
		}
	}
}

// Derive repos from node implementations
function reposFromImpls(impls: { repo: RepoId }[]): RepoId[] {
	return [...new Set(impls.map((i) => i.repo))];
}

export function buildZooPayloadFromCatalog(cat: LogicCatalog): LogicZooPayload {
	// Build nodes — every catalog node appears (implementations or framework status not required)
	const nodes: LogicZooNode[] = cat.nodes.map((n) => ({
		id: n.id,
		label: n.label,
		subtitle: n.subtitle,
		family: n.family,
		cluster: n.cluster,
		repos: reposFromImpls(n.implementations),
		sourceNote: n.notes ?? '',
		kind: n.kind,
		...(n.noLeanImplementation !== undefined
			? { noLeanImplementation: n.noLeanImplementation }
			: {})
	}));

	const nodeIds = new Set(nodes.map((n) => n.id));

	// Build edges — only include relations with valid endpoints that exist in the node set
	const edges: LogicZooEdge[] = filterMap(
		cat.relations,
		(rel) => {
			if (isStrengthRelation(rel)) {
				return nodeIds.has(rel.weaker) && nodeIds.has(rel.stronger);
			}
			return nodeIds.has(rel.from) && nodeIds.has(rel.to);
		},
		(rel): LogicZooEdge => {
			const from = isStrengthRelation(rel) ? rel.weaker : rel.from;
			const to = isStrengthRelation(rel) ? rel.stronger : rel.to;
			return {
				id: rel.id,
				from,
				to,
				type: isStrengthRelation(rel)
					? rel.strict
						? 'ssub'
						: 'sub'
					: mapRelationKindToEdgeType(rel.kind),
				source: 'cross-library',
				label: isStrengthRelation(rel)
					? rel.strict
						? 'weaker-than (strict)'
						: 'weaker-than'
					: rel.kind,
				note: rel.note,
				status: rel.status,
				evidence: rel.evidence,
				reference: rel.reference,
				// Carry strictness provenance to the UI; omitted entirely when absent.
				...(isStrengthRelation(rel) && rel.strictStatus ? { strictStatus: rel.strictStatus } : {}),
				...(isStrengthRelation(rel) && rel.strictCitation
					? { strictCitation: rel.strictCitation }
					: {})
			};
		}
	);

	// ── Build-time consistency checks (fail fast) ──

	// 1. Every catalog node with implementations must appear as a zoo node
	for (const catNode of cat.nodes) {
		if (catNode.implementations.length > 0 && !nodeIds.has(catNode.id)) {
			throw new Error(
				`[builder] Catalog node "${catNode.id}" has ${catNode.implementations.length} implementation(s) but was not included as a zoo node`
			);
		}
	}

	// 2. Every zoo node must come from a catalog node
	const catNodeIds = new Set(cat.nodes.map((n) => n.id));
	for (const zooNode of nodes) {
		if (!catNodeIds.has(zooNode.id)) {
			throw new Error(`[builder] Zoo node "${zooNode.id}" has no corresponding catalog node`);
		}
	}

	// 3. Every catalog relation with both endpoints as zoo nodes must appear as a zoo edge
	const edgeIds = new Set(edges.map((e) => e.id));
	for (const rel of cat.relations) {
		const from = isStrengthRelation(rel) ? rel.weaker : rel.from;
		const to = isStrengthRelation(rel) ? rel.stronger : rel.to;
		if (nodeIds.has(from) && nodeIds.has(to) && !edgeIds.has(rel.id)) {
			throw new Error(
				`[builder] Catalog relation "${rel.id}" (${from} → ${to}) has valid endpoints but was not included as a zoo edge`
			);
		}
	}

	// 4. Every zoo edge must come from a catalog relation
	const catRelIds = new Set(cat.relations.map((r) => r.id));
	for (const edge of edges) {
		if (!catRelIds.has(edge.id)) {
			throw new Error(`[builder] Zoo edge "${edge.id}" has no corresponding catalog relation`);
		}
	}

	return {
		schemaVersion: 2,
		generatedAt: new Date().toISOString(),
		nodes,
		edges
	};
}
