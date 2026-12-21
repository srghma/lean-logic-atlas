# $\Sigma_2$ Induction ($\mathbf{I}\Sigma_2$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (extends $\mathbf{I}\Sigma_1$, can formalize its own syntax).

_$\Sigma_2$ induction. Strictly stronger than $\mathbf{I}\Sigma_1$._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

$\Sigma_2$ formulas are of the form $\exists \vec{x}\, \forall \vec{y}\, \varphi$ where $\varphi$ is $\Delta_0$.

## Axioms

$$\mathbf{I}\Sigma_2 = \mathbf{PA}^- \cup \{\text{induction for prenex } \Sigma_2 \text{ formulas}\}$$

## Key Properties

- **$\mathbf{I}\Sigma_2 = \mathbf{I}\Pi_2 = \mathbf{L}\Sigma_2$**: All these fragments coincide.
- **Strictly stronger than $\mathbf{I}\Sigma_1$**: $\mathbf{I}\Sigma_1 \subsetneq \mathbf{I}\Sigma_2$.
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{I}\Sigma_1 = \mathbf{I}\Pi_1 \;\subseteq\; \mathbf{I}\Delta_2 \;\subseteq\; \mathbf{I}\Sigma_2 = \mathbf{I}\Pi_2 = \mathbf{L}\Sigma_2 \;\subseteq\; \mathbf{PA}$$
