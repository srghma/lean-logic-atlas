# Hennessy–Milner Logic ($\mathbf{HML}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable model checking over image-finite LTSs; cannot express arithmetic).

_A logic for reasoning about the behaviour of nondeterministic and concurrent systems [Hennessy1985], formalised in cslib (`Cslib.Logic.Modal.HML`). Follows the original Hennessy–Milner version **with negation**; other connectives are derived. Action-indexed modalities range over LTS labels._

## Formulas and Abbreviations

$$\varphi, \psi ::= p \mid \bot \mid {\neg}\varphi \mid \varphi \lor \psi \mid \langle\mu\rangle\varphi \mid [\mu]\varphi$$

$$\top := {\neg}\bot, \qquad \varphi \land \psi := {\neg}({\neg}\varphi \lor {\neg}\psi), \qquad \varphi \to \psi := {\neg}\varphi \lor \psi, \qquad \varphi \leftrightarrow \psi := (\varphi \to \psi) \land (\psi \to \varphi)$$

(in cslib: `HML.Proposition Label Atom := Modal.Proposition (mkUnary Label) Atom`, with dynamic modalities $d\langle\mu\rangle\varphi$ and $d[\mu]\varphi$.)

## Models and Semantics

A model is a labelled transition system $\mathit{lts}$ with transitions $\mathit{Tr}\;s\;\mu\;s'$ plus a valuation $v$ of atoms at states (`HML.Model`):

$$s \vDash \langle\mu\rangle\varphi \iff \exists s'.\, \mathit{Tr}\;s\;\mu\;s' \land s' \vDash \varphi \qquad (\texttt{hml\_dynDiamond\_iff\_exists})$$

$$s \vDash [\mu]\varphi \iff \forall s'.\, \mathit{Tr}\;s\;\mu\;s' \to s' \vDash \varphi \qquad (\texttt{hml\_dynBox\_iff\_forall})$$

The **denotation** $\llbracket\varphi\rrbracket$ is the set of states satisfying $\varphi$; the **theory** of a state is the set of all propositions it satisfies.

## Main Results

- **Bisimulation invariance** (`isBisimulation_satisfies_iff`, `bisimilarity_satisfies_iff`): states related by a bisimulation (with agreeing valuations) satisfy the same propositions.
- **Theory equivalence = bisimilarity** (`theoryEq_eq_bisimilarity`): for image-finite LTSs, two states have the same theory iff they are bisimilar.
- **Theory equivalence is a bisimulation** (`theoryEq_isBisimulation`) for image-finite LTSs.
