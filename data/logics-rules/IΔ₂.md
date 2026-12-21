# $\Delta_2$ Induction ($\mathbf{I}\Delta_2$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (extends $\mathbf{I}\Sigma_1$, can formalize its own syntax).

_Induction for $\Delta_2$-definable predicates: formulas provably equivalent to both a $\Sigma_2$ and a $\Pi_2$ formula._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

A predicate $P$ is $\Delta_2$-definable if there exist $\Sigma_2$ formula $\varphi$ and $\Pi_2$ formula $\psi$ such that the base theory proves $\forall x.\, (\varphi(x) \leftrightarrow \psi(x))$.

## Axioms

$$\mathbf{I}\Delta_2 = \mathbf{I}\Sigma_0 \cup \{\text{$\Delta$-induction for } \Delta_2 \text{ predicates}\}$$

## Key Properties

- **Between $\mathbf{I}\Sigma_1$ and $\mathbf{I}\Sigma_2$**: $\mathbf{I}\Sigma_1 \subseteq \mathbf{I}\Delta_2 \subseteq \mathbf{I}\Sigma_2$.
- **$\Delta_2$-comprehension**: Can define predicates at the $\Delta_2$ level.
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{I}\Sigma_1 \;\subseteq\; \mathbf{I}\Delta_2 \;\subseteq\; \mathbf{I}\Sigma_2 = \mathbf{I}\Pi_2$$
