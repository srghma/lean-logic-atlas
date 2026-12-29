# ETR (Existential Theory of Reals)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** ($\mathbf{ETR}$ is decidable — Tarski's quantifier elimination — and its existential fragment cannot express arithmetic; the _full_ first-order theory of $\mathbb{R}$ is also decidable but is not r.e.-axiomatizable in a way that triggers Gödel).

_The existential first-order theory of $(\mathbb{R}, +, \cdot, <)$: Boolean formulas compare integer polynomial expressions with zero, and their semantics is a subset of real coordinate space; quantification is performed by the problem using the formula. This is the finite syntax and semantics of the formal abstract of `edemaine/lean-canny`. A dedicated expression grammar retains integer coefficients and a concrete input encoding; `Term.toPolynomial` connects it to Mathlib's mathematical polynomials._

## Formulas and Abbreviations

$$
\begin{aligned}
t &::= c \;\mid\; x_i \;\mid\; t_1 + t_2 \;\mid\; t_1 \cdot t_2 \qquad (c \in \mathbb{Z} \text{ an integer constant};\; x_i \text{ a variable index}) \\
A, B &::= t = 0 \;\mid\; t < 0 \;\mid\; \neg A \;\mid\; A \land B \;\mid\; A \lor B \;\mid\; \exists x_i.\, A \;\mid\; \forall x_i.\, A
\end{aligned}
$$

The _solution set_ `Formula.solutionSet` is the described real set; `Term.eval_toPolynomial` shows evaluation agrees with the associated multivariate polynomial, and `solutionSet_rename` shows renaming pulls back solution sets.

## Identity, Cut, and Structural Rules

No proof rules — semantics is set-theoretic: a formula denotes its solution set in $\mathbb{R}^n$, and quantification ranges over real coordinates.

## Connective Rules

Boolean combinations of polynomial comparisons $t = 0$ and $t < 0$, with existential and universal quantification over real variables.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{the existential theory of } (\mathbb{R}, +, \cdot, <) \text{ is decidable (Tarski; in NP — the ETR problem)}
&& (\text{decidability}) \\
&\text{evaluation agrees with the associated multivariate polynomial}
&& (\texttt{eval\_toPolynomial}) \\
&\text{renaming variables pulls back solution sets}
&& (\texttt{solutionSet\_rename})
\end{aligned}$$

_The full first-order theory of $\mathbb{R}$ (with all quantifiers) is also decidable by quantifier elimination; see `Full_FO_Theory_of_ℝ.md`._
$$
