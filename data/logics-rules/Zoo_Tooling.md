# Zoo Tooling

> **Gödel Incompleteness Status:** **Not applicable** (tool, not a logic).

_Arithmetic and provability logic "zoo" generation tooling from the Foundation project. Automates the generation of arithmetic theory hierarchies and provability logic classifications._

## Purpose

The Zoo tooling generates and maintains:

- **Arithmetic theory hierarchies**: $\mathbf{I}\Sigma_n, \mathbf{I}\Pi_n, \mathbf{B}\Sigma_n, \mathbf{B}\Pi_n, \mathbf{L}\Sigma_n, \mathbf{L}\Pi_n$, etc.
- **Provability logic classifications**: $\mathbf{GL}, \mathbf{Grz}, \mathbf{S}, \mathbf{D}, \mathbf{A}, \mathbf{GL}\alpha, \mathbf{GL}\beta$, etc.
- **Consistency extensions**: $\mathbf{PA} + \mathrm{Con}(\mathbf{PA}), \mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA}), \mathbf{I}\Sigma_1 + \mathrm{Con}(\mathbf{I}\Sigma_1)$, etc.

## Generated Files

- `Foundation/Zoo/arithmetic.json` — Arithmetic theory definitions
- `Foundation/Zoo/provability_logic.typ` — Provability logic typings

## Key Features

- **Automated generation**: Reduces manual errors in defining theory hierarchies.
- **Consistency checking**: Ensures the generated theories satisfy expected properties.
- **Documentation**: Generates type-level documentation for the formalized theories.

## Related Theories

This tooling supports the formalization of:

- Bounded arithmetic ($\mathbf{I}\Sigma_0, \mathbf{I}\Sigma_1, \dots$)
- Peano Arithmetic ($\mathbf{PA}$) and its extensions
- Provability logics ($\mathbf{GL}, \mathbf{Grz}, \mathbf{S}, \dots$)
- Weak arithmetics ($\mathbf{Q}, \mathbf{R}_0, \mathbf{R}$)
