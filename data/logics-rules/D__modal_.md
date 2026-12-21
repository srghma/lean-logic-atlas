# Modal Logic with Seriality ($\mathbf{D}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic).

_Extends $\mathbf{K}$ with the **D axiom** ($\Box\varphi \to \Diamond\varphi$), corresponding to **serial** frames (every world has at least one successor). Formalised in cslib as `Cslib.Logic.Modal.Unimodal.D := logic {m | Relation.Serial m.rel}`._

## Formulas and Abbreviations

$$\varphi, \psi ::= p \mid \bot \mid {\neg}\varphi \mid \varphi \lor \psi \mid \Box\varphi \mid \Diamond\varphi$$

$$\top := {\neg}\bot, \qquad \varphi \land \psi := {\neg}({\neg}\varphi \lor {\neg}\psi), \qquad \varphi \to \psi := {\neg}\varphi \lor \psi, \qquad \varphi \leftrightarrow \psi := (\varphi \to \psi) \land (\psi \to \varphi)$$

$$\Diamond\varphi \leftrightarrow {\neg}\Box{\neg}\varphi$$

## Kripke Semantics

A model is a frame $(W, R)$ with a valuation $v$:

$$m, w \vDash \Box\varphi \iff \forall w'.\, m.R\ w\ w' \to m, w' \vDash \varphi$$

$$m, w \vDash \Diamond\varphi \iff \exists w'.\, m.R\ w\ w' \land m, w' \vDash \varphi$$

## Characteristic Axiom D and Frame Correspondence

$$\Box\varphi \to \Diamond\varphi \qquad (\texttt{d})$$

$$R \text{ is serial } (\forall w.\, \exists w'.\, R\ w\ w') \iff \mathbf{D} \text{ axiom valid on } (W, R) \qquad (\texttt{d\_serial})$$

## The Logic $\mathbf{D}$

$$\mathbf{D} = \{\, m \mid m.R \text{ is serial} \,\}$$

## Additional Validities

Axiom K holds: $\Box(\varphi \to \psi) \to (\Box\varphi \to \Box\psi)$.

**Inclusions (proved in `Cube.lean`):** $\mathbf{K} \subseteq \mathbf{D}$ and $\mathbf{D} \subseteq \mathbf{T}$.
