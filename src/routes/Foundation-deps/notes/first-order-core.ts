import type { FileNote } from './types';

export const FIRST_ORDER_CORE_NOTES: Readonly<Record<string, FileNote>> = {
	'FirstOrder/Kripke.lean': {
		idea: 'Barrel module re-exporting first-order Kripke semantics.',
		eli5: 'Shortcut file bundling all first-order Kripke world models.'
	},
	'FirstOrder/Kripke/Basic.lean': {
		idea: 'Core Kripke frame/model definitions for first-order languages.',
		eli5: 'A web of connected possible worlds, each with its own objects.'
	},
	'FirstOrder/Kripke/Classical.lean': {
		idea: 'Classical specialization of Kripke semantics.',
		eli5: 'Kripke worlds where truth is fixed and classical.'
	},
	'FirstOrder/Kripke/Intuitionistic.lean': {
		idea: 'Intuitionistic first-order Kripke models with monotonic domains and truth.',
		eli5: 'Once a fact becomes true in a world, it stays true in future worlds.'
	},
	'FirstOrder/LJ/Basic.lean': {
		idea: 'Intuitionistic sequent calculus LJ (at most one formula on the right).',
		eli5: 'Gentzen proofs forced to stay constructive by keeping one conclusion.'
	},
	'FirstOrder/LJ/GoedelGentzen.lean': {
		idea: 'Gödel-Gentzen negative translation embedding classical LK into intuitionistic LJ.',
		eli5: 'Shows constructive logic can simulate classical logic by adding double NOTs.'
	},
	'FirstOrder/LK/Basic.lean': {
		idea: 'One-sided first-order sequent calculus LK and derivation primitives.',
		eli5: 'The main proof-tree engine for first-order classical logic.'
	},
	'FirstOrder/LK/Completeness.lean': {
		idea: 'Gödel Completeness Theorem: every semantically valid sentence is LK-provable.',
		eli5: 'If something is true in every possible model, there really is a proof of it.'
	},
	'FirstOrder/LK/Completeness/CanonicalModel.lean': {
		idea: 'Constructs a Henkin-style canonical model from a maximal consistent set.',
		eli5: 'Builds a model straight out of a maximally opinionated consistent theory.'
	},
	'FirstOrder/LK/Completeness/CountableSublanguage.lean': {
		idea: 'Restricts proofs/languages to countable sublanguages for Henkin construction.',
		eli5: 'Shrinks the vocabulary so we can list everything one by one.'
	},
	'FirstOrder/LK/Completeness/CounterModel.lean': {
		idea: 'Extracts a falsifying countermodel from an unprovable sequent.',
		eli5: 'If no proof exists, builds a concrete world where the claim fails.'
	},
	'FirstOrder/LK/CutFree.lean': {
		idea: 'Properties and induction tools for cut-free LK derivations.',
		eli5: 'Proofs that never take detours through arbitrary helper lemmas.'
	},
	'FirstOrder/LK/Eq.lean': {
		idea: 'Equality axioms and Leibniz congruence rules inside first-order LK.',
		eli5: 'Teaches the proof system that equal things can be swapped everywhere.'
	},
	'FirstOrder/LK/FiniteModel.lean': {
		idea: 'Finite model helpers for LK soundness/counterexamples.',
		eli5: 'Checks proofs against small finite worlds.'
	},
	'FirstOrder/LK/ForcingInterpretation.lean': {
		idea: 'Forcing-style interpretation of LK proofs.',
		eli5: 'Reads a classical proof through a forcing/game lens.'
	},
	'FirstOrder/LK/Hauptsatz.lean': {
		idea: 'Gentzen’s Hauptsatz (Cut-Elimination Theorem) for first-order LK.',
		eli5: 'Any proof using shortcuts/lemmas can be flattened into a direct proof.'
	},
	'FirstOrder/LK/Interpretation.lean': {
		idea: 'Syntactic interpretations between first-order theories in LK.',
		eli5: 'Translates theorems of one theory into theorems of another.'
	},
	'FirstOrder/LK/Simplified.lean': {
		idea: 'Simplified LK proof representation with fewer structural rules.',
		eli5: 'A streamlined version of LK that is easier to analyze by induction.'
	},
	'FirstOrder/LK/Soundness.lean': {
		idea: 'Soundness Theorem: every LK-provable sentence holds in every Tarski model.',
		eli5: 'Guarantees the proof rules never prove a lie.'
	},
	'FirstOrder/Syntax.lean': {
		idea: 'Barrel module re-exporting first-order classical and intuitionistic syntax.',
		eli5: 'Shortcut file bundling all first-order formula syntax.'
	},
	'FirstOrder/Syntax/Classical/BinderNotation.lean': {
		idea: 'Readable binder notations (∀ x, ∃ x, bounded quantifiers) for formulas.',
		eli5: 'Nice shorthand so formulas read like normal math.'
	},
	'FirstOrder/Syntax/Classical/Bounding.lean': {
		idea: 'Bounded quantifiers (∀ x < t, ∃ x < t) and bounding operations.',
		eli5: 'Loops with a built-in upper limit instead of searching forever.'
	},
	'FirstOrder/Syntax/Classical/BoundingHierarchy.lean': {
		idea: 'Syntactic Δ₀ / Σₙ / Πₙ quantifier alternation hierarchy.',
		eli5: 'Counts how many times ∀ and ∃ flip back and forth in a formula.'
	},
	'FirstOrder/Syntax/Classical/Coding.lean': {
		idea: 'Gödel-style encoding/decoding of first-order terms and formulas as numbers.',
		eli5: 'Gives every formula a unique ID number.'
	},
	'FirstOrder/Syntax/Classical/Eq.lean': {
		idea: 'Built-in equality symbol and equality axioms for first-order languages.',
		eli5: 'Adds the "=" relation with reflexivity and substitution.'
	},
	'FirstOrder/Syntax/Classical/Formula.lean': {
		idea: 'Core classical first-order formula AST in negation normal form.',
		eli5: 'The main tree structure for ∀/∃ sentences in Foundation.'
	},
	'FirstOrder/Syntax/Classical/Operator.lean': {
		idea: 'Reusable formula operators and macros (→, ↔, n-ary ops).',
		eli5: 'Convenience builders for writing complex formulas cleanly.'
	},
	'FirstOrder/Syntax/Classical/Padding.lean': {
		idea: 'Formula padding utilities for adjusting syntactic size/shape.',
		eli5: 'Adds harmless extra wrapping when a proof needs a bigger formula.'
	},
	'FirstOrder/Syntax/Classical/Polarity.lean': {
		idea: 'Tracks positive/negative occurrences of subformulas.',
		eli5: 'Counts whether a subformula sits behind an even or odd number of NOTs.'
	},
	'FirstOrder/Syntax/Classical/PrimrecCoding.lean': {
		idea: 'Primitive-recursive proofs that formula coding operations are computable.',
		eli5: 'Proves a super simple machine can pack/unpack formula ID numbers.'
	},
	'FirstOrder/Syntax/Classical/Rew.lean': {
		idea: 'Rewriting, substitution, and language maps for classical formulas.',
		eli5: 'Safe variable substitution and renaming for first-order formulas.'
	},
	'FirstOrder/Syntax/Intuitionistic/Formula.lean': {
		idea: 'Intuitionistic first-order formula AST keeping implication and ⊥ primitive.',
		eli5: 'Constructive formulas where NOT and IF cannot be collapsed via De Morgan.'
	},
	'FirstOrder/Syntax/Intuitionistic/Rew.lean': {
		idea: 'Substitution and rewriting helpers for intuitionistic formulas.',
		eli5: 'Safe variable find-and-replace for constructive formulas.'
	},
	'FirstOrder/Tarski.lean': {
		idea: 'Barrel module re-exporting first-order Tarski model theory.',
		eli5: 'Shortcut file bundling all first-order truth/model tools.'
	},
	'FirstOrder/Tarski/AesopInit.lean': {
		idea: 'Initializes Aesop automation rule sets for Tarski semantics.',
		eli5: 'Configures a proof-search helper for model-truth lemmas.'
	},
	'FirstOrder/Tarski/Basic.lean': {
		idea: 'Tarski structures, term evaluation, formula satisfaction (⊧), and validity.',
		eli5: 'Defines what it means for a first-order sentence to be true in a math world.'
	},
	'FirstOrder/Tarski/Definability.lean': {
		idea: 'Sets and relations definable by first-order formulas inside a structure.',
		eli5: 'Asks which subsets you can describe with a single formula.'
	},
	'FirstOrder/Tarski/Elementary.lean': {
		idea: 'Elementary equivalence, embeddings, and substructures.',
		eli5: 'Two worlds that agree on every single first-order sentence.'
	},
	'FirstOrder/Tarski/Eq.lean': {
		idea: 'Tarski semantics specialized to languages with standard equality.',
		eli5: 'Makes the "=" symbol mean actual equality in the model.'
	},
	'FirstOrder/Tarski/HierarchicalDefinability/Absoluteness.lean': {
		idea: 'Upward/downward absoluteness of Δ₀, Σ₁, Π₁ formulas across extensions.',
		eli5: 'Facts simple enough that bigger worlds cannot change their truth.'
	},
	'FirstOrder/Tarski/HierarchicalDefinability/Basic.lean': {
		idea: 'Core definitions linking syntactic formula classes to definable sets.',
		eli5: 'Connects formula complexity to the sets those formulas can carve out.'
	},
	'FirstOrder/Tarski/HierarchicalDefinability/Hierarchy.lean': {
		idea: 'Closure properties of the Σₙ / Πₙ / Δₙ definability hierarchy.',
		eli5: 'How combining simple definable sets moves you up the complexity ladder.'
	},
	'FirstOrder/Tarski/Model.lean': {
		idea: 'Models of theories, satisfiability, and semantic consequence.',
		eli5: 'A world that makes every axiom of a theory come out true.'
	},
	'FirstOrder/Tarski/Monotone.lean': {
		idea: 'Monotonicity properties of positive/negative formulas under embeddings.',
		eli5: 'Positive facts stay true when you add more elements to a world.'
	},
	'FirstOrder/Tarski/Operator.lean': {
		idea: 'Semantic evaluation lemmas for derived formula operators.',
		eli5: 'Evaluates shorthand connectives like ↔ and ⋀ directly in models.'
	},
	'FirstOrder/Tarski/Skolemization.lean': {
		idea: 'Skolem functions eliminating existential quantifiers.',
		eli5: 'Replaces "there exists a y" with a helper function picking that y.'
	},
	'FirstOrder/Tarski/Ultraproduct.lean': {
		idea: 'Ultraproduct construction and Łoś’s Theorem.',
		eli5: 'Averages infinitely many models via a voting system (ultrafilter).'
	}
};
