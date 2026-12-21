# Open Induction ($\mathbf{IOpen}$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1** (extends $\mathbf{Q}$, essentially undecidable). **Cannot prove Gödel 2** (too weak to formalize its own syntax).

_Open (quantifier-free) induction over $\mathbf{PA}^-$. Induction is restricted to quantifier-free formulas._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

## Axioms

$$\mathbf{IOpen} = \mathbf{PA}^- \cup \{\text{induction for quantifier-free } \varphi\}$$

The induction scheme for open formulas $\varphi(x)$:
$$\varphi(0) \land \forall x.\, (\varphi(x) \rightarrow \varphi(x+1)) \rightarrow \forall x.\, \varphi(x)$$

## Key Properties

- **Strictly stronger than $\mathbf{PA}^-$**: $\mathbf{IOpen}$ proves induction for open formulas, which $\mathbf{PA}^-$ cannot.
- **Weaker than $\mathbf{I}\Sigma_0$**: $\mathbf{IOpen} \subseteq \mathbf{I}\Sigma_0$ (open formulas are $\Delta_0$).
- **Decidable?** Unknown in general, but essentially undecidable since it extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{PA}^- \;\subsetneq\; \mathbf{IOpen} \;\subseteq\; \mathbf{I}\Sigma_0 \;\subseteq\; \mathbf{I}\Sigma_1 \;\subseteq\; \cdots \;\subseteq\; \mathbf{PA}$$
