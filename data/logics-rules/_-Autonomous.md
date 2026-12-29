# _-Autonomous Categories ($\mathbf{_\text{-}Autonomous}$)

> **Gödel Incompleteness Status:** **Not applicable** (categorical semantics framework for linear logic; not a logic capable of expressing arithmetic).

_Categorical model of linear logic (Barr's definition): a symmetric monoidal closed category with a dualizing object, in which double negation is an isomorphism. Formalized as `CategoryTheory.StarAutonomous` in `RequestProject/Semantics/StarAutonomous.lean`._

## Formulas and Abbreviations

In a symmetric monoidal closed category $C$ with dualizing object $\bot$:

$$A^* := (A \multimap \bot), \qquad A \mathbin{⅋} B := (A^* \otimes B^*)^*$$

## Identity, Cut, and Structural Rules

The defining condition — the **duality involution** (categorical law of double negation):

$$\dfrac{}{A \xrightarrow{\;\cong\;} (A \multimap \bot) \multimap \bot} \quad (\text{doubleDualMap is iso})$$

## Linear Distributivity

The two tensors $\otimes$ and $\mathbin{⅋}$ are linked by the **linear distribution** maps:

$$\delta : A \otimes (B \mathbin{⅋} C) \longrightarrow (A \otimes B) \mathbin{⅋} C \qquad \delta' : (A \mathbin{⅋} B) \otimes C \longrightarrow A \mathbin{⅋} (B \otimes C)$$

_(These are the structure maps of a linearly distributive category; the coherence equations are not formalised.)_

## Key Facts

$$ \begin{aligned}
&\text{Every Girard quantale is a (thin) } *\text{-autonomous category:} \\
&\quad \text{objects} = \text{elements},\; a \to b \iff a \le b,\; \otimes = {\cdot} * {\cdot},\; \multimap = \text{residuation},\; \text{dualizing object } d \\
&\text{Representability: polymorphisms } \Gamma \to \Delta \text{ correspond to morphisms } {\textstyle\bigotimes} \Gamma \to {\textstyle\mathbin{⅋}} \Delta
\end{aligned}$$
$$
