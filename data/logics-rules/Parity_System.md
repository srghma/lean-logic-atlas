# Parity System

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (algebraic refutation system over $\mathbb{F}_2$; cannot express arithmetic).

_A *parity system* $P$ is a finite list of equations $\bigoplus_{i \in S} x_i = b$ over $\mathbb{F}_2$, each given by its set $S$ of variables and its right-hand side $b$. An assignment $a$ satisfies $P$ (`ParitySystem.Holds`) when the parity of $S$ under $a$ equals $b$ for every equation. Variables are sets rather than lists; the algebraic encodings over $\pm 1$ variables are multilinear in the variables of an equation._

## Formulas and Abbreviations

$$
\text{equation:}\qquad \bigoplus_{i \in S} x_i \;=\; b \qquad (S \text{ a finite set of variables},\; b \in \mathbb{F}_2)
$$

Summing two equations gives the equation of the symmetric difference of their sets and the exclusive or of their right-hand sides:

$$
\Big(\bigoplus_{i \in S_1} x_i = b_1\Big) + \Big(\bigoplus_{i \in S_2} x_i = b_2\Big)
\;\Longleftrightarrow\;
\bigoplus_{i \in S_1 \triangle S_2} x_i = b_1 \oplus b_2
$$

## Identity, Cut, and Structural Rules

**Width-$w$ derivations** (`ParitySystem.Derives P w`) start from $0 = 0$ and the equations of $P$ with at most $w$ variables, and close under the summation rule as long as the result has at most $w$ variables. This is width-$w$ resolution on XOR formulas (Schoenebeck, Definition 10), except that the axioms used must also have width at most $w$.

## Connective Rules

$$ \dfrac{\bigoplus_{i \in S_1} x_i = b_1 \qquad \bigoplus_{i \in S_2} x_i = b_2}{\bigoplus_{i \in S_1 \triangle S_2} x_i = b_1 \oplus b_2} \quad (\text{summation, result width} \leq w)
\qquad
\dfrac{}{0 = 0} \quad \dfrac{}{\bigoplus_{i \in S} x_i = b} \quad (S \in P,\; |S| \leq w)
$$

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{every derived equation holds under every satisfying assignment}
&& (\text{soundness}) \\
&\text{a system from which } 0 = 1 \text{ is derivable is unsatisfiable}
&& (\text{refutation soundness})
\end{aligned}$$

_Tseitin parity systems are provided in the companion module `ParitySystem.Tseitin`._
$$
