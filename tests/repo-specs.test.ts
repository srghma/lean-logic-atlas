import { describe, expect, it } from 'vitest';
import specsJson from '../data/repo-specs.json';
import { REPO_SPECS } from '../src/lib/data/repo-specs';
import { REPO_IDS } from '../src/lib/data/types';

describe('repo specs single source of truth', () => {
	it('shared JSON, web specs, and REPO_IDS agree', () => {
		const jsonIds = specsJson.map((spec) => spec.id).sort();
		expect(jsonIds).toEqual([...REPO_IDS].sort());
		expect(REPO_SPECS.map((spec) => spec.id).sort()).toEqual([...REPO_IDS].sort());
		for (const spec of REPO_SPECS) {
			expect(spec.rootPath.length).toBeGreaterThan(0);
			expect(spec.codeRoot.length).toBeGreaterThan(0);
			expect(spec.logicTargets.length).toBeGreaterThan(0);
		}
	});
});
