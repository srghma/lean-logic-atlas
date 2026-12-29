import type { FileNote } from './types';

export const CORE_NOTES: Readonly<Record<string, FileNote>> = {
	'Logic/Calculus.lean': {
		idea: 'Abstract interface for proof calculi and sequent-style derivation systems.',
		eli5: 'A blueprint saying what counts as a valid step-by-step proof.'
	},
	'Logic/Decidability.lean': {
		idea: 'Abstract definitions of decidable, semi-decidable, and undecidable theories/logics.',
		eli5: 'Asks whether a computer could always answer yes/no for every statement.'
	},
	'Logic/Disjunctive.lean': {
		idea: 'Disjunction property interface: if ⊢ φ ∨ ψ then ⊢ φ or ⊢ ψ.',
		eli5: 'Says a logic can only prove "A or B" if it can actually prove A or prove B.'
	},
	'Logic/Embedding.lean': {
		idea: 'Structure-preserving embeddings and translations between logic systems.',
		eli5: 'A dictionary that faithfully moves proofs from one logic into another.'
	},
	'Logic/Entailment.lean': {
		idea: 'Abstract provability relation (⊢), consistency, and deductive closure typeclasses.',
		eli5: 'The generic "proves" symbol without caring how the proof is drawn.'
	},
	'Logic/ForcingRelation.lean': {
		idea: 'Abstract Kripke/Cohen-style forcing relation interface and basic laws.',
		eli5: 'Tracks what becomes true as you gain more information step by step.'
	},
	'Logic/LindenbaumAlgebra.lean': {
		idea: 'Quotient Lindenbaum-Tarski algebra built from provable equivalence.',
		eli5: 'Glues together formulas that mean the same thing to form an algebra.'
	},
	'Logic/LogicSymbol.lean': {
		idea: 'Typeclasses and notation for connectives (⋏, ⋎, 🡒, ∼, ⊥, ⊤, quantifiers).',
		eli5: 'Defines the shared math emojis every logic uses for AND, OR, NOT, IF.'
	},
	'Logic/Semantics.lean': {
		idea: 'Abstract models (⊧), validity, satisfiability, and Semantics.Tarski laws.',
		eli5: 'The generic "is true in this world" relation.'
	},
	'Syntax/Predicate/Language.lean': {
		idea: 'Generic predicate language specifying function and relation symbols with arities.',
		eli5: 'The vocabulary list of nouns, operations, and verbs a logic can talk about.'
	},
	'Syntax/Predicate/Quantifier.lean': {
		idea: 'Abstract quantifier symbols and helper classes for ∀ and ∃.',
		eli5: 'Gives every predicate logic the words "for all" and "there exists".'
	},
	'Syntax/Predicate/Relational.lean': {
		idea: 'Helper constructors for purely relational languages (no function symbols).',
		eli5: 'A stripped-down vocabulary with only yes/no relationships like < or ∈.'
	},
	'Syntax/Predicate/Rew.lean': {
		idea: 'Variable renaming, shifting, and substitution rewrites for terms and formulas.',
		eli5: 'Safe find-and-replace for variables without accidentally capturing them.'
	},
	'Syntax/Predicate/Term.lean': {
		idea: 'First-order terms built from bound/free variables and function symbols.',
		eli5: 'The math "nouns" like x, 0, or f(x, y) that denote objects.'
	}
};
