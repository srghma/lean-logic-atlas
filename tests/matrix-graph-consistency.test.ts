import { describe, expect, test } from 'vitest';
import {
	validateInfoGrammarLinks,
	validateMatrixCoverage
} from '../src/lib/utils/cross-validation';
import { sqlitePayload } from './sqlite-fixture';

const payload = sqlitePayload();
const { infoData, treeData, zooData, matrixCoverage } = payload;

describe('matrix/graph consistency', () => {
	test('the HOL matrix row has its pedagogical graph node', () => {
		expect(infoData.logics.some((logic) => logic.id === 'hol')).toBe(true);
		const holNode = zooData.nodes.find((node) => node.label === 'HOL (CSwL STT)');
		expect(holNode).toBeDefined();
		expect(holNode?.kind).toBe('pedagogical');
		expect(holNode?.repos).toEqual(['CSwL']);
	});

	test('all matrix rows have graph coverage or an explicit exclusion', () => {
		expect(() => validateMatrixCoverage(infoData, zooData, matrixCoverage)).not.toThrow();
	});

	test('coverage validation rejects a missing HOL node', () => {
		const withoutHol = {
			...zooData,
			nodes: zooData.nodes.filter((node) => node.label !== 'HOL (CSwL STT)')
		};
		expect(() => validateMatrixCoverage(infoData, withoutHol, matrixCoverage)).toThrow(/hol/);
	});

	test('matrix grammar links resolve to scanned declarations', () => {
		// The two known Tait comment-block references remain visible as warnings.
		expect(() => validateInfoGrammarLinks(infoData, treeData, true)).not.toThrow();
	});

	test('sparse matrix cells default to absent without losing explicit metadata', () => {
		const alc = infoData.logics.find((logic) => logic.id === 'alc');
		expect(alc?.repos.CSwL).toMatchObject({ present: false, dirs: [], grammars: [] });
		expect(alc?.repos.alc.present).toBe(true);

		const cll = infoData.logics.find((logic) => logic.id === 'cll');
		expect(cll?.repos.Foundation).toMatchObject({
			present: false,
			status: 'removed'
		});
		expect(cll?.repos.Foundation.note).toContain('PR #855');
	});
});
