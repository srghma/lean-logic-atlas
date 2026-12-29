# K3 (matrix) (Strong Kleene Three-Valued Matrix)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a three-valued propositional matrix; validity and consequence are decidable, and it cannot express arithmetic).

_The strong Kleene three-valued truth values / matrices, as the $\iota = Unit$ specialization of the parameterized truth lattice `TruthValue ι`. Under the truth order $\mathrm{det}\; false < indet\; x < \mathrm{det}\; true$, the three values $\{\mathrm{false}, \mathrm{unknown}, \mathrm{true}\}$ form a height-2 bounded modular lattice with an involutive order-reversing De Morgan negation `neg` that swaps $\mathrm{true}$ and $\mathrm{false}$ and fixes the indeterminate value (Kleene, Section 64). Alongside meet (`conj`) and join (`disj`), the algebra provides a two-valued equality connective `eqv` and a symmetric biconditional `iff`._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{values:} &\quad \{\mathrm{det}\; false,\; indet\; \ast,\; \mathrm{det}\; true\} \;=\; \{F, U, T\} \qquad (\iota = Unit) \\
\text{order:} &\quad F < U < T \qquad (\text{information / truth order}) \\
\text{operations:} &\quad neg,\; conj\; (\sqcap),\; disj\; (\sqcup),\; eqv,\; iff
\end{aligned}
$$

The single-designated matrix (designated $= \{T\}$) yields strong Kleene $K_3$ on the $\{neg, conj, disj\}$ fragment; the paraconsistent matrix (designated $= \{v \mid v \neq F\}$) yields Priest's $LP$ on the same fragment.

## Identity, Cut, and Structural Rules

No proof rules in the matrix module — the bounded modular lattice structure gives $\bot = F$, $\top = T$, $\sqcap = conj$, $\sqcup = disj$.

## Connective Rules

Strong Kleene truth tables: $neg$ swaps $T \leftrightarrow F$ and fixes $U$; $conj$ is the meet and $disj$ the join in the truth order; `eqv` is the two-valued equality connective and `iff` the symmetric biconditional.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{De Morgan laws hold: } neg(x \sqcap y) = neg(x) \sqcup neg(y) \text{ and dually}
&& (\text{De Morgan negation}) \\
&\text{the algebra unifies classical logic (} \iota = \emptyset\text{), } K_3 \text{ and } LP \text{ (} \iota = Unit\text{), and FDE (} \iota = Bool\text{)}
&& (\text{parameterized truth lattice}) \\
&\text{the full proof-theoretic development (3-sided sequent calculus, natural deduction, soundness, completeness, cut elimination, compactness, decidability) is in the manyvalued repository}
&& (\text{companion development})
\end{aligned}$$

_The cslib repository defines the K3 truth algebra directly (`Kleene.Value`: the three-valued lattice with the information order); cslib-frontier recovers K3 as the $\iota = Unit$ specialization of `TruthValue`._
$$
