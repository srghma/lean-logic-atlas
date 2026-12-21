# WP (state transition) (Weakest Precondition with Cost)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a weakest-precondition calculus over deterministic state-transition specifications; arithmetic would require an arithmetized program model).

_`D.wp charge p Q s` is the weakest precondition of the client `p` of a deterministic specification `D`, under a postcondition `Q` that sees the answer, the final state, and the total charge of the run. It holds when every operation of the run from `s` is admissible and `Q` holds of the outcome (`wp_iff`). It is computed operation by operation (`wp_pure`, `wp_lift_bind`), so a program's effect and cost follow by `simp`, and it composes (`wp_bind`, `wp_mono`)._

## Formulas and Abbreviations

$$
D.\mathrm{wp}\; charge\; p\; Q\; s \;\Longleftrightarrow\; \text{every operation of the run from } s \text{ is admissible} \;\land\; Q(\text{answer}, \text{final state}, \text{total charge})
$$

A postcondition that bounds the charge expresses an amortized inequality directly: $Q\; a\; s'\; t$ may say $t + \mathrm{potential}\; s' \leq budget + \mathrm{potential}\; s$. A `CostHoare` triple, whose budget is a function of the initial state, does not.

## Identity, Cut, and Structural Rules

$$\dfrac{}{D.\mathrm{wp}\; charge\; \mathrm{pure}\; v\; Q\; s} \quad (\mathrm{wp\_pure})
\qquad
\dfrac{D.\mathrm{wp}\; charge\; p_1\; (\lambda a\, s'\, t \Rightarrow D_2.\mathrm{wp}\; charge\; (p_2\; a)\; Q\; s' \;\land\; t_1 + t_2 = t)\; s}{D.\mathrm{wp}\; charge\; (p_1 \mathbin{;} p_2)\; Q\; s} \quad (\mathrm{wp\_lift\_bind})
$$

## Connective Rules

$$\dfrac{}{D.\mathrm{wp}\; (\lambda\, \_\, \_ \Rightarrow 1)\; p\; Q\; s} \quad (\text{with unit charge, the cost is the number of operations — } \mathrm{wp\_one\_iff})
$$

Sequencing and consequence: `wp_bind`, `wp_mono`.

## Additional Laws (if applicable)

$$\begin{aligned}
&\text{the weakest precondition holds exactly when the run is admissible and the postcondition holds of its answer, final state, and total charge}
&& (\mathrm{wp\_iff}) \\
&\text{with charge } \lambda\, \_\, \_ \Rightarrow 1 \text{, the cost is the number of operations}
&& (\mathrm{wp\_one\_iff}) \\
&\text{over } Memory.spec\; w \text{ with } Memory.charge \text{, it is the memory cost}
&& (\text{instantiation})
\end{aligned}$$
