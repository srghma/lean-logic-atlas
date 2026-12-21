import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { Database } from '../src/lib/server/sqlite-database';

type SchemaTable = { name: string; sql: string };

describe('SQLite strictness', () => {
	it('keeps strict schema options and connection PRAGMAs enforced', () => {
		const db = new Database(resolve('.catalogue/catalogue.db'), { readonly: true });
		try {
			const tables = db
				.query(
					`SELECT name, sql FROM sqlite_schema
					 WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND sql IS NOT NULL`
				)
				.all() as SchemaTable[];
			expect(tables.length).toBeGreaterThan(0);
			const rowidTables = new Set(['works', 'implementations', 'grammars', 'evidence']);
			for (const table of tables) {
				expect(table.sql).toMatch(/\bSTRICT\b/i);
				if (rowidTables.has(table.name)) expect(table.sql).not.toMatch(/\bWITHOUT\s+ROWID\b/i);
				else expect(table.sql).toMatch(/\bWITHOUT\s+ROWID\b/i);
			}

			const expectedPragmas = {
				foreign_keys: 1,
				ignore_check_constraints: 0,
				trusted_schema: 0,
				cell_size_check: 1
			} as const;
			for (const [name, expected] of Object.entries(expectedPragmas)) {
				const row = db.query(`PRAGMA ${name}`).get() as Record<string, number>;
				expect(Object.values(row)[0]).toBe(expected);
			}
		} finally {
			db.close();
		}
	});

	it('rejects values that cannot be losslessly converted by STRICT', () => {
		const db = new Database(':memory:');
		try {
			db.exec('CREATE TABLE strict_type_test (id INTEGER PRIMARY KEY, value INTEGER) STRICT;');
			expect(() =>
				db.run("INSERT INTO strict_type_test (id, value) VALUES (1, 'not-an-integer')")
			).toThrow();
		} finally {
			db.close();
		}
	});
});
