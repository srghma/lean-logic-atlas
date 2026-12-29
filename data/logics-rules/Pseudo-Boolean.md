# Pseudo-Boolean ($\mathbf{PB}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (propositional refutation system over pseudo-Boolean constraints; cannot express arithmetic).

_A pseudo-Boolean constraint $\sum_i a_i \ell_i \geq d$ has natural coefficients $a_i$ on literals $\ell_i$ and a natural degree $d$; a literal counts $1$ when true and $0$ when false. This is the normalized form in which the VeriPB proof checker stores constraints. Constraints are *normalized* through their linear form: the literal $\neg x$ is $1 - x$, terms on the same variable are merged, zero coefficients dropped, and the result turned back into literals with positive coefficients._

## Formulas and Abbreviations

$$
\text{constraint:}\qquad \sum_i a_i\, \ell_i \;\geq\; d \qquad (a_i, d \in \mathbb{N},\; \ell_i \text{ a literal})
$$

Normalization produces the linear form $\sum_v c_v x_v \geq D$ with integer $c_v$ and $D$; a clause $C$ becomes the constraint $\sum \ell \geq 1$ over its distinct literals (`Clause.toPB`). A constraint is a _contradiction_ (`IsContradiction`) when its coefficients sum to less than its degree — no assignment satisfies it.

## Identity, Cut, and Structural Rules

$$
\dfrac{}{\ell \geq 0} \quad (\mathrm{litAxiom})
\qquad
\dfrac{}{I} \quad (I \in \Gamma) \quad (\mathrm{hyp})
$$

## Connective Rules

The rules of the cutting-planes fragment of VeriPB:

$$ \dfrac{, \sum_i a_i \ell_i \geq d_1 \qquad \sum_i b_i \ell_i \geq d_2 ,}{\sum_i (a_i + b_i), \ell_i \geq d_1 + d_2} \quad (\mathrm{add})
\qquad
\dfrac{\sum_i a_i \ell_i \geq d}{c \cdot \sum_i a_i \ell_i \geq c \cdot d} \quad (c \in \mathbb{N}) \quad (\mathrm{mul})
$$

$$ \dfrac{\sum_i a_i \ell_i \geq d}{\sum_i \lceil a_i / k \rceil, \ell_i \geq \lceil d / k \rceil} \quad (k \in \mathbb{N}_{>0}) \quad (\mathrm{div}\text{, every coefficient and the degree rounded up})
$$

$$ \dfrac{\sum_i a_i \ell_i \geq d}{\sum_i \min(a_i, d), \ell_i \geq d} \quad (\mathrm{saturate})
\qquad
\dfrac{\sum_i a_i \ell_i \geq d}{\sum_{i \neq v} a_i \ell_i \geq d - a_v} \quad (\mathrm{weaken})
$$

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{all rules are sound: every rule preserves satisfaction under } 0/1 \text{ assignments}
&& (\text{soundness}) \\
&\text{the negation of } \sum a_i \ell_i \geq d \text{ is } \sum a_i\, \neg \ell_i \geq \sum a_i - d + 1
&& (\text{negation}) \\
&\text{a } \mathbf{PB} \text{ refutation of VeriPB } \mathtt{pol} \text{ steps (without saturation) translates to a cutting planes refutation}
&& (\mathbf{PB} \leq \mathbf{CP}, \text{ Gocht–Nordström})
\end{aligned}$$
$$
