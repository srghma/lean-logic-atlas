# Multiplicative Linear Logic ($\mathbf{MLL}$), Foundation pre-855

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (propositional logic; MLL provability is decidable, and pure $\mathbf{MLL}$ cannot express arithmetic).

_Multiplicative linear logic **without neutrals**: atoms with dual atoms and the multiplicatives $\otimes / \mathbin{\text{⅋}}$. Sequents are **one-sided lists** of formulas with explicit exchange (list permutation) in the Lean development. This is the separate pre-855 syntax/calculus, distinct from the $\mathbf{MLL}$-fragment-of-$\mathbf{CLL}$ in cslib._

Implemented in `Foundation/LinearLogic/MLL/Propositional.lean` (`LO.Propositional.LinearLogic.Multiplicative`, status: verified).

## Formulas and Abbreviations

$$
A, B ::= p \mid {\sim}p \mid A \otimes B \mid A \mathbin{\text{⅋}} B
\qquad (p \text{ an atomic proposition})
$$

_Linear negation $\sim$ is defined by De Morgan duality and is involutive:_

$$
\begin{aligned}
{\sim}{\sim}A &:= A, & {\sim}p &:= {\sim}p, & {\sim}({\sim}p) &:= p \\
{\sim}(A \otimes B) &:= {\sim}A \mathbin{\text{⅋}} {\sim}B, & {\sim}(A \mathbin{\text{⅋}} B) &:= {\sim}A \otimes {\sim}B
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

_Identity $\vdash A, {\sim}A$ for **compound** $A$ is derived by induction on $A$ (`Derivation.identity`, i.e. $\eta$-expansion)._

## Connective Rules

$$
\dfrac{\vdash A, \Gamma \quad \vdash B, \Delta}{\vdash A \otimes B, \Gamma, \Delta} \quad (\otimes)
\qquad
\dfrac{\vdash A, B, \Gamma}{\vdash A \mathbin{\text{⅋}} B, \Gamma} \quad ({\mathbin{\text{⅋}}})
$$

## Derived Laws

$$
\begin{aligned}
\vdash A, {\sim}A && (\text{identity for all } A) \\
\vdash A \multimap A && (\text{identity proof}) \\
\vdash A \mathbin{\text{⅋}} {\sim}A && (\text{excluded middle for } \mathbf{MLL}) \\
\dfrac{\vdash A \multimap B \quad \vdash A}{\vdash B} && (\text{modus ponens})
\end{aligned}
$$
