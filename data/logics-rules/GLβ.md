# $\mathbf{GL}\beta$

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic).

_$\mathbf{GL}$ with the $\beta$-rule for cofinite sets $X$: $\mathbf{GL}\beta\,X = \mathbf{GL} + \{\beta_X\}$ where $\beta_X = \neg\bigwedge_{n \notin X} \alpha_n$ for cofinite $X$._

## Formulas and Abbreviations

Same as $\mathbf{GL}$: propositional modal logic with $\Box$.

For a cofinite set $X \subseteq \mathbb{N}$ (i.e., $\mathbb{N} \setminus X$ is finite):
$$\beta_X := \neg\bigwedge_{n \notin X} \alpha_n$$

where $\alpha_n = \neg\Box^{[n]}\bot \to \neg\Box^{[n+1]}\bot$.

## Axioms and Rules

$$\mathbf{GL}\beta\,X = \mathbf{GL} + \{\beta_X\}$$

for any cofinite $X$.

## Key Properties

- **Decidable**: $\mathbf{GL}\beta\,X$ is decidable for any cofinite $X$.
- **$\mathbf{GL}\alpha\,\{0\} \subseteq \mathbf{GL}\beta\,X$**: When $0 \in X$, the $\beta_X$ formula implies $\alpha_0$.
- **Parameterized by cofinite sets**: The logic depends on the choice of cofinite $X \subseteq \mathbb{N}$.

## Hierarchy

$$\mathbf{GL} \;\subseteq\; \mathbf{GL}\beta\,X \;\subseteq\; \mathbf{A}$$

for any cofinite $X$.
