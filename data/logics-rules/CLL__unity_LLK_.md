# Classical Linear Logic ($\mathbf{CLL}$ / $\mathbf{LLK}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional linear logic; cannot express arithmetic).

_Full classical linear logic: the formula language coincides with $\mathbf{ILL^e}$ (linear negation $\neg$ plays the role of $({\cdot})^\perp$). The calculus $\mathbf{LLK}$ works on multisets on both sides; exchange is implicit. Formalized as `CLL.LLK` in `RequestProject/Logics/Calculi.lean`._

_Notational convention (this project): $\top$ is the unit of $\otimes$ and $1$ is the unit of $\&$ (the traditional notations are swapped)._

## Formulas and Abbreviations

$$A, B ::= X \mid \top \mid \bot \mid 1 \mid 0 \mid A \otimes B \mid A \mathbin{⅋} B \mid A \,\&\, B \mid A \oplus B \mid {\neg}A \mid {!A} \mid {?A}$$

$${\neg}A = A^\perp \;(\text{linear negation}), \qquad A \multimap B := ({\neg}A) \mathbin{⅋} B$$

## Identity, Cut, and Structural Rules

$$ \dfrac{}{A \vdash A} \quad (\mathrm{id})
\qquad
\dfrac{\Delta \vdash B, \Gamma \quad B, \Delta' \vdash \Gamma'}{\Delta, \Delta' \vdash \Gamma, \Gamma'} \quad (\mathrm{cut})$$

Structural rules for the exponentials $!$ and $?$:

$$\dfrac{\Delta \vdash \Gamma}{!A, \Delta \vdash \Gamma} \quad (!W)
\qquad
\dfrac{\Delta \vdash \Gamma}{\Delta \vdash {?}B, \Gamma} \quad (?W)
\qquad
\dfrac{!A, !A, \Delta \vdash \Gamma}{!A, \Delta \vdash \Gamma} \quad (!C)
\qquad
\dfrac{\Delta \vdash {?}B, {?}B, \Gamma}{\Delta \vdash {?}B, \Gamma} \quad (?C)$$

$$\dfrac{A, \Delta \vdash \Gamma}{!A, \Delta \vdash \Gamma} \quad (!D)
\qquad
\dfrac{\Delta \vdash B, \Gamma}{\Delta \vdash {?}B, \Gamma} \quad (?D)$$

$$\dfrac{!\Delta, A \vdash {?}\Gamma}{!\Delta, {?}A \vdash {?}\Gamma} \quad (?L^{!?})
\qquad
\dfrac{!\Delta \vdash B, {?}\Gamma}{!\Delta \vdash !B, {?}\Gamma} \quad (!R^{!?})$$

## Connective Rules

Units:

$$\dfrac{}{\Delta \vdash 1, \Gamma} \quad (1_R)
\qquad
\dfrac{}{\Delta, 0 \vdash \Gamma} \quad (0_L)
\qquad
\dfrac{\Delta \vdash \Gamma}{\Delta, \top \vdash \Gamma} \quad (\top_L)
\qquad
\dfrac{}{\vdash \top} \quad (\top_R)
\qquad
\dfrac{}{\bot \vdash} \quad (\bot_L)
\qquad
\dfrac{\Delta \vdash \Gamma}{\Delta \vdash \bot, \Gamma} \quad (\bot_R)$$

Multiplicatives:

$$\dfrac{\Delta, A_1, A_2 \vdash \Gamma}{\Delta, A_1 \otimes A_2 \vdash \Gamma} \quad (\otimes_L)
\qquad
\dfrac{\Delta_1 \vdash B_1, \Gamma_1 \quad \Delta_2 \vdash B_2, \Gamma_2}{\Delta_1, \Delta_2 \vdash B_1 \otimes B_2, \Gamma_1, \Gamma_2} \quad (\otimes_R)$$

$$\dfrac{\Delta_1, A_1 \vdash \Gamma_1 \quad \Delta_2, A_2 \vdash \Gamma_2}{\Delta_1, \Delta_2, A_1 \mathbin{⅋} A_2 \vdash \Gamma_1, \Gamma_2} \quad (\mathbin{⅋}_L)
\qquad
\dfrac{\Delta \vdash B_1, B_2, \Gamma}{\Delta \vdash B_1 \mathbin{⅋} B_2, \Gamma} \quad (\mathbin{⅋}_R)$$

Additives:

$$\dfrac{\Delta, A_i \vdash \Gamma}{\Delta, A_1 \,\&\, A_2 \vdash \Gamma} \quad (\&_{Li})
\qquad
\dfrac{\Delta \vdash B_1, \Gamma \quad \Delta \vdash B_2, \Gamma}{\Delta \vdash B_1 \,\&\, B_2, \Gamma} \quad (\&R)$$

$$\dfrac{\Delta, A_1 \vdash \Gamma \quad \Delta, A_2 \vdash \Gamma}{\Delta, A_1 \oplus A_2 \vdash \Gamma} \quad (\oplus_L)
\qquad
\dfrac{\Delta \vdash B_i, \Gamma}{\Delta \vdash B_1 \oplus B_2, \Gamma} \quad (\oplus_{Ri})$$

Linear negation:

$$\dfrac{\Delta \vdash B, \Gamma}{\Delta, {\neg}B \vdash \Gamma} \quad ({\neg}L)
\qquad
\dfrac{A, \Delta \vdash \Gamma}{\Delta \vdash {\neg}A, \Gamma} \quad ({\neg}R)$$
$$
