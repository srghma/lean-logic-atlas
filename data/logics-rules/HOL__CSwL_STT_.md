> **Gödel Incompleteness Status ($\textcolor{red}{\text{Can prove Gödel 1 and Gödel 2}}$):**
>
> - **Triggers both Gödel 1 and Gödel 2:** Under _full (standard) semantics_, pure $\mathbf{HOL}$ characterizes arithmetic categorically (and expresses higher-order type theory), so no sound, recursively enumerable proof system can be complete (**Gödel 1**), and any sound RE system for $\mathbf{HOL}$ with an Axiom of Infinity (standard in Church's STT / Isabelle/HOL) interprets $\mathbf{PA}$ / $\mathbf{Z}_2$ and cannot prove its own consistency (**Gödel 2**).
> - **Proving Gödel 1 and Gödel 2 inside $\mathbf{HOL}$:** With an Axiom of Infinity on $\iota$ (or conditionally assuming $\mathrm{PA}_2$), $\mathbf{HOL}$ can formalize Gödel numbering and prove both **Gödel 1** and **Gödel 2** (for $\mathbf{PA}$ and consistent RE extensions). _(Without an Axiom of Infinity on $\iota$, the deductive rules below admit a 1-element model for $\iota$ and are complete for Henkin semantics.)_

_Generalizes $\mathbf{SOL}$ to all finite simple types; formulas are terms of type $o$. Sequents $\Delta \vdash \Gamma$ contain multisets of terms of type $o$ (exchange is implicit)._

## Simple Types and Typed Terms

$$
\begin{aligned}
\alpha, \beta &::= \iota \mid o \mid \alpha \to \beta \\
M, N &::= x^\alpha \mid c^\alpha \mid (M^{\alpha \to \beta} N^\alpha)^\beta \mid (\lambda x^\alpha.\, M^\beta)^{\alpha \to \beta} \mid (M^\alpha = N^\alpha)^o \mid (M^o \Rightarrow N^o)^o \mid (\forall x^\alpha.\, M^o)^o
\end{aligned}
$$

## Impredicative Encodings (Definitions of $\bot, \neg, \land, \lor, \Leftrightarrow, \exists$)

$$
\begin{aligned}
\bot &:= \forall P^o.\, P && (\text{falsity; written } \mathrm{ff} \text{ in } \mathbf{MPC}\text{--}\mathbf{SOL}) \\
\neg A &:= A \Rightarrow \bot && (\text{negation}) \\
A \land B &:= \forall P^o.\, (A \Rightarrow B \Rightarrow P) \Rightarrow P && (\text{conjunction}) \\
A \lor B &:= \forall P^o.\, (A \Rightarrow P) \Rightarrow (B \Rightarrow P) \Rightarrow P && (\text{disjunction}) \\
A \Leftrightarrow B &:= (A \Rightarrow B) \land (B \Rightarrow A) && (\text{biconditional}) \\
\exists x^\alpha.\, A &:= \forall P^o.\, (\forall x^\alpha.\, (A \Rightarrow P)) \Rightarrow P && (\text{existential, } P^o \text{ not free in } A)
\end{aligned}
$$

## Identity, Cut, Structural, and Implication Rules ($\mathbf{LK}$ for type $o$)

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

$$
\dfrac{\Delta \vdash A, \Gamma \quad B, \Delta \vdash \Gamma}{A \Rightarrow B, \Delta \vdash \Gamma} \quad (\Rightarrow_L)
\qquad
\dfrac{A, \Delta \vdash B, \Gamma}{\Delta \vdash A \Rightarrow B, \Gamma} \quad (\Rightarrow_R)
$$

## Equality Rules (for any type $\alpha$)

$$
\dfrac{}{\Delta \vdash M^\alpha = M^\alpha, \Gamma} \quad (\mathrm{refl})
\qquad
\dfrac{\Delta \vdash M^\alpha = N^\alpha, \Gamma \quad \Delta \vdash A[x^\alpha := M^\alpha], \Gamma}{\Delta \vdash A[x^\alpha := N^\alpha], \Gamma} \quad (\mathrm{subst})
$$

## $\lambda$-Conversion Rules

$$
\dfrac{}{\Delta \vdash (\lambda x^\alpha.\, M) = (\lambda y^\alpha.\, M[x := y]), \Gamma} \quad (\alpha\text{-conv, } y \text{ not free in } M)
$$

$$
\dfrac{}{\Delta \vdash ((\lambda x^\alpha.\, M) N) = M[x := N], \Gamma} \quad (\beta\text{-conv})
\qquad
\dfrac{}{\Delta \vdash (\lambda x^\alpha.\, M x) = M, \Gamma} \quad (\eta\text{-conv, } x \text{ not free in } M)
$$

_(All substitutions are capture-avoiding; in $\eta$-conv, $M$ has type $\alpha \to \beta$.)_

## Higher-Order Quantifier Rules (for any type $\alpha$)

$$
\dfrac{A[x^\alpha := M^\alpha], \Delta \vdash \Gamma}{\forall x^\alpha.\, A, \Delta \vdash \Gamma} \quad (\forall^\alpha_L)
\qquad
\dfrac{\Delta \vdash A[x^\alpha := y^\alpha], \Gamma}{\Delta \vdash \forall x^\alpha.\, A, \Gamma} \quad (\forall^\alpha_R,\; y^\alpha \text{ fresh})
$$

$$
\dfrac{A[x^\alpha := y^\alpha], \Delta \vdash \Gamma}{\exists x^\alpha.\, A, \Delta \vdash \Gamma} \quad (\exists^\alpha_L,\; y^\alpha \text{ fresh})^*
\qquad
\dfrac{\Delta \vdash A[x^\alpha := M^\alpha], \Gamma}{\Delta \vdash \exists x^\alpha.\, A, \Gamma} \quad (\exists^\alpha_R)^*
$$

_Side condition ("fresh"): $y^\alpha$ does not occur free in $\Delta$, $\Gamma$, or the quantified formula. \*Note: $\exists^\alpha_L$ and $\exists^\alpha_R$ are derivable from the impredicative encoding of $\exists$ above._

## Extensionality Rules

$$
\dfrac{\Delta \vdash \forall x^\alpha.\, (M x = N x), \Gamma}{\Delta \vdash M = N, \Gamma} \quad (\mathrm{funext},\; x^\alpha \text{ not free in } M, N)
\qquad
\dfrac{\Delta \vdash A \Leftrightarrow B, \Gamma}{\Delta \vdash A = B, \Gamma} \quad (\mathrm{propext},\; A, B : o)
$$

## Fundamental Higher-Order Law

$$
\neg \exists f^{\alpha \to (\alpha \to o)}.\, \forall S^{\alpha \to o}.\, \exists x^\alpha.\, (f x = S) \qquad (\text{Cantor's Theorem})
$$
