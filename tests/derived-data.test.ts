import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { REPO_IDS } from '../src/lib/data/types';
import { Database } from '../src/lib/server/sqlite-database';
import { buildSqliteWebPayload } from '../src/lib/server/sqlite-web-payload';

type DirRow = { logic_id: string; repo_id: string; path: string };
type CellSemanticRow = {
	logic_id: string;
	repo_id: string;
	status: string | null;
	note: string | null;
};

describe('config- and directory-derived data', () => {
	it('derives matrix presence in the server without losing overrides', () => {
		const db = new Database(resolve('.catalogue/catalogue.db'), { readonly: true });
		try {
			const families = db
				.query('SELECT id AS family_id, cluster_id FROM categories ORDER BY id')
				.all();
			expect(families).toEqual([
				{ family_id: 'first-second-order', cluster_id: 'fol-sol-hol' },
				{ family_id: 'linear', cluster_id: 'propositional-linear' },
				{ family_id: 'many-valued', cluster_id: 'temporal-manyvalued' },
				{ family_id: 'modal-provability', cluster_id: 'modal-provability' },
				{ family_id: 'program-arithmetic', cluster_id: 'arithmetic' },
				{ family_id: 'propositional', cluster_id: 'propositional-linear' },
				{ family_id: 'temporal-process', cluster_id: 'temporal-manyvalued' }
			]);

			const payload = buildSqliteWebPayload(db, 'test');
			const dirs = new Map<string, string[]>();
			for (const row of db.query('SELECT * FROM matrix_repo_dirs').all() as DirRow[]) {
				const key = JSON.stringify([row.logic_id, row.repo_id]);
				dirs.set(key, [...(dirs.get(key) ?? []), row.path]);
			}
			const semantics = new Map<string, CellSemanticRow>();
			for (const row of db
				.query('SELECT * FROM matrix_repo_cell_semantics')
				.all() as CellSemanticRow[]) {
				semantics.set(JSON.stringify([row.logic_id, row.repo_id]), row);
			}

			for (const logic of payload.infoData.logics) {
				for (const repoId of REPO_IDS) {
					const key = JSON.stringify([logic.id, repoId]);
					const expectedDirs = dirs.get(key) ?? [];
					const cell = logic.repos[repoId];
					expect(cell.present).toBe(expectedDirs.length > 0);
					expect(cell.dirs).toEqual(expectedDirs);
					const semantic = semantics.get(key);
					expect(cell.status ?? null).toBe(semantic?.status ?? null);
					expect(cell.note ?? null).toBe(semantic?.note ?? null);
				}
			}
		} finally {
			db.close();
		}
	});
});
