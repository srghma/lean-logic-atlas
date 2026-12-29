# Basic Set Theory ($\mathbf{BST}$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (can interpret arithmetic; can prove its own incompleteness).

_Basic set theory: Zermelo set theory minus the Separation schema. Contains the basic axioms for sets but no comprehension schema._

## Language

First-order language $\mathcal{L}_{\mathrm{set}}$ with a single binary relation symbol $\in$ (membership) and equality $=$.

## Axioms of $\mathbf{BST}$

$$ \begin{aligned}
&\forall x y.\, x = y \leftrightarrow \forall z.\, (z \in x \leftrightarrow z \in y) && \text{(extensionality)} \\
&\exists e.\, \forall z.\, z \notin e && \text{(empty set)} \\
&\forall x y.\, \exists z.\, \forall w.\, (w \in z \leftrightarrow w = x \lor w = y) && \text{(pairing)} \\
&\forall x.\, \exists y.\, \forall z.\, (z \in y \leftrightarrow \exists w \in x.\, z \in w) && \text{(union)} \\
&\forall x.\, \exists y.\, \forall z.\, (z \in y \leftrightarrow z \subseteq x) && \text{(power set)} \\
&\exists I.\, (\forall e.\, e \text{ empty} \rightarrow e \in I) \land (\forall x \in I.\, \forall x'.\, x' \text{ successor of } x \rightarrow x' \in I) && \text{(infinity)} \\
&\forall x.\, x \text{ nonempty} \rightarrow \exists y \in x.\, \forall z \in x.\, z \notin y && \text{(foundation)}
\end{aligned}$$

Plus the equality axioms $\mathbf{EQ}\, \mathcal{L}_{\mathrm{set}}$.

## Key Properties

- **$\mathbf{BST} = \mathbf{Z} - \mathbf{SEP}$**: Zermelo set theory minus the Separation schema.
- **$\mathbf{BST} \subsetneq \mathbf{Z}$**: Zermelo set theory is strictly stronger (adds Separation).
- **$\mathbf{BST} \subsetneq \mathbf{ZF}$**: ZF is strictly stronger (adds Separation and Replacement).
- **Can interpret arithmetic**: $\mathbf{BST}$ can define the natural numbers and interpret $\mathbf{PA}$.
- **Essentially undecidable**: Every consistent extension is undecidable.

## Hierarchy

$$\mathbf{BST} \;\subsetneq\; \mathbf{Z} = \mathbf{BST} + \mathbf{SEP} \;\subsetneq\; \mathbf{ZF} = \mathbf{Z} + \mathbf{REPL}$$
$$
