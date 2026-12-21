import { describe, expect, test } from 'vitest';
import { isStrengthRelation } from '../src/lib/data/types';
import type { LogicZooPayload, ScannedProjectsPayload, ZooCluster } from '../src/lib/data/types';
import {
	validateAllCrossFile,
	validateRepoConsistency,
	validateZooEdgeEndpoints,
	validateZooNodeUniqueness,
	validateZooEdgeUniqueness
} from '../src/lib/utils/cross-validation';
import { buildZooPayloadFromCatalog } from '../src/lib/utils/zoo-payload';
import { sqlitePayload } from './sqlite-fixture';

const payload = sqlitePayload();
const { catalog, treeData, infoData, zooData, matrixCoverage } = payload;

describe('Logic Catalog', () => {
	test('has unique natural node keys and relation ids', () => {
		const ids = catalog.nodes.map((node) => node.id);
		const labels = catalog.nodes.map((node) => node.label);
		expect(new Set(ids).size).toBe(ids.length);
		expect(new Set(labels).size).toBe(labels.length);
		const relationIds = catalog.relations.map((relation) => relation.id);
		expect(new Set(relationIds).size).toBe(relationIds.length);
	});

	test('all nodes have at least one implementation unless intentionally absent', () => {
		for (const node of catalog.nodes) {
			if (node.kind === 'framework' || node.noLeanImplementation) continue;
			expect(node.implementations.length, node.label).toBeGreaterThan(0);
		}
	});

	test('all relation endpoints reference existing nodes', () => {
		const nodeIds = new Set(catalog.nodes.map((node) => node.id));
		for (const relation of catalog.relations) {
			const from = isStrengthRelation(relation) ? relation.weaker : relation.from;
			const to = isStrengthRelation(relation) ? relation.stronger : relation.to;
			expect(nodeIds.has(from)).toBe(true);
			expect(nodeIds.has(to)).toBe(true);
		}
	});

	test('lean-verified relations have evidence', () => {
		for (const relation of catalog.relations) {
			if (relation.status === 'lean-verified') {
				expect(relation.evidence.length, relation.id).toBeGreaterThan(0);
			}
		}
	});

	test('strict Lean/partial relations record strictness provenance', () => {
		for (const relation of catalog.relations) {
			if (
				isStrengthRelation(relation) &&
				relation.strict === true &&
				(relation.status === 'lean-verified' || relation.status === 'partial')
			) {
				expect(relation.strictStatus, relation.id).toBeDefined();
			}
		}
	});

	test('strictness rows derive strict flags', () => {
		const strictRelations = catalog.relations.filter(
			(relation) => isStrengthRelation(relation) && relation.strict !== undefined
		);
		for (const relation of strictRelations) {
			if (isStrengthRelation(relation)) expect(relation.strict).toBe(true);
		}
	});

	test('retired bibliography citation does not remain', () => {
		for (const relation of catalog.relations) {
			expect(relation.reference).not.toContain('Troelstra–van Dalen, Proof Theory (1977)');
			expect(relation.citation).not.toMatchObject({
				author: 'Troelstra–van Dalen',
				work: 'Proof Theory',
				year: 1977
			});
		}
	});

	test('strength relations use weaker/stronger fields and have no self-loops', () => {
		for (const relation of catalog.relations) {
			if (isStrengthRelation(relation)) {
				expect(relation.weaker).toBeDefined();
				expect(relation.stronger).toBeDefined();
				expect(relation.weaker).not.toBe(relation.stronger);
			} else {
				expect(relation.from).toBeDefined();
				expect(relation.to).toBeDefined();
				expect(relation.from).not.toBe(relation.to);
			}
		}
	});
});

describe('Zoo Builder', () => {
	test('generates nodes from the SQLite catalog', () => {
		expect(zooData.nodes).toEqual(buildZooPayloadFromCatalog(catalog).nodes);
	});

	test('active edges have known statuses and evidence or reference', () => {
		for (const edge of zooData.edges) {
			expect(['lean-verified', 'partial', 'literature-only', 'unverified']).toContain(edge.status);
			if (edge.status === 'lean-verified') expect(edge.evidence.length).toBeGreaterThan(0);
			if (edge.status === 'literature-only') expect(edge.reference).toBeDefined();
		}
	});

	test('node repos are derived from implementations', () => {
		for (const node of zooData.nodes) {
			if (node.kind === 'framework' || node.noLeanImplementation) continue;
			expect(node.repos.length, node.label).toBeGreaterThan(0);
		}
	});

	test('all clusters have nodes and every node has a valid cluster', () => {
		const expectedClusters: ZooCluster[] = [
			'arithmetic',
			'propositional-linear',
			'fol-sol-hol',
			'modal-provability',
			'temporal-manyvalued'
		];
		for (const cluster of expectedClusters) {
			expect(zooData.nodes.some((node) => node.cluster === cluster)).toBe(true);
		}
		for (const node of zooData.nodes) expect(expectedClusters).toContain(node.cluster);
	});

	test('FOL/SOL cluster contains the natural-label nodes', () => {
		const labels = new Set(
			zooData.nodes.filter((node) => node.cluster === 'fol-sol-hol').map((node) => node.label)
		);
		for (const label of [
			'FOL (Classical)',
			'IFOL / LJ',
			'SOL (Foundation)',
			'SOL (cslib-frontier)',
			'SOL (pre-855)'
		]) {
			expect(labels.has(label)).toBe(true);
		}
	});

	test('all edges reference existing nodes', () => {
		const nodeIds = new Set(zooData.nodes.map((node) => node.id));
		for (const edge of zooData.edges) {
			expect(nodeIds.has(edge.from)).toBe(true);
			expect(nodeIds.has(edge.to)).toBe(true);
		}
	});
});

describe('Cluster Mapping', () => {
	test('catalog cluster metadata agrees with each family', () => {
		for (const node of catalog.nodes) {
			const zooNode = zooData.nodes.find((candidate) => candidate.id === node.id);
			expect(zooNode?.cluster).toBe(node.cluster);
		}
	});
});

describe('Catalog content invariants', () => {
	test('arithmetic nodes have correct repo assignments', () => {
		for (const label of ['R', 'BΣ₀', 'EA', 'IΔ₀']) {
			const node = catalog.nodes.find((candidate) => candidate.label === label);
			if (!node) continue;
			const repos = new Set(node.implementations.map((implementation) => implementation.repo));
			expect(repos.has('Foundation-pre-855')).toBe(false);
		}
	});

	test('representative split and provability nodes exist with implementations', () => {
		for (const label of ['FO(LFP)', 'GL', 'GLβ', 'CPC / LK', 'IPC / LJ']) {
			const node = catalog.nodes.find((candidate) => candidate.label === label);
			expect(node, label).toBeDefined();
			expect(node?.implementations.length, label).toBeGreaterThan(0);
		}
	});

	test('PL pair nodes and edges use natural labels', () => {
		const labels = new Set(catalog.nodes.map((node) => node.label));
		const plLabels = [
			'PL(PA, TA)',
			'PL(PA, PA+Con)',
			'PL(PA, PA+Incon)',
			'PL(IΣ₁, IΣ₁+Conω)',
			'PL(IΣ₁, IΣ₁+RfnΣ₁)'
		];
		for (const label of plLabels) expect(labels.has(label)).toBe(true);
	});

	test('proof-system simulations and strictness relations remain represented', () => {
		const translation = catalog.relations.find(
			(relation) =>
				relation.kind === 'translation' &&
				!isStrengthRelation(relation) &&
				relation.from === 'K' &&
				relation.to === 'FOL (Classical)'
		);
		const strict = catalog.relations.find(
			(relation) =>
				relation.kind === 'weaker-than' &&
				isStrengthRelation(relation) &&
				relation.weaker === 'K' &&
				relation.stronger === 'FOL (Classical)'
		);
		expect(translation).toBeDefined();
		expect(strict).toBeDefined();
		if (strict && isStrengthRelation(strict)) expect(strict.strict).toBe(true);
	});

	test('glivenko translation uses natural endpoints', () => {
		const relation = catalog.relations.find(
			(candidate) =>
				candidate.kind === 'glivenko-translation' &&
				!isStrengthRelation(candidate) &&
				candidate.from === 'CPC / LK' &&
				candidate.to === 'IPC / LJ'
		);
		expect(relation?.status).toBe('lean-verified');
	});
});

describe('Cross-file validation', () => {
	test('real SQLite data passes all cross-file checks', () => {
		expect(() =>
			validateAllCrossFile(treeData, infoData, zooData, matrixCoverage, true)
		).not.toThrow();
	});

	test('repo consistency: zoo node with unknown repo throws', () => {
		const badZoo: LogicZooPayload = {
			...zooData,
			nodes: [
				...zooData.nodes,
				{
					id: 'test-node',
					label: 'Test',
					subtitle: 'Test',
					family: 'propositional',
					cluster: 'propositional-linear',
					repos: ['nonexistent-repo' as never],
					sourceNote: 'test',
					kind: 'logic'
				}
			]
		};
		expect(() => validateRepoConsistency(treeData, infoData, badZoo)).toThrow(/not in treeData/);
	});

	test('repo consistency: missing repo in treeData throws', () => {
		const badTree: ScannedProjectsPayload = {
			...treeData,
			repos: Object.fromEntries(Object.entries(treeData.repos).filter(([key]) => key !== 'CSwL'))
		};
		expect(() => validateRepoConsistency(badTree, infoData, zooData)).toThrow(/missing repo/);
	});

	test('edge endpoints: dangling endpoints throw', () => {
		const badZoo: LogicZooPayload = {
			...zooData,
			edges: [
				...zooData.edges,
				{
					id: 'bad-edge',
					from: 'nonexistent-node',
					to: zooData.nodes[0].id,
					type: 'sub',
					source: 'cross-library',
					label: 'sub',
					note: 'test',
					status: 'lean-verified',
					evidence: [],
					reference: ''
				}
			]
		};
		expect(() => validateZooEdgeEndpoints(badZoo)).toThrow(/unknown from-node/);
	});

	test('node and edge uniqueness checks reject duplicates', () => {
		expect(() =>
			validateZooNodeUniqueness({ ...zooData, nodes: [...zooData.nodes, zooData.nodes[0]] })
		).toThrow(/duplicate zoo node id/);
		expect(() =>
			validateZooEdgeUniqueness({ ...zooData, edges: [...zooData.edges, zooData.edges[0]] })
		).toThrow(/duplicate zoo edge id/);
	});
});
