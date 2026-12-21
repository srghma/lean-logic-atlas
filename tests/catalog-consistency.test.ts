import { describe, expect, test } from 'vitest';
import {
	catalogEvidenceReferenceProblems,
	catalogImplementationDeclarationProblems,
	catalogImplementationProblems,
	getCatalogFileEntry
} from '../src/lib/utils/catalog-consistency';
import { buildZooPayloadFromCatalog } from '../src/lib/utils/zoo-payload';
import { sqlitePayload } from './sqlite-fixture';

const payload = sqlitePayload();
const { catalog, treeData, infoData, zooData } = payload;

describe('catalog consistency', () => {
	test('catalog cluster metadata agrees with zoo metadata', () => {
		const mismatches = catalog.nodes
			.filter(
				(node) =>
					zooData.nodes.find((candidate) => candidate.id === node.id)?.cluster !== node.cluster
			)
			.map((node) => ({
				id: node.id,
				family: node.family,
				actual: node.cluster,
				zoo: zooData.nodes.find((candidate) => candidate.id === node.id)?.cluster
			}));
		expect(mismatches).toEqual([]);
	});

	test('logic implementation files are indexed in the scanned tree', () => {
		expect(catalogImplementationProblems(catalog, treeData)).toEqual([]);
	});

	test('implementation lines point to Lean declarations or anonymous instances', () => {
		expect(catalogImplementationDeclarationProblems(catalog)).toEqual([]);
	});

	test('evidence references exist and identify Lean declarations', () => {
		expect(catalogEvidenceReferenceProblems(catalog)).toEqual([]);
	});

	test('evidence validation rejects out-of-range lines', () => {
		const broken = structuredClone(catalog);
		const relation = broken.relations.find((candidate) => candidate.evidence.length > 0)!;
		relation.evidence[0].line = Number.MAX_SAFE_INTEGER;
		expect(catalogEvidenceReferenceProblems(broken)).toEqual([
			expect.objectContaining({
				relationId: relation.id,
				severity: 'error',
				message: expect.stringContaining('out of range')
			})
		]);
	});

	test('evidence validation flags non-declaration lines without hiding them', () => {
		const broken = structuredClone(catalog);
		const relation = broken.relations.find((candidate) => candidate.evidence.length > 0)!;
		relation.evidence[0] = {
			repo: 'cslib-frontier',
			file: 'CslibFrontier/Logics/BoundedArithmetic/VPV.lean',
			line: 1,
			definitionOnly: true
		};
		expect(catalogEvidenceReferenceProblems(broken)).toEqual([
			expect.objectContaining({
				relationId: relation.id,
				severity: 'warning',
				message: expect.stringContaining('not a declaration line')
			})
		]);
	});

	test('pre-855 classical FOL is represented in both the info payload and catalog', () => {
		const row = infoData.logics.find((logic) => logic.id === 'FOL (Classical)');
		const node = catalog.nodes.find((candidate) => candidate.label === 'FOL (Classical)');
		expect(row?.repos['Foundation-pre-855'].present).toBe(true);
		expect(
			node?.implementations.some((implementation) => implementation.repo === 'Foundation-pre-855')
		).toBe(true);
	});

	test('implementation references identify the defining declarations', () => {
		const expected = [
			{ label: 'VPV', repo: 'cslib-frontier', declaration: 'VPVModel' },
			{ label: 'Nullstellensatz', repo: 'cslib-frontier', declaration: 'IsProof' },
			{ label: 'PCR', repo: 'cslib-frontier', declaration: 'axioms' },
			{ label: 'Ω₁', repo: 'Foundation', declaration: 'Omega1' },
			{ label: 'IΣ₀ + Ω₁', repo: 'Foundation', declaration: '𝝮₁' }
		] as const;
		for (const { label, repo, declaration } of expected) {
			const node = catalog.nodes.find((candidate) => candidate.label === label);
			const implementation = node?.implementations.find((candidate) => candidate.repo === repo);
			expect(implementation, label).toBeDefined();
			if (!implementation) continue;
			const entry = getCatalogFileEntry(implementation.repo, implementation.file);
			expect(entry.lines[implementation.line - 1], `${label} at ${implementation.line}`).toContain(
				declaration
			);
		}
	});

	test('SQLite zoo payload matches the catalog builder', () => {
		const generated = buildZooPayloadFromCatalog(catalog);
		expect({ nodes: generated.nodes, edges: generated.edges }).toEqual({
			nodes: zooData.nodes,
			edges: zooData.edges
		});
	});
});
