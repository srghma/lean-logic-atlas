# Linear Equational ($\mathbf{LEC}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (algebraic refutation calculus; cannot express arithmetic).

_The linear equational calculus of Krajíček, Section 1. It reasons about linear equations $a_1 x_1 + \dots + a_n x_n = b$ with finitely many nonzero coefficients in any semiring; variables take the values $0$ and $1$. The calculus has no axioms: its rules add two equations and multiply an equation by a scalar. A *refutation* of a system of equations derives the contradiction $0 = 1$ (`LinearEquation.contra`). Proofs are `LineProof`s from the hypothesis set with these rules, listed from the last line to the first._

## Formulas and Abbreviations

$$
\text{equation:}\qquad a_1 x_1 + \dots + a_n x_n \;=\; b \qquad (a_i, b \in R \text{ a semiring},\; x_i \in \{0,1\})
$$

with satisfaction `LinearEquation.Holds` by $0/1$ assignments. Related types: `AffineEquation` and `ParityEquation` are equations over $\mathbb{F}_2$ given by their variables, and `Ineq` is an inequality with finitely many integer coefficients.

## Identity, Cut, and Structural Rules

$$
\dfrac{}{E} \quad (E \in \Gamma) \qquad (\mathrm{hyp})
$$

A proof from a set $\Gamma$ of equations is a line-based DAG derivation; there are no axiom lines beyond the hypotheses.

## Connective Rules

$$ \dfrac{a_1 x_1 + \dots + a_n x_n = b \qquad c_1 x_1 + \dots + c_n x_n = d}{(a_1 + c_1) x_1 + \dots + (a_n + c_n) x_n = b + d} \quad (\mathrm{add})
\qquad
\dfrac{a_1 x_1 + \dots + a_n x_n = b}{\lambda a_1 x_1 + \dots + \lambda a_n x_n = \lambda b} \quad (\lambda \in R) \quad (\mathrm{scalar\text{-}mul})
$$

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{the rules are sound: every derived equation holds under every } 0/1 \text{ assignment satisfying } \Gamma
&& (\text{rules sound}) \\
&\text{a refutation derives } 0 = 1
&& (\text{refutation})
\end{aligned}$$

_The calculus takes coefficients in an arbitrary semiring (Krajíček works over a finite field or $\mathbb{Q}$); completeness is not treated._
$$
