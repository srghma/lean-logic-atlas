# Peano Arithmetic ($\mathbf{PA}$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (can prove its own incompleteness: if consistent, it cannot prove its own consistency).

_Full first-order Peano Arithmetic: $\mathbf{PA}^-$ plus the induction scheme for all formulas._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

## Axioms

$$\mathbf{PA} = \mathbf{PA}^- \cup \{\text{induction for all formulas } \varphi(x)\}$$

The induction scheme:
$$\varphi(0) \land \forall x.\, (\varphi(x) \rightarrow \varphi(x+1)) \rightarrow \forall x.\, \varphi(x)$$

for **any** formula $\varphi$ in the language $\mathcal{L}_{\mathrm{or}}$.

## Key Properties

- **Gödel 1**: $\mathbf{PA}$ is incomplete: there exists a sentence $\sigma$ such that neither $\sigma$ nor $\neg\sigma$ is provable in $\mathbf{PA}$ (assuming consistency).
- **Gödel 2**: $\mathbf{PA}$ cannot prove its own consistency: $\mathbf{PA} \nvdash \mathrm{Con}(\mathbf{PA})$ (assuming consistency).
- **Can formalize its own syntax**: $\mathbf{PA}$ can define provability, represent recursive functions, and prove the derivability conditions (D1, D2, D3).
- **Essentially undecidable**: Every consistent extension is undecidable.
- **Not finitely axiomatizable**: The induction scheme is infinite.

## Hierarchy

$$\mathbf{I}\Sigma_n \;\subseteq\; \mathbf{PA} \;\subseteq\; \mathbf{TA}$$

for all $n$. $\mathbf{PA}$ is the union of all $\mathbf{I}\Sigma_n$.
