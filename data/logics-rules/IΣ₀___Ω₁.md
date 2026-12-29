# Bounded Induction for $\Sigma_0$ ($\mathbf{I}\Sigma_0$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1** (extends $\mathbf{Q}$). **Cannot prove Gödel 2** (cannot prove its own consistency).

_Bounded induction for $\Sigma_0$ ($\Delta_0$) formulas. The prenex and broad hierarchies coincide at level 0: $\mathbf{I}\Sigma_0 = \mathbf{I}\Delta_0 = \mathbf{I}\Sigma^+_0$._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

$\Sigma_0$ formulas are those where all quantifiers are bounded (equivalently, $\Delta_0$ formulas).

## Axioms

$$\mathbf{I}\Sigma_0 = \mathbf{PA}^- \cup \{\text{induction for prenex } \Sigma_0 \text{ formulas}\}$$

The induction scheme:
$$\varphi(0) \land \forall x.\, (\varphi(x) \rightarrow \varphi(x+1)) \rightarrow \forall x.\, \varphi(x)$$

for $\varphi$ in the prenex $\Sigma_0$ hierarchy.

## Key Properties

- **$\mathbf{I}\Sigma_0 = \mathbf{I}\Delta_0 = \mathbf{I}\Sigma^+\_0$**: All three coincide at level 0.
- **Proves $\mathbf{B}\Sigma_1$**: Bounded $\Sigma_1$ collection is provable in $\mathbf{I}\Sigma_0$.
- **$\Sigma_1$-complete**: Any true $\Sigma_1$ sentence is provable in $\mathbf{I}\Sigma_0$ (since $\mathbf{R}_0 \subseteq \mathbf{I}\Sigma_0$).
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{IOpen} \;\subseteq\; \mathbf{I}\Sigma_0 = \mathbf{I}\Delta_0 = \mathbf{I}\Sigma^+_0 \;\subseteq\; \mathbf{EA} \;\subseteq\; \mathbf{I}\Sigma_0 + \Omega_1 \;\subseteq\; \mathbf{I}\Sigma_1$$
