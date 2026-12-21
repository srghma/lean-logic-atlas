# Classical Propositional Logic ($\mathbf{CPC}$ / $\mathbf{CL}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable, complete propositional logic; cannot express arithmetic).

_Extends $\mathbf{IPC}$ to multi-conclusion sequents ($\mathbf{LK}$), validating the Law of Excluded Middle. Contexts $\Delta, \Gamma$ are multisets of formulas (exchange is implicit), and all rules carry a right-hand side context $\Gamma$._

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
\dfrac{\Delta \vdash B, \Gamma \quad B, \Delta' \vdash \Gamma'}{\Delta, \Delta' \vdash \Gamma, \Gamma'} \quad (\mathrm{cut})
$$

$$
\dfrac{\Delta \vdash \Gamma}{A, \Delta \vdash \Gamma} \quad (\mathrm{weak}_L)
\qquad
\dfrac{\Delta \vdash \Gamma}{\Delta \vdash B, \Gamma} \quad (\mathrm{weak}_R)
\qquad
\dfrac{A, A, \Delta \vdash \Gamma}{A, \Delta \vdash \Gamma} \quad (\mathrm{contr}_L)
\qquad
\dfrac{\Delta \vdash B, B, \Gamma}{\Delta \vdash B, \Gamma} \quad (\mathrm{contr}_R)
$$

## Truth and Falsity Rules

$$
\dfrac{\Delta \vdash \Gamma}{\mathrm{tt}, \Delta \vdash \Gamma} \quad (\mathrm{tt}_L)^*
\qquad
\dfrac{}{\Delta \vdash \mathrm{tt}, \Gamma} \quad (\mathrm{tt}_R)
\qquad
\dfrac{}{\mathrm{ff}, \Delta \vdash \Gamma} \quad (\mathrm{ff}_L)
\qquad
\dfrac{\Delta \vdash \Gamma}{\Delta \vdash \mathrm{ff}, \Gamma} \quad (\mathrm{ff}_R)^*
$$

_\*Note: $\mathrm{tt}\_L$ and $\mathrm{ff}\_R$ are derivable from $\mathrm{weak}\_L$ and $\mathrm{weak}\_R$, respectively._

## Connective Rules ($\mathbf{LK}$)

$$
\dfrac{A_1, \Delta \vdash \Gamma}{A_1 \land A_2, \Delta \vdash \Gamma} \quad (\land_{L1})
\qquad
\dfrac{A_2, \Delta \vdash \Gamma}{A_1 \land A_2, \Delta \vdash \Gamma} \quad (\land_{L2})
\qquad
\dfrac{\Delta \vdash B_1, \Gamma \quad \Delta \vdash B_2, \Gamma}{\Delta \vdash B_1 \land B_2, \Gamma} \quad (\land_R)
$$

$$
\dfrac{A_1, \Delta \vdash \Gamma \quad A_2, \Delta \vdash \Gamma}{A_1 \lor A_2, \Delta \vdash \Gamma} \quad (\lor_L)
\qquad
\dfrac{\Delta \vdash B_1, \Gamma}{\Delta \vdash B_1 \lor B_2, \Gamma} \quad (\lor_{R1})
\qquad
\dfrac{\Delta \vdash B_2, \Gamma}{\Delta \vdash B_1 \lor B_2, \Gamma} \quad (\lor_{R2})
$$

$$
\dfrac{\Delta \vdash A, \Gamma \quad B, \Delta \vdash \Gamma}{A \Rightarrow B, \Delta \vdash \Gamma} \quad (\Rightarrow_L)
\qquad
\dfrac{A, \Delta \vdash B, \Gamma}{\Delta \vdash A \Rightarrow B, \Gamma} \quad (\Rightarrow_R)
$$

## Fundamental $\mathbf{CPC}$ Laws (in addition to $\mathbf{IPC}$)

$$
\begin{aligned}
A \lor \neg A & && (\text{Law of Excluded Middle, LEM}) \\
\neg\neg A &\Rightarrow A && (\text{Double Negation Elimination, DNE}) \\
((A \Rightarrow B) \Rightarrow A) &\Rightarrow A && (\text{Peirce's Law}) \\
(\neg B \Rightarrow \neg A) &\Rightarrow (A \Rightarrow B) && (\text{classical contraposition}) \\
\neg(A \land B) &\Leftrightarrow (\neg A \lor \neg B) && (\text{De Morgan 2}) \\
(A \Rightarrow B) &\Leftrightarrow (\neg A \lor B) && (\text{material implication})
\end{aligned}
$$
