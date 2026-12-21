# Multiplicative Linear Logic Fragment ($\mathbf{MLL}$), cslib

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable fragment of classical linear logic; cannot express arithmetic).

_The multiplicative fragment of classical linear logic, defined in cslib as a **fragment of CLL** by predicates (`Proposition.IsMLL`, `Proof.IsMLL`) and a bundled subtype (`MLL.Proof`) — the reference example for defining fragments of inference systems by tagging._

## Formulas

CLL propositions restricted to the multiplicatives and units (`Proposition.IsMLL`):

$$A ::= p \mid p^\perp \mid 1 \mid \bot \mid A \otimes B \mid A \mathbin{\parr} B$$

(all other CLL constructors — $0$, $\top$, $\oplus$, $\&$, $!$, ${?}$ — are excluded). Duality stays within MLL (`isMLL_dual`): $(A \otimes B)^\perp = A^\perp \mathbin{\parr} B^\perp$, $1^\perp = \bot$.

## Sequents and Rules

Sequents $\Gamma$ are multisets of propositions; $\Gamma$ is multiplicative (`Sequent.IsMLL`) when every $A \in \Gamma$ is. The MLL rules (`Proof.IsMLL`):

$$\dfrac{}{\vdash \{A, A^\perp\}} \;(\texttt{ax}) \qquad\qquad \dfrac{}{\vdash \{1\}} \;(\texttt{one})$$

$$\dfrac{\vdash \Gamma}{\vdash \bot, \Gamma} \;(\texttt{bot}) \qquad\qquad \dfrac{\vdash A, \Gamma \quad \vdash B, \Delta}{\vdash A \otimes B, \Gamma + \Delta} \;(\texttt{tensor})$$

$$\dfrac{\vdash A, B, \Gamma}{\vdash A \mathbin{\parr} B, \Gamma} \;(\texttt{parr}) \qquad\qquad \dfrac{\vdash A, \Gamma \quad \vdash A^\perp, \Delta}{\vdash \Gamma + \Delta} \;(\texttt{cut})$$

## Bundled Fragment

- `MLL.Proof Γ := {p : ⇓Γ // p.IsMLL}` — MLL derivations as a subtype of CLL derivations, with its own inference-system tag `MLL`.
- **Soundness of the fragment** (`Proof.isMLL_sequent`): MLL proofs derive only MLL sequents.
- **Downcast** (`Proof.isMLL_cutFree`, `Proof.cutFreeToMLL`): a cut-free CLL proof of a multiplicative sequent is an MLL derivation.
