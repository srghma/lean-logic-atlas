# $\mathbf{I}\Sigma_1 + \neg\mathrm{Con}(\mathbf{I}\Sigma_1)$

> **Gödel Incompleteness Status:** **Triggers Gödel 1** ($\omega$-inconsistent but consistent). **Triggers Gödel 2**.

_$\mathbf{I}\Sigma_1$ extended with its own inconsistency sentence $\neg\mathrm{Con}(\mathbf{I}\Sigma_1)$. Consistent but $\omega$-inconsistent._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

## Axioms

$$\mathbf{I}\Sigma_1 + \neg\mathrm{Con}(\mathbf{I}\Sigma_1) = \mathbf{I}\Sigma_1 \cup \{\neg\mathrm{Con}(\mathbf{I}\Sigma_1)\}$$

where $\neg\mathrm{Con}(\mathbf{I}\Sigma_1) := \mathrm{Pr}_{\mathbf{I}\Sigma_1}(\ulcorner \bot \urcorner)$.

## Key Properties

- **Consistent**: By Gödel's second theorem, $\mathbf{I}\Sigma_1 \nvdash \mathrm{Con}(\mathbf{I}\Sigma_1)$.
- **$\omega$-inconsistent**: Asserts existence of a non-standard proof of $\bot$.
- **Literature-only**: Marked as `literature-only` in the Lean formalization.
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{I}\Sigma_1 \;\subsetneq\; \mathbf{I}\Sigma_1 + \neg\mathrm{Con}(\mathbf{I}\Sigma_1)$$
