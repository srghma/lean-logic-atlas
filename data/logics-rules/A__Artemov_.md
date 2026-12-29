# Artemov's Logic ($\mathbf{A}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic). However, $\mathbf{A} \equiv \mathbf{PL}(\mathbf{PA}, \mathbf{PA} + \mathrm{Con}_\omega(\mathbf{PA}))$ where $\mathrm{Con}_\omega$ is the $\omega$-consistency (iterated consistency) statement.

_Artemov's logic: $\mathbf{GL}$ extended by all $\alpha_n$ formulas, where $\alpha_n = \neg\Box^{[n]}\bot \to \neg\Box^{[n+1]}\bot$._

## Formulas and Abbreviations

Same as $\mathbf{GL}$: propositional modal logic with $\Box$.

The iterated box: $\Box^{[0]}\varphi := \varphi$, $\Box^{[n+1]}\varphi := \Box\Box^{[n]}\varphi$.

The $\alpha$ formulas:
$$\alpha_n := \neg\Box^{[n]}\bot \to \neg\Box^{[n+1]}\bot$$

## Axioms and Rules

$\mathbf{A} = \mathbf{GL}\alpha\,\mathrm{Set.univ} = \mathbf{GL} + \{\alpha_n \mid n \in \mathbb{N}\}$.

That is, $\mathbf{A}$ is the smallest logic containing:

- All axioms of $\mathbf{GL}$: K, 4, Löb
- All $\alpha_n$ for $n \in \mathbb{N}$

## Key Properties

- **Decidable**: $\mathbf{A}$ is decidable.
- **$\mathbf{GL} \subsetneq \mathbf{A} \subsetneq \mathbf{D}$**: Strict inclusions.
- **$\mathbf{A} \equiv \mathbf{PL}(\mathbf{PA}, \mathbf{PA} + \mathrm{Con}\_\omega(\mathbf{PA}))$**: The relative provability logic of $\mathbf{PA} + \mathrm{Con}_\omega(\mathbf{PA})$ over $\mathbf{PA}$.
- **$\mathbf{A}$ proves $\neg\Box^{[n]}\bot$ for all $n$**: By induction using $\alpha_n$.

## Hierarchy

$$\mathbf{GL} \;\subsetneq\; \mathbf{A} \;\subsetneq\; \mathbf{D} \;\subsetneq\; \mathbf{S}$$
