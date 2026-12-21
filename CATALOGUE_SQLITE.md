# SQLite catalogue

SQLite is the web app's catalogue source. Human-maintained inputs live in `data/`; `migrations/000-schema.sql` is the only handwritten SQL file. Every other SQL migration is deterministic output from the Lean `catalogue-creator` executable.

## Build

Install the SQLite CLI if it is not already available (the project was set up with Nix):

```sh
nix profile add nixpkgs#sqlite-interactive
```

Then run:

```sh
just catalogue
```

This pipeline performs the following steps:

1. `lake build` and `lake exe catalogue-creator` scan the configured Lean repositories and write only the generator's allowlisted `NNN-generated-*.sql` files. The generator parses `data/` directly, emits typed `INSERT` literals with correct `NULL` and numeric values, includes referenced source files, resolves automatic declaration symbols, and never edits or cleans human inputs. Generated files have a fixed header and no timestamp; no staging tables or `.import` step are needed.
2. `bash scripts/catalogue-db.sh` recreates the gitignored `.catalogue/catalogue.db` using one `sqlite3` CLI session. It applies the schema, generated repository migrations, and direct generated inserts in dependency order. The runner sets `user_version=1` and checks integrity and foreign keys.
3. `bun scripts/validate-catalogue-db.ts` validates the existing database without creating or migrating it. It checks deterministic storage order where rowids are observable, declaration resolution, normalized relationships, grammar cell coverage, schema constraints, Unicode round-tripping, natural-key cascades, and the strict-schema audit below.
4. `bun scripts/export-catalogue-db.ts` writes `.catalogue/db-export.json` and `.catalogue/web-payload.json`.
5. `bun scripts/check-web-payload.ts` validates the tree, matrix, zoo, and coverage payloads consumed by the web app.

The database is local and gitignored. The TypeScript application uses the shared `node:sqlite` facade in `src/lib/server/sqlite-database.ts`; neither the runner nor the app requires `bun:sqlite`.

## Strict schema and connections

All 16 persistent tables use `STRICT`. Text and composite-key tables also use `WITHOUT ROWID`; `works` intentionally retains its integer-primary-key rowid layout. Primary-key columns have explicit `NOT NULL` declarations, and domain rules remain in `CHECK` constraints.

The following settings are applied whenever the application opens a connection through `SQLITE_CONNECTION_PRAGMAS`, and by the CLI rebuild runner and schema migration:

```sql
PRAGMA foreign_keys = ON;
PRAGMA ignore_check_constraints = OFF;
PRAGMA trusted_schema = OFF;
PRAGMA cell_size_check = ON;
```

These PRAGMAs are connection-local, not persistent database-file properties. External `sqlite3` clients must execute the same settings themselves. The post-migration validator queries `sqlite_schema` and `PRAGMA table_list` to reject missing `STRICT`/`WITHOUT ROWID` options, nullable primary-key columns, incorrect connection PRAGMAs, and any `PRAGMA foreign_key_check` rows.

The installed Nix `sqlite-interactive` package is prebuilt, so source-compilation flags are not applied to it. If SQLite is built from source instead, the relevant hardening flags are `-DSQLITE_DEFAULT_FOREIGN_KEYS=1`, `-DSQLITE_DQS=0`, `-DSQLITE_TRUSTED_SCHEMA=0`, and `-DSQLITE_STRICT_SUBTYPE=1`. This project uses `node:sqlite`, not Rust `rusqlite` or `sqlx`.

## Human-maintained inputs

`data/` contains eleven CSV files and one JSONL file:

- `categories.csv`: category metadata plus `cluster_id`. This replaces the separate `family_clusters` table.
- `logics.csv`: catalog logic nodes and their applicability/status fields.
- `matrix_logics.csv`: matrix rows plus `logic_mapping_status` (`mapped` or `excluded`). This replaces `matrix_logic_exclusions`.
- `matrix_repo_cell_semantics.csv`: human status/note overrides for matrix repository cells.
- `matrix_repo_dirs.csv`: `logic_id`, `repo_id`, and `path` rows for `matrix_repo_dirs`.
- `grammars.csv`: input for the single `grammars` table, including display labels/symbols, gist/status, declaration symbols or explicit source overrides, and resolution kind. Automatic rows leave declaration-backed fields empty so Lean can resolve them.
- `implementations.csv`: input for the single `implementations` table, including logic labels, declaration symbols or explicit source locations, status/note, and resolution kind.
- `works.csv`: stable bibliography IDs, authors, titles, and years.
- `evidence.csv`: input for the single `evidence` table, with relation evidence, source hints, optional declaration symbols, `definition_only`, and explicit resolution overrides.
- `matrix_logic_nodes.csv`: explicit many-to-many coverage between matrix rows and catalog logic nodes.
- `relations.csv`: semantic relation claims plus `strict` and nullable `strict_status`. The boolean is retained because strict relations can have different provenance states; `strict_status` alone would lose that distinction.
- `relation_references.jsonl`: one row per relation with a three-element `relation` key, ordered `parts`, and optional `reference_work_id`/`strictness_work_id`. A part is exactly one of `work_id` or `text`; the array index is the stored position. Optional properties may be omitted or `null`; both mean absent. Text is not trimmed, so separator whitespace and free text remain byte-exact. JSONL is retained because these ordered nested parts are more complex than flat CSV.

CSV parsing supports quoted fields, UTF-8, escaped quotes, and CRLF. Empty optional CSV cells become SQL `NULL` in generated inserts; required empty values remain subject to SQLite `CHECK` and `NOT NULL` constraints. SQLite remains the authority for final constraints and foreign keys.

## Generated migrations

The numeric prefixes preserve dependency order and leave room for future generated files:

- `010`–`012`: repositories, repository files, and declarations from the Lean repository scan.
- `020-generated-human.sql`: direct typed inserts for all flat human CSV inputs, including categories, logics, matrix metadata/directories/overrides/nodes, works, and relations.
- `034`–`035`: relation citations and ordered reference parts generated from JSONL.
- `041-generated-grammars.sql`, `042-generated-implementations.sql`, and `043-generated-evidence.sql`: direct inserts into the single semantic tables, with automatic declarations resolved by Lean.

There is no staging migration and no separate `matrix_repo_cells`, `grammar_semantics`, `implementation_semantics`, or `evidence_semantics` projection table. The server derives matrix presence from `matrix_repo_dirs` and `matrix_repo_cell_semantics` when building the web payload.

Only two views remain: `repos_with_counts` and `declaration_names`, because each is used in multiple places. Unused equivalence views were removed. Lean writes only its explicit generated-file allowlists and does not remove human files or broad directory contents.

## Web app and checks

`src/routes/+page.server.ts` reads `.catalogue/catalogue.db` through the shared SQLite facade. The server adapters build the tree, matrix, catalog, zoo, and coverage payloads from SQLite.

Run the complete checks with:

```sh
just catalogue
just validate
bunx vitest run
bun run lint
bun run check
bun run build
```

Vitest covers CSV/JSONL/SQLite round-trips, exact bibliography display parts, declaration overrides in the single semantic tables, server-derived category/matrix data, schema constraints, and evidence resolution. Grammar rows with `comment-block` or other explicit non-auto resolutions are allowed to reference non-declaration source text; automatic rows must resolve to exactly one declaration.
