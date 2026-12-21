# <span style="color: red;">Second-Order Logic</span> ($\textcolor{red}{\mathbf{SOL}}$)

> **Gödel Incompleteness Status ($\textcolor{red}{\text{Can prove Gödel 1 and Gödel 2}}$):**
>
> - **Triggers both Gödel 1 and Gödel 2:** Under _full (standard) semantics_, pure $\mathbf{SOL}$ characterizes $(\mathbb{N}, 0, S, +, \times)$ categorically (via conditional second-order Peano axioms $\mathrm{PA}_2 \Rightarrow \varphi$), so no sound, recursively enumerable proof system can be complete (**Gödel 1**), and any sound RE extension fixing an infinite domain interprets $\mathbf{PA}$ / $\mathbf{Z}_2$ and cannot prove its own consistency (**Gödel 2**).
> - **Proving Gödel 1 and Gödel 2 inside $\mathbf{SOL}$:** With an Axiom of Infinity (or conditionally assuming $\mathrm{PA}_2$), $\mathbf{SOL}$ can formalize Gödel numbering and prove both **Gödel 1** and **Gödel 2** (for $\mathbf{PA}$ and consistent RE extensions). _(Without an Axiom of Infinity, the pure deductive calculus below admits a 1-element model and is complete for Henkin semantics.)_

_Extends $\mathbf{FOL}$ with predicate variables $X^n, Y^n$ of arity $n$ and second-order quantifiers. Contexts $\Delta, \Gamma$ are multisets (exchange is implicit)._

## Terms, Formulas, and Abbreviations

$$
\begin{aligned}
t &::= x \mid f(t_1, \dots, t_n) \\
A, B &::= P(t_1, \dots, t_n) \mid X^n(t_1, \dots, t_n) \mid t_1 = t_2 \mid \mathrm{tt} \mid \mathrm{ff} \mid A \land B \mid A \lor B \mid A \Rightarrow B \\
&\quad \mid \forall x.\, A \mid \exists x.\, A \mid \forall X^n.\, A \mid \exists X^n.\, A
\end{aligned}
$$

$$
\neg A := (A \Rightarrow \mathrm{ff}), \qquad (A \Leftrightarrow B) := (A \Rightarrow B) \land (B \Rightarrow A)
$$

_(Note: Stating Predicate Extensionality and functional Second-Order Choice as formulas requires extending the syntax with predicate equality $X^n = Y^n$ and function variables $f^n$ with $\forall f^n, \exists f^n$, or expressing Choice relationally via a functional predicate $F^2$.)_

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

## First-Order Quantifier and Equality Rules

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

$$
\dfrac{}{\Delta \vdash t = t, \Gamma} \quad (\mathrm{refl})
\qquad
\dfrac{\Delta \vdash t_1 = t_2, \Gamma \quad \Delta \vdash A[x := t_1], \Gamma}{\Delta \vdash A[x := t_2], \Gamma} \quad (\mathrm{subst})
$$

_Side condition ("fresh"): $y$ does not occur free in $\Delta$, $\Gamma$, or the quantified formula._

## Second-Order Quantifier Rules

$$
\dfrac{A[X^n := \lambda x_1 \dots x_n.\, C], \Delta \vdash \Gamma}{\forall X^n.\, A, \Delta \vdash \Gamma} \quad (\forall^2_L)
\qquad
\dfrac{\Delta \vdash A[X^n := Y^n], \Gamma}{\Delta \vdash \forall X^n.\, A, \Gamma} \quad (\forall^2_R,\; Y^n \text{ fresh})
$$

$$
\dfrac{A[X^n := Y^n], \Delta \vdash \Gamma}{\exists X^n.\, A, \Delta \vdash \Gamma} \quad (\exists^2_L,\; Y^n \text{ fresh})
\qquad
\dfrac{\Delta \vdash A[X^n := \lambda x_1 \dots x_n.\, C], \Gamma}{\Delta \vdash \exists X^n.\, A, \Gamma} \quad (\exists^2_R)
$$

_$A[X^n := \lambda x_1 \dots x_n.\, C]$ denotes capture-avoiding substitution replacing each atomic $X^n(t_1, \dots, t_n)$ with $C[x_1 := t_1, \dots, x_n := t_n]$. Side condition ("fresh"): $Y^n$ does not occur free in $\Delta$, $\Gamma$, or the quantified formula._

## Derivable Second-Order Laws

$$
\begin{aligned}
\exists X^n.\, \forall x_1 \dots x_n.\, (X^n(x_1, \dots, x_n) \Leftrightarrow C) && (\text{Comprehension, } X^n \text{ not free in } C) \\
t_1 = t_2 \Leftrightarrow \forall X^1.\, (X^1(t_1) \Leftrightarrow X^1(t_2)) && (\text{Leibniz Equality})
\end{aligned}
$$

## Additional Axioms (Not Derivable from $\forall^2 / \exists^2$ Alone)

$$
\begin{aligned}
(\forall x_1 \dots x_n.\, (X^n(x_1, \dots, x_n) \Leftrightarrow Y^n(x_1, \dots, x_n))) &\Rightarrow (X^n = Y^n) && (\text{Predicate Extensionality}) \\
(\forall x.\, \exists y.\, R(x, y)) &\Rightarrow (\exists f.\, \forall x.\, R(x, f(x))) && (\text{Second-Order Choice})
\end{aligned}
$$
