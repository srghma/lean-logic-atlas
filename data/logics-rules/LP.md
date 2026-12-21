# Logic of Paradox ($\mathbf{LP}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a decidable many-valued propositional logic; it cannot express arithmetic).

_Priest's Logic of Paradox: the three-valued paraconsistent logic with values $\{0, \tfrac12, 1\}$ (determinate false, indeterminate, determinate true), in which the **Law of Excluded Middle holds** but **explosion fails** — contradictions can be true without entailing everything. It is the $\iota = \mathrm{Unit}$ specialization of the parameterized truth-value lattice `TruthValue ι` with the **paraconsistent matrix** (designated values $\{v \mid v \neq \mathrm{det}\,\mathrm{false}\} = \{\tfrac12, 1\}$)._

_Formalized in cslib-frontier: `Logics/Paraconsistent/TruthValue.lean` (truth-value algebra `TruthValue ι`, verified) and `Logics/Paraconsistent/InfiniteValued.lean` (formulas, matrices, finite-domain reduction, decidability, Dugundji hierarchy, verified)._

## Formulas and Abbreviations

_Propositional formulas over atoms $p$, with primitive connectives $\top$, $\neg$, $\land$, and the two equality/biconditional connectives $\Leftrightarrow$ (`eqv`), $\leftrightarrow$ (`iff`):_

$$
A, B ::= p \mid \top \mid \neg A \mid A \land B \mid A \Leftrightarrow B \mid A \leftrightarrow B
$$

$$
\bot := \neg \top, \qquad A \lor B := \neg (\neg A \land \neg B), \qquad A \Rightarrow B := A \Leftrightarrow (A \land B) \quad (\text{determinate implication}), \qquad A \Rightarrow\!\!\Rightarrow B := A \leftrightarrow (A \land B) \quad (\text{general implication})
$$

## Truth-Value Algebra and Connective Rules

_Values: $\mathrm{det}\,\mathrm{false} = 0$, $\mathrm{indet}\ x$ (indeterminate), $\mathrm{det}\,\mathrm{true} = 1$; the truth order $0 \leq \tfrac12 \leq 1$ makes `TruthValue ι` a height-2 bounded modular lattice. Negation swaps the determinate values and **fixes every indeterminate value**:_

$$
\neg 0 = 1, \qquad \neg 1 = 0, \qquad \neg \tfrac12 = \tfrac12
$$

_Conjunction is the meet in the truth order (idempotent, identity $1$, absorbing $0$, and $0$ on distinct indeterminate values); disjunction is its De Morgan dual:_

$$
\begin{aligned}
A \land B &::= \text{meet}:\quad \tfrac12 \land \tfrac12 = \tfrac12,\quad \tfrac12 \land 1 = \tfrac12,\quad \tfrac12 \land 0 = 0 \\
A \lor B &:= \neg(\neg A \land \neg B):\quad \tfrac12 \lor \tfrac12 = \tfrac12,\quad \tfrac12 \lor 0 = \tfrac12,\quad 0 \lor 1 = 1
\end{aligned}
$$

_The derived connectives: $A \Leftrightarrow B$ is the two-valued equality ($1$ iff $A = B$, else $0$); $A \leftrightarrow B$ is the symmetric biconditional ($1$ on equal arguments, identity at $1$, negation at $0$, $0$ on distinct indeterminate values). Semantic consequence $\Gamma \vDash A$ of the paraconsistent matrix requires every designated value ($\neq 0$) of all premises to make the conclusion designated._

## Additional Laws ($\mathbf{LP}$ vs. the single-designated matrix)

$$
\begin{aligned}
A \lor \neg A & \text{ is valid for every } \iota && (\text{Law of Excluded Middle holds}) \\
\{A, \neg A\} \not\vDash B \quad (A \neq B) && (\text{paraconsistency: explosion fails}) \\
\neg(A \land B) & \Leftrightarrow (\neg A \lor \neg B) && (\text{De Morgan laws; negation is involutive}) \\
\end{aligned}
$$

_By contrast, the **single-designated matrix** (designated $= \{1\}$) is explosive ($\{A, \neg A\} \vDash B$ vacuously) and paracomplete ($A \lor \neg A$ is not valid when $\iota$ is nonempty); on the $\{\neg, \land, \lor\}$ fragment at $\iota = \mathrm{Unit}$ it agrees with strong Kleene $\mathbf{K}_3$._

_Further laws of the formalization:_

$$
\begin{aligned}
&\text{finite-domain reduction: validity over any } \iota \text{ with enough indeterminates reduces to the } (|\mathrm{atoms}(\varphi)| + 2)\text{-valued logic over } \mathrm{Fin}\;|\mathrm{atoms}(\varphi)| \\
&\text{validity is decidable over finite and infinite indeterminate domains} \\
&\text{Dugundji pigeonhole formulas give a strict hierarchy of finite-valued logics} \\
&\text{the infinite-valued logic has no finite characteristic matrix}
\end{aligned}
$$
