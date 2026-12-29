# Polynomial Calculus with Resolution ($\mathbf{PCR}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (algebraic propositional refutation system; cannot express arithmetic).

_The twin-variable polynomial calculus resolution system of Alekhnovich–Ben-Sasson–Razborov–Wigderson. A clause $C$ is encoded by the squarefree polynomial `Clause.toPCRPoly` multiplying the complementary variables of its distinct literals; a CNF $\varphi$ yields the input system `CNF.toPCRPolys` consisting of the clause polynomials together with the Boolean and complementarity axioms. Polynomial calculus refutations on these inputs are PCR refutations._

## Formulas and Abbreviations

$$
\begin{aligned}
X(l) &::= \text{a fresh variable for each literal } l = (v, b) \quad (\text{twin-variable encoding}) \\
P_C &::= \prod_{l \in C} X(l) \qquad (\text{squarefree clause polynomial, one monomial}) \\
\text{Boolean axioms:} &\quad X(l)^2 - X(l) \qquad (\text{for both polarities } l) \\
\text{complementarity:} &\quad X(v, \mathrm{true}) + X(v, \mathrm{false}) - 1
\end{aligned}
$$

Every satisfying Boolean assignment gives a common zero of the complete encoding; conversely, over a field every common zero has Boolean, complementary coordinates and is a satisfying assignment.

## Identity, Cut, and Structural Rules

Proofs are polynomial calculus proofs (`PC.IsProof`): a sequence of lines, from the last line to the first, each an input polynomial, a scalar linear combination of two earlier lines, or an earlier line multiplied by a variable. A _refutation_ contains the polynomial $1$. Size is the sum of the numbers of supported monomials over all lines; degree is the largest total degree of a line.

## Connective Rules

$$ \dfrac{p \quad q}{c \cdot p + d \cdot q} \quad (c, d \in R) \quad (\mathrm{lin})
\qquad
\dfrac{p}{x \cdot p} \quad (x \in V) \quad (\mathrm{var}\text{-mul})
$$

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{every line vanishes at every common zero of the inputs}
&& (\text{soundness over any nontrivial commutative ring}) \\
&\varphi \text{ unsatisfiable} \;\Longleftrightarrow\; \varphi.\mathrm{toPCRPolys} \text{ has a PCR refutation over a field}
&& (\text{refutation completeness over fields})
\end{aligned}$$
$$
