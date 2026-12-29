import type { FileNote } from './types';

export const PROPOSITIONAL_NOTES: Readonly<Record<string, FileNote>> = {
	'Propositional/Boolean/Basic.lean': {
		idea: 'Classical Tarski valuation semantics (α → Prop), Formula.val, and IsTautology.',
		eli5: 'Standard truth tables: plug in true/false for letters and compute the answer.'
	},
	'Propositional/Boolean/NNFormula.lean': {
		idea: 'Boolean algebra valuation homomorphisms for negation normal form formulas.',
		eli5: 'Truth tables specialized for formulas where NOT only touches atoms.'
	},
	'Propositional/Boolean/Tait.lean': {
		idea: 'Tait-style consistentTheory bridging Boolean NNF semantics and LK provability.',
		eli5: 'Connects "always true by truth table" with "provable in LK".'
	},
	'Propositional/Dialectica/Basic.lean': {
		idea: 'Gödel Dialectica game semantics: Player, Witness, Counter, Realizable, Valid.',
		eli5: 'Turns a formula into a game between a prover and a challenger.'
	},
	'Propositional/Entailment/Cl.lean': {
		idea: 'Classical entailment axioms (DNE, LEM, Peirce, ElimContra) extending Int.',
		eli5: 'Adds "either P or not-P" and "not-not-P means P" to intuitionistic logic.'
	},
	'Propositional/Entailment/Int.lean': {
		idea: 'Intuitionistic entailment adding HasAxiomEFQ (ex falso quodlibet) to Minimal.',
		eli5: 'Adds the rule "from false, you can prove anything".'
	},
	'Propositional/Entailment/Minimal.lean': {
		idea: 'Minimal logic axioms (MP, K/S, And/Or), FiniteContext, and Context.',
		eli5: 'The bare-minimum rules for implication, AND, and OR before even fixing false.'
	},
	'Propositional/Formula/Basic.lean': {
		idea: 'Standard Formula α AST (atom, ⊥, ⋏, ⋎, 🡒), Letterless, subformulas, subst, Encodable.',
		eli5: 'The tree shape of normal yes/no logic sentences.'
	},
	'Propositional/Formula/NNFormula.lean': {
		idea: 'Negation normal form NNFormula α AST with involutionary negation and Theory.',
		eli5: 'Logic sentences rewritten so NOT is pushed all the way down to basic letters.'
	},
	'Propositional/Heyting/Semantics.lean': {
		idea: 'Heyting algebra models, hVal, and Lindenbaum model for intuitionistic logics.',
		eli5: 'Truth values form a richer lattice instead of just true/false.'
	},
	'Propositional/Hilbert/Basic.lean': {
		idea: 'Hilbert axiomatic system (schema + Modus Ponens), Hilbert.Proof, and Subst.',
		eli5: 'Proving things strictly by starting from axiom lists and using IF-elimination.'
	},
	'Propositional/LK/Basic.lean': {
		idea: 'One-sided Gentzen LK sequent calculus on NNFormula, height, eta, traversal.',
		eli5: 'A symmetric proof game on a bag of formulas trying to cancel pairs.'
	},
	'Propositional/Logic/Basic.lean': {
		idea: 'Logic α as a deductively closed formula set, IsTrivial, and ExtensionOf.',
		eli5: 'Defines a logic simply as the collection of everything it considers a theorem.'
	}
};
