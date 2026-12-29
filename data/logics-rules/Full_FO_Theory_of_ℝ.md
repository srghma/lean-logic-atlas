# Full FO Theory of ℝ (Full First-Order Theory of the Reals)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (the full first-order theory of $(\mathbb{R}, +, \cdot, <)$ is decidable by Tarski's quantifier elimination — it is complete and decidable, so Gödel's incompleteness theorems do not apply; it is not recursively axiomatizable as a _theory of arithmetic_ on $\mathbb{N}$).

_The full first-order theory of $(\mathbb{R}, +, \cdot, <)$: Boolean formulas compare integer polynomial expressions with zero, and their semantics is a subset of real coordinate space, with quantification over real variables performed by the problem using the formula. This shares the finite syntax and semantics of the existential theory of the reals (`RealArithmetic.Formula`), but allows arbitrary first-order quantification._

## Formulas and Abbreviations

$$
\begin{aligned}
t &::= c \;\mid\; x_i \;\mid\; t_1 + t_2 \;\mid\; t_1 \cdot t_2 \qquad (c \in \mathbb{Z};\; x_i \text{ a variable index}) \\
A, B &::= t = 0 \;\mid\; t < 0 \;\mid\; \neg A \;\mid\; A \land B \;\mid\; A \lor B \;\mid\; \exists x_i.\, A \;\mid\; \forall x_i.\, A
\end{aligned}
$$

The _solution set_ `Formula.solutionSet` is the described real set; `Term.toPolynomial` connects the expression grammar to Mathlib's multivariate polynomials.

## Identity, Cut, and Structural Rules

No proof rules — semantics is set-theoretic satisfaction in $(\mathbb{R}, +, \cdot, <)$ with full first-order quantification.

## Connective Rules

Boolean combinations of polynomial comparisons, with arbitrary nesting of existential and universal quantifiers over real variables.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{the full first-order theory of } (\mathbb{R}, +, \cdot, <) \text{ is decidable (Tarski's quantifier elimination)}
&& (\text{completeness \& decidability}) \\
&\text{evaluation agrees with the associated multivariate polynomial}
&& (\texttt{eval\_toPolynomial}) \\
&\text{renaming variables pulls back solution sets}
&& (\texttt{solutionSet\_rename})
\end{aligned}$$

_The existential fragment is the ETR problem (see `ETR__Existential_Theory_of_Reals_.md`); unlike arithmetic on $\mathbb{N}$, real closed fields admit quantifier elimination, so no Gödel phenomenon arises._
$$
