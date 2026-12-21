# Separation & Replacement ($\mathbf{SEP}$ & $\mathbf{REPL}$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (when added to $\mathbf{BST}$, can interpret arithmetic).

_The axiom schemata of Separation and Replacement for set theory._

## Language

First-order language $\mathcal{L}_{\mathrm{set}}$ with $\in$ and $=$.

## Axiom Schema of Separation ($\mathbf{SEP}$)

For any formula $\varphi(z)$ with one free variable $z$:
$$\forall x.\, \exists y.\, \forall z.\, (z \in y \leftrightarrow z \in x \land \varphi(z))$$

This says: for any set $x$ and any property $\varphi$, there exists the subset $\{z \in x \mid \varphi(z)\}$.

## Axiom Schema of Replacement ($\mathbf{REPL}$)

For any formula $\varphi(x, y)$ with two free variables:
$$(\forall x.\, \exists! y.\, \varphi(x, y)) \rightarrow \forall X.\, \exists Y.\, \forall y.\, (y \in Y \leftrightarrow \exists x \in X.\, \varphi(x, y))$$

This says: if $\varphi$ defines a function, then the image of any set $X$ under that function is a set.

## Key Properties

- **$\mathbf{Z} = \mathbf{BST} + \mathbf{SEP}$**: Zermelo set theory = BST + Separation.
- **$\mathbf{ZF} = \mathbf{Z} + \mathbf{REPL}$**: ZF = Zermelo + Replacement.
- **$\mathbf{ZFC} = \mathbf{ZF} + \mathbf{AC}$**: ZFC = ZF + Axiom of Choice.
- **Essentially undecidable**: When added to $\mathbf{BST}$, these schemata yield theories that can interpret arithmetic.

## Hierarchy

$$\mathbf{BST} \;\subsetneq\; \mathbf{Z} = \mathbf{BST} + \mathbf{SEP} \;\subsetneq\; \mathbf{ZF} = \mathbf{Z} + \mathbf{REPL} \;\subsetneq\; \mathbf{ZFC} = \mathbf{ZF} + \mathbf{AC}$$
