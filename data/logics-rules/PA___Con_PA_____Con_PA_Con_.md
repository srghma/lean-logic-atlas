# $\mathbf{PA} + \mathrm{Con}(\mathbf{PA}) + \neg\mathrm{Con}(\mathbf{PA} + \mathrm{Con}(\mathbf{PA}))$

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (iterated consistency + inconsistency extension).

_Iterated consistency extension: $\mathbf{PA}$ plus $\mathrm{Con}(\mathbf{PA})$ plus the inconsistency of that extension._

## Language and Formulas

Same as $\mathbf{PA}$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

## Axioms

$$\mathbf{PA} + \mathrm{Con}(\mathbf{PA}) + \neg\mathrm{Con}(\mathbf{PA} + \mathrm{Con}(\mathbf{PA}))$$

This is $\mathbf{PA} \cup \{\mathrm{Con}(\mathbf{PA}), \neg\mathrm{Con}(\mathbf{PA} + \mathrm{Con}(\mathbf{PA}))\}$.

## Key Properties

- **Consistent**: By Gödel's second theorem applied to $\mathbf{PA} + \mathrm{Con}(\mathbf{PA})$, this extension is consistent (assuming $\mathbf{PA}$ is consistent).
- **$\omega$-inconsistent**: Similar to $\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA})$, it asserts the existence of a non-standard proof of $\bot$ in $\mathbf{PA} + \mathrm{Con}(\mathbf{PA})$.
- **Literature-only**: This extension is noted as `literature-only` in the Lean formalization (not fully verified).
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{PA} \;\subsetneq\; \mathbf{PA} + \mathrm{Con}(\mathbf{PA}) \;\subsetneq\; \mathbf{PA} + \mathrm{Con}(\mathbf{PA}) + \neg\mathrm{Con}(\mathbf{PA} + \mathrm{Con}(\mathbf{PA}))$$
