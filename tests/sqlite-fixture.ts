import { loadSqliteWebPayload, type SqliteWebPayload } from '../src/lib/server/sqlite-web-payload';

let cached: SqliteWebPayload | undefined;

/** Load the database built once by Vitest global setup. */
export function sqlitePayload(): SqliteWebPayload {
	if (!cached) cached = loadSqliteWebPayload();
	return cached;
}
