# CDCL (Conflict-Driven Clause Learning)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (SAT solving procedure / refutation system; cannot express arithmetic).

_Conflict-driven clause learning as run by solvers, on the trails and states of the CDCL transition system. The steps are: **unit propagation** while no clause is false; **decide** only if no clause is false and no unit propagation applies; **restart** whenever the current trail falsifies no clause; **fail** if a clause is false and there is no decision; and **learn and backjump** at a conflict, for a clause allowed by the learning scheme that is an *asserting clause* — it follows from the database, it is false, and exactly one of its literals is falsified at the newest decision level. First-UIP conflict analysis yields both a learning scheme and an analysis scheme._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{trail } M &::= \text{a sequence of assigned literals with decision levels} \\
\text{database } F &::= \text{a set of clauses} \\
\text{asserting clause } C &::= F \vdash C,\quad C \text{ false under } M,\quad \text{exactly one literal falsified at the newest level}
\end{aligned}
$$

A _learning scheme_ is a predicate $P\, M\, F\, C$ saying which clauses may be learned at trail $M$ with database $F$; `IsLearningScheme` requires that $P$ allows an asserting clause at every conflict above level $0$, and `IsAnalysisScheme` restricts $P$ to clauses obtained from a false clause of the database by resolving with the reasons of trail literals.

## Identity, Cut, and Structural Rules

The transition relation `EagerStep` on states (trail + database): every step other than a restart is made of steps of DPLL with learning, so a run ending in `fail` shows unsatisfiability. A run ending in `fail` after $k$ steps yields a resolution refutation with at most $|\varphi| + n \cdot k$ lines, where $n$ is the number of variables of $\varphi$.

## Connective Rules

$$ \begin{aligned}
&\textbf{unit propagation:} && \text{while no clause is false, extend the trail by implied unit literals} \\
&\textbf{decide:} && \text{if no clause is false and no unit propagation applies, assign a fresh decision literal} \\
&\textbf{restart:} && \text{whenever the current trail falsifies no clause, reset to level } 0 \\
&\textbf{fail:} && \text{if a clause is false and there is no decision, the run ends — unsatisfiable} \\
&\textbf{learn + backjump:} && \text{at a conflict, learn an asserting clause } C \text{ and cut the trail back to the lowest} \\
& && \text{level at which a literal of } C \text{ is implied by } C, \text{ then add that literal}
\end{aligned}$$

## Additional Laws (if applicable)

$$\begin{aligned}
&\text{first-UIP analysis is a learning scheme and an analysis scheme}
&& (\text{Pipatsrisawat–Darwiche}) \\
&\text{a run ending in } \mathrm{fail} \text{ shows unsatisfiability}
&& (\text{soundness}) \\
&\text{resolution polynomially simulates CDCL: a } k \text{-step failing run gives a resolution refutation with} \\
&\qquad \text{at most } |\varphi| + n \cdot k \text{ lines}
&& (\text{resolution simulation})
\end{aligned}$$
$$
