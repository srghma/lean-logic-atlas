# Zermelo–Fraenkel Set Theory ($\mathbf{ZF}$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (can interpret arithmetic; can prove its own incompleteness).

_Zermelo–Fraenkel set theory: Zermelo set theory ($\mathbf{Z}$) plus the Replacement schema._

## Language

First-order language $\mathcal{L}_{\mathrm{set}}$ with $\in$ and $=$.

## Axioms

$$\mathbf{ZF} = \mathbf{Z} \cup \mathbf{REPL}$$

That is, all axioms of $\mathbf{Z}$ (which includes $\mathbf{BST}$ and Separation) plus the Replacement schema.

## Key Properties

- **$\mathbf{ZF} = \mathbf{Z} + \mathbf{REPL}$**: Zermelo + Replacement.
- **$\mathbf{ZF} \subsetneq \mathbf{ZFC}$**: ZFC adds the Axiom of Choice.
- **Can interpret arithmetic**: $\mathbf{ZF}$ can define $\mathbb{N}$ and interpret $\mathbf{PA}$.
- **Essentially undecidable**: Every consistent extension is undecidable.
- **Not finitely axiomatizable**: Replacement is an infinite schema.

## Hierarchy

$$\mathbf{BST} \;\subsetneq\; \mathbf{Z} = \mathbf{BST} + \mathbf{SEP} \;\subsetneq\; \mathbf{ZF} = \mathbf{Z} + \mathbf{REPL} \;\subsetneq\; \mathbf{ZFC} = \mathbf{ZF} + \mathbf{AC}$$
