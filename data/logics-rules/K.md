# Minimal Normal Modal Logic ($\mathbf{K}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic).

_Minimal normal modal logic: validities are those true in **all** Kripke frames, with no condition on the accessibility relation. Formalised in cslib as `Cslib.Logic.Modal.Unimodal.K := logic (Set.univ ...)`, the class of all models._

## Formulas and Abbreviations

$$\varphi, \psi ::= p \mid \bot \mid {\neg}\varphi \mid \varphi \lor \psi \mid \Box\varphi \mid \Diamond\varphi$$

$$\top := {\neg}\bot, \qquad \varphi \land \psi := {\neg}({\neg}\varphi \lor {\neg}\psi), \qquad \varphi \to \psi := {\neg}\varphi \lor \psi, \qquad \varphi \leftrightarrow \psi := (\varphi \to \psi) \land (\psi \to \varphi)$$

$$\Diamond\varphi \leftrightarrow {\neg}\Box{\neg}\varphi \qquad (\texttt{unimodal\_dual}, \text{ proved in cslib})$$

## Kripke Semantics

A model is a frame $(W, R)$ equipped with a valuation $v : W \to \mathrm{Atom} \to \mathrm{Prop}$ (`Modal.Model`):

$$m, w \vDash \Box\varphi \iff \forall w'.\, m.R\ w\ w' \to m, w' \vDash \varphi \qquad (\texttt{box\_iff\_forall})$$

$$m, w \vDash \Diamond\varphi \iff \exists w'.\, m.R\ w\ w' \land m, w' \vDash \varphi \qquad (\texttt{diamond\_iff\_exists})$$

## Axiom K (valid on all frames)

$$\Box(\varphi \to \psi) \to (\Box\varphi \to \Box\psi) \qquad (\texttt{unimodal\_k})$$

## The Logic $\mathbf{K}$

$$\mathbf{K} = \{\, m \mid \text{no condition on } m.R \,\}$$

## Additional Validities

$$\Diamond(\varphi \land \psi) \to (\Diamond\varphi \land \Diamond\psi), \qquad (\Diamond\varphi \land \Box\psi) \to \Diamond(\varphi \land \psi), \qquad (\Box\varphi \land \Diamond\psi) \to \Diamond\varphi$$

**Inclusions (proved in `Cube.lean`):** $\mathbf{K} \subseteq \mathbf{D}$, $\mathbf{K} \subseteq \mathbf{B}$, $\mathbf{K} \subseteq \mathbf{K4}$, $\mathbf{K} \subseteq \mathbf{K5}$, $\mathbf{K} \subseteq \mathbf{T}$.
