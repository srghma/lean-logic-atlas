# Modal Logic with Symmetry and Euclidean Relation ($\mathbf{KB5}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic).

_Extends $\mathbf{B}$ with the **5 axiom**: symmetric **and right-Euclidean** frames. Formalised in cslib as `Cslib.Logic.Modal.Unimodal.KB5 := logic {m | Std.Symm m.rel ∧ Relation.RightEuclidean m.rel}`._

## Formulas and Abbreviations

$$\varphi, \psi ::= p \mid \bot \mid {\neg}\varphi \mid \varphi \lor \psi \mid \Box\varphi \mid \Diamond\varphi$$

$$\top := {\neg}\bot, \qquad \varphi \land \psi := {\neg}({\neg}\varphi \lor {\neg}\psi), \qquad \varphi \to \psi := {\neg}\varphi \lor \psi, \qquad \varphi \leftrightarrow \psi := (\varphi \to \psi) \land (\psi \to \varphi)$$

$$\Diamond\varphi \leftrightarrow {\neg}\Box{\neg}\varphi$$

## Kripke Semantics

A model is a frame $(W, R)$ with a valuation $v$:

$$m, w \vDash \Box\varphi \iff \forall w'.\, m.R\ w\ w' \to m, w' \vDash \varphi$$

$$m, w \vDash \Diamond\varphi \iff \exists w'.\, m.R\ w\ w' \land m, w' \vDash \varphi$$

## Characteristic Axioms and Frame Correspondence

$$\varphi \to \Box\Diamond\varphi \quad (\mathbf{B}, \texttt{unimodal\_b}) \qquad \Diamond\varphi \to \Box\Diamond\varphi \quad (\mathbf{5}, \texttt{unimodal\_five})$$

$$R \text{ symmetric} \quad\text{and}\quad R \text{ right-Euclidean} \iff \mathbf{KB5} \text{ axioms valid on } (W, R)$$

## The Logic $\mathbf{KB5}$

$$\mathbf{KB5} = \{\, m \mid m.R \text{ is symmetric and right-Euclidean} \,\}$$

## Additional Validities

Axiom K holds: $\Box(\varphi \to \psi) \to (\Box\varphi \to \Box\psi)$.

**Inclusions:** $\mathbf{K} \subseteq \mathbf{KB5}$, $\mathbf{B} \subseteq \mathbf{KB5}$, $\mathbf{K5} \subseteq \mathbf{KB5}$ (by forgetting frame conditions in the defining model classes, `Cube.lean`).
