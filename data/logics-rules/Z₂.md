# Zermelo Set Theory ($\mathbf{Z}$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (can interpret arithmetic; can prove its own incompleteness).

_Zermelo set theory: Basic Set Theory ($\mathbf{BST}$) plus the Separation schema._

## Language

First-order language $\mathcal{L}_{\mathrm{set}}$ with $\in$ and $=$.

## Axioms

$$\mathbf{Z} = \mathbf{BST} \cup \mathbf{SEP}$$

That is, all axioms of $\mathbf{BST}$ (extensionality, empty set, pairing, union, power set, infinity, foundation) plus the Separation schema.

## Key Properties

- **$\mathbf{Z} = \mathbf{BST} + \mathbf{SEP}$**: BST plus Separation.
- **$\mathbf{Z} \subsetneq \mathbf{ZF}$**: ZF adds Replacement, which is strictly stronger.
- **$\mathbf{Z} \subsetneq \mathbf{ZC}$**: ZC adds the Axiom of Choice.
- **Can interpret arithmetic**: $\mathbf{Z}$ can define $\mathbb{N}$ and interpret $\mathbf{PA}$.
- **Essentially undecidable**: Every consistent extension is undecidable.

## Hierarchy

$$\mathbf{BST} \;\subsetneq\; \mathbf{Z} = \mathbf{BST} + \mathbf{SEP} \;\subsetneq\; \mathbf{ZF} = \mathbf{Z} + \mathbf{REPL}$$

$$\mathbf{Z} \;\subsetneq\; \mathbf{ZC} = \mathbf{Z} + \mathbf{AC}$$
