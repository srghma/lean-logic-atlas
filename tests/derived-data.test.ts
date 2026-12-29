import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { REPO_IDS } from '../src/lib/data/types';
import { Database } from '../src/lib/server/sqlite-database';
import { buildSqliteWebPayload } from '../src/lib/server/sqlite-web-payload';

type CellSemanticRow = {
	logic_label: string;
	repo_id: string;
	status: string | null;
	note: string | null;
};
type ImplementationRow = {
	logic_label: string;
	repo_id: string;
	file: string;
};
type RepoFileRow = {
	repo_id: string;
	path: string;
};

describe('config- and directory-derived data', () => {
	it('derives cell presence, status, and files in the server without losing overrides', () => {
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
			const semantics = new Map<string, CellSemanticRow>();
			for (const row of db
				.query('SELECT * FROM matrix_repo_cell_semantics')
				.all() as CellSemanticRow[]) {
				semantics.set(JSON.stringify([row.logic_label, row.repo_id]), row);
			}
			const implFiles = new Map<string, Set<string>>();
			for (const row of db
				.query(
					`SELECT i.logic_label, COALESCE(i.repo_id, d.repo_id) AS repo_id,
				               COALESCE(i.file, d.path) AS file
				        FROM implementations i LEFT JOIN declarations d ON i.decl_id = d.id`
				)
				.all() as ImplementationRow[]) {
				const key = JSON.stringify([row.logic_label, row.repo_id]);
				implFiles.set(key, new Set([...(implFiles.get(key) ?? []), row.file]));
			}
			const knownFiles = new Set(
				(db.query('SELECT repo_id, path FROM repo_files').all() as RepoFileRow[]).map((row) =>
					JSON.stringify([row.repo_id, row.path])
				)
			);

			for (const logic of payload.infoData.logics) {
				for (const repoId of REPO_IDS) {
					const key = JSON.stringify([logic.id, repoId]);
					const cell = logic.repos[repoId];
					const semantic = semantics.get(key);
					const files = implFiles.get(key) ?? new Set<string>();
					expect(cell.present).toBe(files.size > 0 || semantic !== undefined);
					if (semantic) {
						expect(cell.status ?? null).toBe(semantic.status);
						expect(cell.note ?? null).toBe(semantic.note);
					}
					const expectedFiles = [...files]
						.filter((file) => knownFiles.has(JSON.stringify([repoId, file])))
						.sort();
					expect(cell.files.map((file) => file.relPath).sort()).toEqual(expectedFiles);
				}
			}
		} finally {
			db.close();
		}
	});
});
