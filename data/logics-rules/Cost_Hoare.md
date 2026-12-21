# Cost Hoare (Cost-Annotated Hoare Logic)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a cost-annotated program verification calculus; arithmetic would require an arithmetized cost model).

_Resource contracts across stateful interfaces: a client contract combines demonic admissibility, a postcondition, and a bound on state-dependent operation charges across all permitted client runs. `StateTransitionSpec.CostHoare` is a demonic semantic client contract with an *initial-state-dependent budget*. Semantic modules transport these contracts using separate method budgets; native implementations then interpret the charges as additive measures of execution evidence. These are operation-cost contracts: pure results and host-language continuations incur no charge in this interpretation._

## Formulas and Abbreviations

$$
\text{cost Hoare triple:}\qquad \{p\}\; D \;\{post \mid budget\} \qquad\hat{=}\; \text{demonic admissibility} + postcondition + \text{total charge} \leq budget(s) \text{ across all valid runs from } s
$$

A *module charge bound* (`Module.ChargeBound`) lower-bounds method costs by upper operation charges.

## Identity, Cut, and Structural Rules

The compositional contract rules mirror Hoare logic, with charges tracked:

$$\dfrac{}{\{p\}\; \mathrm{pure}\; v \;\{post \mid 0\}} \quad (\mathrm{pure})
\qquad
\dfrac{\{p\}\; D_1 \;\{post_1 \mid b_1\} \qquad \{post_1\}\; D_2 \;\{post_2 \mid b_2\}}{\{p\}\; D_1 \mathbin{;} D_2 \;\{post_2 \mid b_1 + b_2\}} \quad (\mathrm{bind})
$$

$$\dfrac{\{p'\}\; D \;\{post' \mid b'\} \quad p \Rightarrow p' \quad post' \Rightarrow post \quad b' \leq b(s)}{\{p\}\; D \;\{post \mid b\}} \quad (\mathrm{consequence})
$$

## Connective Rules

$$\dfrac{\{p\}\; D \;\{post \mid b\}}{\{p\}\; \mathrm{call}\; q \;\{post \mid b + charge(q)\}} \quad (\mathrm{call})
\qquad
\dfrac{\{p\}\; D \;\{post \mid b\}}{\{p\}\; \mathrm{callOfFn}\; f \;\{post \mid b\}} \quad (\mathrm{call\_ofFn})
$$

On deterministic specifications, the cost triple is equivalent to the functional `runClient` formulation (`costHoare_iff_ofFn`).

## Additional Laws (if applicable)

$$\begin{aligned}
&\text{method resource bounds transfer and compose across linked clients and implementations}
&& (\texttt{Module.ChargeBound.demonic/client/comp/realize}) \\
&\text{a contract transports to a lower interface (}CostHoare.\mathrm{link}\text{) and to native execution}
&& (\texttt{realize}, \texttt{realize\_amortized}) \\
&\text{pure results and continuations incur no charge}
&& (\text{cost interpretation})
\end{aligned}$$

_A total machine-time theorem additionally needs certificates for the controller, argument preparation, and result decoding._
