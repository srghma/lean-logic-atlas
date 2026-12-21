# First-Order Logic ($\mathbf{FOL}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (pure $\mathbf{FOL}$ is sound and complete). When extended with non-logical arithmetic axioms, $\mathbf{FOL}+\mathbf{Q}$ triggers Gödel 1, and $\mathbf{FOL}+\mathbf{PA}$ triggers and can internally formalize/prove both **Gödel 1 and Gödel 2**.

_Classical multi-conclusion sequent calculus ($\mathbf{LK}$) extended with individual terms, equality, and first-order quantifiers. Contexts $\Delta, \Gamma$ are multisets (exchange is implicit)._

## Terms, Formulas, and Abbreviations

$$
\begin{aligned}
t &::= x \mid f(t_1, \dots, t_n) \\
A, B &::= P(t_1, \dots, t_n) \mid t_1 = t_2 \mid \mathrm{tt} \mid \mathrm{ff} \mid A \land B \mid A \lor B \mid A \Rightarrow B \mid \forall x.\, A \mid \exists x.\, A
\end{aligned}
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

## Truth, Falsity, and Propositional Connective Rules

$$
\dfrac{\Delta \vdash \Gamma}{\mathrm{tt}, \Delta \vdash \Gamma} \quad (\mathrm{tt}_L)^*
\qquad
\dfrac{}{\Delta \vdash \mathrm{tt}, \Gamma} \quad (\mathrm{tt}_R)
\qquad
\dfrac{}{\mathrm{ff}, \Delta \vdash \Gamma} \quad (\mathrm{ff}_L)
\qquad
\dfrac{\Delta \vdash \Gamma}{\Delta \vdash \mathrm{ff}, \Gamma} \quad (\mathrm{ff}_R)^*
$$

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

_\*Note: $\mathrm{tt}\_L$ and $\mathrm{ff}\_R$ are derivable from $\mathrm{weak}\_L$ and $\mathrm{weak}\_R$._

## First-Order Quantifier Rules

$$
\dfrac{A[x := t], \Delta \vdash \Gamma}{\forall x.\, A, \Delta \vdash \Gamma} \quad (\forall_L)
\qquad
\dfrac{\Delta \vdash A[x := y], \Gamma}{\Delta \vdash \forall x.\, A, \Gamma} \quad (\forall_R,\; y \text{ fresh})
$$

$$
\dfrac{A[x := y], \Delta \vdash \Gamma}{\exists x.\, A, \Delta \vdash \Gamma} \quad (\exists_L,\; y \text{ fresh})
\qquad
\dfrac{\Delta \vdash A[x := t], \Gamma}{\Delta \vdash \exists x.\, A, \Gamma} \quad (\exists_R)
$$

_Substitution $A[x := t]$ is capture-avoiding. Side condition ("fresh"): $y$ does not occur free in $\Delta$, $\Gamma$, or in the quantified formula ($\forall x.\, A$ / $\exists x.\, A$)._

## Equality Rules

$$
\dfrac{}{\Delta \vdash t = t, \Gamma} \quad (\mathrm{refl})
\qquad
\dfrac{\Delta \vdash t_1 = t_2, \Gamma \quad \Delta \vdash A[x := t_1], \Gamma}{\Delta \vdash A[x := t_2], \Gamma} \quad (\mathrm{subst})
$$

## Fundamental $\mathbf{FOL}$ Laws

$$
\begin{aligned}
\neg(\forall x.\, A) &\Leftrightarrow \exists x.\, \neg A && (\text{quantifier negation } \forall) \\
\neg(\exists x.\, A) &\Leftrightarrow \forall x.\, \neg A && (\text{quantifier negation } \exists) \\
\forall x.\, (A \land B) &\Leftrightarrow (\forall x.\, A) \land (\forall x.\, B) && (\text{distribution } \forall / \land) \\
\exists x.\, (A \lor B) &\Leftrightarrow (\exists x.\, A) \lor (\exists x.\, B) && (\text{distribution } \exists / \lor) \\
(\exists y.\, \forall x.\, R(x, y)) &\Rightarrow (\forall x.\, \exists y.\, R(x, y)) && (\text{quantifier shift}) \\
(\forall x.\, A) &\Rightarrow (\exists x.\, A) && (\text{non-empty domain})
\end{aligned}
$$
