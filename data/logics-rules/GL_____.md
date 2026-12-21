# $\mathbf{GL} + \Box\bot$

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic). However, $\mathbf{GL} + \Box\bot \equiv \mathbf{PL}(\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA}))$.

_$\mathbf{GL}$ plus the inconsistency axiom $\Box\bot$. The provability logic of $\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA})$._

## Formulas and Abbreviations

Same as $\mathbf{GL}$: propositional modal logic with $\Box$.

The iterated box: $\Box^{[n]}\bot$ means $\Box\Box\cdots\Box\bot$ ($n$ times).

## Axioms and Rules

$$\mathbf{GL} + \Box\bot = \mathbf{GL} + \{\Box\bot\}$$

More generally, $\mathbf{GL} + \Box^{[n]}\bot$ for any $n \in \mathbb{N}$.

## Key Properties

- **Decidable**: $\mathbf{GL} + \Box\bot$ is decidable.
- **$\mathbf{GL} \subsetneq \mathbf{GL} + \Box\bot$**: Strictly stronger (GL cannot prove $\Box\bot$).
- **$\mathbf{GL} + \Box\bot \equiv \mathbf{PL}(\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA}))$**: The provability logic of the single theory $\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA})$.
- **$\mathbf{GL} + \Box^{[n]}\bot$**: The logic where $\Box^{[n]}\bot$ is added as an axiom.

## Hierarchy

$$\mathbf{GL} \;\subsetneq\; \mathbf{GL} + \Box\bot$$

$$\mathbf{GL} \;\subsetneq\; \mathbf{GL} + \Box^{[n]}\bot \;\subsetneq\; \mathbf{GL} + \Box^{[n+1]}\bot$$
