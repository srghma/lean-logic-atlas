# Solovay Logic ($\mathbf{S}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic). However, $\mathbf{S}$ is the relative provability logic $\mathbf{PL}(\mathbf{PA}, \mathbf{TA})$.

_$\mathbf{GL}$ plus the T axiom $\Box\varphi \to \varphi$. The relative provability logic of $\mathbf{TA}$ over $\mathbf{PA}$: $\mathbf{S} \equiv \mathbf{PL}(\mathbf{PA}, \mathbf{TA})$._

## Formulas and Abbreviations

Same as $\mathbf{GL}$: propositional modal logic with $\Box$.

## Axioms and Rules

$\mathbf{S} = \mathbf{GL} + \{\Box\varphi \to \varphi\}$ (quasi-normal sum).

That is, $\mathbf{S}$ is the smallest logic containing:

- All axioms of $\mathbf{GL}$: K, 4, Löb
- The T axiom: $\Box\varphi \to \varphi$

with modus ponens, necessitation, and substitution.

## Kripke Semantics

The semantics is given by **eventual forcing** on GL-frames: $\mathbf{S} \vdash \varphi$ iff for every GL-model $M$ and every descending chain $w_0 \succ w_1 \succ w_2 \succ \cdots$, there exists $i$ such that for all $j \geq i$, $w_j \Vdash \varphi$.

## Key Properties

- **Decidable**: $\mathbf{S}$ is decidable.
- **$\mathbf{S} = \mathbf{GL} + \mathbf{T}$**: GL plus the T axiom.
- **$\mathbf{Grz} \subsetneq \mathbf{S}$**: $\mathbf{Grz}$ is strictly weaker than $\mathbf{S}$ (Grz has the Grz axiom which S does not prove).
- **Relative provability logic**: $\mathbf{S} \equiv \mathbf{PL}(\mathbf{PA}, \mathbf{TA})$.

## Hierarchy

$$\mathbf{GL} \;\subsetneq\; \mathbf{S} \;=\; \mathbf{PL}(\mathbf{PA}, \mathbf{TA})$$

$$\mathbf{Grz} \;\subsetneq\; \mathbf{S}$$
