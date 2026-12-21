# Multiplicative Exponential Linear Logic ($\mathbf{MELL}$), Foundation pre-855

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (propositional logic; decidable fragment and cannot express arithmetic).

_Multiplicative-exponential linear logic **without neutrals**: atoms with dual atoms, multiplicatives $\otimes / \mathbin{\text{⅋}}$, and exponentials $! / ?$. Sequents are **one-sided lists** of formulas with explicit exchange (list permutation) in the Lean development. Note: this fragment has promotion ($!$) and dereliction ($?$) only — no weakening or contraction for $?$._

Implemented in `Foundation/LinearLogic/MELL/Propositional.lean` (`LO.Propositional.LinearLogic.MultiplicativeExponential`, status: verified). Only Foundation-pre-855 has a dedicated MELL fragment; cslib has full CLL syntax only.

## Formulas and Abbreviations

$$
A, B ::= p \mid {\sim}p \mid A \otimes B \mid A \mathbin{\text{⅋}} B \mid !A \mid ?A
\qquad (p \text{ an atomic proposition})
$$

_Linear negation $\sim$ is defined by De Morgan duality and is involutive:_

$$
\begin{aligned}
{\sim}{\sim}A &:= A, & {\sim}p &:= {\sim}p, & {\sim}({\sim}p) &:= p \\
{\sim}(A \otimes B) &:= {\sim}A \mathbin{\text{⅋}} {\sim}B, & {\sim}(A \mathbin{\text{⅋}} B) &:= {\sim}A \otimes {\sim}B \\
{\sim}!A &:= ?{\sim}A, & {\sim}?A &:= !{\sim}A
\end{aligned}
$$

$$
A \multimap B := {\sim}A \mathbin{\text{⅋}} B
\qquad (\text{linear implication})
$$

## Identity, Cut, and Structural Rules

_One-sided sequents $\vdash \Gamma$, with $\Gamma$ a multiset of formulas (exchange explicit in Lean as a permutation rule)._

$$
\dfrac{}{\vdash p, {\sim}p} \quad (\mathrm{id,\; atom})
\qquad
\dfrac{\vdash A, \Gamma \quad \vdash {\sim}A, \Delta}{\vdash \Gamma, \Delta} \quad (\mathrm{cut})
\qquad
\dfrac{\vdash \Gamma}{\vdash \Delta} \quad (\Gamma = \Delta \text{ up to permutation}) \quad (\mathrm{exchange})
$$

_Identity $ \vdash A, {\sim}A $ for **compound** $A$ is derived by induction on $A$ (`Derivation.eta`)._

## Connective Rules

$$
\dfrac{\vdash A, \Gamma \quad \vdash B, \Delta}{\vdash A \otimes B, \Gamma, \Delta} \quad (\otimes)
\qquad
\dfrac{\vdash A, B, \Gamma}{\vdash A \mathbin{\text{⅋}} B, \Gamma} \quad ({\mathbin{\text{⅋}}})
$$

$$
\dfrac{\vdash A, \Gamma \quad \Gamma = ?\Delta}{\vdash !A, ?\Delta} \quad (!, \text{ promotion: every formula of } \Gamma \text{ is of the form } {?}C)
\qquad
\dfrac{\vdash A, \Gamma}{\vdash ?A, \Gamma} \quad (\text{dereliction})
$$

## Derived Laws

$$
\begin{aligned}
\vdash A \multimap A && (\text{identity proof}) \\
\vdash A \mathbin{\text{⅋}} {\sim}A && (\text{excluded middle for } \mathbf{MELL}) \\
\dfrac{\vdash A \multimap B \quad \vdash A}{\vdash B} && (\text{modus ponens})
\end{aligned}
$$
