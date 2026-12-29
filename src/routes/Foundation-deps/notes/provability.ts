import type { FileNote } from './types';

export const PROVABILITY_NOTES: Readonly<Record<string, FileNote>> = {
	'ProvabilityLogic/A/Basic.lean': {
		idea: 'Provability logic A definitions and axioms.',
		eli5: 'A modal logic variant capturing a specific flavor of provability.'
	},
	'ProvabilityLogic/A/Gentzen/Basic.lean': {
		idea: 'Gentzen sequent calculus for provability logic A.',
		eli5: 'Step-by-step sequent proof rules for logic A.'
	},
	'ProvabilityLogic/A/Gentzen/Kripke.lean': {
		idea: 'Kripke soundness/completeness for Gentzen calculus of A.',
		eli5: 'Links sequent proofs of A to possible-world frames.'
	},
	'ProvabilityLogic/Arithmetic/CodedKripkeModel.lean': {
		idea: 'Formalizes finite Kripke models as coded objects inside arithmetic.',
		eli5: 'Encodes a whole diagram of possible worlds as a number inside PA.'
	},
	'ProvabilityLogic/Arithmetic/Interpret.lean': {
		idea: 'Arithmetical realizations mapping modal □ to Provability_T.',
		eli5: 'Translates modal box □ into "PA can prove...".'
	},
	'ProvabilityLogic/Arithmetic/ModifiedSolovaySentences.lean': {
		idea: 'Modified Solovay sentences for completeness of extensions like S/GL.',
		eli5: 'Tweaked self-referential sentences simulating a world-jumping game in PA.'
	},
	'ProvabilityLogic/Arithmetic/SolovaySentences.lean': {
		idea: 'Solovay’s self-referential sentences embedding Kripke frames into PA.',
		eli5: 'Forces PA itself to mimic a finite Kripke frame via diagonalization.'
	},
	'ProvabilityLogic/Arithmetic/StrongInterpret.lean': {
		idea: 'Strong arithmetical interpretation preserving extra structure.',
		eli5: 'A tighter translation from modal logic into arithmetic provability.'
	},
	'ProvabilityLogic/Arithmetic/UniformSolovaySentences.lean': {
		idea: 'Uniform Solovay sentences working simultaneously for all formulas.',
		eli5: 'One master Solovay construction covering every modal formula at once.'
	},
	'ProvabilityLogic/Classification/AD.lean': {
		idea: 'Classification theorems for the A–D family of provability logics.',
		eli5: 'Maps out when a theory’s provability logic equals A or D.'
	},
	'ProvabilityLogic/Classification/DS.lean': {
		idea: 'Classification theorems between logics D and S.',
		eli5: 'Pinpoints the exact boundary between provability logics D and S.'
	},
	'ProvabilityLogic/Classification/General.lean': {
		idea: 'General classification framework for provability logics of theories.',
		eli5: 'Big map categorizing which modal logic matches which math theory.'
	},
	'ProvabilityLogic/Classification/Letterless.lean': {
		idea: 'Classification using the letterless (variable-free) fragment.',
		eli5: 'Sorts provability logics just by looking at pure □/⊥ sentences.'
	},
	'ProvabilityLogic/Classification/Truth.lean': {
		idea: 'Classification of truth provability logics (what holds in ℕ).',
		eli5: 'Classifies modal laws that are actually true about PA in ℕ.'
	},
	'ProvabilityLogic/D/Basic.lean': {
		idea: 'Provability logic D definitions and axioms.',
		eli5: 'Modal logic matching provability with seriality-like constraints.'
	},
	'ProvabilityLogic/D/Gentzen/Basic.lean': {
		idea: 'Gentzen sequent calculus for logic D.',
		eli5: 'Sequent proof rules for provability logic D.'
	},
	'ProvabilityLogic/D/Gentzen/Kripke.lean': {
		idea: 'Kripke semantics bridge for Gentzen calculus of D.',
		eli5: 'Matches proofs in D with finite Kripke frames.'
	},
	'ProvabilityLogic/D/NotCIP.lean': {
		idea: 'Proof that logic D fails the Craig Interpolation Property.',
		eli5: 'Exhibits a proof in D with no simple "middle bridge" formula.'
	},
	'ProvabilityLogic/Example.lean': {
		idea: 'Worked examples of provability logic derivations and models.',
		eli5: 'Sample modal formulas illustrating how □ behaves.'
	},
	'ProvabilityLogic/Formula.lean': {
		idea: 'Propositional modal formula AST with box □.',
		eli5: 'Normal propositional logic plus one new operator □ ("is provable").'
	},
	'ProvabilityLogic/GL/Arithmetic.lean': {
		idea: 'Solovay’s Arithmetical Completeness Theorem for GL.',
		eli5: 'Proves GL captures EXACTLY the modal laws of PA provability.'
	},
	'ProvabilityLogic/GL/Basic.lean': {
		idea: 'Gödel-Löb provability logic GL (K + Löb axiom □(□φ→φ)→□φ).',
		eli5: 'The star modal logic of mathematical provability.'
	},
	'ProvabilityLogic/GL/CIP.lean': {
		idea: 'Craig Interpolation Property for GL.',
		eli5: 'Whenever GL proves A → C, there is a bridge B using only shared letters.'
	},
	'ProvabilityLogic/GL/FiniteLocalReflection.lean': {
		idea: 'Finite local reflection connections in GL.',
		eli5: 'Relates GL theorems to finite trust-my-proofs axioms.'
	},
	'ProvabilityLogic/GL/Fixedpoint.lean': {
		idea: 'De Jongh-Sambin Fixed-Point Theorem for GL.',
		eli5: 'Modal self-referential equations x ↔ φ(□x) have unique solutions in GL.'
	},
	'ProvabilityLogic/GL/Gentzen/Basic.lean': {
		idea: 'Gentzen sequent calculus for GL.',
		eli5: 'Proof-tree rules specifically tailored to Löb’s axiom.'
	},
	'ProvabilityLogic/GL/Gentzen/Kripke.lean': {
		idea: 'Kripke completeness for GL Gentzen calculus.',
		eli5: 'GL matches finite transitive trees with no infinite forward loops.'
	},
	'ProvabilityLogic/GL/Gentzen/Maehara.lean': {
		idea: 'Maehara’s method deriving Craig interpolation from GL Gentzen proofs.',
		eli5: 'Splits a cut-free GL proof into two halves to extract the bridge formula.'
	},
	'ProvabilityLogic/GL/Letterless.lean': {
		idea: 'Normal form for the letterless (variable-free) fragment of GL.',
		eli5: 'Every pure □/⊥ sentence boils down to simple height statements.'
	},
	'ProvabilityLogic/GL/Uniform.lean': {
		idea: 'Uniform interpolation theorem for GL.',
		eli5: 'A stronger interpolation finding one universal bridge for a formula.'
	},
	'ProvabilityLogic/GLAlpha/Basic.lean': {
		idea: 'Extension GL_α of GL parametrized by ordinals/sets α.',
		eli5: 'Variants of GL capturing extra truth-related provability principles.'
	},
	'ProvabilityLogic/GLBeta/Basic.lean': {
		idea: 'Extension GL_β of GL in the classification spectrum.',
		eli5: 'Another specialized GL extension used in the full classification.'
	},
	'ProvabilityLogic/GLPlusBoxBot/Arithmetic.lean': {
		idea: 'Arithmetical completeness for GL + □ⁿ⊥.',
		eli5: 'Models inconsistent theories that hit ⊥ after n provability steps.'
	},
	'ProvabilityLogic/GLPlusBoxBot/Basic.lean': {
		idea: 'Logic GL extended with bounded-depth □ⁿ⊥ axioms.',
		eli5: 'GL where you assume the tower of consistency breaks at level n.'
	},
	'ProvabilityLogic/Grz/Arithmetic.lean': {
		idea: 'Arithmetical interpretation connections for Grzegorczyk logic Grz.',
		eli5: 'Links strong provability (□φ ∧ φ) to Grzegorczyk logic.'
	},
	'ProvabilityLogic/Grz/Basic.lean': {
		idea: 'Grzegorczyk modal logic Grz (reflexive converse well-founded frames).',
		eli5: 'Modal logic of "true AND provable" instead of just "provable".'
	},
	'ProvabilityLogic/Grz/Boxdot.lean': {
		idea: 'Boxdot translation (□φ ↦ □φ ∧ φ) connecting GL and Grz.',
		eli5: 'A neat dictionary translating theorems between GL and Grz.'
	},
	'ProvabilityLogic/Grz/Gentzen/Basic.lean': {
		idea: 'Gentzen sequent calculus for Grz.',
		eli5: 'Step-by-step sequent proof rules for Grzegorczyk logic.'
	},
	'ProvabilityLogic/Grz/Gentzen/Kripke.lean': {
		idea: 'Kripke completeness for Grz Gentzen calculus.',
		eli5: 'Matches Grz proofs with finite reflexive partial orders.'
	},
	'ProvabilityLogic/Kripke/AlmostDefiningFormula.lean': {
		idea: 'Formulas that nearly pinpoint a specific node in a finite Kripke frame.',
		eli5: 'A modal fingerprint for locating a world inside a frame.'
	},
	'ProvabilityLogic/Kripke/Basic.lean': {
		idea: 'Core modal Kripke frames, valuations, forcing (⊧), and validity.',
		eli5: 'Possible worlds with arrows where □φ means "true in all next worlds".'
	},
	'ProvabilityLogic/Kripke/Bisimulation.lean': {
		idea: 'Bisimulation equivalence preserving all modal formulas.',
		eli5: 'Two world diagrams that look identical to modal formulas.'
	},
	'ProvabilityLogic/Kripke/Cone.lean': {
		idea: 'Generated subframes (cones) reachable from a root world.',
		eli5: 'Keeps only the worlds you can walk to from your starting point.'
	},
	'ProvabilityLogic/Kripke/DefiningFormula.lean': {
		idea: 'Exact modal defining formulas for finite converse well-founded worlds.',
		eli5: 'A formula that lights up at exactly one specific world.'
	},
	'ProvabilityLogic/Kripke/FiniteLineModel.lean': {
		idea: 'Finite linear Kripke frames (chains) for letterless logic analysis.',
		eli5: 'A straight line of worlds used to check pure □/⊥ sentences.'
	},
	'ProvabilityLogic/Kripke/Graft.lean': {
		idea: 'Grafting operation attaching Kripke frames together.',
		eli5: 'Glues one world diagram onto another to build counterexamples.'
	},
	'ProvabilityLogic/Kripke/Rank.lean': {
		idea: 'Converse well-founded rank (height) of worlds in a GL frame.',
		eli5: 'Counts how many steps remain before hitting a dead-end world.'
	},
	'ProvabilityLogic/Kripke/RootExtension.lean': {
		idea: 'Adds a fresh root world beneath existing Kripke model(s).',
		eli5: 'Adds a new starting point pointing to everything else (key for Solovay).'
	},
	'ProvabilityLogic/Kripke/RootedModel.lean': {
		idea: 'Rooted Kripke models with a designated initial world.',
		eli5: 'A possible-worlds diagram with a clear "you start here" dot.'
	},
	'ProvabilityLogic/Kripke/Tail.lean': {
		idea: 'Attaches a finite tail chain below a Kripke root.',
		eli5: 'Adds extra countdown worlds in front of the start.'
	},
	'ProvabilityLogic/Kripke/Unravelling.lean': {
		idea: 'Tree unravelling of a Kripke frame preserving modal truth.',
		eli5: 'Unfolds tangled loops into a clean branching tree.'
	},
	'ProvabilityLogic/Letterless.lean': {
		idea: 'Variable-free (letterless) modal sentences built only from ⊥ and □.',
		eli5: 'Pure consistency statements with no propositional letters.'
	},
	'ProvabilityLogic/Logic.lean': {
		idea: 'Abstract normal modal/provability logic structure.',
		eli5: 'Packages a modal logic as a theorem set closed under necessitation.'
	},
	'ProvabilityLogic/S/Arithmetic.lean': {
		idea: 'Solovay’s second theorem: S is the exact provability logic of PA in ℕ.',
		eli5: 'S captures every modal law about PA that is genuinely TRUE.'
	},
	'ProvabilityLogic/S/Basic.lean': {
		idea: 'Solovay logic S (GL + axiom schema □φ → φ as non-necessitated theorem).',
		eli5: 'Adds "what PA proves is true" without letting you box that assumption.'
	},
	'ProvabilityLogic/S/Boxdot.lean': {
		idea: 'Boxdot-related translations for Solovay logic S.',
		eli5: 'Connects S formulas with Grz/GL via boxdot rewriting.'
	},
	'ProvabilityLogic/S/CIP.lean': {
		idea: 'Craig Interpolation Property results for Solovay logic S.',
		eli5: 'Checks whether proofs in S admit simple bridge formulas.'
	},
	'ProvabilityLogic/S/Gentzen/Basic.lean': {
		idea: 'Gentzen sequent calculus for Solovay logic S.',
		eli5: 'Sequent proof rules adapted for Solovay’s truth-aware logic S.'
	},
	'ProvabilityLogic/S/Gentzen/Kripke.lean': {
		idea: 'Kripke semantics bridge for Gentzen calculus of S.',
		eli5: 'Matches S proofs to rooted GL frames where □φ → φ holds at the root.'
	},
	'ProvabilityLogic/Sequent.lean': {
		idea: 'Shared modal sequent definitions used across A/D/GL/Grz/S Gentzen systems.',
		eli5: 'Common bag-of-formulas setup for all provability-logic sequent proofs.'
	},
	'ProvabilityLogic/Trace.lean': {
		idea: 'Modal trace semantics / proof-trace helpers.',
		eli5: 'Tracks the exact chain of modal rules used in a derivation.'
	}
};
