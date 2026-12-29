import type { GroupId, GroupMeta } from './types';

export const GROUPS: readonly GroupMeta[] = [
	{
		id: 'syntax',
		label: 'Syntax',
		color: '#2dd4bf',
		bg: 'rgba(45, 212, 191, 0.14)',
		border: 'rgba(45, 212, 191, 0.45)',
		question: 'What are the formulas?',
		description:
			'Languages, terms, quantifiers, ASTs (Formula, NNFormula), variable rewrites, polarity, padding, and connectives.',
		diff: 'Pure data shapes with zero truth or provability yet. Semantics and Calculus both build on top of Syntax.'
	},
	{
		id: 'semantics',
		label: 'Semantics',
		color: '#4ade80',
		bg: 'rgba(74, 222, 128, 0.14)',
		border: 'rgba(74, 222, 128, 0.45)',
		question: 'When is it true?',
		description:
			'Models and satisfaction (⊧): Tarski truth, Boolean/Heyting valuations, Kripke frames, bisimulation, ultraproducts, and Skolemization.',
		diff: 'Talks about truth in models (⊧), not step-by-step proofs (⊢). Completeness bridges Semantics and Calculus.'
	},
	{
		id: 'entailment',
		label: 'Entailment',
		color: '#a855f7',
		bg: 'rgba(168, 85, 247, 0.14)',
		border: 'rgba(168, 85, 247, 0.45)',
		question: 'Which laws govern ⊢?',
		description:
			'Abstract provability interfaces independent of concrete proof trees: Entailment, Minimal → Int → Cl axioms, and forcing relations.',
		diff: 'An interface/typeclass contract, not a concrete proof object. Hilbert, LK, and theories implement it.'
	},
	{
		id: 'logic',
		label: 'Logic',
		color: '#facc15',
		bg: 'rgba(250, 204, 21, 0.14)',
		border: 'rgba(250, 204, 21, 0.45)',
		question: 'What is a logic system?',
		description:
			'Logics as theorem sets and metaproperties: Logic α, Lindenbaum algebras, embeddings, disjunctive property, decidability, and modal systems (GL, Grz, S, D, A).',
		diff: 'Extensionally asks which formulas belong to a logic, while Calculus intensionally builds proof trees.'
	},
	{
		id: 'calculus',
		label: 'Calculus',
		color: '#f472b6',
		bg: 'rgba(244, 114, 182, 0.14)',
		border: 'rgba(244, 114, 182, 0.45)',
		question: 'How are proofs built?',
		description:
			'Concrete derivation systems: Hilbert axioms+MP, Gentzen LK/LJ sequent calculi, Tait systems, and proof traces.',
		diff: 'Gives actual inductive proof trees you can inspect, measure, transform, or eliminate cuts from.'
	},
	{
		id: 'interpretation',
		label: 'Interpretation',
		color: '#fb923c',
		bg: 'rgba(251, 146, 60, 0.14)',
		border: 'rgba(251, 146, 60, 0.45)',
		question: 'How do systems translate?',
		description:
			'Translations and non-standard readings: Dialectica games, Gödel-Gentzen double negation, forcing interpretations, boxdot, and Solovay sentences.',
		diff: 'Maps formulas of one logic/theory into another (or into games), rather than evaluating truth directly in a model.'
	},
	{
		id: 'theories',
		label: 'Theories',
		color: '#38bdf8',
		bg: 'rgba(56, 189, 248, 0.14)',
		border: 'rgba(56, 189, 248, 0.45)',
		question: 'Which math is formalized?',
		description:
			'Concrete axiomatic theories of mathematics: Arithmetic (Q, R, R0, EA, IOpen, IΔ, IΣ₁, PA, TA), SetTheory (BST, Z, ZF), and SecondOrder (ACA₀, Z₂).',
		diff: 'Specifies axioms for numbers or sets (what math objects exist), distinct from the underlying logic framework.'
	},
	{
		id: 'coding',
		label: 'Coding',
		color: '#818cf8',
		bg: 'rgba(129, 140, 248, 0.14)',
		border: 'rgba(129, 140, 248, 0.45)',
		question: 'How does math talk about itself?',
		description:
			'Arithmetization of syntax & proofs: Gödel numbering, HFS (hereditarily finite sets), Bootstrapping, PartialTruth, PrimrecCoding, and CodedKripkeModel.',
		diff: 'Engineering infrastructure that turns formulas/proofs/models into numbers so arithmetic can reason about its own provability.'
	},
	{
		id: 'metatheorems',
		label: 'Metatheorems',
		color: '#fb7185',
		bg: 'rgba(251, 113, 133, 0.14)',
		border: 'rgba(251, 113, 133, 0.45)',
		question: 'What are the big results?',
		description:
			'Limitative, structural, and classification theorems: Completeness, Soundness, Hauptsatz, Gödel I & II, Löb, Tarski, Church, Rosser, CIP, Fixedpoint, Löwenheim-Skolem.',
		diff: 'The payoff theorems proven *about* logics, calculi, and theories — usually sitting near the top of the import graph.'
	}
] as const;

export const GROUP_BY_ID: Readonly<Record<GroupId, GroupMeta>> = Object.fromEntries(
	GROUPS.map((g) => [g.id, g])
) as Record<GroupId, GroupMeta>;

export const classifyGroup = (relPath: string): GroupId => {
	// Major metatheorems & limitative/classification results
	if (
		relPath.startsWith('FirstOrder/Incompleteness/') ||
		relPath.startsWith('ProvabilityLogic/Classification/') ||
		relPath.endsWith('LK/Completeness.lean') ||
		relPath.includes('LK/Completeness/') ||
		relPath.endsWith('LK/Soundness.lean') ||
		relPath.endsWith('LK/Hauptsatz.lean') ||
		relPath.endsWith('LK/CutFree.lean') ||
		relPath.endsWith('LK/FiniteModel.lean') ||
		relPath.endsWith('SetTheory/LoewenheimSkolem.lean') ||
		relPath.endsWith('SetTheory/Rayo.lean') ||
		relPath.endsWith('R0/Cobham.lean') ||
		relPath.endsWith('R0/Independence.lean') ||
		relPath.endsWith('R0/Representation.lean') ||
		relPath.endsWith('R0/Undecidability.lean') ||
		relPath.endsWith('/CIP.lean') ||
		relPath.endsWith('/NotCIP.lean') ||
		relPath.endsWith('/Fixedpoint.lean') ||
		relPath.endsWith('/Uniform.lean') ||
		relPath.endsWith('/FiniteLocalReflection.lean') ||
		relPath.endsWith('/Maehara.lean') ||
		relPath.endsWith('GL/Letterless.lean')
	) {
		return 'metatheorems';
	}

	// Arithmetization / coding / bootstrapping / HFS
	if (
		relPath.startsWith('FirstOrder/Arithmetic/Bootstrapping/') ||
		relPath.startsWith('FirstOrder/Arithmetic/HFS/') ||
		relPath.endsWith('FirstOrder/Arithmetic/HFS.lean') ||
		relPath.endsWith('/Coding.lean') ||
		relPath.endsWith('/PrimrecCoding.lean') ||
		relPath.endsWith('/CodedKripkeModel.lean')
	) {
		return 'coding';
	}

	// Interpretations & translations
	if (
		relPath.includes('/Dialectica/') ||
		relPath.endsWith('GoedelGentzen.lean') ||
		relPath.endsWith('ForcingInterpretation.lean') ||
		relPath.endsWith('Interpretation.lean') ||
		relPath.endsWith('Interpret.lean') ||
		relPath.endsWith('StrongInterpret.lean') ||
		relPath.endsWith('SolovaySentences.lean') ||
		relPath.endsWith('Boxdot.lean')
	) {
		return 'interpretation';
	}

	// Concrete proof calculi
	if (
		relPath === 'Logic/Calculus.lean' ||
		relPath.includes('/Hilbert/') ||
		relPath.includes('/LK/') ||
		relPath.includes('/LJ/') ||
		relPath.includes('/Gentzen/') ||
		relPath.endsWith('Boolean/Tait.lean') ||
		relPath.endsWith('/Sequent.lean') ||
		relPath.endsWith('/Trace.lean')
	) {
		return 'calculus';
	}

	// Semantics & model theory
	if (
		relPath === 'Logic/Semantics.lean' ||
		relPath.includes('/Tarski/') ||
		relPath.endsWith('FirstOrder/Tarski.lean') ||
		relPath.endsWith('SecondOrder/Tarski/Basic.lean') ||
		relPath.includes('/Kripke/') ||
		relPath.endsWith('FirstOrder/Kripke.lean') ||
		relPath.includes('/Heyting/') ||
		relPath === 'Propositional/Boolean/Basic.lean' ||
		relPath === 'Propositional/Boolean/NNFormula.lean'
	) {
		return 'semantics';
	}

	// Abstract entailment
	if (
		relPath === 'Logic/Entailment.lean' ||
		relPath === 'Logic/ForcingRelation.lean' ||
		relPath.includes('/Entailment/')
	) {
		return 'entailment';
	}

	// Syntax & ASTs
	if (
		relPath === 'Logic/LogicSymbol.lean' ||
		relPath.startsWith('Syntax/') ||
		relPath.includes('/Syntax/') ||
		relPath.includes('/Formula/') ||
		relPath.endsWith('FirstOrder/Syntax.lean') ||
		relPath.endsWith('ProvabilityLogic/Formula.lean') ||
		relPath.endsWith('ProvabilityLogic/Letterless.lean')
	) {
		return 'syntax';
	}

	// Concrete mathematical theories
	if (
		relPath.startsWith('FirstOrder/Arithmetic/') ||
		relPath.startsWith('FirstOrder/SetTheory/') ||
		relPath.startsWith('SecondOrder/Arithmetic/') ||
		relPath.endsWith('ProvabilityLogic/GL/Arithmetic.lean') ||
		relPath.endsWith('ProvabilityLogic/GLPlusBoxBot/Arithmetic.lean') ||
		relPath.endsWith('ProvabilityLogic/Grz/Arithmetic.lean') ||
		relPath.endsWith('ProvabilityLogic/S/Arithmetic.lean')
	) {
		return 'theories';
	}

	// Abstract logic systems & metaproperties
	if (
		relPath.startsWith('Logic/') ||
		relPath.includes('/Logic/') ||
		relPath.startsWith('ProvabilityLogic/')
	) {
		return 'logic';
	}

	throw new Error(
		`Unclassified logic file: "${relPath}". Add a rule in src/routes/Foundation-deps/groups.ts.`
	);
};
