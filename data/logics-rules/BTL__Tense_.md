# Basic Temporal Logic ($\mathbf{BTL}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional tense logic; cannot express arithmetic).

_Basic Temporal Logic with **future & past** modalities [Blackburn2001], formalised in cslib (`Cslib.Logic.Modal.BTL`) as a bimodal instance of the modal proposition language. A temporal model carries a single accessibility relation $r$; the future and past frames are built as inverses of each other by construction._

## Directions and Modalities

$$\mathit{Direction} ::= F \mid P \qquad \text{(future / past)}$$

Four modalities over propositions $\varphi$ (written with the dynamic modalities `d⟨·⟩φ` / `d[·]φ`):

$$d\langle F\rangle\varphi \;(\text{sometime in the future}), \qquad d[F]\varphi \;(\text{always in the future})$$

$$d\langle P\rangle\varphi \;(\text{sometime in the past}), \qquad d[P]\varphi \;(\text{always in the past})$$

with the dualities $d[F]\varphi = {\neg}d\langle F\rangle{\neg}\varphi$ and $d[P]\varphi = {\neg}d\langle P\rangle{\neg}\varphi$.

## Models and Semantics

A model is an accessibility relation $r$ plus a valuation $v$ (`BTL.Model`); its frame maps $F \mapsto r$ and $P \mapsto r^{-1}$ (`Model.toFrame`), so future and past accessibility are inverse (`DiagonalInverse F P`):

$$w \vDash d\langle F\rangle\varphi \iff \exists w'.\, r\,w\,w' \land w' \vDash \varphi \qquad (\texttt{btl\_future\_sometime\_iff})$$

$$w \vDash d[F]\varphi \iff \forall w'.\, r\,w\,w' \to w' \vDash \varphi \qquad (\texttt{btl\_future\_always\_iff})$$

$$w \vDash d\langle P\rangle\varphi \iff \exists w'.\, r\,w'\,w \land w' \vDash \varphi \qquad (\texttt{btl\_past\_sometime\_iff})$$

$$w \vDash d[P]\varphi \iff \forall w'.\, r\,w'\,w \to w' \vDash \varphi \qquad (\texttt{btl\_past\_always\_iff})$$

## Temporal Laws

Because the future and past relations are inverses:

$$\varphi \to d[F]\big(d\langle P\rangle\varphi\big) \qquad \text{(if true now, it was always going to be true)} \qquad (\texttt{btl\_future\_past})$$

$$\varphi \to d[P]\big(d\langle F\rangle\varphi\big) \qquad \text{(if true now, it has always been going to be true)} \qquad (\texttt{btl\_past\_future})$$

_No order properties are imposed on $r$: the present is included only when $r$ is reflexive, and the flow of time only when $r$ is transitive._
