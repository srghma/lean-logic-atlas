# FDE (First-Degree Entailment / Belnap–Dunn Four-Valued Logic)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a four-valued propositional logic; validity and consequence are decidable, and it cannot express arithmetic).

_First-degree entailment, the Belnap–Dunn four-valued logic. The truth-value algebra `TruthValue ι` is parameterized by an index type $\iota$ of indeterminate truth values, together with two determinate values $\mathrm{det}\; true$ and $\mathrm{det}\; false$. Under the truth order $\mathrm{det}\; false \leq indet\; x \leq \mathrm{det}\; true$ (with distinct indeterminate values pairwise incomparable), $TruthValue\; \iota$ forms a height-2 bounded modular lattice $M_\iota$ equipped with an involutive order-reversing De Morgan negation `neg` that swaps $\mathrm{det}\; true$ and $\mathrm{det}\; false$ and fixes every indeterminate value. With $\iota = Bool$ this is the Belnap–Dunn four-valued truth lattice (Dunn, Section 3)._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{truth values:} &\quad \mathrm{det}\; b \;\mid\; indet\; x \qquad (b \in \mathrm{Bool},\; x : \iota) \\
\text{order:} &\quad \mathrm{det}\; false \leq indet\; x \leq \mathrm{det}\; true \quad (\text{distinct indeterminates incomparable}) \\
\text{operations:} &\quad neg \text{ (De Morgan, involutive)},\; conj \;(\sqcap),\; disj \;(\sqcup),\; eqv,\; iff
\end{aligned}
$$

The algebra provides a two-valued equality connective `eqv` and a symmetric biconditional `iff` (which returns $\mathrm{det}\; true$ on equal values, acts as identity at $\mathrm{det}\; true$ and negation at $\mathrm{det}\; false$, and returns $\mathrm{det}\; false$ on distinct indeterminate values). `TruthValue ι ≃ Bool ⊕ ι` (`toSum`), and `card (TruthValue ι) = card ι + 2`.

## Identity, Cut, and Structural Rules

No proof rules in the algebra module — the lattice structure gives $\bot = \mathrm{det}\; false$, $\top = \mathrm{det}\; true$, $\sqcap = conj$, $\sqcup = disj$, and the De Morgan laws `neg_antitone`, `neg_conj`, `neg_disj`.

## Connective Rules

The truth-table operations: negation `neg` (swaps the determinate values, fixes indeterminates), conjunction `conj` (meet), disjunction `disj` (join), equality `eqv`, and biconditional `iff`.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{De Morgan laws: } neg(x \sqcap y) = neg(x) \sqcup neg(y), \quad neg(x \sqcup y) = neg(x) \sqcap neg(y)
&& (\text{bounded modular lattice with De Morgan negation}) \\
&\text{functoriality: } map \text{ preserves } conj, disj, eqv, iff \text{ along injective maps}
&& (\texttt{map\_conj\_of\_injective} \text{ etc.}) \\
&\text{the same algebra at } \iota = Unit \text{ yields Kleene's strong } K_3 \text{ and Priest's } LP
&& (\text{unification of many-valued logics})
\end{aligned}$$

_The paraconsistent consequence relations (single-designated vs. paraconsistent designated sets) are developed in the companion modules for FDE/LP/$\infty$-valued logics._
$$
