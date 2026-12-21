# Program WP (Weakest Precondition for Structured Programs)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a weakest-precondition calculus for structured programs over an instruction set; arithmetic would require an arithmetized instruction model).

_`WP I c x Q` states that the structured program `c` leads from `x` to some data `y` in some number `n` of instructions such that `Q y n`. Its rules run through a program one instruction at a time and hand the rest of the program the data reached, so a correctness proof follows the program text: data instructions and conditionals are executed, a subprogram is replaced by its specification (`WP.call`), and a loop by its invariant (`WP.loop`, `WP.loopUntil`). The count `n` is the exact instruction count of an execution._

## Formulas and Abbreviations

$$
\mathrm{WP}\; I\; c\; x\; Q \;\Longleftrightarrow\; \exists\, y\, n,\; \mathrm{ExecWithin}\; I\; c\; x\; y\; n \;\land\; Q\; y\; n
$$

A specification $\exists y,\; \mathrm{ExecWithin}\; I\; c\; x\; y\; T \land P\; y$ is `WP I c x (fun y n => n ≤ T ∧ P y)` (`WP.exists_execWithin`).

## Identity, Cut, and Structural Rules

$$\dfrac{}{\mathrm{WP}\; I\; \mathrm{skip}\; x\; (Q\; x)} \quad (\mathrm{skip})
\qquad
\dfrac{\mathrm{WP}\; I\; c_1\; x\; (\lambda y\, n_1 \Rightarrow \mathrm{WP}\; I\; c_2\; y\; (\lambda z\, n_2 \Rightarrow Q\; z\; (n_1 + n_2)))}{\mathrm{WP}\; I\; (c_1 \mathbin{;} c_2)\; x\; Q} \quad (\mathrm{seq})
$$

## Connective Rules

$$\dfrac{\mathrm{WP}\; I\; c_{\mathrm{then}}\; x\; Q \qquad \mathrm{WP}\; I\; c_{\mathrm{else}}\; x\; Q}{\mathrm{WP}\; I\; (\mathrm{if}\; b\; \mathrm{then}\; c_{\mathrm{then}}\; \mathrm{else}\; c_{\mathrm{else}})\; x\; Q} \quad (\mathrm{branch})
\qquad
\dfrac{\{P\} \text{ invariant}, \; \mathrm{WP}\; I\; \text{body}\; x\; (\lambda y\, n \Rightarrow P\; y \land n \text{ decreases})}{\mathrm{WP}\; I\; (\mathrm{while}\; b\; \mathrm{do}\; c)\; x\; Q} \quad (\mathrm{loop})
$$

$$\dfrac{\{P\}\; c\; \{Q\}}{\mathrm{WP}\; I\; (\mathrm{call}\; c)\; x\; Q} \quad (\mathrm{call})
\qquad
\dfrac{}{\mathrm{WP}\; I\; (\mathrm{loopUntil}\; b\; c)\; x\; Q} \quad (\mathrm{loopUntil}, \text{ by an invariant and a decreasing measure})
$$

## Additional Laws (if applicable)

$$\begin{aligned}
&\text{one iteration of a loop, for proofs by induction on the data a loop descends}
&& (\mathrm{loop\_iter}, \mathrm{loopUntil\_iter}) \\
&\text{a ghost variant of } \mathrm{loopUntil} \text{ need not be a function of the data}
&& (\mathrm{loopUntil\_indexed}) \\
&\text{generalizes the WordRAM exact weakest precondition to any instruction set}
&& (\text{exact instruction count})
\end{aligned}$$
