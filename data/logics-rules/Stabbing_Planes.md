# Stabbing Planes ($\mathbf{SP}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (propositional refutation system; cannot express arithmetic).

_The Stabbing Planes proof system of Beame et al. (ITCS 2018). A refutation of a CNF $\varphi$ is a binary decision tree whose internal nodes branch on an integer linear hyperplane slab $a \cdot x \leq b - 1$ (left child, accumulating $-a \cdot x \geq 1 - b$) versus $a \cdot x \geq b$ (right child, accumulating $a \cdot x \geq b$), and whose leaves carry an explicit algebraic $[0,1]^V$-Farkas infeasibility certificate combining nonnegative integer multiples of clause inequalities, the path inequalities, and the box axioms $x_v \geq 0$, $-x_v \geq -1$ to obtain $0 \geq B$ with $1 \leq B$._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{branch hyperplane:} &\quad a \cdot x \leq b - 1 \;\;\big|\;\; a \cdot x \geq b \qquad (a \in \mathbb{Z}^V,\; b \in \mathbb{Z}) \\
\text{clause inequality:} &\quad \varphi[i].\mathrm{toIneq} \;=\; \sum_{v \in C_i} x_v + \sum_{\neg v \in C_i} (1 - x_v) \geq 1 \\
\text{leaf certificate:} &\quad \sum_i m_i \cdot \varphi[i].\mathrm{toIneq} + \sum_{I \in \mathrm{ctx}} I + \text{box axioms} \;\vdash\; 0 \geq B,\; 1 \leq B
\end{aligned}
$$

This matches the full LP-emptiness leaf rule: every integer-coefficient LP over $[0,1]^V$ that is infeasible over $\mathbb{R}$ has a rational, hence cleared-denominator integer, Farkas witness.

## Identity, Cut, and Structural Rules

A derivation is a binary tree `StabbingPlanes.Tree φ ctx` parameterized by the accumulated path inequalities $\mathrm{ctx}$; size, depth, maximum $\ell_\infty$ hyperplane coefficient (`maxCoeff`), and maximum leaf clause multiplier (`maxLeafMul`) are the standard measures.

## Connective Rules

$$ \dfrac{T_{\mathrm{left}} ;; T_{\mathrm{right}}}{\text{branch on } a \cdot x \leq b - 1 ;\big|; a \cdot x \geq b} \quad (\mathrm{branch})
\qquad
\dfrac{}{\text{Farkas certificate at a leaf}} \quad (\mathrm{leaf})
$$

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{every } 0/1 \text{ assignment reaching a leaf falsifies the weighted clause sum, hence some active clause}
&& (\text{soundness}) \\
&\text{a cutting planes refutation compiles to an } \mathbf{SP} \text{ tree with } T.\mathrm{size} \leq 2 \cdot |\mathrm{ls}| + 1
&& (\mathbf{CP} \leq \mathbf{SP}) \\
&\text{unit-coefficient quasi-polynomial } \mathbf{SP} \text{ refutations of Tseitin formulas on bounded-degree expanders}
&& (\text{separation from PC and Resolution})
\end{aligned}$$
$$
