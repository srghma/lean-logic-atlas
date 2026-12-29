# Intuitionistic Linear Calculus for ILᵉ ($\mathbf{INC}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional logic; cannot express arithmetic).

_The sequent calculus $\mathbf{INC}$ for extended intuitionistic logic $\mathbf{IL^e}$: sequents $\Delta \vdash \Gamma$ with $\Delta$ a finset (left) and $\Gamma$ a multiset (right); the right-hand side carries the why-not modality $?$. Formalized as `ILe.INC` in `RequestProject/Logics/Calculi.lean`._

## Formulas and Abbreviations

$$A, B ::= X \mid \top \mid \mathrm{ff} \mid A \,\&\, B \mid A \lor B \mid A \Rightarrow B \mid {?A}$$

$$A^\star := (A \Rightarrow \mathrm{ff})$$

## Identity, Cut, and Structural Rules

$$ \dfrac{}{A \vdash A} \quad (\mathrm{id})
\qquad
\dfrac{\Delta \vdash {?}B, {?}\Gamma \quad B, \Delta' \vdash {?}\Gamma'}{\Delta, \Delta' \vdash {?}\Gamma, {?}\Gamma'} \quad (\mathrm{cut}^?)$$

$$\dfrac{\Delta \vdash \Gamma}{A, \Delta \vdash \Gamma} \quad (\mathrm{weak}_L)
\qquad
\dfrac{\Delta \vdash \Gamma}{\Delta \vdash {?}B, \Gamma} \quad (?W)
\qquad
\dfrac{\Delta \vdash {?}B, {?}B, \Gamma}{\Delta \vdash {?}B, \Gamma} \quad (?C)
\qquad
\dfrac{\Delta \vdash B, \Gamma}{\Delta \vdash {?}B, \Gamma} \quad (?D)$$

$$\dfrac{\Delta, A \vdash {?}\Gamma}{\Delta, {?}A \vdash {?}\Gamma} \quad (?L^?)$$

_Note: left contraction is absorbed by finset idempotence; there is no general weakening on the right — only $?$-weakening.$_

## Connective Rules

Units:

$$\dfrac{\Delta \vdash \Gamma}{\Delta, \top \vdash \Gamma} \quad (\top_L)
\qquad
\dfrac{}{\vdash \top} \quad (\top_R)
\qquad
\dfrac{}{\mathrm{ff} \vdash} \quad (\mathrm{ff}_L)
\qquad
\dfrac{\Delta \vdash {?}\Gamma}{\Delta \vdash \mathrm{ff}, {?}\Gamma} \quad (\mathrm{ff}_R^?)$$

Connectives:

$$\dfrac{\Delta, A_i \vdash \Gamma}{\Delta, A_1 \,\&\, A_2 \vdash \Gamma} \quad (\&_{Li})
\qquad
\dfrac{\Delta \vdash B_1, {?}\Gamma \quad \Delta \vdash B_2, {?}\Gamma}{\Delta \vdash B_1 \,\&\, B_2, {?}\Gamma} \quad (\&R^?)$$

$$\dfrac{\Delta, A_1 \vdash \Gamma \quad \Delta, A_2 \vdash \Gamma}{\Delta, A_1 \lor A_2 \vdash \Gamma} \quad (\lor_L)
\qquad
\dfrac{\Delta \vdash B_i, {?}\Gamma}{\Delta \vdash B_1 \lor B_2, {?}\Gamma} \quad (\lor_R^?)$$

$$\dfrac{\Delta, B \vdash \Gamma \quad \Theta \vdash A, {?}\Xi}{\Delta, \Theta, A \Rightarrow B \vdash \Gamma, {?}\Xi} \quad (\Rightarrow_L^?)
\qquad
\dfrac{\Delta, A \vdash B, {?}\Gamma}{\Delta \vdash A \Rightarrow B, {?}\Gamma} \quad (\Rightarrow_R^?)$$

## Key Facts

$$\begin{aligned}
&\mathbf{INC} \text{ is a conservative extension of } \mathbf{MPC} \text{ (minimal propositional logic).} \\
&\text{Provability in } \mathbf{INC} \text{ forms a (thin) polycategory; identities are } \mathrm{id} \text{ and composition is } \mathrm{cut}^?.
\end{aligned}$$
$$
