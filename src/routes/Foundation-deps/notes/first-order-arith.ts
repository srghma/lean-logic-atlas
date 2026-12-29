import type { FileNote } from './types';

export const FIRST_ORDER_ARITH_NOTES: Readonly<Record<string, FileNote>> = {
	'FirstOrder/Arithmetic/Basic.lean': {
		idea: 'Barrel module for core arithmetic language, axioms, and models.',
		eli5: 'Shortcut file for the basics of formal number theory.'
	},
	'FirstOrder/Arithmetic/Basic/Hierarchy.lean': {
		idea: 'Arithmetical formula hierarchy (Δ₀, Σ₁, Π₁, Σₙ, Πₙ) over ℒ_OR.',
		eli5: 'Ranks number formulas by how many unbounded ∀/∃ searches they use.'
	},
	'FirstOrder/Arithmetic/Basic/Misc.lean': {
		idea: 'Miscellaneous helper lemmas for arithmetic formulas and terms.',
		eli5: 'Small utility facts reused across arithmetic proofs.'
	},
	'FirstOrder/Arithmetic/Basic/Model.lean': {
		idea: 'Standard model ℕ and general structures for the language of arithmetic.',
		eli5: 'Connects formal arithmetic formulas to the ordinary counting numbers.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/DerivabilityCondition/D1.lean': {
		idea: 'Hilbert-Bernays-Löb derivability condition D1: T ⊢ φ ⇒ IΣ₁ ⊢ □φ.',
		eli5: 'If a proof exists, arithmetic can verify that the proof exists.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/DerivabilityCondition/D2.lean': {
		idea: 'Derivability condition D2: □(φ → ψ) → (□φ → □ψ).',
		eli5: 'Arithmetic knows provability obeys Modus Ponens.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/DerivabilityCondition/D3.lean': {
		idea: 'Derivability condition D3: □φ → □□φ (provable Σ₁-completeness).',
		eli5: 'If arithmetic proves a claim, it proves that it can prove that claim.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/DerivabilityCondition/EquationalTheory.lean': {
		idea: 'Internalized equational reasoning used for derivability conditions.',
		eli5: 'Teaches arithmetic how to check simple equation chains.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/DerivabilityCondition/PeanoMinus.lean': {
		idea: 'Derivability properties available over weak PA⁻.',
		eli5: 'Checks how much proof-verification works even with minimal axioms.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/FixedPoint.lean': {
		idea: 'Diagonal / Gödel Fixed-Point Lemma formalized inside arithmetic.',
		eli5: 'Builds self-referential sentences like "this sentence is unprovable".'
	},
	'FirstOrder/Arithmetic/Bootstrapping/PartialTruth/Bounded.lean': {
		idea: 'Internalized truth predicate for bounded (Δ₀) formulas.',
		eli5: 'A formula that checks whether simple no-limit-search formulas are true.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/PartialTruth/General.lean': {
		idea: 'Partial truth predicates Σₙ/Πₙ-True for bounded quantifier depth.',
		eli5: 'Truth checkers that work up to complexity level n (beating Tarski).'
	},
	'FirstOrder/Arithmetic/Bootstrapping/PartialTruth/TermVal.lean': {
		idea: 'Internalized evaluation of coded arithmetic terms.',
		eli5: 'Teaches arithmetic to compute the value of a formula’s coded expression.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax.lean': {
		idea: 'Barrel module for internalized arithmetic syntax inside IΣ₁.',
		eli5: 'Bundles everything needed for arithmetic to talk about its own code.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/CraigTrick.lean': {
		idea: 'Craig’s trick turning any Σ₁-axiomatizable theory into a Δ₀-axiomatizable one.',
		eli5: 'Pads axioms with harmless copies so checking "is an axiom" is super fast.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Formula/Basic.lean': {
		idea: 'Formalized formula predicates and constructors inside arithmetic.',
		eli5: 'Numbers that represent formulas, checked by arithmetic itself.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Formula/Bounded.lean': {
		idea: 'Internalized Δ₀ bounded-formula predicate.',
		eli5: 'Checks inside arithmetic whether a coded formula has only bounded loops.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Formula/Coding.lean': {
		idea: 'Coding/decoding theorems linking Lean formulas to arithmetic numerals.',
		eli5: 'Matches real Lean formulas with their number barcodes inside PA.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Formula/Computable.lean': {
		idea: 'Definability/computability of syntax manipulations on coded formulas.',
		eli5: 'Shows editing coded formulas stays in the simple Σ₁ class.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Formula/Functions.lean': {
		idea: 'Formalized operations on coded formulas (neg, subst, shift, free vars).',
		eli5: 'Copy-paste and negate functions working directly on formula ID numbers.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Formula/Hierarchy.lean': {
		idea: 'Internalized Σₙ/Πₙ complexity predicate on coded formulas.',
		eli5: 'Lets arithmetic measure the quantifier depth of a coded formula.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Formula/Iteration.lean': {
		idea: 'Iterated formula constructors (e.g. n-fold negation, conjunction, □ⁿ).',
		eli5: 'Repeats a formula builder n times using coded numbers.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Formula/Typed.lean': {
		idea: 'Strongly typed Lean wrappers around coded formulas inside arithmetic.',
		eli5: 'Safer handles so you do not mix up coded terms with coded formulas.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Language.lean': {
		idea: 'Internalized language description (function/relation arities) inside arithmetic.',
		eli5: 'Encodes the math vocabulary itself as numbers.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Proof/Basic.lean': {
		idea: 'Internalized proof-checker predicate Proof_T(p, φ) inside arithmetic.',
		eli5: 'A formula that checks whether number p is a valid proof of formula φ.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Proof/Coding.lean': {
		idea: 'Encodes real Lean derivations as arithmetic proof codes.',
		eli5: 'Turns an actual Lean proof tree into a single Gödel number.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Proof/Typed.lean': {
		idea: 'Typed wrappers around internalized proof codes.',
		eli5: 'Keeps proof-code reasoning clean and type-safe.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Term/Basic.lean': {
		idea: 'Internalized term predicate inside arithmetic.',
		eli5: 'Checks whether a number encodes a valid math expression.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Term/Coding.lean': {
		idea: 'Encodes real terms as arithmetic numerals.',
		eli5: 'Matches expressions like x + 1 with their barcode numbers.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Term/Functions.lean': {
		idea: 'Internalized substitution and rewriting on coded terms.',
		eli5: 'Plug-in replacement running directly on coded expressions.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Term/Typed.lean': {
		idea: 'Typed wrappers for coded terms inside arithmetic.',
		eli5: 'Prevents mixing up term codes with formula codes.'
	},
	'FirstOrder/Arithmetic/Bootstrapping/Syntax/Theory.lean': {
		idea: 'Internalized representation of Σ₁/Δ₁-definable axiom sets.',
		eli5: 'Lets arithmetic check whether a coded formula is one of its axioms.'
	},
	'FirstOrder/Arithmetic/Collection/Basic.lean': {
		idea: 'Collection (bounding) schema BΣₙ / BΠₙ for arithmetic.',
		eli5: 'If each input up to a has a witness, one single ceiling bounds them all.'
	},
	'FirstOrder/Arithmetic/Collection/Equiv.lean': {
		idea: 'Equivalences between collection schemas and related principles.',
		eli5: 'Proves different ways of stating the bounding rule are the same.'
	},
	'FirstOrder/Arithmetic/Definability.lean': {
		idea: 'Barrel module for arithmetical definability and hierarchy.',
		eli5: 'Shortcut file for "which number sets can formulas describe?".'
	},
	'FirstOrder/Arithmetic/Definability/Absoluteness.lean': {
		idea: 'Absoluteness of Σ₁/Δ₀ formulas between ℕ and models of Q/IΣ₁.',
		eli5: 'Simple true facts about ℕ remain true in every weird nonstandard model.'
	},
	'FirstOrder/Arithmetic/Definability/BoundedDefinable.lean': {
		idea: 'Δ₀-definable relations and closure properties.',
		eli5: 'Sets you can test with only bounded loops.'
	},
	'FirstOrder/Arithmetic/Definability/Definable.lean': {
		idea: 'General definability of relations and functions in arithmetic.',
		eli5: 'Connects Lean functions on ℕ to formulas that compute them.'
	},
	'FirstOrder/Arithmetic/Definability/Hierarchy.lean': {
		idea: 'Σₙ/Πₙ/Δₙ definability hierarchy and closure laws.',
		eli5: 'Organizes number properties by quantifier-alternation difficulty.'
	},
	'FirstOrder/Arithmetic/Definability/PrenexDefinable.lean': {
		idea: 'Definability via prenex normal form formulas.',
		eli5: 'Moves all ∀ and ∃ to the front before measuring complexity.'
	},
	'FirstOrder/Arithmetic/EA/Basic.lean': {
		idea: 'Elementary Arithmetic (EA / IΔ₀ + exp) theory.',
		eli5: 'Weak arithmetic with just enough power to define 2ˣ.'
	},
	'FirstOrder/Arithmetic/Examples.lean': {
		idea: 'Example formulas and derivations in arithmetic.',
		eli5: 'Worked sandbox examples of formal arithmetic.'
	},
	'FirstOrder/Arithmetic/Exponential.lean': {
		idea: 'Barrel module for internalized exponentiation, bit, and log.',
		eli5: 'Shortcut file for defining 2ˣ, logs, and binary bits inside PA.'
	},
	'FirstOrder/Arithmetic/Exponential/Bit.lean': {
		idea: 'Definable binary bit-extraction predicate inside arithmetic.',
		eli5: 'Reads the k-th binary digit of a number using a formula.'
	},
	'FirstOrder/Arithmetic/Exponential/Exp.lean': {
		idea: 'Graph and basic laws of x ↦ 2ˣ / exp definable in IΣ₁.',
		eli5: 'Teaches weak arithmetic how exponents work without a primitive ^ symbol.'
	},
	'FirstOrder/Arithmetic/Exponential/Log.lean': {
		idea: 'Definable floor logarithm and bit-length functions.',
		eli5: 'Counts how many binary digits a number has.'
	},
	'FirstOrder/Arithmetic/Exponential/PPow2.lean': {
		idea: 'Predicate characterizing powers of two (isPowerOfTwo).',
		eli5: 'Checks whether a number looks like 1000…0 in binary.'
	},
	'FirstOrder/Arithmetic/Exponential/Pow2.lean': {
		idea: 'Total power-of-two function and algebraic identities.',
		eli5: 'Basic math rules like 2^(a+b) = 2^a · 2^b inside arithmetic.'
	},
	'FirstOrder/Arithmetic/Function/Basic.lean': {
		idea: 'Provably total definable functions in fragments of arithmetic.',
		eli5: 'Functions the theory can prove always finish and give a unique answer.'
	},
	'FirstOrder/Arithmetic/HFS.lean': {
		idea: 'Barrel module for Hereditarily Finite Sets (Ackermann coding).',
		eli5: 'Shortcut file for encoding finite nested sets as natural numbers.'
	},
	'FirstOrder/Arithmetic/HFS/Basic.lean': {
		idea: 'Ackermann ∈-relation and basic set operations inside IΣ₁.',
		eli5: 'Uses binary bits so numbers act like finite sets containing numbers.'
	},
	'FirstOrder/Arithmetic/HFS/Card.lean': {
		idea: 'Cardinality of coded finite sets inside arithmetic.',
		eli5: 'Counts how many elements sit inside a number-encoded set.'
	},
	'FirstOrder/Arithmetic/HFS/Coding.lean': {
		idea: 'Pair/tuple coding built on top of HFS.',
		eli5: 'Packs lists and pairs cleanly inside a single natural number.'
	},
	'FirstOrder/Arithmetic/HFS/Fixpoint.lean': {
		idea: 'Σ₁-recursion / fixed-point construction over HFS.',
		eli5: 'Lets arithmetic run recursive loops over finite sets.'
	},
	'FirstOrder/Arithmetic/HFS/Multiset.lean': {
		idea: 'Coded finite multisets (bags) inside arithmetic.',
		eli5: 'Represents unordered lists with duplicates (needed for sequents).'
	},
	'FirstOrder/Arithmetic/HFS/PRF.lean': {
		idea: 'Partial recursive functions formalized via HFS.',
		eli5: 'Builds general computation inside weak arithmetic.'
	},
	'FirstOrder/Arithmetic/HFS/Seq.lean': {
		idea: 'Coded finite sequences (lists) with append, length, indexing.',
		eli5: 'Gives arithmetic real arrays/lists packed inside a number.'
	},
	'FirstOrder/Arithmetic/HFS/Superexp.lean': {
		idea: 'Superexponential growth bounds used in HFS coding.',
		eli5: 'Tower-of-twos bounds needed for big coded derivations.'
	},
	'FirstOrder/Arithmetic/HFS/Vec.lean': {
		idea: 'Fixed-length coded vectors inside arithmetic.',
		eli5: 'Lists whose length is tracked cleanly.'
	},
	'FirstOrder/Arithmetic/IDelta/Basic.lean': {
		idea: 'Bounded induction fragment IΔ₀.',
		eli5: 'Arithmetic with induction allowed only on simple bounded formulas.'
	},
	'FirstOrder/Arithmetic/IOpen/Basic.lean': {
		idea: 'Open (quantifier-free) induction fragment IOpen.',
		eli5: 'Very weak arithmetic allowing induction only without ∀/∃.'
	},
	'FirstOrder/Arithmetic/ISigma1/Function.lean': {
		idea: 'Σ₁-definable total functions in IΣ₁ (matches primitive recursive functions).',
		eli5: 'Every simple loop function can be proven total in IΣ₁.'
	},
	'FirstOrder/Arithmetic/ISigma1/Prenex.lean': {
		idea: 'Prenex normal form equivalences inside IΣ₁.',
		eli5: 'Pulls quantifiers to the front while staying provably equivalent in IΣ₁.'
	},
	'FirstOrder/Arithmetic/Induction/Basic.lean': {
		idea: 'Induction schema IΣₙ / IΠₙ / IOpen.',
		eli5: 'The domino principle: true at 0 and k→k+1 means true for all numbers.'
	},
	'FirstOrder/Arithmetic/Induction/Equiv.lean': {
		idea: 'Equivalences between induction, least-number, and collection schemas.',
		eli5: 'Proves dominoes, smallest-counterexample, and bounds imply each other.'
	},
	'FirstOrder/Arithmetic/LE.lean': {
		idea: 'Linear order (≤, <) definitions and axioms in arithmetic.',
		eli5: 'Sets up "less than" and basic ordering rules for numbers.'
	},
	'FirstOrder/Arithmetic/LeastNumber/Basic.lean': {
		idea: 'Least Number Principle LΣₙ / LΠₙ.',
		eli5: 'If some number has a property, there is a smallest one.'
	},
	'FirstOrder/Arithmetic/Omega1/Basic.lean': {
		idea: 'Weak arithmetic with smash function ω₁ (polynomial-time strength).',
		eli5: 'Adds a fast-enough function for polynomial coding without full 2ˣ.'
	},
	'FirstOrder/Arithmetic/Omega1/Nuon.lean': {
		idea: 'Auxiliary nuon function/bounds inside Ω₁ arithmetic.',
		eli5: 'Technical growth bound helper for weak arithmetic.'
	},
	'FirstOrder/Arithmetic/PA/Prenex.lean': {
		idea: 'Prenex normal form and hierarchy results for full Peano Arithmetic.',
		eli5: 'Standard quantifier-normal-form tools for full PA.'
	},
	'FirstOrder/Arithmetic/PeanoMinus/Basic.lean': {
		idea: 'Peano Minus (PA⁻): discrete ordered semiring axioms without induction.',
		eli5: 'Basic algebra of 0, 1, +, ×, < with zero induction yet.'
	},
	'FirstOrder/Arithmetic/PeanoMinus/Functions.lean': {
		idea: 'Elementary operations and divisibility lemmas inside PA⁻.',
		eli5: 'Subtraction, remainder, and simple math facts provable without induction.'
	},
	'FirstOrder/Arithmetic/Prenex.lean': {
		idea: 'General prenex transformation helpers for arithmetic formulas.',
		eli5: 'Rewrites number formulas into neat quantifier-front form.'
	},
	'FirstOrder/Arithmetic/Q/Basic.lean': {
		idea: 'Robinson Arithmetic Q: tiny finitely axiomatized theory without induction.',
		eli5: 'The tiniest arithmetic strong enough to trigger Gödel incompleteness.'
	},
	'FirstOrder/Arithmetic/R/Basic.lean': {
		idea: 'Weak theory R (computable arithmetic without induction).',
		eli5: 'Even weaker than Q, just enough facts about individual numerals.'
	},
	'FirstOrder/Arithmetic/R0/Basic.lean': {
		idea: 'Theory R₀: weak finitely-free arithmetic for undecidability.',
		eli5: 'A minimal number theory capturing basic +, ×, and order facts.'
	},
	'FirstOrder/Arithmetic/R0/Cobham.lean': {
		idea: 'Cobham/incompleteness-style bounds related to R₀.',
		eli5: 'Shows weak arithmetic still runs into complexity/provability limits.'
	},
	'FirstOrder/Arithmetic/R0/Independence.lean': {
		idea: 'Independence results for statements over R₀.',
		eli5: 'Exhibits concrete facts R₀ can neither prove nor disprove.'
	},
	'FirstOrder/Arithmetic/R0/Representation.lean': {
		idea: 'Representability of computable relations inside R₀.',
		eli5: 'Every simple yes/no computation can be simulated by R₀ proofs.'
	},
	'FirstOrder/Arithmetic/R0/Undecidability.lean': {
		idea: 'Undecidability of provability in R₀ and extensions.',
		eli5: 'No algorithm can decide which sentences R₀ proves.'
	},
	'FirstOrder/Arithmetic/Schema/DeltaInduction.lean': {
		idea: 'Δₙ-induction schema helper definitions.',
		eli5: 'Induction for formulas that are simple in both Σₙ and Πₙ ways.'
	},
	'FirstOrder/Arithmetic/Schemata.lean': {
		idea: 'Collects arithmetic axiom schemata (induction, collection, least number).',
		eli5: 'One menu listing the axiom upgrades from Q to PA.'
	},
	'FirstOrder/Arithmetic/TA/Basic.lean': {
		idea: 'True Arithmetic TA = Th(ℕ), the complete theory of natural numbers.',
		eli5: 'The giant set of every single math sentence true about ℕ.'
	},
	'FirstOrder/Arithmetic/TA/Nonstandard.lean': {
		idea: 'Existence of nonstandard models elementarily equivalent to ℕ.',
		eli5: 'Shows even knowing ALL truths of ℕ allows sneaky "infinite numbers".'
	}
};
