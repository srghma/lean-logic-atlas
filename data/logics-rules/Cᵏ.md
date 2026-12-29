# Cᵏ (Counting Logic with $k$ Variables)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (the $k$-variable counting fragment over finite structures; satisfiability is decidable and it cannot express arithmetic without additional vocabulary).

_The $k$-variable counting logic $\mathrm{C}^k$ extends $\mathrm{FO}^k$ by the *counting quantifiers* $\exists^{\geq m} x_i\, \varphi$ — "at least $m$ values of the variable $x_i$ satisfy $\varphi$" (Cai–Fürer–Immerman, Section 3.2). Over a fixed number of variables, counting quantifiers add expressive power: the sentence $\exists^{\geq 3} x_0\, \top$ uses one variable, but no one-variable first-order sentence separates a three-element set from a two-element one. The same generic syntax `GenFormula Q L k` is instantiated at the counting quantifier kind, inheriting derived connectives, quantifier rank, free variables, and congruence._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= \dots \;\mid\; \exists^{\geq m} x_i.\, A \;\mid\; \exists^{= m} x_i.\, A \qquad (i < k) \\
\exists x_i.\, A &:= \exists^{\geq 1} x_i.\, A, & \forall x_i.\, A &:= \neg \exists^{\geq 1} x_i.\, \neg A
\end{aligned}
$$

Truth uses `Set.encard`, so it is meaningful in infinite structures too: $\exists^{\geq m} x_i\, \varphi$ holds when the set of values of $x_i$ satisfying $\varphi$ has at least $m$ elements; $\exists^{= m}$ holds when it has exactly $m$.

## Identity, Cut, and Structural Rules

No proof rules — semantics is inherited from the generic quantifier interface; bijections preserve counting quantifiers (`CountingQuant.eval_iff_of_equiv`).

## Connective Rules

The counting quantifiers $\exists^{\geq m} x_i$ and $\exists^{= m} x_i$ bind one of the $k$ variable names; the ordinary existential and universal quantifiers are derived from $\exists^{\geq 1}$.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{the embedding } \mathrm{FO}^k \hookrightarrow \mathrm{C}^k \text{ preserves truth, quantifier rank, and free variables}
&& (\text{fragment embedding}) \\
&\text{bijections preserve the meaning of counting quantifiers}
&& (\text{isomorphism invariance})
\end{aligned}$$

_References: Cai–Fürer–Immerman (variable lower bounds for graph identification); Immerman, Descriptive Complexity, Section 12.3._
$$
