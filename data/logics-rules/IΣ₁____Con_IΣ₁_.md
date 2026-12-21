# $\mathbf{I}\Sigma_1 + \mathrm{Con}(\mathbf{I}\Sigma_1)$

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (can prove its own consistency relative to $\mathbf{I}\Sigma_1$, but cannot prove its own consistency).

_$\mathbf{I}\Sigma_1$ extended with its own consistency sentence $\mathrm{Con}(\mathbf{I}\Sigma_1)$._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

## Axioms

$$\mathbf{I}\Sigma_1 + \mathrm{Con}(\mathbf{I}\Sigma_1) = \mathbf{I}\Sigma_1 \cup \{\mathrm{Con}(\mathbf{I}\Sigma_1)\}$$

where $\mathrm{Con}(\mathbf{I}\Sigma_1) := \neg \mathrm{Pr}_{\mathbf{I}\Sigma_1}(\ulcorner \bot \urcorner)$.

## Key Properties

- **Gödel 2 for the extension**: Cannot prove its own consistency (by Gödel's second theorem).
- **Strictly stronger than $\mathbf{I}\Sigma_1$**: $\mathbf{I}\Sigma_1 \subsetneq \mathbf{I}\Sigma_1 + \mathrm{Con}(\mathbf{I}\Sigma_1)$.
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{I}\Sigma_1 \;\subsetneq\; \mathbf{I}\Sigma_1 + \mathrm{Con}(\mathbf{I}\Sigma_1)$$
