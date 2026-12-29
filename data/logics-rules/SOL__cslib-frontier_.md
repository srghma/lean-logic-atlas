# SOL (cslib-frontier) (Relational Second-Order Logic)

> **Gödel Incompleteness Status:** **Can prove Gödel 1 and Gödel 2 under full (standard) semantics** (pure SOL characterizes $(\mathbb{N}, 0, S, +, \times)$ categorically via second-order Peano axioms, so no sound RE proof system is complete; with an Axiom of Infinity, SOL can formalize Gödel numbering and prove both Gödel 1 and Gödel 2 for PA and consistent RE extensions). _(Over finite structures, satisfiability is decidable.)_

_Relational second-order logic: an element quantifier binds one first-order variable; a relation quantifier binds a finite block of relation variables of specified arities, reusing the relation-variable language and expansion of ESO. The grammar allows both kinds of quantifier to nest in either order, and relation quantifiers have full semantics over all relations of their arity on the carrier (Immerman, Chapter 7). First-order subformulas reuse Mathlib's bounded formulas, and an existential second-order sentence embeds by applying one existential relation block to its first-order matrix._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= P(t_1, \dots, t_n) \;\mid\; X^n(t_1, \dots, t_n) \;\mid\; t_1 = t_2 \;\mid\; \bot \;\mid\; A \Rightarrow B \;\mid\; \forall x.\, A \;\mid\; \exists x.\, A \;\mid\; \forall X^n.\, A \;\mid\; \exists X^n.\, A
\end{aligned}
$$

The types are `BoundedFormula` (typed formulas with satisfaction `Realize`), `Formula` / `TCFormula` (adding a transitive-closure constructor whose syntax index enables it only for SO(TC)), and `Sentence` (closed formulas) with `Definable` for finite-structure definability. An ESO sentence embeds via `Sentence.ofESO`.

## Identity, Cut, and Structural Rules

No proof rules in this development — semantics is typed satisfaction `BoundedFormula.Realize` over finite (nonempty) carriers with relational vocabularies; `Sentence.realize_ofESO` shows the ESO semantics agrees with the full SO semantics.

## Connective Rules

Both quantifier kinds nest in either order: element quantifiers $\forall x$, $\exists x$ and relation quantifiers $\forall X^n$, $\exists X^n$ over all relations of arity $n$ on the carrier. The transitive-closure extension binds two mixed tuples of elements and relations; an application holds when its endpoints are joined by a nonempty finite path in that edge relation.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{SO contains ESO and is closed under complement}
&& (\text{Definable.of\_eso, Definable.compl}) \\
&\text{under full semantics, SOL categorically characterizes the standard model of arithmetic (second-order Peano axioms)}
&& (\text{Gödel 1 \& 2 apply; see header})
\end{aligned}$$

_Complexity capture is a separate result; the Foundation repository provides the second-order LK sequent calculus and Tarski semantics._
$$
