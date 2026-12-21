import { describe, expect, test } from 'vitest';
import { validateInfoGrammarLinks } from '../src/lib/utils/cross-validation';
import { sqlitePayload } from './sqlite-fixture';

const payload = sqlitePayload();
const { infoData, treeData, zooData } = payload;

describe('logic/graph consistency', () => {
	test('every info logic has a matching graph node', () => {
		const nodeIds = new Set(zooData.nodes.map((node) => node.id));
		for (const logic of infoData.logics) {
			expect(nodeIds.has(logic.id), logic.id).toBe(true);
		}
	});

	test('the HOL logic has its pedagogical graph node', () => {
		const hol = infoData.logics.find((logic) => logic.id === 'HOL (CSwL STT)');
		expect(hol).toBeDefined();
		const holNode = zooData.nodes.find((node) => node.label === 'HOL (CSwL STT)');
		expect(holNode).toBeDefined();
		expect(holNode?.kind).toBe('pedagogical');
		expect(holNode?.repos).toEqual(['CSwL']);
	});

	test('grammar links resolve to scanned declarations', () => {
		// The two known Tait comment-block references remain visible as warnings.
		expect(() => validateInfoGrammarLinks(infoData, treeData, true)).not.toThrow();
	});

	test('sparse cells default to absent without losing explicit metadata', () => {
		const alc = infoData.logics.find((logic) => logic.id === 'ALC');
		expect(alc?.repos.CSwL).toMatchObject({ present: false, files: [], grammars: [] });
		expect(alc?.repos.alc.present).toBe(true);

		const cll = infoData.logics.find((logic) => logic.id === 'CLL (cslib)');
		expect(cll?.repos.Foundation.status).toBe('removed');
		expect(cll?.repos.Foundation.note).toContain('PR #855');
	});
});
