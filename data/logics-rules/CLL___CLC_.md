# Classical Linear Logic without Polarities ($\mathbf{CLL^-}$ / $\mathbf{CLC}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional linear logic; cannot express arithmetic).

_Unpolarized classical linear logic: formulas carry no polarity distinction. The calculus $\mathbf{CLC}$ has multisets on the left and finsets on the right; contraction on the right is absorbed by finset idempotence. Formalized as `CLLneg.CLC` in `RequestProject/Logics/Calculi.lean`._

## Formulas and Abbreviations

$$A, B ::= X \mid \mathrm{tt} \mid \bot \mid A \land B \mid A \oplus B \mid A \multimap B \mid {!A}$$

$$A^\star := (A \multimap \bot) \qquad (\text{classical linear negation})$$

## Identity, Cut, and Structural Rules

Contexts: $\Delta$ is a multiset (left), $\Gamma$ is a finset (right); exchange is implicit.

$$ \dfrac{}{A \vdash A} \quad (\mathrm{id})
\qquad
\dfrac{!\Delta \vdash B, \Gamma \quad !\Delta', !B \vdash \Gamma'}{!\Delta, !\Delta' \vdash \Gamma, \Gamma'} \quad (\mathrm{cut}^!)$$

$$\dfrac{\Delta \vdash \Gamma}{!A, \Delta \vdash \Gamma} \quad (!W)
\qquad
\dfrac{\Delta \vdash \Gamma}{\Delta \vdash B, \Gamma} \quad (\mathrm{weak}_R)
\qquad
\dfrac{!A, !A, \Delta \vdash \Gamma}{!A, \Delta \vdash \Gamma} \quad (!C)$$

$$\dfrac{!\Delta, A \vdash \Gamma}{!\Delta, !A \vdash \Gamma} \quad (!D)
\qquad
\dfrac{!\Delta \vdash B, \Gamma}{!\Delta \vdash !B, \Gamma} \quad (!R^!)$$

## Connective Rules

Units:

$$\dfrac{}{\vdash \mathrm{tt}} \quad (\mathrm{tt}_R)
\qquad
\dfrac{!\Delta \vdash \Gamma}{!\Delta, \mathrm{tt} \vdash \Gamma} \quad (\mathrm{tt}_L^!)
\qquad
\dfrac{}{\bot \vdash} \quad (\bot_L)
\qquad
\dfrac{\Delta \vdash \Gamma}{\Delta \vdash \bot, \Gamma} \quad (\bot_R)$$

Connectives:

$$\dfrac{!\Delta, A_1 \vdash \Gamma}{!\Delta, A_1 \land A_2 \vdash \Gamma} \quad (\land_{L1}^!)
\qquad
\dfrac{!\Delta, A_2 \vdash \Gamma}{!\Delta, A_1 \land A_2 \vdash \Gamma} \quad (\land_{L2}^!)
\qquad
\dfrac{\Delta \vdash B_1, \Gamma \quad \Delta \vdash B_2, \Gamma}{\Delta \vdash B_1 \land B_2, \Gamma} \quad (\land_R)$$

$$\dfrac{!\Delta, A_1 \vdash \Gamma \quad !\Delta, A_2 \vdash \Gamma}{!\Delta, A_1 \oplus A_2 \vdash \Gamma} \quad (\oplus_L^!)
\qquad
\dfrac{\Delta \vdash B_1, \Gamma}{\Delta \vdash B_1 \oplus B_2, \Gamma} \quad (\oplus_{R1})
\qquad
\dfrac{\Delta \vdash B_2, \Gamma}{\Delta \vdash B_1 \oplus B_2, \Gamma} \quad (\oplus_{R2})$$

$$\dfrac{!\Delta, B \vdash \Gamma \quad \Theta \vdash A, \Xi}{!\Delta, \Theta, !(A \multimap B) \vdash \Gamma, \Xi} \quad (\multimap_L^!)
\qquad
\dfrac{!\Delta, A \vdash B, \Gamma}{!\Delta \vdash A \multimap B, \Gamma} \quad (\multimap_R^!)$$
$$
