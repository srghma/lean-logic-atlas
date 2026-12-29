# $\Sigma_1$ Induction ($\mathbf{I}\Sigma_1$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (base theory for Gödel G2 & Solovay; can formalize its own syntax and prove its own incompleteness).

_$\Sigma_1$ induction. The standard base theory for formalizing provability logic and Gödel's second incompleteness theorem._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

$\Sigma_1$ formulas are of the form $\exists \vec{x}\, \varphi$ where $\varphi$ is $\Delta_0$ (bounded quantifiers only).

## Axioms

$$\mathbf{I}\Sigma_1 = \mathbf{PA}^- \cup \{\text{induction for prenex } \Sigma_1 \text{ formulas}\}$$

The induction scheme:
$$\varphi(0) \land \forall x.\, (\varphi(x) \rightarrow \varphi(x+1)) \rightarrow \forall x.\, \varphi(x)$$

for $\varphi$ in the prenex $\Sigma_1$ hierarchy.

## Key Properties

- **$\mathbf{I}\Sigma_1 = \mathbf{I}\Pi_1 = \mathbf{I}\Sigma^+\_1 = \mathbf{L}\Sigma_1 = \mathbf{L}\Pi_1$**: All these fragments coincide.
- **Base theory for provability logic**: $\mathbf{I}\Sigma_1$ is the standard base for Solovay's arithmetical completeness theorem for GL.
- **Can prove Gödel's second theorem**: $\mathbf{I}\Sigma_1$ can formalize its own syntax and prove that if it is consistent, then it cannot prove its own consistency.
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{I}\Sigma_0 \;\subseteq\; \mathbf{EA} \;\subseteq\; \mathbf{I}\Sigma_0 + \Omega_1 \;\subseteq\; \mathbf{I}\Sigma_1 = \mathbf{I}\Pi_1 = \mathbf{I}\Sigma^+_1 \;\subseteq\; \mathbf{I}\Sigma_2$$
