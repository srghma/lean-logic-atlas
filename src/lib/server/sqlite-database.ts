import { DatabaseSync } from 'node:sqlite';

export const SQLITE_CONNECTION_PRAGMAS = `
  PRAGMA foreign_keys = ON;
  PRAGMA ignore_check_constraints = OFF;
  PRAGMA trusted_schema = OFF;
  PRAGMA cell_size_check = ON;
`;

export type SqlValue = null | number | bigint | string | NodeJS.ArrayBufferView;

/** Small synchronous facade shared by the app and catalogue scripts. */
export class Database {
	private readonly db: DatabaseSync;

	constructor(path: string, options: { readonly?: boolean } = {}) {
		this.db = new DatabaseSync(path, { readOnly: options.readonly ?? false });
		this.db.exec(SQLITE_CONNECTION_PRAGMAS);
	}

	exec(sql: string): void {
		this.db.exec(sql);
	}

	run(sql: string, params: SqlValue[] = []): unknown {
		return this.db.prepare(sql).run(...params);
	}

	query(sql: string): {
		get: (...params: SqlValue[]) => unknown;
		all: (...params: SqlValue[]) => unknown[];
		run: (...params: SqlValue[]) => unknown;
	} {
		const statement = this.db.prepare(sql);
		return {
			get: (...params) => statement.get(...params),
			all: (...params) => statement.all(...params),
			run: (...params) => statement.run(...params)
		};
	}

	close(): void {
		this.db.close();
	}
}
