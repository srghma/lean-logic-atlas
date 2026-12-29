# FOᵏ (First-Order Logic with $k$ Variables)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (the $k$-variable fragment of decidable first-order logic over finite structures; cannot express arithmetic without additional vocabulary).

_The $k$-variable fragment $\mathrm{FO}^k$ of first-order logic consists of the formulas that use at most $k$ distinct variable names, each of which may be quantified again inside its own scope. Reusing names gives these formulas more power than their number of variables suggests: on linear orders, a formula with two variables can say that there are at least $n$ elements, for every $n$ (Libkin, formula (11.4)). The syntax is quantifier-generic `GenFormula Q L k` whose variables are `Fin k`; instantiating at the existential quantifier yields $\mathrm{FO}^k$._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= x_i = x_j \;\mid\; R(x_{i_1}, \dots, x_{i_n}) \;\mid\; \bot \;\mid\; A \Rightarrow B \;\mid\; \exists x_i.\, A \qquad (i, j < k) \\
&\quad \text{with variables drawn from } \mathrm{Fin}\; k \text{ only, re-quantifiable in their own scope}
\end{aligned}
$$

Derived connectives: $\neg$, $\land$, $\lor$, $\forall$, finite conjunctions/disjunctions (`iInf`, `iSup`). The vocabulary is relational: atomic formulas are equations between variables and relation symbols applied to variables; function and constant symbols are simply not used. The translation `Formula.toFormula` into Mathlib's $L$-formulas over $\mathrm{Fin}\; k$ preserves truth and quantifier rank, so $\mathrm{FO}^k$ is a fragment of ordinary first-order logic.

## Identity, Cut, and Structural Rules

No proof rules — semantics `GenFormula.Realize`: truth depends only on the values of the free variables (`realize_congr`).

## Connective Rules

Single-variable quantifiers $\exists x_i$, $\forall x_i$ range over the $k$ available variable names; a quantifier may re-bind a name already in scope, shadowing the outer binding.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{the translation to ordinary first-order logic preserves truth and quantifier rank}
&& (\text{fragment of FOL}) \\
&\text{on linear orders, } \mathrm{FO}^2 \text{ can express } \text{``there are at least } n \text{ elements'' for every } n
&& (\text{power of variable reuse})
\end{aligned}$$

_The counting extension $\mathrm{C}^k$ (counting quantifiers $\exists^{\geq m}$) is in the companion file `Cᵏ.md`._
$$
