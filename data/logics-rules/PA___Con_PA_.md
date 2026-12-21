# $\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA})$

> **Gödel Incompleteness Status:** **Triggers Gödel 1** (consistent by Gödel G2, but $\omega$-inconsistent). **Triggers Gödel 2**.

_$\mathbf{PA}$ extended with its own inconsistency sentence $\neg\mathrm{Con}(\mathbf{PA})$. This theory is consistent (by Gödel's second theorem) but $\omega$-inconsistent._

## Language and Formulas

Same as $\mathbf{PA}$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

## Axioms

$$\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA}) = \mathbf{PA} \cup \{\neg\mathrm{Con}(\mathbf{PA})\}$$

where $\neg\mathrm{Con}(\mathbf{PA}) := \mathrm{Pr}_{\mathbf{PA}}(\ulcorner \bot \urcorner)$ asserts that $\mathbf{PA}$ is inconsistent.

## Key Properties

- **Consistent**: By Gödel's second incompleteness theorem, $\mathbf{PA} \nvdash \mathrm{Con}(\mathbf{PA})$, so $\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA})$ is consistent (assuming $\mathbf{PA}$ is consistent).
- **$\omega$-inconsistent**: The theory proves $\exists x\, \mathrm{Prf}_{\mathbf{PA}}(x, \ulcorner\bot\urcorner)$ but for each standard $n$, it proves $\neg\mathrm{Prf}_{\mathbf{PA}}(\overline{n}, \ulcorner\bot\urcorner)$. So there is a "non-standard" proof of $\bot$.
- **Provability logic**: The provability logic of $\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA})$ is $\mathbf{GL} + \Box\bot$ (equivalently, $\mathbf{PL}(\mathbf{PA}, \mathbf{PA} + \mathrm{Incon})$).
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{PA} \;\subsetneq\; \mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA})$$

Note: $\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA})$ is incomparable with $\mathbf{PA} + \mathrm{Con}(\mathbf{PA})$ (neither proves the other's consistency axiom).
