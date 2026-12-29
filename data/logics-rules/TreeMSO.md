# TreeMSO (Monadic Second-Order Logic on Finite Trees)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (MSO on finite ranked trees is decidable — Thatcher–Wright — and cannot express arithmetic).

_Monadic second-order logic over finite ranked trees `RTree A` over a finite ranked alphabet $A$ (Thomas, Vol. III, Ch. 7, §3.2; Thatcher–Wright; Comon et al.). A finite ranked tree $t$ is viewed as the relational structure $(t.\mathrm{Pos}, (S_k)_{k < A.\mathrm{maxRank}}, (P_f)_{f : A.\mathrm{Symbol}})$ with equality: the domain $t.\mathrm{Pos}$ is the finite, nonempty, prefix-closed set of 0-based child-index addresses; for each symbol $f$ the unary predicate $P_f(x)$ holds iff $t.\mathrm{label}\; x = f$; for each $k$ the binary $k$-th child relation $S_k(x, y)$ holds iff $y.\mathrm{val} = x.\mathrm{val} \mathbin{+\!+} [k]$. First-order equality $x = y$ and set membership $x \in X$ are atomic formulas._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= x = y \;\mid\; x \in X \;\mid\; P_f(x) \;\mid\; S_k(x, y) \;\mid\; \bot \;\mid\; A \Rightarrow B \;\mid\; \exists x.\, A \;\mid\; \exists X.\, A \\
&\quad (x, y \text{ position variables};\; X \text{ set variables};\; f \text{ a tree symbol};\; k < \mathrm{maxRank})
\end{aligned}
$$

Variables are de Bruijn-indexed: `Formula A m n` has $m$ free first-order (position) variables and $n$ free monadic second-order (set) variables, and quantifiers bind `Fin.last`. The root predicate (`Formula.root`) and the tree prefix/ancestor order (`Formula.isPrefix`) are derived formulas in this signature.

## Identity, Cut, and Structural Rules

No proof rules — semantics `Formula.Realize` is satisfaction in the tree structure. Derived formulas are characterized by `realize_root` (the root) and `realize_isPrefix` (the prefix/ancestor relation); existential closure over set variables is `realize_exSets`.

## Connective Rules

Atoms $x = y$, $x \in X$, $P_f(x)$, $S_k(x, y)$; connectives $\bot$, $\Rightarrow$; quantifiers over positions and over set variables (with derived $\neg$, $\top$, $\land$, $\lor$, $\forall$, $\forall X$, finite conjunctions/disjunctions).

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{the root predicate and prefix order are definable from the child relations}
&& (\text{derived formulas}) \\
&\text{MSO on finite ranked trees is decidable and defines exactly the regular tree languages (Thatcher–Wright)}
&& (\text{tree-automata equivalence})
\end{aligned}$$
$$
