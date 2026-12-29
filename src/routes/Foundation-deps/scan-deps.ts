import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, relative, resolve } from 'node:path';
import type { DepEdge, DepNode, DepsSnapshot, GroupId } from './types.ts';

const TARGET_DIR =
	'/home/srghma/projects/lean-projects-that-can-have-linear-logics/Foundation/Foundation/Propositional';
const MODULE_PREFIX = 'Foundation.Propositional.';
const OUT_FILE = resolve(import.meta.dir, 'deps-data.json');

const toPosix = (p: string): string => p.split('\\').join('/');

const FILE_SUMMARIES: Readonly<Record<string, string>> = {
	'Formula/Basic.lean': 'Standard Formula α AST, Letterless, subformulas, subst, Encodable',
	'Formula/NNFormula.lean': 'Negation normal form NNFormula α, neg, complexity, Theory',
	'Boolean/Basic.lean': 'Tarski.Valuation (α → Prop), Formula.val, IsTautology',
	'Boolean/NNFormula.lean': 'Boolean valuation val : NNFormula α →ˡᶜ F for NNF',
	'Boolean/Tait.lean': 'Tait-style consistentTheory linking Boolean NNF & LK',
	'Heyting/Semantics.lean': 'Heyting.Model α, hVal, Lindenbaum model for Int logics',
	'Entailment/Minimal.lean': 'Minimal axioms (MP, K/S, And/Or), FiniteContext, Context',
	'Entailment/Int.lean': 'Adds HasAxiomEFQ (ex falso quodlibet) on top of Minimal',
	'Entailment/Cl.lean': 'Adds DNE, LEM, Peirce, ElimContra on top of Int',
	'Logic/Basic.lean': 'Logic α structure, IsTrivial, ExtensionOf',
	'Hilbert/Basic.lean': 'Hilbert α axiomatic system, Hilbert.Proof, Subst, logic',
	'LK/Basic.lean': 'One-sided Gentzen LK.Sequent, LK.Derivation, eta, traversal',
	'Dialectica/Basic.lean': 'Dialectica game: Player, Witness, Counter, Realizable, Valid'
};

const classifyGroup = (relPath: string): GroupId => {
	if (relPath.startsWith('Formula/')) return 'syntax';
	if (relPath === 'Boolean/Basic.lean' || relPath === 'Boolean/NNFormula.lean') return 'semantics';
	if (relPath === 'Heyting/Semantics.lean') return 'semantics';
	if (relPath.startsWith('Entailment/')) return 'entailment';
	if (relPath === 'Logic/Basic.lean') return 'logic';
	if (
		relPath === 'Boolean/Tait.lean' ||
		relPath === 'Hilbert/Basic.lean' ||
		relPath === 'LK/Basic.lean'
	) {
		return 'calculus';
	}
	if (relPath.startsWith('Dialectica/')) return 'interpretation';

	throw new Error(
		`Unknown group for file: "${relPath}". Add a rule in src/routes/Foundation-Propositional-deps/scan-deps.ts.`
	);
};

const walkLean = (dir: string): string[] =>
	readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const full = resolve(dir, entry.name);
		if (entry.isDirectory()) return walkLean(full);
		if (!entry.isFile() || extname(entry.name) !== '.lean') return [];
		return [toPosix(relative(TARGET_DIR, full))];
	});

const extractLeanImports = (source: string): string[] => {
	const re = /(?:^|\n)\s*(?:public\s+)?import\s+([A-Za-z0-9_.]+)/g;
	return [...new Set([...source.matchAll(re)].map((m) => m[1]).filter(Boolean) as string[])];
};

const extractFallbackSummary = (source: string): string => {
	for (const raw of source.split('\n').slice(0, 12)) {
		const line = raw.trim();
		if (!line) continue;
		if (line.startsWith('/--')) {
			return line.replace(/^\/--\s*/, '').replace(/\s*-\/$/, '').trim();
		}
		if (line.startsWith('--')) return line.replace(/^--\s*/, '').trim();
		if (line.startsWith('module') || line.startsWith('public import') || line.startsWith('import ')) {
			continue;
		}
		break;
	}
	return '';
};

const resolveLeanImport = (
	fromFile: string,
	spec: string,
	fileSet: ReadonlySet<string>
): { internal?: string; external?: string } => {
	if (!spec.startsWith(MODULE_PREFIX)) {
		return { external: spec };
	}
	const candidate = `${spec.slice(MODULE_PREFIX.length).replaceAll('.', '/')}.lean`;
	if (!fileSet.has(candidate)) {
		throw new Error(
			`Unresolved internal import "${spec}" in "${fromFile}". Expected "${candidate}" inside ${TARGET_DIR}.`
		);
	}
	return { internal: candidate };
};

const buildSnapshot = (): DepsSnapshot => {
	const files = walkLean(TARGET_DIR).sort();
	const fileSet = new Set(files);

	const rawNodes = files.map((id) => {
		const content = readFileSync(resolve(TARGET_DIR, id), 'utf8');
		const lineCount = content.split('\n').length;
		const group = classifyGroup(id);
		const summary = FILE_SUMMARIES[id] ?? extractFallbackSummary(content);

		const internal = new Set<string>();
		const external = new Set<string>();

		for (const spec of extractLeanImports(content)) {
			const res = resolveLeanImport(id, spec, fileSet);
			if (res.internal && res.internal !== id) internal.add(res.internal);
			if (res.external) external.add(res.external);
		}

		return {
			id,
			group,
			lines: lineCount,
			summary,
			imports: [...internal].sort(),
			externalImports: [...external].sort()
		};
	});

	const importedByMap = new Map<string, Set<string>>(files.map((f) => [f, new Set<string>()]));
	const edges: DepEdge[] = [];

	for (const node of rawNodes) {
		for (const target of node.imports) {
			const bucket = importedByMap.get(target);
			if (!bucket) {
				throw new Error(`Invariant violated: missing target node "${target}"`);
			}
			bucket.add(node.id);
			edges.push({ from: node.id, to: target });
		}
	}

	const nodes: DepNode[] = rawNodes.map((n) => ({
		...n,
		importedBy: [...(importedByMap.get(n.id) ?? [])].sort()
	}));

	return {
		generatedAt: new Date().toISOString(),
		rootDir: toPosix(TARGET_DIR),
		nodes,
		edges
	};
};

const snapshot = buildSnapshot();
writeFileSync(OUT_FILE, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
console.log(
	`Wrote deps-data.json: ${snapshot.nodes.length} files, ${snapshot.edges.length} internal edges.`
);
