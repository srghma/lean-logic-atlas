# Plaisted–Greenbaum ($\mathbf{PG}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (CNF transformation framework; cannot express arithmetic).

_The Plaisted–Greenbaum structure-preserving clause-form transformation. Plaisted and Greenbaum observed that the Tseitin transformation needs only one direction of each definition. For a subformula occurring *positively* (under an even number of antecedents of $\Rightarrow$), its variable only has to imply the subformula; for one occurring *negatively*, the subformula only has to imply its variable. The transformation keeps, for every subformula of $A$, the definitional clauses of the direction its polarity needs, where the antecedent of $\Rightarrow$ flips the polarity._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{polarity } \mathrm{pol} &::= + \;\mid\; - \qquad (\text{the antecedent of } A \Rightarrow B \text{ flips it}) \\
\text{definition variable } L_B &::= \text{a fresh atom for each subformula } B \text{ of } A \\
\text{positive subformula } (B \land C)^+ &\supseteq L_{B \land C} \Rightarrow (L_B \land L_C) \text{ etc.} \\
\text{negative subformula } (B \land C)^- &\supseteq (L_B \land L_C) \Rightarrow L_{B \land C} \text{ etc.}
\end{aligned}
$$

The full transformation `plaistedGreenbaumCNF` $A$ adds the unit clause asserting the variable of $A$. An atom is its own literal; $\bot$ gets the clause $\neg x$ at positive polarity and nothing at negative polarity. Equal subformulas share a variable.

## Identity, Cut, and Structural Rules

No proof rules — this is a formula transformation producing a CNF equisatisfiable with the original proposition.

## Connective Rules

The one-directional definitional clauses per connective, at the polarity required:

$$ \begin{aligned}
(B \land C)^+ &\;\supseteq\; L_{B \land C} \Rightarrow (L_B \land L_C), & (B \land C)^- &\;\supseteq\; (L_B \land L_C) \Rightarrow L_{B \land C} \\
(B \lor C)^+ &\;\supseteq\; L_{B \lor C} \Rightarrow (L_B \lor L_C), & (B \lor C)^- &\;\supseteq\; (L_B \lor L_C) \Rightarrow L_{B \lor C} \\
(B \Rightarrow C)^+ &\;\supseteq\; L_{B \Rightarrow C} \Rightarrow (L_B \Rightarrow L_C) \text{ with } B^-,\; C^+, & (B \Rightarrow C)^- &\;\supseteq\; (L_B \Rightarrow L_C) \Rightarrow L_{B \Rightarrow C}
\end{aligned}$$

## Additional Laws (if applicable)

$$\begin{aligned}
&\text{its clauses are among those of the Tseitin transformation, with at most two clauses per node}
&& (\text{vs. three for Tseitin; total} \leq 2 \cdot |A| + 1) \\
&\text{every model of the transformation restricts to a model of } A
&& (\text{restriction of models}) \\
&\text{every model of } A \text{ extends to a model of the transformation}
&& (\text{extension of models}) \\
&\text{the transformation is equisatisfiable with } A
&& (\text{equisatisfiability, Plaisted–Greenbaum Theorem 1–2})
\end{aligned}$$

_Unlike the Tseitin transformation, the extension of a model of $A$ is not unique: a variable of a subformula that occurs only positively may be false while the subformula is true._
$$
