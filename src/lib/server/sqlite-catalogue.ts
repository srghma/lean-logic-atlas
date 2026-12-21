import type { Database } from './sqlite-database';
import type {
	Citation,
	EvidenceRef,
	Implementation,
	LogicZooPayload,
	RelationStatus
} from '../data/types';
import { buildZooPayloadFromCatalog } from '../utils/zoo-payload';
import {
	relationMapKey,
	toBuilderCatalog,
	type NaturalCatalog,
	type NaturalNode,
	type NaturalRelation
} from '../utils/catalogue-natural';

export function readSqliteExport(db: Database): {
	catalog: NaturalCatalog;
	zoo: LogicZooPayload;
} {
	const rows = (sql: string): DbRow[] => db.query(sql).all() as DbRow[];

	type DbRow = Record<string, string | number | null>;
	type RelationCitations = { reference?: Citation; strictness?: Citation };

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

	function enumText<T extends string>(row: DbRow, key: string): T {
		return text(row, key) as T;
	}

	function optionalEnum<T extends string>(row: DbRow, key: string): T | undefined {
		return optionalText(row, key) as T | undefined;
	}

	function natural(row: DbRow, key: string): number {
		const value = row[key];
		if (typeof value !== 'number') throw new Error(`Expected number ${key}`);
		return value;
	}

	function optionalBoolean(row: DbRow, key: string): boolean | undefined {
		const value = row[key];
		if (value === null) return undefined;
		if (typeof value !== 'number' || (value !== 0 && value !== 1)) {
			throw new Error(`Expected nullable boolean ${key}`);
		}
		return value === 1;
	}

	function optionalApplicable(
		row: DbRow,
		prefix: 'g1' | 'g2'
	): boolean | 'literature-only' | 'unverified' | undefined {
		const applicable = row[`${prefix}_applicable`];
		const status = optionalText(row, `${prefix}_status`);
		if (applicable === null && status === undefined) return undefined;
		if (typeof applicable === 'number' && (applicable === 0 || applicable === 1)) {
			if (status !== 'lean-verified') throw new Error(`Invalid ${prefix} applicability status`);
			return applicable === 1;
		}
		if (applicable === null && (status === 'literature-only' || status === 'unverified')) {
			return status;
		}
		throw new Error(`Invalid ${prefix} applicability values`);
	}

	function formatCitation(citation: Citation): string {
		return `${citation.author}, ${citation.work} (${citation.year})`;
	}

	function rowRelationKey(row: DbRow, prefix = 'relation_'): string {
		return relationMapKey(
			text(row, `${prefix}kind`),
			text(row, `${prefix}from_label`),
			text(row, `${prefix}to_label`)
		);
	}

	const implementationsByLogic = new Map<string, Implementation[]>();
	for (const row of rows(
		'SELECT * FROM implementations ORDER BY logic_label, repo_id, file, line'
	)) {
		const logicLabel = text(row, 'logic_label');
		const note = optionalText(row, 'note');
		const implementation: Implementation = {
			repo: enumText<Implementation['repo']>(row, 'repo_id'),
			file: text(row, 'file'),
			line: natural(row, 'line'),
			status: enumText<Implementation['status']>(row, 'status'),
			...(note === undefined ? {} : { note })
		};
		implementationsByLogic.set(logicLabel, [
			...(implementationsByLogic.get(logicLabel) ?? []),
			implementation
		]);
	}

	const nodes: NaturalNode[] = rows(`
	SELECT l.*, c.cluster_id
	FROM logics AS l
	JOIN categories AS c ON c.id = l.family_id
	ORDER BY l.label
`).map((row) => {
		const label = text(row, 'label');
		const essentiallyUndecidable = optionalBoolean(row, 'essentially_undecidable');
		const noLeanImplementation = optionalBoolean(row, 'no_lean_implementation');
		const notes = optionalText(row, 'notes');
		const g1Applicable = optionalApplicable(row, 'g1');
		const g2Applicable = optionalApplicable(row, 'g2');
		return {
			label,
			subtitle: text(row, 'subtitle'),
			kind: enumText<NaturalNode['kind']>(row, 'kind'),
			language: enumText<NaturalNode['language']>(row, 'language'),
			family: enumText<NaturalNode['family']>(row, 'family_id'),
			cluster: enumText<NaturalNode['cluster']>(row, 'cluster_id'),
			implementations: implementationsByLogic.get(label) ?? [],
			...(essentiallyUndecidable === undefined ? {} : { essentiallyUndecidable }),
			...(g1Applicable === undefined ? {} : { g1Applicable }),
			...(g2Applicable === undefined ? {} : { g2Applicable }),
			...(noLeanImplementation === undefined ? {} : { noLeanImplementation }),
			...(notes === undefined ? {} : { notes })
		};
	});

	const evidenceByRelation = new Map<string, EvidenceRef[]>();
	for (const row of rows(
		`SELECT * FROM evidence
	 ORDER BY relation_kind, relation_from_label, relation_to_label,
	          repo_id, file, line, definition_only`
	)) {
		const key = rowRelationKey(row);
		const definitionOnly = optionalBoolean(row, 'definition_only');
		const evidence: EvidenceRef = {
			repo: enumText<EvidenceRef['repo']>(row, 'repo_id'),
			file: text(row, 'file'),
			line: natural(row, 'line'),
			...(definitionOnly === undefined ? {} : { definitionOnly })
		};
		evidenceByRelation.set(key, [...(evidenceByRelation.get(key) ?? []), evidence]);
	}

	const worksById = new Map<number, Citation>();
	for (const row of rows('SELECT * FROM works ORDER BY id')) {
		worksById.set(natural(row, 'id'), {
			author: text(row, 'author'),
			work: text(row, 'work'),
			year: natural(row, 'year')
		});
	}

	const citationsByRelation = new Map<string, RelationCitations>();
	for (const row of rows(
		`SELECT rc.relation_kind, rc.relation_from_label, rc.relation_to_label,
	        rc.role, w.author, w.work, w.year
	 FROM relation_citations AS rc JOIN works AS w ON w.id = rc.work_id
	 ORDER BY rc.relation_kind, rc.relation_from_label, rc.relation_to_label, rc.role`
	)) {
		const key = rowRelationKey(row);
		const citation: Citation = {
			author: text(row, 'author'),
			work: text(row, 'work'),
			year: natural(row, 'year')
		};
		const current = citationsByRelation.get(key) ?? {};
		if (text(row, 'role') === 'reference') current.reference = citation;
		else current.strictness = citation;
		citationsByRelation.set(key, current);
	}

	const referenceByRelation = new Map<string, string>();
	for (const row of rows(
		`SELECT p.relation_kind, p.relation_from_label, p.relation_to_label,
	        p.work_id, p.text, w.author, w.work, w.year
	 FROM relation_reference_parts AS p LEFT JOIN works AS w ON w.id = p.work_id
	 ORDER BY p.relation_kind, p.relation_from_label, p.relation_to_label, p.position`
	)) {
		const key = rowRelationKey(row);
		let part: string;
		if (row.work_id === null) {
			part = text(row, 'text');
		} else {
			const citation = worksById.get(natural(row, 'work_id'));
			if (!citation) throw new Error(`Missing work ${String(row.work_id)}`);
			part = formatCitation(citation);
		}
		referenceByRelation.set(key, (referenceByRelation.get(key) ?? '') + part);
	}

	const relations: NaturalRelation[] = rows(
		'SELECT * FROM relations ORDER BY kind, from_label, to_label'
	).map((row) => {
		const kind = enumText<NaturalRelation['kind']>(row, 'kind');
		const fromLabel = text(row, 'from_label');
		const toLabel = text(row, 'to_label');
		const key = relationMapKey(kind, fromLabel, toLabel);
		const citations = citationsByRelation.get(key) ?? {};
		const base = {
			kind,
			from_label: fromLabel,
			to_label: toLabel,
			evidence: evidenceByRelation.get(key) ?? [],
			status: enumText<RelationStatus>(row, 'status'),
			note: text(row, 'note'),
			reference: referenceByRelation.get(key) ?? '',
			...(citations.reference === undefined ? {} : { citation: citations.reference })
		};
		if (kind === 'weaker-than') {
			const strictStatus = optionalEnum<RelationStatus>(row, 'strict_status');
			return {
				...base,
				...(row.strict === 1 ? { strict: true } : {}),
				...(strictStatus === undefined ? {} : { strictStatus }),
				...(citations.strictness === undefined ? {} : { strictCitation: citations.strictness })
			};
		}
		return base;
	});

	const catalog: NaturalCatalog = { schemaVersion: 1, nodes, relations };
	const zoo = buildZooPayloadFromCatalog(toBuilderCatalog(catalog));
	return { catalog, zoo };
}
