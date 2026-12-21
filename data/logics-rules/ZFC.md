# Zermelo–Fraenkel Set Theory with Choice ($\mathbf{ZFC}$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (can interpret arithmetic; can prove its own incompleteness).

_Zermelo–Fraenkel set theory with the Axiom of Choice: $\mathbf{ZF}$ plus $\mathbf{AC}$._

## Language

First-order language $\mathcal{L}_{\mathrm{set}}$ with $\in$ and $=$.

## Axioms

$$\mathbf{ZFC} = \mathbf{ZF} \cup \mathbf{AC}$$

That is, all axioms of $\mathbf{ZF}$ plus the Axiom of Choice:
$$\forall \mathcal{X}.\, (\forall X \in \mathcal{X}.\, X \text{ nonempty}) \land (\forall X Y \in \mathcal{X}.\, (\exists z \in X \cap Y) \rightarrow X = Y) \rightarrow \exists C.\, \forall X \in \mathcal{X}.\, \exists! x.\, (x \in C \land x \in X)$$

## Key Properties

- **$\mathbf{ZFC} = \mathbf{ZF} + \mathbf{AC}$**: ZF plus Axiom of Choice.
- **$\mathbf{ZF} \subsetneq \mathbf{ZFC}$**: AC is independent of ZF.
- **Can interpret arithmetic**: $\mathbf{ZFC}$ can define $\mathbb{N}$ and interpret $\mathbf{PA}$.
- **Essentially undecidable**: Every consistent extension is undecidable.
- **Well-ordering theorem**: $\mathbf{ZFC}$ proves that every set can be well-ordered.

## Hierarchy

$$\mathbf{BST} \;\subsetneq\; \mathbf{Z} \;\subsetneq\; \mathbf{ZF} \;\subsetneq\; \mathbf{ZFC}$$
