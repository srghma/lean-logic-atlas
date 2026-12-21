# Provability Logic of $\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA})$

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic). However, this is the provability logic of the single theory $\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA})$.

_The provability logic of $\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA})$ (a single theory, not a relative pair). Equivalent to $\mathbf{GL} + \Box\bot$._

## Relationship to Modal Logics

$$\mathbf{PL}(\mathbf{PA}, \mathbf{PA} + \mathrm{Incon}) \;\equiv\; \mathbf{GL} + \Box\bot$$

Note: The comma notation $\mathbf{PL}(\mathbf{PA}, \mathbf{PA} + \mathrm{Incon})$ is misleading — this is the provability logic of the **single theory** $\mathbf{PA} \cup \{\neg\mathrm{Con}(\mathbf{PA})\}$, not a relative provability logic between two theories.

## Key Properties

- **Decidable**: The provability logic is decidable.
- **$\mathbf{GL} \subsetneq \mathbf{GL} + \Box\bot$**: Strictly stronger than GL (adds $\Box\bot$).
- **Arithmetical interpretation**: $\mathbf{GL} + \Box\bot \vdash \varphi$ iff $\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA}) \vdash \varphi^*$ for any arithmetical realization $*$.
- **Inconsistent theory**: $\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA})$ asserts its own inconsistency, so $\Box\bot$ is provable.

## Hierarchy

$$\mathbf{GL} \;\subsetneq\; \mathbf{PL}(\mathbf{PA}, \mathbf{PA} + \mathrm{Incon}) = \mathbf{GL} + \Box\bot$$
