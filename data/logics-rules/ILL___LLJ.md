# Intuitionistic Linear Logic ($\mathbf{ILL}$ / $\mathbf{LLJ}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional linear logic; cannot express arithmetic).

_Intuitionistic linear logic: single-conclusion sequents (the right-hand side has at most one formula); contexts $\Delta$ are multisets (exchange is implicit). Formalized as `ILL.LLJ` in `RequestProject/Logics/Calculi.lean`._

_Notational convention (this project): $\top$ is the unit of $\otimes$; $\multimap$ is the up-linear implication._

## Formulas and Abbreviations

$$A, B ::= X \mid \top \mid A \otimes B \mid A \,\&\, B \mid A \oplus B \mid A \multimap B \mid {!A}$$

## Identity, Cut, and Structural Rules

$$ \dfrac{}{A \vdash A} \quad (\mathrm{id})
\qquad
\dfrac{\Delta \vdash B \quad B, \Delta' \vdash \gamma}{\Delta, \Delta' \vdash \gamma} \quad (\mathrm{cut})$$

Structural rules for the exponential $!$:

$$\dfrac{\Delta \vdash \gamma}{!A, \Delta \vdash \gamma} \quad (!W)
\qquad
\dfrac{!A, !A, \Delta \vdash \gamma}{!A, \Delta \vdash \gamma} \quad (!C)
\qquad
\dfrac{A, \Delta \vdash \gamma}{!A, \Delta \vdash \gamma} \quad (!D)
\qquad
\dfrac {!\Delta \vdash B}{!\Delta \vdash !B} \quad (!R)$$

## Connective Rules

Units:

$$\dfrac{\Delta \vdash \gamma}{\Delta, \top \vdash \gamma} \quad (\top_L)
\qquad
\dfrac{}{\vdash \top} \quad (\top_R)$$

Multiplicative conjunction:

$$\dfrac{\Delta, A_1, A_2 \vdash \gamma}{\Delta, A_1 \otimes A_2 \vdash \gamma} \quad (\otimes_L)
\qquad
\dfrac{\Delta_1 \vdash B_1 \quad \Delta_2 \vdash B_2}{\Delta_1, \Delta_2 \vdash B_1 \otimes B_2} \quad (\otimes_R)$$

Additives:

$$\dfrac{\Delta, A_i \vdash \gamma}{\Delta, A_1 \,\&\, A_2 \vdash \gamma} \quad (\&_{Li})
\qquad
\dfrac{\Delta \vdash B_1 \quad \Delta \vdash B_2}{\Delta \vdash B_1 \,\&\, B_2} \quad (\&R)$$

$$\dfrac{\Delta, A_1 \vdash \gamma \quad \Delta, A_2 \vdash \gamma}{\Delta, A_1 \oplus A_2 \vdash \gamma} \quad (\oplus_L)
\qquad
\dfrac{\Delta \vdash B_i}{\Delta \vdash B_1 \oplus B_2} \quad (\oplus_{Ri})$$

Up-linear implication:

$$\dfrac{\Delta \vdash A \quad B, \Gamma \vdash \gamma}{\Delta, \Gamma, A \multimap B \vdash \gamma} \quad (\multimap_L)
\qquad
\dfrac{A, \Delta \vdash B}{\Delta \vdash A \multimap B} \quad (\multimap_R)$$
$$
