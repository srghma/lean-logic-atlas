# Modal Logic with Reflexivity and Symmetry ($\mathbf{TB}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic).

_Extends $\mathbf{T}$ with the **B axiom**: reflexive **and symmetric** frames. Formalised in cslib as `Cslib.Logic.Modal.Unimodal.TB := logic {m | Std.Refl m.rel ∧ Std.Symm m.rel}`._

## Formulas and Abbreviations

$$\varphi, \psi ::= p \mid \bot \mid {\neg}\varphi \mid \varphi \lor \psi \mid \Box\varphi \mid \Diamond\varphi$$

$$\top := {\neg}\bot, \qquad \varphi \land \psi := {\neg}({\neg}\varphi \lor {\neg}\psi), \qquad \varphi \to \psi := {\neg}\varphi \lor \psi, \qquad \varphi \leftrightarrow \psi := (\varphi \to \psi) \land (\psi \to \varphi)$$

$$\Diamond\varphi \leftrightarrow {\neg}\Box{\neg}\varphi$$

## Kripke Semantics

A model is a frame $(W, R)$ with a valuation $v$:

$$m, w \vDash \Box\varphi \iff \forall w'.\, m.R\ w\ w' \to m, w' \vDash \varphi$$

$$m, w \vDash \Diamond\varphi \iff \exists w'.\, m.R\ w\ w' \land m, w' \vDash \varphi$$

## Characteristic Axioms and Frame Correspondence

$$\Box\varphi \to \varphi \quad (\mathbf{T}, \texttt{unimodal\_t}) \qquad \varphi \to \Box\Diamond\varphi \quad (\mathbf{B}, \texttt{unimodal\_b})$$

$$R \text{ reflexive } (\forall w.\, R\ w\ w) \quad\text{and}\quad R \text{ symmetric} \iff \mathbf{TB} \text{ axioms valid on } (W, R)$$

## The Logic $\mathbf{TB}$

$$\mathbf{TB} = \{\, m \mid m.R \text{ is reflexive and symmetric} \,\}$$

## Additional Validities

Axiom K holds: $\Box(\varphi \to \psi) \to (\Box\varphi \to \Box\psi)$.

**Inclusions:** $\mathbf{K} \subseteq \mathbf{TB}$, $\mathbf{T} \subseteq \mathbf{TB}$, $\mathbf{B} \subseteq \mathbf{TB}$ (by forgetting frame conditions in the defining model classes, `Cube.lean`).
