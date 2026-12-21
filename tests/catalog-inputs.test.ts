import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { Database } from '../src/lib/server/sqlite-database';

type MatrixRepoDir = { logic_id: string; repo_id: string; path: string };
type MatrixLogicNode = { matrix_id: string; logic_label: string };
type Work = { id: number; author: string; work: string; year: number };
type ReferencePart = { work_id?: number | null; text?: string | null };
type RelationReference = {
	relation: [string, string, string];
	parts: ReferencePart[];
	reference_work_id?: number | null;
	strictness_work_id?: number | null;
};
type Citation = {
	relation_kind: string;
	relation_from_label: string;
	relation_to_label: string;
	role: string;
	work_id: number;
};
type StoredPart = {
	relation_kind: string;
	relation_from_label: string;
	relation_to_label: string;
	position: number;
	work_id: number | null;
	text: string | null;
};

function readJsonl<T>(path: string): T[] {
	return readFileSync(resolve(path), 'utf8')
		.split('\n')
		.filter((line) => line.trim().length > 0)
		.map((line) => JSON.parse(line) as T);
}

function readCsv(path: string): Record<string, string>[] {
	const input = readFileSync(resolve(path), 'utf8');
	const rows: string[][] = [];
	let row: string[] = [];
	let field = '';
	let quoted = false;
	for (let index = 0; index < input.length; index++) {
		const char = input[index];
		if (quoted) {
			if (char === '"') {
				if (input[index + 1] === '"') {
					field += '"';
					index++;
				} else {
					quoted = false;
				}
			} else {
				field += char;
			}
			continue;
		}
		if (char === '"' && field === '') {
			quoted = true;
		} else if (char === ',') {
			row.push(field);
			field = '';
		} else if (char === '\n' || char === '\r') {
			if (char === '\r' && input[index + 1] === '\n') index++;
			row.push(field);
			rows.push(row);
			row = [];
			field = '';
		} else {
			field += char;
		}
	}
	if (field.length > 0 || row.length > 0) {
		row.push(field);
		rows.push(row);
	}
	const [header, ...data] = rows.filter((cells) => cells.some((cell) => cell.length > 0));
	if (!header) return [];
	return data.map((cells) =>
		Object.fromEntries(header.map((key, index) => [key, cells[index] ?? '']))
	);
}

function project(rows: Record<string, unknown>[], keys: string[]): Record<string, unknown>[] {
	return rows
		.map((row) => Object.fromEntries(keys.map((key) => [key, row[key]])))
		.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
}

describe('human CSV/JSONL generated projections', () => {
	const nullableNumber = (value: string): number | null => (value === '' ? null : Number(value));
	const nullableText = (value: string): string | null => (value === '' ? null : value);

	const flatCases: {
		file: string;
		table: string;
		keys: string[];
		convert: (row: Record<string, string>) => Record<string, unknown>;
	}[] = [
		{
			file: 'categories.csv',
			table: 'categories',
			keys: ['id', 'label', 'description', 'cluster_id'],
			convert: (row) => ({ ...row })
		},
		{
			file: 'logics.csv',
			table: 'logics',
			keys: [
				'label',
				'subtitle',
				'kind',
				'language',
				'family_id',
				'essentially_undecidable',
				'g1_applicable',
				'g1_status',
				'g2_applicable',
				'g2_status',
				'no_lean_implementation',
				'notes'
			],
			convert: (row) => ({
				label: row.label,
				subtitle: row.subtitle,
				kind: row.kind,
				language: row.language,
				family_id: row.family_id,
				essentially_undecidable: nullableNumber(row.essentially_undecidable),
				g1_applicable: nullableNumber(row.g1_applicable),
				g1_status: nullableText(row.g1_status),
				g2_applicable: nullableNumber(row.g2_applicable),
				g2_status: nullableText(row.g2_status),
				no_lean_implementation: nullableNumber(row.no_lean_implementation),
				notes: nullableText(row.notes)
			})
		},
		{
			file: 'matrix_logics.csv',
			table: 'matrix_logics',
			keys: [
				'id',
				'short_name',
				'full_name',
				'family_id',
				'description',
				'differences',
				'logic_mapping_status'
			],
			convert: (row) => ({ ...row })
		},
		{
			file: 'matrix_repo_cell_semantics.csv',
			table: 'matrix_repo_cell_semantics',
			keys: ['logic_id', 'repo_id', 'status', 'note'],
			convert: (row) => ({
				logic_id: row.logic_id,
				repo_id: row.repo_id,
				status: nullableText(row.status),
				note: nullableText(row.note)
			})
		},
		{
			file: 'relations.csv',
			table: 'relations',
			keys: ['kind', 'status', 'note', 'from_label', 'to_label', 'strict', 'strict_status'],
			convert: (row) => ({
				kind: row.kind,
				status: row.status,
				note: row.note,
				from_label: row.from_label,
				to_label: row.to_label,
				strict: Number(row.strict),
				strict_status: nullableText(row.strict_status)
			})
		}
	];

	for (const testCase of flatCases) {
		it(`round-trips ${testCase.file} through SQLite`, () => {
			const db = new Database(resolve('.catalogue/catalogue.db'), { readonly: true });
			try {
				const expected = readCsv(`data/${testCase.file}`).map(testCase.convert);
				const actual = db
					.query(`SELECT ${testCase.keys.join(', ')} FROM ${testCase.table}`)
					.all() as Record<string, unknown>[];
				expect(project(actual, testCase.keys)).toEqual(project(expected, testCase.keys));
			} finally {
				db.close();
			}
		});
	}

	it('round-trips matrix directories and logic nodes through SQLite', () => {
		const db = new Database(resolve('.catalogue/catalogue.db'), { readonly: true });
		try {
			const directories = readCsv('data/matrix_repo_dirs.csv').map((row) => ({
				logic_id: row.logic_id,
				repo_id: row.repo_id,
				path: row.path
			}));
			const nodes = readCsv('data/matrix_logic_nodes.csv').map((row) => ({
				matrix_id: row.matrix_id,
				logic_label: row.logic_label
			}));
			const databaseDirectories = db
				.query(
					'SELECT logic_id, repo_id, path FROM matrix_repo_dirs ORDER BY logic_id, repo_id, path'
				)
				.all() as MatrixRepoDir[];
			const databaseNodes = db
				.query(
					'SELECT matrix_id, logic_label FROM matrix_logic_nodes ORDER BY matrix_id, logic_label'
				)
				.all() as MatrixLogicNode[];
			expect(databaseDirectories).toEqual(directories);
			expect(databaseNodes).toEqual(nodes);
		} finally {
			db.close();
		}
	});

	it('round-trips works, citations, and ordered reference parts', () => {
		const db = new Database(resolve('.catalogue/catalogue.db'), { readonly: true });
		try {
			const works = readCsv('data/works.csv').map((row) => ({
				id: Number(row.id),
				author: row.author,
				work: row.work,
				year: Number(row.year)
			}));
			const references = readJsonl<RelationReference>('data/relation_references.jsonl');
			const expectedCitations: Citation[] = [];
			const expectedParts: StoredPart[] = [];
			for (const row of references) {
				const [relation_kind, relation_from_label, relation_to_label] = row.relation;
				if (row.reference_work_id !== null && row.reference_work_id !== undefined) {
					expectedCitations.push({
						relation_kind,
						relation_from_label,
						relation_to_label,
						role: 'reference',
						work_id: row.reference_work_id
					});
				}
				if (row.strictness_work_id !== null && row.strictness_work_id !== undefined) {
					expectedCitations.push({
						relation_kind,
						relation_from_label,
						relation_to_label,
						role: 'strictness',
						work_id: row.strictness_work_id
					});
				}
				row.parts.forEach((part, position) => {
					expectedParts.push({
						relation_kind,
						relation_from_label,
						relation_to_label,
						position,
						work_id: part.work_id ?? null,
						text: part.text ?? null
					});
				});
			}
			const databaseWorks = db
				.query('SELECT id, author, work, year FROM works ORDER BY id')
				.all() as Work[];
			const databaseCitations = db
				.query(
					'SELECT relation_kind, relation_from_label, relation_to_label, role, work_id FROM relation_citations'
				)
				.all() as Citation[];
			const databaseParts = db
				.query(
					'SELECT relation_kind, relation_from_label, relation_to_label, position, work_id, text FROM relation_reference_parts'
				)
				.all() as StoredPart[];
			expect(databaseWorks).toEqual([...works].sort((a, b) => a.id - b.id));
			expect(databaseCitations).toEqual(expect.arrayContaining(expectedCitations));
			expect(databaseParts).toEqual(expect.arrayContaining(expectedParts));

			const multipleWorks = references.find(
				(row) => JSON.stringify(row.relation) === JSON.stringify(['captures', 'FO(LFP)', 'P'])
			);
			expect(multipleWorks?.parts).toEqual([{ work_id: 18 }, { text: '; ' }, { work_id: 31 }]);
			const strictnessOnly = references.find(
				(row) => JSON.stringify(row.relation) === JSON.stringify(['weaker-than', 'K', 'B'])
			);
			expect(strictnessOnly?.parts).toEqual([]);
			expect(strictnessOnly?.reference_work_id ?? null).toBeNull();
			expect(strictnessOnly?.strictness_work_id).toBe(3);
		} finally {
			db.close();
		}
	});

	it('round-trips grammar and implementation CSV semantics into single tables', () => {
		type Declaration = {
			repo_id: string;
			path: string;
			line: number;
			kind: string;
			declaration_symbol: string;
		};
		const db = new Database(resolve('.catalogue/catalogue.db'), { readonly: true });
		try {
			const declarations = db
				.query('SELECT repo_id, path, line, kind, declaration_symbol FROM declaration_names')
				.all() as Declaration[];
			const declarationMap = new Map<string, Declaration[]>();
			for (const declaration of declarations) {
				const key = `${declaration.repo_id}\0${declaration.declaration_symbol}`;
				declarationMap.set(key, [...(declarationMap.get(key) ?? []), declaration]);
			}
			const resolveDeclaration = (repoId: string, symbol: string, file: string): Declaration => {
				const matches = (declarationMap.get(`${repoId}\0${symbol}`) ?? []).filter(
					(declaration) => file.length === 0 || declaration.path === file
				);
				expect(matches).toHaveLength(1);
				return matches[0]!;
			};

			const grammarInputs = readCsv('data/grammars.csv');
			const expectedGrammarSemantics = grammarInputs.map((row) => {
				const auto = row.resolution === 'auto';
				const declaration = auto
					? resolveDeclaration(row.repo_id, row.declaration_symbol, row.file)
					: undefined;
				return {
					logic_id: row.logic_id,
					repo_id: row.repo_id,
					label: row.label,
					symbol: row.symbol,
					declaration_symbol: auto ? row.declaration_symbol : null,
					kind: auto ? declaration!.kind : row.kind,
					file: auto ? declaration!.path : row.file,
					line: auto ? declaration!.line : Number(row.line),
					gist: row.gist,
					status: row.status || null,
					resolution: row.resolution
				};
			});
			const grammarSemanticKeys = [
				'logic_id',
				'repo_id',
				'label',
				'symbol',
				'declaration_symbol',
				'kind',
				'file',
				'line',
				'gist',
				'status',
				'resolution'
			];
			const actualGrammarSemantics = db
				.query(
					'SELECT logic_id, repo_id, label, symbol, declaration_symbol, kind, file, line, gist, status, resolution FROM grammars'
				)
				.all() as Record<string, unknown>[];
			expect(project(actualGrammarSemantics, grammarSemanticKeys)).toEqual(
				project(expectedGrammarSemantics, grammarSemanticKeys)
			);

			const grammarKeys = [
				'logic_id',
				'repo_id',
				'label',
				'symbol',
				'kind',
				'file',
				'line',
				'gist',
				'status'
			];
			const expectedGrammars = expectedGrammarSemantics.map((row) => ({
				logic_id: row.logic_id,
				repo_id: row.repo_id,
				label: row.label,
				symbol: row.symbol,
				kind: row.kind,
				file: row.file,
				line: row.line,
				gist: row.gist,
				status: row.status
			}));
			const actualGrammars = db
				.query(
					'SELECT logic_id, repo_id, label, symbol, kind, file, line, gist, status FROM grammars'
				)
				.all() as Record<string, unknown>[];
			expect(project(actualGrammars, grammarKeys)).toEqual(project(expectedGrammars, grammarKeys));

			const implementationInputs = readCsv('data/implementations.csv');
			const expectedImplementationSemantics = implementationInputs.map((row) => {
				const auto = row.resolution === 'auto';
				const declaration = auto
					? resolveDeclaration(row.repo_id, row.symbol, row.file)
					: undefined;
				return {
					logic_label: row.logic_label,
					repo_id: row.repo_id,
					symbol: auto ? row.symbol : null,
					file: auto ? declaration!.path : row.file,
					line: auto ? declaration!.line : Number(row.line),
					status: row.status,
					note: row.note || null,
					resolution: row.resolution
				};
			});
			const implementationSemanticKeys = [
				'logic_label',
				'repo_id',
				'symbol',
				'file',
				'line',
				'status',
				'note',
				'resolution'
			];
			const actualImplementationSemantics = db
				.query(
					'SELECT logic_label, repo_id, symbol, file, line, status, note, resolution FROM implementations'
				)
				.all() as Record<string, unknown>[];
			expect(project(actualImplementationSemantics, implementationSemanticKeys)).toEqual(
				project(expectedImplementationSemantics, implementationSemanticKeys)
			);

			const implementationKeys = ['logic_label', 'repo_id', 'file', 'line', 'status', 'note'];
			const expectedImplementations = expectedImplementationSemantics.map((row) => ({
				logic_label: row.logic_label,
				repo_id: row.repo_id,
				file: row.file,
				line: row.line,
				status: row.status,
				note: row.note
			}));
			const actualImplementations = db
				.query('SELECT logic_label, repo_id, file, line, status, note FROM implementations')
				.all() as Record<string, unknown>[];
			expect(project(actualImplementations, implementationKeys)).toEqual(
				project(expectedImplementations, implementationKeys)
			);
		} finally {
			db.close();
		}
	});
});
