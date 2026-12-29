# Polynomial Terms over ℝ (Polynomial Arithmetic Terms over the Reals)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a term language for polynomial arithmetic over $\mathbb{R}$; decidable equality of polynomial functions, no arithmetic on $\mathbb{N}$).

_Expression trees contain integer constants, finite variable indices, addition and multiplication. This is the term language of the real-arithmetic development: a dedicated expression grammar retains integer coefficients and a concrete input encoding, and `Term.toPolynomial` connects it to Mathlib's mathematical polynomials._

## Formulas and Abbreviations

$$
t ::= c \;\mid\; x_i \;\mid\; t_1 + t_2 \;\mid\; t_1 \cdot t_2 \qquad (c \in \mathbb{Z} \text{ an integer constant};\; x_i \text{ a finite variable index};\; t \text{ a polynomial term over } \mathbb{R})
$$

Boolean formulas compare such expressions with zero (`Formula`), and their semantics is a subset of real coordinate space.

## Identity, Cut, and Structural Rules

No proof rules — terms denote polynomial functions $\mathbb{R}^n \to \mathbb{R}$.

## Connective Rules

The term formers: integer constants, variable indices, addition, and multiplication.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{evaluation of a term agrees with the associated multivariate polynomial}
&& (\texttt{Term.eval\_toPolynomial}) \\
&\text{renaming variables pulls back solution sets of formulas built from terms}
&& (\texttt{Formula.solutionSet\_rename})
\end{aligned}$$

_This is the shared term language of the existential theory of the reals (ETR) and the full first-order theory of $\mathbb{R}$._
$$
