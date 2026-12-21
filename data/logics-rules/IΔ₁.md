# $\Delta_1$ Induction ($\mathbf{I}\Delta_1$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1** (extends $\mathbf{Q}$). **Triggers Gödel 2** (can prove its own consistency is equivalent to $\mathbf{I}\Sigma_1$ consistency, but cannot prove it).

_Induction for $\Delta_1$-provable predicates: formulas that are provably equivalent to both a $\Sigma_1$ and a $\Pi_1$ formula._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

A predicate $P$ is $\Delta_1$-definable if there exist $\Sigma_1$ formula $\varphi$ and $\Pi_1$ formula $\psi$ such that $\mathbf{I}\Sigma_1 \vdash \forall x.\, (\varphi(x) \leftrightarrow \psi(x))$.

## Axioms

$$\mathbf{I}\Delta_1 = \mathbf{I}\Sigma_0 \cup \{\text{$\Delta$-induction for } \Delta_1 \text{ predicates}\}$$

The $\Delta$-induction scheme: for $\Delta_1$-definable $\varphi, \psi$ with $\forall x.\, (\varphi(x) \leftrightarrow \neg \psi(x))$,
$$\varphi(0) \land \forall x.\, (\varphi(x) \rightarrow \varphi(x+1)) \rightarrow \forall x.\, \varphi(x)$$

## Key Properties

- **Between $\mathbf{I}\Sigma_0$ and $\mathbf{I}\Sigma_1$**: $\mathbf{I}\Sigma_0 \subseteq \mathbf{I}\Delta_1 \subseteq \mathbf{I}\Sigma_1$.
- **$\Delta_1$-comprehension**: Can define predicates by both $\Sigma_1$ and $\Pi_1$ definitions.
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{I}\Sigma_0 \;\subseteq\; \mathbf{I}\Delta_1 \;\subseteq\; \mathbf{I}\Sigma_1 = \mathbf{I}\Pi_1 = \mathbf{I}\Sigma^+_1$$
