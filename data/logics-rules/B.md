# Modal Logic with Symmetry ($\mathbf{B}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic).

_Extends $\mathbf{K}$ with the **B axiom** ($\varphi \to \Box\Diamond\varphi$), corresponding to **symmetric** frames. Formalised in cslib as `Cslib.Logic.Modal.Unimodal.B := logic {m | Std.Symm m.rel}`._

## Formulas and Abbreviations

$$\varphi, \psi ::= p \mid \bot \mid {\neg}\varphi \mid \varphi \lor \psi \mid \Box\varphi \mid \Diamond\varphi$$

$$\top := {\neg}\bot, \qquad \varphi \land \psi := {\neg}({\neg}\varphi \lor {\neg}\psi), \qquad \varphi \to \psi := {\neg}\varphi \lor \psi, \qquad \varphi \leftrightarrow \psi := (\varphi \to \psi) \land (\psi \to \varphi)$$

$$\Diamond\varphi \leftrightarrow {\neg}\Box{\neg}\varphi$$

## Kripke Semantics

A model is a frame $(W, R)$ with a valuation $v$:

$$m, w \vDash \Box\varphi \iff \forall w'.\, m.R\ w\ w' \to m, w' \vDash \varphi$$

$$m, w \vDash \Diamond\varphi \iff \exists w'.\, m.R\ w\ w' \land m, w' \vDash \varphi$$

## Characteristic Axiom B and Frame Correspondence

$$\varphi \to \Box\Diamond\varphi \qquad (\texttt{unimodal\_b})$$

$$R \text{ is symmetric } (\forall w\, w'.\, R\ w\ w' \to R\ w'\ w) \iff \mathbf{B} \text{ axiom valid on } (W, R) \qquad (\texttt{unimodal\_b\_symm})$$

## The Logic $\mathbf{B}$

$$\mathbf{B} = \{\, m \mid m.R \text{ is symmetric} \,\}$$

## Additional Validities

Axiom K holds: $\Box(\varphi \to \psi) \to (\Box\varphi \to \Box\psi)$.

**Inclusions (proved in `Cube.lean`):** $\mathbf{K} \subseteq \mathbf{B}$.
