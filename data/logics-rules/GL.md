# Gödel–Löb Provability Logic ($\mathbf{GL}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional modal logic; cannot express arithmetic). However, $\mathbf{GL}$ is the provability logic of $\mathbf{PA}$: $\mathbf{PA} \vdash A$ iff $\mathbf{GL} \vdash A^_$ where $A^_$ is the arithmetical realization of $A$.

_The Gödel–Löb provability logic. The modal logic of arithmetic provability: $\mathbf{GL} \equiv \mathbf{PL}(\mathbf{PA})$._

## Formulas and Abbreviations

$$\varphi, \psi ::= p \mid \bot \mid \varphi \to \psi \mid \Box\varphi$$

$$\top := \bot \to \bot, \qquad \neg\varphi := \varphi \to \bot, \qquad \varphi \land \psi := \neg(\varphi \to \neg\psi)$$

$$\varphi \lor \psi := \neg\varphi \to \psi, \qquad \varphi \leftrightarrow \psi := (\varphi \to \psi) \land (\psi \to \varphi)$$

$$\Diamond\varphi := \neg\Box\neg\varphi$$

## Axioms and Rules

$\mathbf{GL}$ is the smallest normal modal logic containing:

$$ \begin{aligned}
&\Box(\varphi \to \psi) \to (\Box\varphi \to \Box\psi) && \text{(K)} \\
&\Box\varphi \to \Box\Box\varphi && \text{(4, transitivity)} \\
&\Box(\Box\varphi \to \varphi) \to \Box\varphi && \text{(Löb, GL)}
\end{aligned}$$

with rules: modus ponens, necessitation (from $\varphi$ derive $\Box\varphi$), and uniform substitution.

## Kripke Semantics

A frame $(W, R)$ is a **GL-frame** if $R$ is:
- **Transitive**: $\forall w x y.\, R(w,x) \land R(x,y) \rightarrow R(w,y)$
- **Converse well-founded**: There is no infinite ascending chain $w_0 R w_1 R w_2 R \cdots$

Equivalently, for finite frames: $R$ is transitive and irreflexive (i.e., a strict partial order with no infinite descending chains).

## Key Properties

- **Decidable**: $\mathbf{GL}$ is decidable (via the finite model property).
- **Finite model property**: $\mathbf{GL} \vdash \varphi$ iff $\varphi$ is valid on all finite transitive irreflexive frames.
- **Arithmetical completeness (Solovay)**: $\mathbf{GL} \vdash \varphi$ iff $\mathbf{PA} \vdash \varphi^*$ for any arithmetical realization $*$.
- **Löb's theorem**: $\mathbf{GL} \vdash \Box(\Box\varphi \to \varphi) \leftrightarrow \Box\varphi$.

## Hierarchy

$$\mathbf{K} \;\subsetneq\; \mathbf{GL} \;\subsetneq\; \mathbf{GL}\alpha \;\subsetneq\; \mathbf{GL}\beta \;\subsetneq\; \mathbf{S}$$

$$\mathbf{GL} \;\subsetneq\; \mathbf{GL} + \Box\bot \;\subsetneq\; \mathbf{D} \;\subsetneq\; \mathbf{S}$$
$$
