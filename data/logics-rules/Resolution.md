# Resolution ($\mathbf{Res}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (propositional refutation system; cannot express arithmetic).

_A clause-based refutation proof system for propositional logic. Clauses are *lists* of literals over a variable type $V$ (a literal is a pair $(v, b)$ with $b \in \{\mathrm{true}, \mathrm{false}\}$, read as $v$ or $\neg v$), and a CNF $\varphi$ is a list of clauses. Derivability (`CNF.Derives`) starts from the clauses of $\varphi$ and closes under the resolution rule; there is *no weakening rule*, so derivability depends on literal order and repetition._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{Literal } L &::= (v, \mathrm{true}) \;\hat{=}\; v \;\mid\; (v, \mathrm{false}) \;\hat{=}\; \neg v \\
\text{Clause } C &::= [L_1, \dots, L_n] \quad (\text{a list of literals}) \\
\text{CNF } \varphi &::= [C_1, \dots, C_m]
\end{aligned}
$$

## Identity, Cut, and Structural Rules

$$
\dfrac{}{C} \quad (C \in \varphi) \qquad (\mathrm{mem})
$$

## Connective Rules

$$ \text{Resolution on } v:\qquad
\dfrac{C_1 \quad C_2 \quad (v, \mathrm{true}) \in C_1 \quad (v, \mathrm{false}) \in C_2}{C_1.\mathrm{resolvent}\, C_2\, v}
$$

where

$$
C_1.\mathrm{resolvent}\, C_2\, v \;=\; C_1 \setminus \{(v, \mathrm{true})\} \;+\; C_2 \setminus \{(v, \mathrm{false})\}
$$

(list filter-append: the positive literal of $v$ is dropped from $C_1$, the negative from $C_2$, and what remains is joined).

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{every assignment satisfying } C_1 \text{ and } C_2 \text{ satisfies } C_1.\mathrm{resolvent}\, C_2\, v
&& (\text{soundness}) \\
&\square \text{ derivable from } \varphi \;\Longleftrightarrow\; \varphi \text{ is unsatisfiable}
&& (\text{refutation completeness, Robinson 1965})
\end{aligned}
$$

_Completeness is proved by induction on the number of variables, splitting on a variable $v$ via the restriction $\varphi.\mathrm{restrict}\, v\, b$ (fix $v$ to $b$ and delete the literal falsified by $b$ from every clause). A *refutation* is a derivation of the empty clause $\square$._
