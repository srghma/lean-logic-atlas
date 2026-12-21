# $\mathbf{PA} + \mathrm{Con}(\mathbf{PA})$

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (can prove its own consistency relative to $\mathbf{PA}$, but cannot prove its own consistency).

_$\mathbf{PA}$ extended with its own consistency sentence $\mathrm{Con}(\mathbf{PA})$._

## Language and Formulas

Same as $\mathbf{PA}$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

## Axioms

$$\mathbf{PA} + \mathrm{Con}(\mathbf{PA}) = \mathbf{PA} \cup \{\mathrm{Con}(\mathbf{PA})\}$$

where $\mathrm{Con}(\mathbf{PA}) := \neg \mathrm{Pr}_{\mathbf{PA}}(\ulcorner \bot \urcorner)$ is the standard arithmetized consistency statement.

## Key Properties

- **Gödel 2 for the extension**: $\mathbf{PA} + \mathrm{Con}(\mathbf{PA})$ cannot prove its own consistency (by Gödel's second theorem applied to this extension).
- **Strictly stronger than $\mathbf{PA}$**: $\mathbf{PA} \subsetneq \mathbf{PA} + \mathrm{Con}(\mathbf{PA})$ (by Gödel's second theorem, $\mathbf{PA}$ cannot prove $\mathrm{Con}(\mathbf{PA})$).
- **$\omega$-consistent**: If $\mathbf{PA}$ is $\omega$-consistent, then $\mathbf{PA} + \mathrm{Con}(\mathbf{PA})$ is $\omega$-consistent.
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{PA} \;\subsetneq\; \mathbf{PA} + \mathrm{Con}(\mathbf{PA}) \;\subseteq\; \mathbf{PA} + \mathrm{Con}(\mathbf{PA}) + \neg\mathrm{Con}(\mathbf{PA} + \mathrm{Con}(\mathbf{PA}))$$
