# Grzegorczyk Logic ($\mathbf{Grz}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic). However, $\mathbf{Grz}$ is the provability logic of $\mathbf{TA}$ (True Arithmetic).

_The Grzegorczyk reflexive provability logic: $\mathbf{S4}$ plus the Grzegorczyk axiom. Equivalent to $\mathbf{GL}$ plus the T axiom $\Box\varphi \to \varphi$._

## Formulas and Abbreviations

Same as $\mathbf{GL}$: propositional modal logic with $\Box$.

## Axioms and Rules

$\mathbf{Grz}$ is the smallest normal modal logic containing:

$$ \begin{aligned}
&\Box(\varphi \to \psi) \to (\Box\varphi \to \Box\psi) && \text{(K)} \\
&\Box\varphi \to \Box\Box\varphi && \text{(4, transitivity)} \\
&\Box\varphi \to \varphi && \text{(T, reflexivity)} \\
&\Box(\Box(\varphi \to \Box\varphi) \to \varphi) \to \varphi && \text{(Grz)}
\end{aligned}$$

## Kripke Semantics

A frame $(W, R)$ is a **Grz-frame** if $R$ is:
- **Reflexive**: $\forall w.\, R(w,w)$
- **Transitive**: $\forall w x y.\, R(w,x) \land R(x,y) \rightarrow R(w,y)$
- **No proper clusters**: If $R(w,x)$ and $R(x,w)$ then $w = x$ (i.e., the frame is a partial order).

Equivalently: $R$ is a converse well-founded partial order (Noetherian).

## Key Properties

- **Decidable**: $\mathbf{Grz}$ is decidable.
- **$\mathbf{Grz} = \mathbf{S4} + \mathrm{Grz}$**: S4 plus the Grzegorczyk axiom.
- **$\mathbf{Grz} = \mathbf{GL} + \mathbf{T}$**: GL plus the T axiom $\Box\varphi \to \varphi$.
- **Arithmetical completeness**: $\mathbf{Grz}$ is the provability logic of $\mathbf{TA}$ (True Arithmetic).

## Hierarchy

$$\mathbf{S4} \;\subsetneq\; \mathbf{Grz} \;=\; \mathbf{GL} + \mathbf{T}$$
$$
