# Kripke Semantics

> **Gödel Incompleteness Status:** **Not applicable** (semantics framework, not a logic).

_Kripke models for intuitionistic and classical first-order logic. A semantic framework for reasoning about possible worlds._

## Definition

A **Kripke model** for a relational first-order language $L$ consists of:

- A **set of worlds** $W$ with a preorder $\leq$
- A **domain function**: $D : W \rightarrow \mathcal{P}(C)$ where $C$ is a carrier type
- An **interpretation**: for each $k$-ary relation $R$ of $L$ and each world $w$, a relation $R_w \subseteq D(w)^k$

## Conditions

$$ \begin{aligned}
&\text{Domain nonempty}: && \forall w.\, D(w) \neq \emptyset \\
&\text{Domain antimonotone}: && w \geq v \rightarrow D(w) \subseteq D(v) \\
&\text{Relation monotone}: && R_w(\vec{a}) \land w \geq v \rightarrow R_v(\vec{a})
\end{aligned}$$

## Forcing Relation

The forcing relation $w \Vdash \varphi$ is defined by induction on formulas:

$$\begin{aligned}
w \Vdash P(t_1, \dots, t_n) &\iff (t_1, \dots, t_n) \in R_w \text{ for the interpretation of } P \\
w \Vdash t_1 = t_2 &\iff t_1 = t_2 \text{ in } D(w) \\
w \Vdash \varphi \land \psi &\iff w \Vdash \varphi \text{ and } w \Vdash \psi \\
w \Vdash \varphi \lor \psi &\iff w \Vdash \varphi \text{ or } w \Vdash \psi \\
w \Vdash \varphi \rightarrow \psi &\iff \forall v \geq w.\, (v \Vdash \varphi \rightarrow v \Vdash \psi) \\
w \Vdash \forall x.\, \varphi &\iff \forall a \in D(w).\, w \Vdash \varphi[a/x] \\
w \Vdash \exists x.\, \varphi &\iff \exists a \in D(w).\, w \Vdash \varphi[a/x]
\end{aligned}$$

## Key Properties

- **Intuitionistic semantics**: Kripke models provide the standard semantics for intuitionistic logic (IFOL/LJ).
- **Classical semantics**: For classical logic, one can use a single world or the double-negation translation.
- **Monotonicity**: The forcing relation is monotone: $w \Vdash \varphi \land w \geq v \rightarrow v \Vdash \varphi$ (for appropriate formulas).
- **Constant domain**: A Kripke model with $D(w) = C$ for all $w$ is a constant-domain model.
$$
