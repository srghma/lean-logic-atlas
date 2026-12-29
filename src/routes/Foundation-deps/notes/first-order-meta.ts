import type { FileNote } from './types';

export const FIRST_ORDER_META_NOTES: Readonly<Record<string, FileNote>> = {
	'FirstOrder/Incompleteness/Church.lean': {
		idea: 'Church’s Undecidability Theorem for first-order logic and arithmetic.',
		eli5: 'No program can ever decide all valid first-order logic truths.'
	},
	'FirstOrder/Incompleteness/Consistency.lean': {
		idea: 'Formalized consistency sentence Con(T) := ¬□⊥ and properties.',
		eli5: 'The sentence inside math that says "this theory never contradicts itself".'
	},
	'FirstOrder/Incompleteness/Definability.lean': {
		idea: 'Definability helpers for provability predicates and diagonalization.',
		eli5: 'Plumbing that connects Gödel coding to incompleteness theorems.'
	},
	'FirstOrder/Incompleteness/Dense.lean': {
		idea: 'Density of the Lindenbaum/interpretability ordering of extensions.',
		eli5: 'Between two theories of different strength, there is always one in between.'
	},
	'FirstOrder/Incompleteness/Essentially.lean': {
		idea: 'Essential undecidability: every consistent extension remains undecidable.',
		eli5: 'Adding more axioms can never cure undecidability.'
	},
	'FirstOrder/Incompleteness/Examples.lean': {
		idea: 'Concrete applications of Gödel I/II to PA, IΣ₁, etc.',
		eli5: 'Ready-made examples showing incompleteness hitting real theories.'
	},
	'FirstOrder/Incompleteness/FGH.lean': {
		idea: 'Fast-growing hierarchy connections to provably total functions.',
		eli5: 'Measures a theory’s strength by how fast-growing a function it proves terminates.'
	},
	'FirstOrder/Incompleteness/First.lean': {
		idea: 'Gödel’s First Incompleteness Theorem (Rosser and semantic forms).',
		eli5: 'Any strong consistent math system has true sentences it cannot prove.'
	},
	'FirstOrder/Incompleteness/Halting.lean': {
		idea: 'Reduction from incompleteness / representability to the Halting Problem.',
		eli5: 'No program can tell whether every other program stops or loops forever.'
	},
	'FirstOrder/Incompleteness/Jeroslow.lean': {
		idea: 'Jeroslow’s variant of the Second Incompleteness Theorem.',
		eli5: 'A tweak of Gödel II using a weaker self-reference trick.'
	},
	'FirstOrder/Incompleteness/Löb.lean': {
		idea: 'Löb’s Theorem: if T ⊢ □φ → φ then T ⊢ φ.',
		eli5: 'A theory can only trust "if I prove X then X is true" if it already proves X.'
	},
	'FirstOrder/Incompleteness/ProvabilityAbstraction/Basic.lean': {
		idea: 'Abstract provability predicate interface (D1, D2, D3 axioms).',
		eli5: 'Extracts just the 3 rules needed to prove Gödel II and Löb.'
	},
	'FirstOrder/Incompleteness/ProvabilityAbstraction/FiniteLocalReflection.lean': {
		idea: 'Finite local reflection principles in abstract provability logic.',
		eli5: 'Saying "for these specific sentences, if I prove them they are true".'
	},
	'FirstOrder/Incompleteness/ProvabilityAbstraction/Height.lean': {
		idea: 'Provability height and iterated inconsistency notions.',
		eli5: 'Counts how many layers of "this theory is consistent" fail.'
	},
	'FirstOrder/Incompleteness/ProvabilityAbstraction/Reflection.lean': {
		idea: 'Abstract local/uniform reflection schemas □φ → φ.',
		eli5: 'Adding "trust my own proofs" as a new axiom.'
	},
	'FirstOrder/Incompleteness/ProvabilityAbstraction/Refutability.lean': {
		idea: 'Abstract refutability and Rosser-style comparison helpers.',
		eli5: 'Reasons symmetrically about proving X vs proving NOT-X.'
	},
	'FirstOrder/Incompleteness/Reflection/IteratedConsistency.lean': {
		idea: 'Iterated consistency Conⁿ(T) = ¬□ⁿ⊥ hierarchy.',
		eli5: 'Stacks "T is consistent", "T + Con(T) is consistent", forever.'
	},
	'FirstOrder/Incompleteness/Reflection/Local.lean': {
		idea: 'Local reflection principle RFN(T) for concrete arithmetic theories.',
		eli5: 'Axiom saying: if T proves sentence φ, then φ is true.'
	},
	'FirstOrder/Incompleteness/Reflection/SigmaReflection.lean': {
		idea: 'Σₙ-reflection schemas and their equivalence with consistency.',
		eli5: 'Restricts the trust-my-proofs axiom to formulas of complexity Σₙ.'
	},
	'FirstOrder/Incompleteness/Reflection/Unboundedness.lean': {
		idea: 'Unboundedness of induction/reflection axioms (non-finite axiomatizability).',
		eli5: 'Shows PA needs infinitely many axioms — no finite list can capture it.'
	},
	'FirstOrder/Incompleteness/Reflection/Uniform.lean': {
		idea: 'Uniform reflection principle ∀x (□φ(x) → φ(x)).',
		eli5: 'Trusts proofs not just for one sentence, but for whole families of them.'
	},
	'FirstOrder/Incompleteness/Reflexive.lean': {
		idea: 'Reflexive theories: prove consistency of every finite subtheory.',
		eli5: 'PA can prove every finite piece of itself is consistent, just not all at once.'
	},
	'FirstOrder/Incompleteness/RestrictedProvability.lean': {
		idea: 'Cut-free / bounded-depth provability predicates.',
		eli5: 'A restricted "provable using simple proofs only" predicate.'
	},
	'FirstOrder/Incompleteness/RosserProvability.lean': {
		idea: 'Rosser’s provability predicate removing the ω-consistency hypothesis.',
		eli5: '"Provable before its negation is provable" — makes Gödel I stronger.'
	},
	'FirstOrder/Incompleteness/Second.lean': {
		idea: 'Gödel’s Second Incompleteness Theorem: consistent T ⊬ Con(T).',
		eli5: 'A strong math system cannot prove its own consistency.'
	},
	'FirstOrder/Incompleteness/Speedup.lean': {
		idea: 'Gödel’s Speed-up Theorem: stronger theories give hugely shorter proofs.',
		eli5: 'Adding Con(T) makes some proofs astronomically shorter.'
	},
	'FirstOrder/Incompleteness/StandardProvability.lean': {
		idea: 'Standard Σ₁ provability predicate satisfying HBL conditions D1-D3.',
		eli5: 'The textbook "there exists a proof code for φ" predicate.'
	},
	'FirstOrder/Incompleteness/Tarski.lean': {
		idea: 'Tarski’s Undefinability of Truth Theorem.',
		eli5: 'Arithmetic cannot define a single formula that detects all its own truths.'
	},
	'FirstOrder/Incompleteness/WitnessComparison.lean': {
		idea: 'Witness comparison (⪯, ≺) between Σ₁-sentences for Rosser arguments.',
		eli5: 'Compares which of two searches finds its answer first.'
	},
	'FirstOrder/SetTheory/BST/BST.lean': {
		idea: 'Axiom theory BST (Basic Set Theory) packaged as a first-order theory.',
		eli5: 'A tiny starter set theory supporting pairs, unions, and basic sets.'
	},
	'FirstOrder/SetTheory/BST/Basic.lean': {
		idea: 'Core definitions and lemmas inside Basic Set Theory.',
		eli5: 'Basic set operations proved from BST axioms.'
	},
	'FirstOrder/SetTheory/BST/Model.lean': {
		idea: 'Models of BST and interpretation of basic set structures.',
		eli5: 'Worlds that satisfy the starter set theory axioms.'
	},
	'FirstOrder/SetTheory/Basic.lean': {
		idea: 'Barrel module for shared set theory language and basics.',
		eli5: 'Shortcut file for set theory foundations (∈).'
	},
	'FirstOrder/SetTheory/Basic/Misc.lean': {
		idea: 'Auxiliary lemmas for set-theoretic formulas and notation.',
		eli5: 'Small helper facts reused across BST, Z, and ZF.'
	},
	'FirstOrder/SetTheory/Basic/Model.lean': {
		idea: 'Set-theoretic model structures interpreting membership ∈.',
		eli5: 'Defines what a universe of sets looks like.'
	},
	'FirstOrder/SetTheory/Definability/Definable.lean': {
		idea: 'Definable classes and sets in set theory.',
		eli5: 'Sets or collections carved out by a single ∈-formula.'
	},
	'FirstOrder/SetTheory/Definability/Hierarchy.lean': {
		idea: 'Lévy hierarchy (Δ₀, Σ₁, Π₁, ...) for set-theoretic formulas.',
		eli5: 'Ranks set formulas by unbounded quantifier alternations.'
	},
	'FirstOrder/SetTheory/FunctionSet.lean': {
		idea: 'Sets behaving as functions (graphs, domain, range, evaluation).',
		eli5: 'Builds ordinary math functions purely out of sets.'
	},
	'FirstOrder/SetTheory/LoewenheimSkolem.lean': {
		idea: 'Downward Löwenheim-Skolem Theorem for set theory.',
		eli5: 'Even huge uncountable set universes hide countable look-alike submodels.'
	},
	'FirstOrder/SetTheory/NaturalNumberRec.lean': {
		idea: 'Recursion theorem on the von Neumann natural numbers ω.',
		eli5: 'Defines functions on 0, 1, 2, ... inside set theory.'
	},
	'FirstOrder/SetTheory/Ordinal.lean': {
		idea: 'Transitive sets, ordinals, and basic ordinal arithmetic.',
		eli5: 'The infinite staircase of counting numbers used in set theory.'
	},
	'FirstOrder/SetTheory/Rayo.lean': {
		idea: 'Formalization related to Rayo’s number / definability in set theory.',
		eli5: 'Explores naming unimaginably huge numbers with short set-theory formulas.'
	},
	'FirstOrder/SetTheory/Recursion.lean': {
		idea: 'Transfinite / general recursion principles in set theory.',
		eli5: 'Lets you build sets step by step along an infinite ordinal.'
	},
	'FirstOrder/SetTheory/Recursion/Blueprint.lean': {
		idea: 'Recursion blueprints specifying step rules cleanly.',
		eli5: 'A reusable recipe for generating sequences of sets.'
	},
	'FirstOrder/SetTheory/Recursion/Seq.lean': {
		idea: 'Partial recursive sequences built from a blueprint.',
		eli5: 'The partial history built while running a set-theory recursion.'
	},
	'FirstOrder/SetTheory/Schemata.lean': {
		idea: 'Set theory axiom schemata (Separation, Replacement, Foundation, etc.).',
		eli5: 'Menu of the big axioms distinguishing BST, Z, and ZF.'
	},
	'FirstOrder/SetTheory/TransitiveClosure.lean': {
		idea: 'Transitive closure of a set inside set theory.',
		eli5: 'Collects a set’s elements, their elements, and all nested elements.'
	},
	'FirstOrder/SetTheory/TransitiveModel.lean': {
		idea: 'Transitive models and Δ₀-absoluteness.',
		eli5: 'Sub-universes where membership ∈ is completely truthful and unwarped.'
	},
	'FirstOrder/SetTheory/Universe.lean': {
		idea: 'Cumulative universe / V_α style set-theoretic constructions.',
		eli5: 'Layered shelves holding larger and larger sets.'
	},
	'FirstOrder/SetTheory/Z/Basic.lean': {
		idea: 'Core theorems inside Zermelo set theory Z.',
		eli5: 'What you can build with Separation, Powerset, and Infinity (no Replacement).'
	},
	'FirstOrder/SetTheory/Z/Model.lean': {
		idea: 'Models of Zermelo set theory Z.',
		eli5: 'Universes satisfying the Z axioms.'
	},
	'FirstOrder/SetTheory/Z/Z.lean': {
		idea: 'Axiom theory Z packaged as a first-order theory.',
		eli5: 'The formal Zermelo set theory axiom list.'
	},
	'FirstOrder/SetTheory/ZF/Basic.lean': {
		idea: 'Core theorems inside Zermelo-Fraenkel set theory ZF.',
		eli5: 'Standard modern set theory with Replacement added.'
	},
	'FirstOrder/SetTheory/ZF/Model.lean': {
		idea: 'Models of Zermelo-Fraenkel set theory ZF.',
		eli5: 'Universes satisfying all ZF axioms.'
	},
	'FirstOrder/SetTheory/ZF/ZF.lean': {
		idea: 'Axiom theory ZF packaged as a first-order theory.',
		eli5: 'The formal ZF axiom list (without Choice).'
	}
};
