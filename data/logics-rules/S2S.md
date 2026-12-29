# S2S (Monadic Second-Order Logic of Two Successors)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** ($\mathrm{S2S}$ is decidable — Rabin's tree theorem — and its pure form cannot express arithmetic; it is MSO over the infinite binary tree $(\{0,1\}^*, S_0, S_1)$).

_Formalizes **Rabin's theorem for infinite binary trees** (Rabin 1969; Thomas, §6.3, Theorems 6.7 and 6.8) directly on top of cslib's infinite-tree automata with parity conditions. The module provides: MSO syntax and semantics on infinite binary labeled trees; a computable compiler from S2S formulas to finite parity tree automata (using decidable complementation for negation and decidable Boolean fibers for quantifiers); the converse translation encoding accepting runs of a parity tree automaton as an S2S sentence via existential set quantification and definable infinite branches; and computable satisfiability, validity, and pure-S2S theory decision procedures._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= P_a(x) \;\mid\; \mathrm{succ}_{false}(x, y) \;\mid\; \mathrm{succ}_{true}(x, y) \;\mid\; x \in X \;\mid\; x = y \;\mid\; \bot \;\mid\; A \Rightarrow B \;\mid\; \exists x.\, A \;\mid\; \exists X.\, A \\
&\quad (x, y \text{ node variables over } \{0,1\}^*;\; X \text{ set variables};\; a \in \alpha)
\end{aligned}
$$

Here $\mathrm{succ}\; false\; x\; y$ means $y = x0$ (left successor) and $\mathrm{succ}\; true\; x\; y$ means $y = x1$ (right successor); $P_a(x)$ is the unary letter predicate. Definable tree relations include `eq`, `root`, `isPrefix`, and `isBranch` (definable infinite branches).

## Identity, Cut, and Structural Rules

No proof rules — semantics `Formula.Realize` is MSO satisfaction on the infinite binary tree. The compiler `formulaToParityTree` translates every open formula into an equivalent computable finite parity tree automaton; the converse `parityTreeSentence` encodes accepting runs as an S2S sentence.

## Connective Rules

Atoms $P_a(x)$, $\mathrm{succ}_b(x, y)$, $x \in X$, $x = y$; connectives $\bot$, $\Rightarrow$; first- and second-order quantifiers (with derived Boolean connectives).

## Additional Laws (if applicable)

$$ \begin{aligned}
&\textbf{Rabin's theorem: over a finite alphabet, an infinite binary tree language is S2S-definable} \\
&\qquad \Longleftrightarrow \text{ it is recognized by a finite parity (equivalently Rabin) tree automaton}
&& (\mathrm{S2S} = \text{parity/Rabin-tree regular}) \\
&\text{computable satisfiability, validity, and pure-S2S theory decision procedures}
&& (\text{decidability of S2S, Rabin's Theorem 6.8})
\end{aligned}$$

_The S2S namespace is distinct from finite-ranked-tree MSO (`TreeMSO`)._
$$
