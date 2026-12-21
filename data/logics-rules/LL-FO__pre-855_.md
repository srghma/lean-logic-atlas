# First-Order Linear Logic ($\mathbf{LL\text{-}FO}$ / $\mathbf{LL}_0$), Foundation pre-855

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (the one-sided sequent calculus below is complete via cut elimination; pure $\mathbf{LL\text{-}FO}$ cannot express arithmetic). When extended with non-logical arithmetic axioms, $\mathbf{LL\text{-}FO}+\mathbf{Q}$ triggers Gödel 1, and $\mathbf{LL\text{-}FO}+\mathbf{PA}$ triggers and can internally formalize/prove both **Gödel 1 and Gödel 2**.

_First-order linear logic: classical linear logic ($\mathbf{CLL}$) with individual terms and quantifiers, in the de Bruijn-style semiformula presentation of Foundation-pre-855. Sequents are **one-sided lists** of formulas; exchange is an explicit rule (list permutation) in the Lean development, and is presented below as implicit multiset exchange. Two entailments are defined: $\mathbf{LL}_0$ on propositions (formulas with free variables) and $\mathbf{LL}$ on sentences._

Implemented in `Foundation/LinearLogic/LL/FirstOrder/Formula.lean` and `Calculus.lean` (`LO.FirstOrder.LinearLogic`, status: verified).

## Formulas and Abbreviations

$$
\begin{aligned}
A, B ::=\;& R(t_1, \dots, t_n) \mid {\sim}R(t_1, \dots, t_n) && (\text{positive / negative atoms}) \\
&\mid 1 \mid \bot && (\text{multiplicative neutrals}) \\
&\mid A \otimes B \mid A \mathbin{\text{⅋}} B && (\text{multiplicatives}) \\
&\mid \top \mid 0 && (\text{additive neutrals}) \\
&\mid A \,\&\, B \mid A \oplus B && (\text{additives}) \\
&\mid !A \mid ?A && (\text{exponentials}) \\
&\mid \forall x.\, A \mid \exists x.\, A && (\text{quantifiers})
\end{aligned}
$$

_Linear negation $\sim$ is defined by De Morgan duality and is involutive:_

$$
\begin{aligned}
{\sim}{\sim}A &:= A, & {\sim}(A \otimes B) &:= {\sim}A \mathbin{\text{⅋}} {\sim}B, & {\sim}(A \mathbin{\text{⅋}} B) &:= {\sim}A \otimes {\sim}B \\
{\sim}1 &:= \bot, & {\sim}\bot &:= 1, & {\sim}\top &:= 0, & {\sim}0 &:= \top \\
{\sim}(A \,\&\, B) &:= {\sim}A \oplus {\sim}B, & {\sim}(A \oplus B) &:= {\sim}A \,\&\, {\sim}B \\
{\sim}!A &:= ?{\sim}A, & {\sim}?A &:= !{\sim}A, & {\sim}\forall x.\, A &:= \exists x.\, {\sim}A, & {\sim}\exists x.\, A &:= \forall x.\, {\sim}A
\end{aligned}
$$

$$
A \multimap B := {\sim}A \mathbin{\text{⅋}} B
\qquad (\text{linear implication})
$$

## Identity, Cut, and Structural Rules

_One-sided sequents $\vdash \Gamma$, with $\Gamma$ a multiset of formulas (exchange explicit in Lean as a permutation rule)._

$$
\dfrac{}{\vdash A, {\sim}A} \quad (\mathrm{identity})
\qquad
\dfrac{\vdash A, \Gamma \quad \vdash {\sim}A, \Delta}{\vdash \Gamma, \Delta} \quad (\mathrm{cut})
\qquad
\dfrac{\vdash \Gamma}{\vdash \Delta} \quad (\Gamma = \Delta \text{ up to permutation}) \quad (\mathrm{exchange})
$$

## Multiplicative and Additive Rules

$$
\dfrac{}{\vdash 1} \quad (\mathrm{one})
\qquad
\dfrac{\vdash \Gamma}{\vdash \bot, \Gamma} \quad (\mathrm{falsum})
\qquad
\dfrac{}{\vdash \top, \Gamma} \quad (\mathrm{verum})
$$

$$
\dfrac{\vdash A, \Gamma \quad \vdash B, \Delta}{\vdash A \otimes B, \Gamma, \Delta} \quad (\otimes)
\qquad
\dfrac{\vdash A, B, \Gamma}{\vdash A \mathbin{\text{⅋}} B, \Gamma} \quad ({\mathbin{\text{⅋}}})
$$

$$
\dfrac{\vdash A, \Gamma \quad \vdash B, \Gamma}{\vdash A \,\&\, B, \Gamma} \quad (\&)
\qquad
\dfrac{\vdash B, \Gamma}{\vdash A \oplus B, \Gamma} \quad (\oplus_L)
\qquad
\dfrac{\vdash A, \Gamma}{\vdash A \oplus B, \Gamma} \quad (\oplus_R)
$$

## Exponential Rules

$$
\dfrac{\vdash A, \Gamma \quad \Gamma = ?\Delta}{\vdash !A, ?\Delta} \quad (!, \text{ promotion: every formula of } \Gamma \text{ is of the form } {?}C)
$$

$$
\dfrac{\vdash \Gamma}{\vdash ?A, \Gamma} \quad (\text{weakening})
\qquad
\dfrac{\vdash A, \Gamma}{\vdash ?A, \Gamma} \quad (\text{dereliction})
\qquad
\dfrac{\vdash ?A, ?A, \Gamma}{\vdash ?A, \Gamma} \quad (\text{contraction})
$$

## Quantifier Rules

$$
\dfrac{\vdash A[x := t], \Gamma}{\vdash \exists x.\, A, \Gamma} \quad (\exists)
\qquad
\dfrac{\vdash A, \Gamma}{\vdash \forall x.\, A, \Gamma} \quad (\forall,\; x \text{ fresh for } \Gamma)
$$

_Substitution $A[x := t]$ is capture-avoiding; the eigenvariable condition requires $x$ not to occur free in $\Gamma$._ In the Lean development (de Bruijn semiformulas) the $\forall$-rule (`all`) additionally requires every formula of the context to be **negative** ($\Gamma^+$: each $\nu \in \Gamma$ is of the form ${?}C$, $\bot$, $\top$, $\nu_1 \mathbin{\text{⅋}} \nu_2$, $\nu_1 \,\&\, \nu_2$, or $\forall x.\, \nu$), and the $!$-rule (`ofCourse`) requires every context formula to be of the form ${?}C$ (`Sequent.IsQuest`).

## Derived Laws

$$
\begin{aligned}
\vdash A \multimap A && (\text{identity proof}) \\
\vdash A \mathbin{\text{⅋}} {\sim}A && (\text{excluded middle for } \mathbf{LL}) \\
\dfrac{\vdash A \multimap B \quad \vdash A}{\vdash B} && (\text{modus ponens})
\end{aligned}
$$
