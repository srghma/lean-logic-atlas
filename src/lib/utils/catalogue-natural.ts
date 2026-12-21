import type {
	CatalogNode,
	CatalogRelation,
	Citation,
	EvidenceRef,
	LogicCatalog,
	RelationStatus
} from '../data/types';

export type NaturalNode = Omit<CatalogNode, 'id'>;

export type NaturalRelation = {
	kind: CatalogRelation['kind'];
	from_label: string;
	to_label: string;
	evidence: EvidenceRef[];
	status: RelationStatus;
	note: string;
	reference: string;
	citation?: Citation;
	strict?: boolean;
	strictStatus?: RelationStatus;
	strictCitation?: Citation;
};

export type NaturalCatalog = {
	schemaVersion: number;
	nodes: NaturalNode[];
	relations: NaturalRelation[];
};

export function relationMapKey(kind: string, fromLabel: string, toLabel: string): string {
	return JSON.stringify([kind, fromLabel, toLabel]);
}

/** Adapt only at the UI export boundary; the database stores natural keys only. */
export function toBuilderCatalog(catalog: NaturalCatalog): LogicCatalog {
	return {
		schemaVersion: catalog.schemaVersion,
		nodes: catalog.nodes.map((node) => ({ ...node, id: node.label })),
		relations: catalog.relations.map((relation) => {
			const common = {
				id: relationMapKey(relation.kind, relation.from_label, relation.to_label),
				kind: relation.kind,
				evidence: relation.evidence,
				status: relation.status,
				note: relation.note,
				reference: relation.reference,
				...(relation.citation === undefined ? {} : { citation: relation.citation })
			};
			if (relation.kind === 'weaker-than') {
				return {
					...common,
					weaker: relation.from_label,
					stronger: relation.to_label,
					...(relation.strict === undefined ? {} : { strict: relation.strict }),
					...(relation.strictStatus === undefined ? {} : { strictStatus: relation.strictStatus }),
					...(relation.strictCitation === undefined
						? {}
						: { strictCitation: relation.strictCitation })
				} as CatalogRelation;
			}
			return {
				...common,
				from: relation.from_label,
				to: relation.to_label
			} as CatalogRelation;
		})
	};
}
