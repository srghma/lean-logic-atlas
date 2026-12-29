# Broad $\Sigma_1$ Induction ($\mathbf{I}\Sigma^+_1$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (extends $\mathbf{I}\Sigma_1$, can formalize its own syntax and prove Gödel's second theorem for itself).

_Broad hierarchy induction for $\Sigma_1$ formulas. Equivalent to $\mathbf{I}\Sigma_1$ (the broad and prenex hierarchies coincide at level 1 for $\Sigma$)._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

The broad $\Sigma_1$ hierarchy $\mathcal{B}[<, \mathcal{L}_{\mathrm{or}}].\mathrm{Hierarchy}\; \Sigma\; 1$ includes formulas built from bounded quantifiers and one unbounded $\exists$.

## Axioms

$$\mathbf{I}\Sigma^+_1 = \mathbf{PA}^- \cup \{\text{induction for broad } \Sigma_1 \text{ formulas}\}$$

The induction scheme:
$$\varphi(0) \land \forall x.\, (\varphi(x) \rightarrow \varphi(x+1)) \rightarrow \forall x.\, \varphi(x)$$

for $\varphi$ in the broad $\Sigma_1$ hierarchy.

## Key Properties

- **$\mathbf{I}\Sigma^+\_1 = \mathbf{I}\Sigma_1 = \mathbf{I}\Pi_1$**: All three coincide.
- **Base theory for Gödel G2 and Solovay**: $\mathbf{I}\Sigma^+_1$ is the standard base theory for formalizing provability logic.
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{I}\Sigma_0 \;\subseteq\; \mathbf{EA} \;\subseteq\; \mathbf{I}\Sigma_0 + \Omega_1 \;\subseteq\; \mathbf{I}\Sigma^+_1 = \mathbf{I}\Sigma_1 = \mathbf{I}\Pi_1 \;\subseteq\; \mathbf{I}\Sigma_2$$
