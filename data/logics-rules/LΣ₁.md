# $\Sigma_1$ Least Number Principle ($\mathbf{L}\Sigma_1$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (equivalent to $\mathbf{I}\Sigma_1$).

_$\Sigma_1$ least number principle. Equivalent to $\mathbf{I}\Sigma_1$._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

## Axioms

$$\mathbf{L}\Sigma_1 = \mathbf{PA}^- \cup \{\text{least number principle for prenex } \Sigma_1 \text{ formulas}\}$$

The least number scheme for $\Sigma_1$ formulas $\varphi(x)$:
$$(\exists x.\, \varphi(x)) \rightarrow \exists z.\, \varphi(z) \land \forall x < z.\, \neg \varphi(x)$$

## Key Properties

- **$\mathbf{L}\Sigma_1 = \mathbf{I}\Sigma_1 = \mathbf{I}\Pi_1$**: All three coincide.
- **Equivalent to induction**: The least number principle and induction scheme are equivalent over $\mathbf{PA}^-$.

## Hierarchy

$$\mathbf{I}\Sigma_0 \;\subseteq\; \mathbf{L}\Sigma_1 = \mathbf{I}\Sigma_1 = \mathbf{I}\Pi_1 = \mathbf{L}\Pi_1 \;\subseteq\; \mathbf{L}\Sigma_2 = \mathbf{I}\Sigma_2$$
