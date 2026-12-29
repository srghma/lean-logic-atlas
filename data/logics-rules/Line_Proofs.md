# Line Proofs

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (generic proof-framework; cannot express arithmetic).

_A generic framework for line-based DAG derivations, factored once over an arbitrary line type $L$. Propositional proof systems such as resolution, cutting planes, and Frege present derivations as sequences of lines in which each line is a hypothesis, an axiom, or inferred from earlier lines by a sound rule. Recording a derivation in *reverse chronological order* (from its last line to its first) lets a derivation grow by consing a new line in front while referencing any earlier line in the tail, so shared intermediate lines are reused as a directed acyclic graph rather than re-derived as a tree._

## Formulas and Abbreviations

$$
\text{rule } R ::= (\text{premises} \vdash \text{concl}) \qquad (\text{axioms have premises} = [])
$$

A derivation `LineProof R Γ` is a reverse-chronological list of lines, each a hypothesis from $\Gamma$ or the conclusion of a rule of $R$ applied to earlier lines.

## Identity, Cut, and Structural Rules

$$ \dfrac{}{x} \quad (x \in \Gamma) \qquad (\mathrm{hyp})
\qquad
\dfrac{x_1 \;\dots\; x_n}{c} \quad ((x_1, \dots, x_n) \vdash c \in R) \quad (\mathrm{rule})
$$

**DAG cut / replay** (`LineProof.comp`): a derivation from $\Delta$ is replayed on top of a derivation from $\Gamma$ when $\Delta \subseteq \Gamma \cup \{x \mid x \in ls\}$, keeping only a duplicate-free sublist of new lines not already present. **Growth** (`GrowsWith`, `Grows`) extends an existing derivation by at most $n$ prepended lines, optionally satisfying a line predicate $P$.

## Connective Rules

No specific connectives — the framework is parameterized over the line type and rule set $R$.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{inductive soundness with respect to any semantic predicate preserved by } R
&& (\texttt{LineProof.holds}) \\
&\text{stepwise rule simulation between rule systems with linear line-count overhead}
&& (\texttt{simulate}) \\
&\text{the bridge from sound derivations of arity} \leq 2 \text{ to semantic derivations}
&& (\text{SemanticDerivation})
\end{aligned}$$
$$
