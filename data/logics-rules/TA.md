# True Arithmetic ($\mathbf{TA}$)

> **Gödel Incompleteness Status:** **Gödel 1 does not apply** (complete theory, but not recursively enumerable). **Gödel 2 does not apply** (not r.e., so no proof system to be incomplete).

_The complete first-order theory of the standard model of arithmetic $\mathbb{N}$. Contains every sentence true in $\mathbb{N}$._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

## Definition

$$\mathbf{TA} = \mathrm{Th}(\mathbb{N}) = \{\sigma \mid \mathbb{N} \models \sigma\}$$

i.e., the set of all first-order sentences in $\mathcal{L}_{\mathrm{or}}$ that are true in the standard model $\mathbb{N}$.

## Key Properties

- **Complete**: For every sentence $\sigma$, either $\sigma \in \mathbf{TA}$ or $\neg\sigma \in \mathbf{TA}$.
- **Not recursively enumerable**: $\mathbf{TA}$ is not r.e. (by Tarski's undefinability theorem).
- **Contains $\mathbf{PA}$**: $\mathbf{PA} \subseteq \mathbf{TA}$ (all PA axioms are true in $\mathbb{N}$).
- **Gödel 1 does not apply**: Since $\mathbf{TA}$ is complete, there is no incomplete consistent extension.
- **Gödel 2 does not apply**: Since $\mathbf{TA}$ is not r.e., there is no proof system for it to be incomplete about.

## Hierarchy

$$\mathbf{PA} \;\subseteq\; \mathbf{TA}$$

$\mathbf{TA}$ is the maximal consistent theory in the arithmetic language.
