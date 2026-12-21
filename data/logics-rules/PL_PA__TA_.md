# Relative Provability Logic: $\mathbf{PL}(\mathbf{PA}, \mathbf{TA})$

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic). However, this is the relative provability logic of True Arithmetic ($\mathbf{TA}$) over $\mathbf{PA}$.

_The relative provability logic of $\mathbf{TA}$ over $\mathbf{PA}$: $\mathbf{PL}(\mathbf{PA}, \mathbf{TA})$._

## Relationship to Modal Logics

$$\mathbf{PL}(\mathbf{PA}, \mathbf{TA}) \;\equiv\; \mathbf{S}$$

That is, this relative provability logic is exactly Solovay's logic $\mathbf{S} = \mathbf{GL} + \{\Box\varphi \to \varphi\}$.

## Key Properties

- **Decidable**: The relative provability logic is decidable.
- **$\mathbf{GL} \subsetneq \mathbf{S}$**: Strictly stronger than GL (adds the T axiom).
- **Arithmetical interpretation**: $\mathbf{PL}(\mathbf{PA}, \mathbf{TA}) \vdash \varphi$ iff $\mathbf{TA} \vdash \varphi^*$ for any arithmetical realization $*$.
- **$\mathbf{TA}$ is complete**: Since $\mathbf{TA}$ is the complete theory of $\mathbb{N}$, the relative provability logic captures exactly the validities of $\mathbb{N}$ under the arithmetical interpretation.

## Hierarchy

$$\mathbf{GL} \;\subsetneq\; \mathbf{PL}(\mathbf{PA}, \mathbf{TA}) = \mathbf{S}$$

$$\mathbf{Grz} \;\subsetneq\; \mathbf{S}$$
