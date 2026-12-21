# Minimal Propositional Logic ($\mathbf{MPC}$ / $\mathbf{ML}$)

_Weakest constructive propositional core: single-conclusion sequents ($\gamma$ is at most one formula), without ex falso quodlibet ($\mathrm{ff}\_L$). Contexts $\Delta$ are multisets (exchange is implicit)._

## Formulas and Abbreviations

$$
A, B ::= X \mid \mathrm{tt} \mid \mathrm{ff} \mid A \land B \mid A \lor B \mid A \Rightarrow B
$$

$$
\neg A := (A \Rightarrow \mathrm{ff}), \qquad (A \Leftrightarrow B) := (A \Rightarrow B) \land (B \Rightarrow A)
$$

## Identity, Cut, and Structural Rules

$$
\dfrac{}{A \vdash A} \quad (\mathrm{id})
\qquad
\dfrac{\Delta \vdash B \quad B, \Delta' \vdash \gamma}{\Delta, \Delta' \vdash \gamma} \quad (\mathrm{cut})
$$

$$
\dfrac{\Delta \vdash \gamma}{A, \Delta \vdash \gamma} \quad (\mathrm{weak}_L)
\qquad
\dfrac{A, A, \Delta \vdash \gamma}{A, \Delta \vdash \gamma} \quad (\mathrm{contr}_L)
\qquad
\dfrac{\Delta \vdash \gamma}{\mathrm{tt}, \Delta \vdash \gamma} \quad (\mathrm{tt}_L)^*
\qquad
\dfrac{}{\vdash \mathrm{tt}} \quad (\mathrm{tt}_R)
$$

_\*Note: $\mathrm{tt}\_L$ is derivable from $\mathrm{weak}\_L$._

## Connective Rules

$$
\dfrac{A_1, \Delta \vdash \gamma}{A_1 \land A_2, \Delta \vdash \gamma} \quad (\land_{L1})
\qquad
\dfrac{A_2, \Delta \vdash \gamma}{A_1 \land A_2, \Delta \vdash \gamma} \quad (\land_{L2})
\qquad
\dfrac{\Delta \vdash B_1 \quad \Delta \vdash B_2}{\Delta \vdash B_1 \land B_2} \quad (\land_R)
$$

$$
\dfrac{A_1, \Delta \vdash \gamma \quad A_2, \Delta \vdash \gamma}{A_1 \lor A_2, \Delta \vdash \gamma} \quad (\lor_L)
\qquad
\dfrac{\Delta \vdash B_1}{\Delta \vdash B_1 \lor B_2} \quad (\lor_{R1})
\qquad
\dfrac{\Delta \vdash B_2}{\Delta \vdash B_1 \lor B_2} \quad (\lor_{R2})
$$

$$
\dfrac{\Delta \vdash A \quad B, \Delta \vdash \gamma}{A \Rightarrow B, \Delta \vdash \gamma} \quad (\Rightarrow_L)
\qquad
\dfrac{A, \Delta \vdash B}{\Delta \vdash A \Rightarrow B} \quad (\Rightarrow_R)
$$

## Fundamental $\mathbf{MPC}$ Laws

$$
\begin{aligned}
A &\Rightarrow (B \Rightarrow A) && (\text{K / weakening}) \\
(A \Rightarrow B \Rightarrow C) &\Rightarrow ((A \Rightarrow B) \Rightarrow (A \Rightarrow C)) && (\text{S / distribution}) \\
(A \Rightarrow B) &\Rightarrow (\neg B \Rightarrow \neg A) && (\text{contraposition}) \\
A &\Rightarrow \neg\neg A && (\text{double negation intro}) \\
\neg\neg\neg A &\Leftrightarrow \neg A && (\text{triple negation})
\end{aligned}
$$
