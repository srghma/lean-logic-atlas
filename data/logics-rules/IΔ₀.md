# Bounded Induction for $\Delta_0$ ($\mathbf{I}\Delta_0$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1** (extends $\mathbf{Q}$). **Cannot prove Gödel 2** (cannot prove its own consistency; but can formalize syntax up to $\Delta_0$).

_Bounded induction for $\Delta_0$ (bounded quantifier) formulas. Equivalent to $\mathbf{I}\Sigma_0$._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

$\Delta_0$ formulas are those where all quantifiers are bounded: $\forall x < t$ or $\exists x < t$.

## Axioms

$$\mathbf{I}\Delta_0 = \mathbf{I}\Sigma_0 = \mathbf{PA}^- \cup \{\text{induction for } \Delta_0 \text{ formulas}\}$$

The induction scheme for $\Delta_0$ formulas $\varphi(x)$:
$$\varphi(0) \land \forall x.\, (\varphi(x) \rightarrow \varphi(x+1)) \rightarrow \forall x.\, \varphi(x)$$

Equivalently, via the $\Delta$-induction scheme: for $\Delta_0$ formulas $\varphi, \psi$,
$$(\forall x.\, \varphi(x) \leftrightarrow \neg \psi(x)) \rightarrow \varphi(0) \land \forall x.\, (\varphi(x) \rightarrow \varphi(x+1)) \rightarrow \forall x.\, \varphi(x)$$

## Key Properties

- **$\mathbf{I}\Delta_0 = \mathbf{I}\Sigma_0$**: The two are equivalent (every $\Sigma_0$ formula is $\Delta_0$ and vice versa).
- **$\mathbf{I}\Delta_0 = \mathbf{I}\Sigma^+\_0$**: The broad hierarchy collapses at level 0.
- **Bounded collection**: $\mathbf{I}\Delta_0$ proves $\mathbf{B}\Sigma_1$ (bounded $\Sigma_1$ collection).
- **Essentially undecidable**: Extends $\mathbf{Q}$.

## Hierarchy

$$\mathbf{IOpen} \;\subseteq\; \mathbf{I}\Delta_0 = \mathbf{I}\Sigma_0 = \mathbf{I}\Sigma^+_0 \;\subseteq\; \mathbf{EA} \;\subseteq\; \mathbf{I}\Sigma_0 + \Omega_1 \;\subseteq\; \mathbf{I}\Sigma_1$$
