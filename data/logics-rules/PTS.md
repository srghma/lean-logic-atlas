# PTS (Pure Type Systems)

> **Gödel Incompleteness Status:** **Can prove Gödel 1 and Gödel 2** (pure type systems with sufficiently strong sorts, e.g. the lambda cube's higher orders, can formalize arithmetic and type theory internally; consistency of the system itself is a separate question). _(The syntax module itself is just binding and substitution.)_

_Annotated lambda terms and dependent products share one de Bruijn binding operation. Sorts are arbitrary; typing axioms and product rules are supplied separately. Unlike the existing locally nameless untyped syntax, terms contain type annotations and dependent products, and substitution acts on these annotations too. This is the sort-constant specialization of the syntax in Barendregt, Definition 3.2; bound variables are natural-number indices._

## Formulas and Abbreviations

$$
\begin{aligned}
T &::= \mathrm{Var}\; i \;\mid\; \mathrm{Sort}\; s \;\mid\; \prod\, (A, B) \;\mid\; \lambda\, (A, T) \;\mid\; T_1 \; T_2 \qquad (i \in \mathbb{N} \text{ a de Bruijn index};\; s \text{ a sort}) \\
&\quad \text{terms contain type annotations } A \text{ and dependent products } \prod(A, B)
\end{aligned}
$$

## Identity, Cut, and Structural Rules

No typing rules in the syntax module — typing axioms and product rules are supplied separately. Binding and substitution are capture-avoiding: renaming is functorial (`rename_rename`), simultaneous substitutions compose (`subst_subst`), and substitution commutes with beta instantiation (`subst_instantiate`).

## Connective Rules

The term formers: variables, sorts, dependent products $\prod(A, B)$ (written $\Pi x : A.\, B$), lambda abstractions $\lambda x : A.\, T$, and applications $T_1\; T_2$ — all sharing one de Bruijn binding operation.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{renaming is functorial and capture-avoiding substitution composes}
&& (\texttt{rename\_rename}, \texttt{subst\_subst}) \\
&\text{substitution commutes with beta instantiation}
&& (\texttt{subst\_instantiate})
\end{aligned}$$

_The lambda cube (the full PTS with its typing rules) is a companion development; this module provides the annotated de Bruijn syntax._
$$
