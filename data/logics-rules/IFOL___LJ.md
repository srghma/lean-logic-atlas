# Intuitionistic First-Order Logic ($\mathbf{IFOL}$ / $\mathbf{LJ}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (pure $\mathbf{IFOL}$ is sound and complete). When extended with arithmetic axioms (e.g., $\mathbf{HA}$), it triggers Gödel 1 and Gödel 2.

_The intuitionistic first-order sequent calculus $\mathbf{LJ}$. Constructive first-order logic without the law of excluded middle._

## Terms and Formulas

$$ \begin{aligned}
t &::= x \mid f(t_1, \dots, t_n) \\
A, B &::= P(t_1, \dots, t_n) \mid t_1 = t_2 \mid \mathrm{tt} \mid \mathrm{ff} \mid A \land B \mid A \lor B \mid A \Rightarrow B \mid \forall x.\, A \mid \exists x.\, A
\end{aligned}$$

$$\neg A := (A \Rightarrow \mathrm{ff}), \qquad (A \Leftrightarrow B) := (A \Rightarrow B) \land (B \Rightarrow A)$$

## Sequent Calculus $\mathbf{LJ}$

Sequents are of the form $\Delta \vdash A$ (single conclusion).

### Identity and Structural Rules

$$\dfrac{}{A \vdash A} \quad (\mathrm{id})
\qquad
\dfrac{\Delta \vdash B \quad B, \Delta' \vdash C}{\Delta, \Delta' \vdash C} \quad (\mathrm{cut})
$$

$$ \dfrac{\Delta \vdash C}{A, \Delta \vdash C} \quad (\mathrm{weak}_L)
\qquad
\dfrac{A, A, \Delta \vdash C}{A, \Delta \vdash C} \quad (\mathrm{contr}_L)
$$

### Propositional Rules

$$ \dfrac{A_1, \Delta \vdash C \quad A_2, \Delta \vdash C}{A_1 \land A_2, \Delta \vdash C} \quad (\land_L)
\qquad
\dfrac{\Delta \vdash B_1 \quad \Delta \vdash B_2}{\Delta \vdash B_1 \land B_2} \quad (\land_R)
$$

$$ \dfrac{A_1, \Delta \vdash C}{A_1 \lor A_2, \Delta \vdash C} \quad (\lor_{L1})
\qquad
\dfrac{A_2, \Delta \vdash C}{A_1 \lor A_2, \Delta \vdash C} \quad (\lor_{L2})
$$

$$ \dfrac{\Delta \vdash B_1}{\Delta \vdash B_1 \lor B_2} \quad (\lor_{R1})
\qquad
\dfrac{\Delta \vdash B_2}{\Delta \vdash B_1 \lor B_2} \quad (\lor_{R2})
$$

$$ \dfrac{\Delta \vdash A \quad B, \Delta \vdash C}{A \Rightarrow B, \Delta \vdash C} \quad (\Rightarrow_L)
\qquad
\dfrac{A, \Delta \vdash B}{\Delta \vdash A \Rightarrow B} \quad (\Rightarrow_R)
$$

### Quantifier Rules

$$ \dfrac{A[x := t], \Delta \vdash C}{\forall x., A, \Delta \vdash C} \quad (\forall_L)
\qquad
\dfrac{\Delta \vdash A[x := y]}{\Delta \vdash \forall x.\, A} \quad (\forall_R,\; y \text{ fresh})
$$

$$ \dfrac{A[x := y], \Delta \vdash C}{\exists x., A, \Delta \vdash C} \quad (\exists_L,; y \text{ fresh})
\qquad
\dfrac{\Delta \vdash A[x := t]}{\Delta \vdash \exists x.\, A} \quad (\exists_R)
$$

## Key Properties

- **Intuitionistic**: Does not validate $\varphi \lor \neg\varphi$ (LEM) or $\neg\neg\varphi \rightarrow \varphi$ (DNE).
- **Single conclusion**: Sequents have exactly one formula on the right.
- **Gödel–Gentzen translation**: Classical logic embeds into intuitionistic logic via double-negation translation.
- **HA extensions**: $\mathbf{IFOL} + \mathbf{HA}$ (Heyting Arithmetic) triggers Gödel 1 and Gödel 2.

## Hierarchy

$$\mathbf{IPC} \;\subsetneq\; \mathbf{IFOL} \;\subsetneq\; \mathbf{FOL}$$

$$\mathbf{IFOL} + \mathbf{HA} \;\subseteq\; \mathbf{IFOL} + \mathbf{PA}$$
