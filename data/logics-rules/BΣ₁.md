# $\Sigma_1$ Collection ($\mathbf{B}\Sigma_1$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1** (extends $\mathbf{I}\Sigma_0$). **Cannot prove Gödel 2** (cannot prove its own consistency).

_$\Sigma_1$ collection scheme over $\mathbf{I}\Sigma_0$. Equivalent to $\mathbf{B}\Sigma_0$ and $\mathbf{B}\Pi_0$._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

## Axioms

$$\mathbf{B}\Sigma_1 = \mathbf{I}\Sigma_0 \cup \{\text{collection for prenex } \Sigma_1 \text{ formulas}\}$$

The collection scheme for $\Sigma_1$ formulas $\varphi(x, y)$:
$$\forall a.\, (\forall x < a.\, \exists y.\, \varphi(x, y)) \rightarrow \exists b.\, \forall x < a.\, \exists y < b.\, \varphi(x, y)$$

## Key Properties

- **$\mathbf{B}\Sigma_1 = \mathbf{B}\Sigma_0 = \mathbf{B}\Pi_0$**: All coincide.
- **Proved by $\mathbf{I}\Sigma_0$**: $\mathbf{I}\Sigma_0 \vdash \mathbf{B}\Sigma_1$.
- **Strictly weaker than $\mathbf{B}\Sigma_2$**: $\mathbf{B}\Sigma_1 \subsetneq \mathbf{B}\Sigma_2$.

## Hierarchy

$$\mathbf{I}\Sigma_0 \;\subseteq\; \mathbf{B}\Sigma_0 = \mathbf{B}\Sigma_1 = \mathbf{B}\Pi_0 \;\subseteq\; \mathbf{B}\Sigma_2 = \mathbf{B}\Pi_1$$
