# Intuitionistic Propositional Logic ($\mathbf{IPC}$ / $\mathbf{IL}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable, complete propositional logic; cannot express arithmetic).

_Extends $\mathbf{MPC}$ with ex falso quodlibet ($\mathrm{ff}\_L$); corresponds to Intuitionistic Sequent Calculus ($\mathbf{LJ}$). Single-conclusion sequents ($\gamma$ is at most one formula); contexts $\Delta$ are multisets (exchange is implicit)._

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

## Principle of Explosion (Additional Rule over $\mathbf{MPC}$)

$$
\dfrac{}{\mathrm{ff}, \Delta \vdash \gamma} \quad (\mathrm{ff}_L)
$$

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

## Fundamental $\mathbf{IPC}$ Law (not provable in $\mathbf{MPC}$)

$$
\mathrm{ff} \Rightarrow A \qquad (\text{ex falso quodlibet})
$$

## Useful Laws of $\mathbf{IPC}$ (already provable in $\mathbf{MPC}$)

$$
\begin{aligned}
\neg(A \lor B) &\Leftrightarrow (\neg A \land \neg B) && (\text{De Morgan 1}) \\
(\neg A \lor \neg B) &\Rightarrow \neg(A \land B) && (\text{De Morgan 2, one direction}) \\
&\neg\neg(A \lor \neg A) && (\text{double-negated LEM})
\end{aligned}
$$
