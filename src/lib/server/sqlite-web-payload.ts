import { Database } from './sqlite-database';
import { basename, resolve } from 'node:path';
import { LEAN_PROJECTS_ROOT, REPO_ROOT_PATHS } from '../../config';
import {
	REPO_IDS,
	type CategoryMeta,
	type DeclHit,
	type DeclKind,
	type DirNode,
	type FileEntry,
	type GrammarLink,
	type LogicCatalog,
	type LogicCategory,
	type LogicFamilyInfo,
	type LogicInfoPayload,
	type LogicZooPayload,
	type ImplStatus,
	type RepoId,
	type RepoLogicCell,
	type RepoTree,
	type ScannedProjectsPayload
} from '../data/types';
import { REPO_SPECS, type RepoSpec } from '../data/repo-specs';
import { toBuilderCatalog } from '../utils/catalogue-natural';
import { readSqliteExport } from './sqlite-catalogue';

type DbRow = Record<string, string | number | null>;
type SqlParam = string | number | null;

export interface SqliteWebPayload {
	treeData: ScannedProjectsPayload;
	infoData: LogicInfoPayload;
	zooData: LogicZooPayload;
	catalog: LogicCatalog;
}

function rows(db: Database, sql: string, params: SqlParam[] = []): DbRow[] {
	return db.query(sql).all(...params) as DbRow[];
}

function text(row: DbRow, key: string): string {
	const value = row[key];
	if (typeof value !== 'string') throw new Error(`Expected text ${key}, got ${String(value)}`);
	return value;
}

function optionalText(row: DbRow, key: string): string | undefined {
	const value = row[key];
	if (value === null) return undefined;
	if (typeof value !== 'string') throw new Error(`Expected nullable text ${key}`);
	return value;
}

function natural(row: DbRow, key: string): number {
	const value = row[key];
	if (typeof value !== 'number') throw new Error(`Expected number ${key}`);
	return value;
}

function enumText<T extends string>(row: DbRow, key: string): T {
	return text(row, key) as T;
}

function rowKey(logicId: string, repoId: RepoId): string {
	return `${logicId}\u0000${repoId}`;
}

function fileKey(repoId: RepoId, path: string): string {
	return `${repoId}\u0000${path}`;
}

function declarationHits(rows: DbRow[]): DeclHit[] {
	return rows.flatMap((row) => {
		const name = text(row, 'name');
		const namespace = text(row, 'namespace');
		const qualified = namespace ? `${namespace}.${name}` : name;
		const kind = enumText<DeclKind>(row, 'kind');
		const line = natural(row, 'line');
		const result: DeclHit[] = [{ line, kind, name: qualified }];
		if (qualified !== name) result.push({ line, kind, name });
		return result;
	});
}

interface MutableDir {
	name: string;
	relPath: string;
	files: FileEntry[];
	dirs: MutableDir[];
}

function makeDirNode(rootPath: string, files: FileEntry[]): DirNode {
	const root: MutableDir = { name: basename(rootPath), relPath: rootPath, files: [], dirs: [] };
	for (const file of files) {
		const prefix = `${rootPath}/`;
		if (!file.relPath.startsWith(prefix)) continue;
		const parts = file.relPath.slice(prefix.length).split('/');
		let current = root;
		for (let index = 0; index < parts.length - 1; index += 1) {
			const part = parts[index];
			const relPath = `${current.relPath}/${part}`;
			let child = current.dirs.find((dir) => dir.relPath === relPath);
			if (!child) {
				child = { name: part, relPath, files: [], dirs: [] };
				current.dirs.push(child);
			}
			current = child;
		}
		current.files.push(file);
	}
	function finalize(node: MutableDir): DirNode {
		const dirs = node.dirs.map(finalize).sort((a, b) => a.relPath.localeCompare(b.relPath));
		const nodeFiles = [...node.files].sort((a, b) => a.relPath.localeCompare(b.relPath));
		return {
			name: node.name,
			relPath: node.relPath,
			fileCount: nodeFiles.length + dirs.reduce((sum, dir) => sum + dir.fileCount, 0),
			files: nodeFiles,
			dirs
		};
	}
	return finalize(root);
}

function filesUnder(files: FileEntry[], rootPath: string): FileEntry[] {
	const prefix = `${rootPath}/`;
	return files.filter((file) => file.relPath.startsWith(prefix));
}

function buildLogicRoots(spec: RepoSpec, files: FileEntry[]): DirNode[] {
	const byPath = new Map(files.map((file) => [file.relPath, file]));
	const roots: DirNode[] = [];
	const standalone: FileEntry[] = [];
	const addStandalone = (path: string): void => {
		const file = byPath.get(path);
		if (file && !standalone.some((entry) => entry.relPath === path)) standalone.push(file);
	};
	const addRoot = (rootPath: string): void => {
		if (
			roots.some((root) => root.relPath === rootPath || rootPath.startsWith(`${root.relPath}/`))
		) {
			return;
		}
		const rootedFiles = filesUnder(files, rootPath);
		if (rootedFiles.length > 0) roots.push(makeDirNode(rootPath, rootedFiles));
	};

	for (const target of spec.logicTargets) {
		if (target.endsWith('.lean')) {
			addStandalone(target);
			addRoot(target.slice(0, -5));
		} else {
			addRoot(target);
			addStandalone(`${target}.lean`);
		}
	}
	for (const path of spec.logicFiles ?? []) addStandalone(path);
	if (standalone.length > 0) {
		standalone.sort((a, b) => a.relPath.localeCompare(b.relPath));
		roots.push({
			name: '(root-logic-files)',
			relPath: spec.codeRoot,
			fileCount: standalone.length,
			files: standalone,
			dirs: []
		});
	}
	return roots;
}

function buildTreeData(db: Database, generatedAt: string): ScannedProjectsPayload {
	const repos = {} as Record<RepoId, RepoTree>;
	for (const row of rows(db, 'SELECT * FROM repos_with_counts ORDER BY id')) {
		const repoId = enumText<RepoId>(row, 'id');
		const spec = REPO_SPECS.find((candidate) => candidate.id === repoId);
		if (!spec) throw new Error(`Missing repository specification for ${repoId}`);
		const fileRows = rows(
			db,
			'SELECT path, line_count FROM repo_files WHERE repo_id = ? AND is_logic = 1 ORDER BY path',
			[repoId]
		);
		const declarationRows = rows(
			db,
			`SELECT d.path, d.line, d.kind, d.name, d.namespace
			 FROM declarations AS d
			 JOIN repo_files AS f ON f.repo_id = d.repo_id AND f.path = d.path
			 WHERE d.repo_id = ? AND f.is_logic = 1
			 ORDER BY d.path, d.line, d.kind, d.name, d.namespace`,
			[repoId]
		);
		const declarationsByPath = new Map<string, DbRow[]>();
		for (const declaration of declarationRows) {
			const path = text(declaration, 'path');
			declarationsByPath.set(path, [...(declarationsByPath.get(path) ?? []), declaration]);
		}
		const files = fileRows.map((file): FileEntry => {
			const path = text(file, 'path');
			return {
				name: basename(path),
				relPath: path,
				lineCount: natural(file, 'line_count'),
				decls: declarationHits(declarationsByPath.get(path) ?? [])
			};
		});
		repos[repoId] = {
			id: repoId,
			rootPath: REPO_ROOT_PATHS[repoId],
			codeRoot: text(row, 'code_root'),
			remoteUrl: text(row, 'remote_url'),
			branch: text(row, 'branch'),
			commit: text(row, 'commit_hash'),
			totalLeanFiles: natural(row, 'total_lean_files'),
			logicFileCount: natural(row, 'logic_file_count'),
			logicRoots: buildLogicRoots(spec, files)
		};
	}
	return { generatedAt, sourceRoot: LEAN_PROJECTS_ROOT, repos };
}

function grammarFromRow(row: DbRow): GrammarLink {
	const status = optionalText(row, 'status');
	return {
		label: text(row, 'label'),
		symbol: text(row, 'symbol'),
		kind: enumText<GrammarLink['kind']>(row, 'kind'),
		file: text(row, 'loc_file'),
		line: natural(row, 'loc_line'),
		gist: text(row, 'gist'),
		...(status === undefined ? {} : { status: status as ImplStatus })
	};
}

function buildInfoData(db: Database, updatedAt: string): LogicInfoPayload {
	const categories: CategoryMeta[] = rows(db, 'SELECT * FROM categories').map((row) => ({
		id: enumText<CategoryMeta['id']>(row, 'id'),
		label: text(row, 'label'),
		description: text(row, 'description')
	}));
	// Cell overrides and grammar links are keyed by logic label + repo.
	const cellSemanticRows = rows(
		db,
		'SELECT * FROM matrix_repo_cell_semantics ORDER BY logic_label, repo_id'
	);
	const grammarRows = rows(
		db,
		`SELECT g.*, COALESCE(g.repo_id, d.repo_id) AS loc_repo_id,
		        COALESCE(g.file, d.path) AS loc_file, COALESCE(g.line, d.line) AS loc_line
		 FROM grammars g LEFT JOIN declarations d ON g.decl_id = d.id
		 ORDER BY g.logic_label, g.repo_id, g.file, g.line, g.label, g.symbol`
	);
	const implementationRows = rows(
		db,
		`SELECT i.*, COALESCE(i.repo_id, d.repo_id) AS loc_repo_id,
		        COALESCE(i.file, d.path) AS loc_file, COALESCE(i.line, d.line) AS loc_line
		 FROM implementations i LEFT JOIN declarations d ON i.decl_id = d.id
		 ORDER BY i.logic_label, i.repo_id, i.file, i.line`
	);
	const cellSemantics = new Map<string, DbRow>();
	const grammars = new Map<string, GrammarLink[]>();
	const implementationsByLabelRepo = new Map<string, DbRow[]>();
	for (const row of cellSemanticRows) {
		const key = rowKey(text(row, 'logic_label'), enumText<RepoId>(row, 'repo_id'));
		cellSemantics.set(key, row);
	}
	for (const row of grammarRows) {
		const key = rowKey(text(row, 'logic_label'), enumText<RepoId>(row, 'loc_repo_id'));
		grammars.set(key, [...(grammars.get(key) ?? []), grammarFromRow(row)]);
	}
	for (const row of implementationRows) {
		const key = rowKey(text(row, 'logic_label'), enumText<RepoId>(row, 'loc_repo_id'));
		implementationsByLabelRepo.set(key, [...(implementationsByLabelRepo.get(key) ?? []), row]);
	}

	// Scan data used to enrich implementation file references into file entries.
	const fileRows = rows(db, 'SELECT repo_id, path, line_count FROM repo_files');
	const declarationRows = rows(
		db,
		'SELECT repo_id, path, line, kind, name, namespace FROM declarations'
	);
	const filesByRepoPath = new Map<string, DbRow>();
	for (const row of fileRows) {
		filesByRepoPath.set(
			fileKey(enumText<RepoId>(row, 'repo_id'), text(row, 'path')),
			row
		);
	}
	const declarationsByRepoPath = new Map<string, DbRow[]>();
	for (const row of declarationRows) {
		const key = fileKey(enumText<RepoId>(row, 'repo_id'), text(row, 'path'));
		declarationsByRepoPath.set(key, [
			...(declarationsByRepoPath.get(key) ?? []),
			row
		]);
	}

	// Map implementation statuses onto the matrix cell badge vocabulary.
	function deriveImplStatus(impls: DbRow[]): string | undefined {
		const statuses = new Set(impls.map((row) => text(row, 'status')));
		if (statuses.has('verified')) return 'verified';
		if (statuses.has('partial')) return 'partial';
		if (statuses.has('pedagogical')) return 'pedagogical';
		if (statuses.has('unverified')) return 'unverified';
		return undefined;
	}

	// One file entry per distinct file referenced by a cell's implementations,
	// enriched with scan data (line count + declarations).
	function cellFiles(repoId: RepoId, impls: DbRow[]): FileEntry[] {
		const seen = new Set<string>();
		const files: FileEntry[] = [];
		for (const impl of impls) {
			const path = text(impl, 'loc_file');
			if (seen.has(path)) continue;
			seen.add(path);
			const key = fileKey(repoId, path);
			const file = filesByRepoPath.get(key);
			if (!file) continue;
			files.push({
				name: basename(path),
				relPath: path,
				lineCount: natural(file, 'line_count'),
				decls: declarationHits(declarationsByRepoPath.get(key) ?? [])
			});
		}
		return files;
	}

	const logics: LogicFamilyInfo[] = rows(db, 'SELECT * FROM logics ORDER BY label').map(
		(row) => {
			const label = text(row, 'label');
			const repos = {} as Record<RepoId, RepoLogicCell>;
			for (const repoId of REPO_IDS) {
				const key = rowKey(label, repoId);
				const cellSemantic = cellSemantics.get(key);
				const impls = implementationsByLabelRepo.get(key) ?? [];
				const status = cellSemantic
					? optionalText(cellSemantic, 'status')
					: deriveImplStatus(impls);
				// A curated cell semantics row overrides status and note entirely;
				// implementation notes are only used when no row exists.
				const note = cellSemantic
					? optionalText(cellSemantic, 'note')
					: impls.map((impl) => optionalText(impl, 'note')).find((n) => n !== undefined);
				repos[repoId] = {
					present: impls.length > 0 || cellSemantic !== undefined,
					files: cellFiles(repoId, impls),
					...(status === undefined ? {} : { status: status as ImplStatus }),
					...(note === undefined ? {} : { note }),
					grammars: grammars.get(key) ?? []
				};
			}
			return {
				id: label,
				shortName: label,
				fullName: text(row, 'subtitle'),
				family: enumText<LogicCategory>(row, 'family_id'),
				description: text(row, 'description'),
				differences: text(row, 'differences'),
				repos
			};
		}
	);
	return { schemaVersion: 1, updatedAt, categories, logics };
}


export function buildSqliteWebPayload(
	db: Database,
	now = new Date().toISOString()
): SqliteWebPayload {
	const { catalog, zoo } = readSqliteExport(db);
	return {
		treeData: buildTreeData(db, now),
		infoData: buildInfoData(db, now),
		zooData: zoo,
		catalog: toBuilderCatalog(catalog)
	};
}

export function loadSqliteWebPayload(): SqliteWebPayload {
	let db: Database;
	try {
		db = new Database(resolve(process.cwd(), '.catalogue/catalogue.db'), { readonly: true });
	} catch {
		throw new Error(
			'SQLite catalogue is missing. Run `just catalogue` before starting the web app.'
		);
	}
	try {
		return buildSqliteWebPayload(db);
	} finally {
		db.close();
	}
}
