# Hoare logic (Hoare Triples for State Transitions)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a program verification calculus over state-transition specifications; arithmetic would require an arithmetized program model).

_Compositional *semantic* Hoare rules for stateful clients, applying before choosing a backend; implementation transports their results to native execution. A Hoare triple `StateTransitionSpec.Hoare` asserts demonic admissibility `D.DemonicValid s p` and a postcondition `post v s'` for every valid client run `D.ClientRun s p v s' tr`. Resource obligations are separate from these correctness obligations._

## Formulas and Abbreviations

$$
\text{Hoare triple:}\qquad \{p\}\; D\; \{post\} \qquad\hat{=}\; \forall\, s\, v\, s'\, tr,\; D.\mathrm{ClientRun}\; s\; p\; v\; s'\; tr \;\Rightarrow\; D.\mathrm{DemonicValid}\; s\; p \;\land\; post\; v\; s'
$$

## Identity, Cut, and Structural Rules

The rules generate obligations for pure results, calls, sequential composition, and consequence — compositionally, before any backend is chosen:

$$\dfrac{}{\{p\}\; \mathrm{pure}\; v \;\{post\}} \quad (\mathrm{pure})
\qquad
\dfrac{\{p\}\; D_1 \;\{post_1\} \qquad \{post_1\}\; D_2 \;\{post_2\}}{\{p\}\; D_1 \mathbin{;} D_2 \;\{post_2\}} \quad (\mathrm{bind})
$$

$$\dfrac{\{p'\}\; D \;\{post'\} \quad p \Rightarrow p' \quad \forall v\, s',\; post'\; v\; s' \Rightarrow post\; v\; s'}{\{p\}\; D \;\{post\}} \quad (\mathrm{consequence})
$$

## Connective Rules

$$\dfrac{\{p\}\; D \;\{post\}}{\{p\}\; \mathrm{call}\; q \;\{post\}} \quad (\mathrm{call})
\qquad
\dfrac{\{p\}\; D \;\{post\}}{\{p\}\; \mathrm{callOfFn}\; f \;\{post\}} \quad (\mathrm{call\_ofFn})
$$

On deterministic specifications (`HasStepFn f`), the semantic triple is equivalent to the functional `runClient` formulation (`hoare_iff_ofFn`).

## Additional Laws (if applicable)

$$\begin{aligned}
&\text{a semantic client proof transports through any implementation (}Hoare.\mathrm{realize}\text{)}
&& (\text{implementation transport}) \\
&\text{a semantic client contract transports across an interface implementation (}Hoare.\mathrm{link}\text{)}
&& (\text{interface transport})
\end{aligned}$$
