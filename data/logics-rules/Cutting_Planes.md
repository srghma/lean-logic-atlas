# Cutting Planes ($\mathbf{CP}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (propositional refutation system over integer linear inequalities; cannot express arithmetic).

_A refutation proof system reasoning about integer linear inequalities $\sum_v a_v x_v \geq b$ over variables ranging over $\{0, 1\}$, with finitely supported integer coefficients (`Ineq`). A *cutting planes proof* from a set $\Gamma$ of inequalities is a list of inequalities, from its last line to its first, each in $\Gamma$, an axiom, or following from earlier lines by a rule. A *refutation* derives the contradiction $0 \geq 1$ (`Ineq.contra`). Size is the number of lines; coefficient sizes are not measured._

## Formulas and Abbreviations

$$
\text{inequality } I \;::=\; \sum_{v} a_v x_v \;\geq\; b \qquad (a_v \in \mathbb{Z} \text{ finitely supported},\; b \in \mathbb{Z},\; x_v \in \{0,1\})
$$

A clause $C$ translates to $\sum_{v \in C} x_v + \sum_{\neg v \in C} (1 - x_v) \geq 1$ over its distinct literals (`Clause.toIneq`), which holds under an assignment exactly when the clause does; a CNF $\varphi$ gives the system $\varphi.\mathrm{toIneqs}$.

## Identity, Cut, and Structural Rules

$$
\dfrac{}{I} \quad (I \in \Gamma) \qquad (\mathrm{hyp})
\qquad
\dfrac{}{x_v \geq 0} \quad (\mathrm{box}_L)
\qquad
\dfrac{}{-x_v \geq -1} \quad (\mathrm{box}_U)
$$

## Connective Rules

$$ \dfrac{I_1 \quad I_2}{I_1 + I_2} \quad (\mathrm{add})
\qquad
\dfrac{I}{c \cdot I} \quad (c \in \mathbb{Z}_{>0}) \quad (\mathrm{mul})
$$

$$ \dfrac{\sum_v (c \cdot a_v), x_v \geq b}{\sum_v a_v, x_v \geq \lceil b / c \rceil} \quad (c > 0) \quad (\mathrm{div}\text{, Chvátal rounded division})
$$

_Rounding is sound because the left-hand side takes integer values on integer points._

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{every line of a proof from } \Gamma \text{ holds under every } 0/1 \text{ assignment satisfying } \Gamma
&& (\text{soundness}) \\
&\Gamma \text{ has no } 0/1 \text{ solution} \;\Longleftrightarrow\; \Gamma \text{ has a cutting planes refutation}
&& (\text{refutation completeness})
\end{aligned}$$
$$
