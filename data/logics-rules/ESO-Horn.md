# ESO-Horn ($\Sigma^1_1$-Horn)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (over finite structures, satisfiability of SO∃-Horn is decidable — it captures P on ordered structures — and cannot express arithmetic without additional vocabulary).

_An SO∃-Horn sentence $\exists R_1 \dots R_k\, \bigwedge_i \forall \bar{x}_i\, C_i$ existentially quantifies finitely many relation variables over a conjunction of universally closed clauses. Each clause has the form `guard $\land R_{j_1}(\bar{y}_1) \land \dots \land R_{j_m}(\bar{y}_m) \rightarrow$ head`, where `guard` is a formula of the base vocabulary, the body atoms apply relation variables to clause variables, and `head` is either one such atom (a *definite clause*) or $\bot$ (a *goal clause*). The Horn restriction applies only to the quantified relation variables: base-vocabulary symbols occur in the guard with either sign._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{atom } A &::= R(\bar{y}) \qquad (R \text{ a relation variable}) \\
\text{clause } C &::= (\mathrm{guard} \land A_1 \land \dots \land A_m) \rightarrow H \qquad (H = A \text{ or } H = \bot) \\
\text{sentence } \Phi &::= \exists R_1 \dots R_k\, \bigwedge_i \forall \bar{x}_i\, C_i
\end{aligned}
$$

`Sentence.IsQF` is the quantifier-free restriction: a quantifier-free guard in disjunctive normal form splits a clause into finitely many clauses whose guards are conjunctions of literals.

## Identity, Cut, and Structural Rules

No proof rules — truth is given by the **least model**: the least relations closed under the definite clauses (`leastModel`, the least fixed point of the immediate-consequence operator `consequence`). A sentence holds exactly when its least model satisfies its goal clauses (`realize_iff_leastModel`).

## Connective Rules

The definite clauses act as inference rules over the relation variables:

$$ \dfrac{\mathrm{guard} \quad R_{j_1}(\bar{y}_1) \quad \dots \quad R_{j_m}(\bar{y}_m)}{R(\bar{y})} \quad (\text{definite clause})
\qquad
\dfrac{\mathrm{guard} \quad R_{j_1}(\bar{y}_1) \quad \dots \quad R_{j_m}(\bar{y}_m)}{\bot} \quad (\text{goal clause})
$$

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{the closed relations are exactly the pre-fixed points of the immediate-consequence operator}
&& (\text{closed\_iff\_consequence\_le}) \\
&\text{truth is decided by the single canonical least fixed point, with no search over relations}
&& (\text{least-model semantics}) \\
&\text{SO∃-Horn embeds into ordinary ESO preserving truth (}toESO\text{)}
&& (\text{fragment of } \mathbf{ESO})
\end{aligned}$$

_Grädel's textbook definition allows arbitrary first-order guards; his original paper allows only input literals in clause bodies, and the two variants are equivalent on ordered structures with successor and endpoint constants._
$$
