# Modal Logic with Reflexivity ($\mathbf{T}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic).

_Extends $\mathbf{K}$ with the **T axiom** ($\Box\varphi \to \varphi$), corresponding to **reflexive** frames. Formalised in cslib as `Cslib.Logic.Modal.Unimodal.T := logic {m | Std.Refl m.rel}`._

## Formulas and Abbreviations

$$\varphi, \psi ::= p \mid \bot \mid {\neg}\varphi \mid \varphi \lor \psi \mid \Box\varphi \mid \Diamond\varphi$$

$$\top := {\neg}\bot, \qquad \varphi \land \psi := {\neg}({\neg}\varphi \lor {\neg}\psi), \qquad \varphi \to \psi := {\neg}\varphi \lor \psi, \qquad \varphi \leftrightarrow \psi := (\varphi \to \psi) \land (\psi \to \varphi)$$

$$\Diamond\varphi \leftrightarrow {\neg}\Box{\neg}\varphi$$

## Kripke Semantics

A model is a frame $(W, R)$ with a valuation $v$:

$$m, w \vDash \Box\varphi \iff \forall w'.\, m.R\ w\ w' \to m, w' \vDash \varphi$$

$$m, w \vDash \Diamond\varphi \iff \exists w'.\, m.R\ w\ w' \land m, w' \vDash \varphi$$

## Characteristic Axiom T and Frame Correspondence

$$\Box\varphi \to \varphi \quad\text{(equivalently, on reflexive frames: } \varphi \to \Diamond\varphi\text{)} \qquad (\texttt{t\_box\_diamond}, \texttt{unimodal\_t})$$

$$R \text{ is reflexive } (\forall w.\, R\ w\ w) \iff \mathbf{T} \text{ axiom valid on } (W, R) \qquad (\texttt{unimodal\_t\_refl})$$

## The Logic $\mathbf{T}$

$$\mathbf{T} = \{\, m \mid m.R \text{ is reflexive} \,\}$$

## Additional Validities

Axiom K holds: $\Box(\varphi \to \psi) \to (\Box\varphi \to \Box\psi)$.

**Inclusions (proved in `Cube.lean`):** $\mathbf{D} \subseteq \mathbf{T}$ and $\mathbf{K} \subseteq \mathbf{T}$ (via $\mathbf{K} \subseteq \mathbf{D} \subseteq \mathbf{T}$).
