# Relative Provability Logic: $\mathbf{PL}(\mathbf{I}\Sigma_1, \mathbf{I}\Sigma_1 + \mathrm{Rfn}_{\Sigma_1})$

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic). However, this is the relative provability logic of $\mathbf{I}\Sigma_1 + \mathrm{Rfn}_{\Sigma_1}(\mathbf{I}\Sigma_1)$ over $\mathbf{I}\Sigma_1$.

_The relative provability logic of $\mathbf{I}\Sigma_1 + \mathrm{Rfn}_{\Sigma_1}(\mathbf{I}\Sigma_1)$ over $\mathbf{I}\Sigma_1$, where $\mathrm{Rfn}_{\Sigma_1}$ is the $\Sigma_1$-reflection principle._

## Relationship to Modal Logics

$$\mathbf{PL}(\mathbf{I}\Sigma_1, \mathbf{I}\Sigma_1 + \mathrm{Rfn}_{\Sigma_1}) \;\equiv\; \mathbf{D}$$

That is, this relative provability logic is exactly Dzhaparidze's logic $\mathbf{D} = \mathbf{GL} + \{\neg\Box\bot\} \cup \{\Box(\Box A \lor \Box B) \to \Box A \lor \Box B\}$.

## Key Properties

- **Decidable**: The relative provability logic is decidable.
- **$\mathbf{A} \subsetneq \mathbf{D}$**: Strictly stronger than Artemov's logic.
- **$\mathrm{Rfn}\_{\Sigma_1}$**: The $\Sigma_1$-reflection principle: $\mathrm{Pr}_{\Sigma_1}(\ulcorner \varphi \urcorner) \rightarrow \varphi$ for $\Sigma_1$ sentences $\varphi$.
- **Arithmetical interpretation**: $\mathbf{PL}(\mathbf{I}\Sigma_1, \mathbf{I}\Sigma_1 + \mathrm{Rfn}_{\Sigma_1}) \vdash \varphi$ iff $\mathbf{I}\Sigma_1 + \mathrm{Rfn}_{\Sigma_1}(\mathbf{I}\Sigma_1) \vdash \varphi^*$.

## Hierarchy

$$\mathbf{A} \;\subsetneq\; \mathbf{PL}(\mathbf{I}\Sigma_1, \mathbf{I}\Sigma_1 + \mathrm{Rfn}_{\Sigma_1}) = \mathbf{D} \;\subsetneq\; \mathbf{S}$$
