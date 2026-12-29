# Second-Order Arithmetic ($\mathbf{Z}_2$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (can formalize second-order syntax; can prove its own incompleteness).

_Second-order arithmetic: $\mathbf{PA}^-$ plus full second-order induction (induction for arbitrary sets of numbers)._

## Language

Second-order arithmetic language $\mathcal{L}_{\mathrm{or}}$ extended with:

- Set variables: $X, Y, Z, \dots$ (range over sets of natural numbers)
- Membership: $x \in X$

## Axioms

$$\mathbf{Z}_2 = \mathbf{PA}^- \cup \{\text{second-order induction}\}$$

The second-order induction axiom:
$$\forall^2 X.\, (0 \in X \land \forall x.\, (x \in X \rightarrow x+1 \in X)) \rightarrow \forall x.\, (x \in X)$$

This is induction for arbitrary sets (not just definable ones).

## Key Properties

- **Full second-order induction**: Induction holds for all sets, not just arithmetically definable ones.
- **$\mathbf{Z}\_2$ vs $\mathbf{ACA}\_0$**: $\mathbf{ACA}_0$ is $\mathbf{Z}_2$ restricted to arithmetical comprehension (only arithmetic formulas can define sets).
- **Can prove Gödel 1 and 2**: $\mathbf{Z}_2$ can formalize its own second-order syntax.
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{PA} \;\subsetneq\; \mathbf{Z}_2$$

$$\mathbf{ACA}_0 \;\subseteq\; \mathbf{Z}_2$$
