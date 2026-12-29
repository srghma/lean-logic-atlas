# Dzhaparidze Logic ($\mathbf{D}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic). However, $\mathbf{D}$ is the relative provability logic $\mathbf{PL}(\mathbf{PA}, \mathbf{PA} + \mathrm{Rfn}_{\Sigma_1}(\mathbf{PA}))$.

_Dzhaparidze's logic: $\mathbf{GL}$ plus $\neg\Box\bot$ and the axiom $\Box(\Box A \lor \Box B) \to \Box A \lor \Box B$._

## Formulas and Abbreviations

Same as $\mathbf{GL}$: propositional modal logic with $\Box$.

## Axioms and Rules

$\mathbf{D} = \mathbf{GL} + \{\neg\Box\bot\} \cup \{\Box(\Box A \lor \Box B) \to \Box A \lor \Box B\}$.

That is, $\mathbf{D}$ is the smallest logic containing:

- All axioms of $\mathbf{GL}$: K, 4, Löb
- Consistency: $\neg\Box\bot$ (i.e., $\Diamond\top$)
- Dzhaparidze's axiom D: $\Box(\Box A \lor \Box B) \to \Box A \lor \Box B$

## Key Properties

- **Decidable**: $\mathbf{D}$ is decidable.
- **$\mathbf{GL} \subsetneq \mathbf{D} \subsetneq \mathbf{S}$**: Strict inclusions.
- **$\mathbf{D} \equiv \mathbf{PL}(\mathbf{PA}, \mathbf{PA} + \mathrm{Rfn}\_{\Sigma_1}(\mathbf{PA}))$**: The relative provability logic of $\mathbf{PA} + \mathrm{Rfn}_{\Sigma_1}(\mathbf{PA})$ over $\mathbf{PA}$.
- **$\mathbf{D}$ proves $\alpha_n$ for all $n$**: Where $\alpha_n = \neg\Box^{[n]}\bot \to \neg\Box^{[n+1]}\bot$.

## Hierarchy

$$\mathbf{GL} \;\subsetneq\; \mathbf{A} \;\subsetneq\; \mathbf{D} \;\subsetneq\; \mathbf{S}$$
