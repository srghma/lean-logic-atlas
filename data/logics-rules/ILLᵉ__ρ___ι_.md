# Extended Intuitionistic Linear Logic ($\mathbf{ILL^e}_{\rho}$ / $\mathbf{ILL^e}_{\iota}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional linear logic; cannot express arithmetic).

_Extended intuitionistic linear logic: the full linear language shared with $\mathbf{CLL}$, with both exponentials $!$ and $?$ and linear negation $\neg$. The calculi are $\mathbf{ILC}$ ($\iota = \mathrm{false}$) and $\mathbf{ILC}_\iota$ ($\iota = \mathrm{true}$, adding the weakly distributive rules). Formalized as `ILLe.ILC` in `RequestProject/Logics/Calculi.lean`._

## Formulas and Abbreviations

$$A, B ::= X \mid \top \mid \bot \mid 1 \mid 0 \mid A \otimes B \mid A \mathbin{⅋} B \mid A \,\&\, B \mid A \oplus B \mid {\neg}A \mid {!A} \mid {?A}$$

$$A \multimap B := ({\neg}A) \mathbin{⅋} B \qquad (\text{up-linear implication})$$

## Identity, Cut, and Structural Rules

Contexts $\Delta, \Gamma$ are multisets (exchange is implicit).

$$ \dfrac{}{A \vdash A} \quad (\mathrm{id})
\qquad
\dfrac{\Delta \vdash B, \Gamma \quad B, \Delta' \vdash \Gamma'}{\Delta, \Delta' \vdash \Gamma, \Gamma'} \quad (\mathrm{cut})$$

Structural rules for the exponentials:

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

The connective rules have the same shapes as in $\mathbf{LLK}$: units $1_R, 0_L, \top_L, \top_R, \bot_L, \bot_R$; multiplicatives $\otimes_L, \otimes_R, {\mathbin{⅋}}_L, {\mathbin{⅋}}_R$; additives $\&_{Li}, \&R, \oplus_L, \oplus_{Ri}$; and linear negation ${\neg}L, {\neg}R$.

## Additional Laws ($\mathbf{ILC}_\iota$ Only: Weakly Distributive Rules)

$\mathbf{ILC}_\iota$ ($\iota = \mathrm{true}$) additionally has the two **weakly distributive rules**:

$$\dfrac{!\Delta, !A \vdash {?}\Gamma}{!\Delta, !?A \vdash {?}\Gamma} \quad ({!?}L^{!?})
\qquad
\dfrac{!\Delta \vdash {?}B, {?}\Gamma}{!\Delta \vdash {?!}B, {?}\Gamma} \quad ({?!}R^{!?})$$

_These rules are not sound in arbitrary Girard quantales; soundness is stated for $\mathbf{ILC}$ ($\iota = \mathrm{false}$)._
$$
