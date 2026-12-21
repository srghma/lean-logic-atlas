# $\mathbf{I}\Sigma_0 + \Omega_1$

> **Gödel Incompleteness Status:** **Triggers Gödel 1** (extends $\mathbf{Q}$). **Cannot prove Gödel 2** (cannot prove its own consistency).

_Bounded arithmetic with the smash function $\omega_1$: $\forall x\, \exists y\, y = 2^{|x|^2}$, where $|x|$ is the length (binary logarithm) of $x$._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

The smash function $x \mathbin{\omega_1} y$ is defined as $2^{|x| \cdot |y|}$ (polynomial in the lengths of $x$ and $y$).

## Axioms

$$\mathbf{I}\Sigma_0 + \Omega_1 = \mathbf{I}\Sigma_0 \cup \{\Omega_1\}$$

where $\Omega_1$ is the single axiom:
$$\forall x.\, \exists y.\, \exists l <^+ x.\, \mathrm{lengthDef}(l, x) \land \mathrm{exponentialDef}(l \cdot l, y)$$

i.e., $\forall x\, \exists y\, y = 2^{|x|^2}$.

## Key Properties

- **Smash function totality**: $\Omega_1$ asserts that the smash function $x \mathbin{\omega_1} y = 2^{|x|\cdot|y|}$ is total.
- **Between $\mathbf{I}\Sigma_0$ and $\mathbf{I}\Sigma_1$**: $\mathbf{I}\Sigma_0 \subsetneq \mathbf{I}\Sigma_0 + \Omega_1 \subseteq \mathbf{I}\Sigma_1$.
- **$\mathbf{EA}$ proves $\Omega_1$**: Elementary Arithmetic ($\mathbf{I}\Sigma_0 + \exp$) proves $\Omega_1$.
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{I}\Sigma_0 \;\subseteq\; \mathbf{EA} \;\subseteq\; \mathbf{I}\Sigma_0 + \Omega_1 \;\subseteq\; \mathbf{I}\Sigma_1$$
