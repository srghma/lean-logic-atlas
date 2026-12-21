# Elementary Arithmetic ($\mathbf{EA}$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1** (extends $\mathbf{Q}$). **Cannot prove Gödel 2** (cannot prove its own consistency).

_Elementary Arithmetic: $\mathbf{I}\Sigma_0$ plus the totality of exponentiation ($\forall x\, \exists y\, y = 2^x$). Lies between $\mathbf{I}\Sigma_0 + \Omega_1$ and $\mathbf{I}\Sigma_1$._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

## Axioms

$$\mathbf{EA} = \mathbf{I}\Sigma_0 \cup \{\forall x.\, \exists y.\, y = 2^x\}$$

The additional axiom `expAxiom` states that exponentiation is total:
$$\forall x.\, \exists y.\, \mathrm{exponentialDef}(x, y)$$

## Key Properties

- **Between $\mathbf{I}\Sigma_0 + \Omega_1$ and $\mathbf{I}\Sigma_1$**:
  $$\mathbf{I}\Sigma_0 \;\subseteq\; \mathbf{I}\Sigma_0 + \Omega_1 \;\subseteq\; \mathbf{EA} \;\subseteq\; \mathbf{I}\Sigma_1$$
- **$\mathbf{EA}$ proves $\Omega_1$**: The smash function totality follows from exponentiation totality.
- **$\mathbf{I}\Sigma_1$ proves $\mathbf{EA}$**: $\mathbf{I}\Sigma_1$ can prove the totality of exponentiation.
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{I}\Sigma_0 \;\subseteq\; \mathbf{I}\Sigma_0 + \Omega_1 \;\subseteq\; \mathbf{EA} \;\subseteq\; \mathbf{I}\Sigma_1$$
