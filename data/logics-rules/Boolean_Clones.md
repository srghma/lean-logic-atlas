# Boolean Clones (Post's Lattice of Boolean Functional Clones)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a universal-algebra framework for Boolean functions; decidable classification, no arithmetic).

_A *Boolean clone* is a set of Boolean operations of positive arity that contains every coordinate projection and is closed under superposition (composition). Nullary operations are excluded; constant functions of positive arity are allowed. This is the common algebraic interface for the Boolean Schaefer classification and Post's completeness criterion — Post's lattice classifies all clones of Boolean operations._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{operation } f &::= f : \{0,1\}^n \to \{0,1\} \qquad (n > 0 \text{ positive arity}) \\
\text{clone } C &::= \text{a set of operations containing all projections } \pi_i^n \text{ and closed under superposition}
\end{aligned}
$$

## Identity, Cut, and Structural Rules

The structural closure operations of a clone: **minors** — variable identification, permutation, and dummy variables (`BooleanClone.minor`); the **diagonal** — identifying every argument gives a unary operation (`BooleanClone.diagonal`).

## Connective Rules

Superposition (composition) of operations: if $f, g_1, \dots, g_m \in C$ then $f(g_1, \dots, g_m) \in C$, together with the projections.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{extensionality for positive-arity Boolean clones}
&& (\texttt{BooleanClone.ext\_pos}) \\
&\text{coordinatewise Boolean dual of an operation and of a clone}
&& (\texttt{dualFun}, \texttt{dualClone}) \\
&\text{Post's complete classification of all Boolean clones (the lattice)}
&& (\text{Schaefer / Post framework})
\end{aligned}$$

_Unique to cslib-frontier: it formalizes `BooleanClone`, Post's complete classification of all Boolean clones, and the affine, monotone, and self-dual clones._
$$
