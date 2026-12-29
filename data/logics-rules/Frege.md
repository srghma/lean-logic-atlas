# Frege ($\mathbf{F}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (propositional proof system; cannot express arithmetic).

_A Hilbert-style propositional proof system in the style of Cook–Reckhow. Formulas are cslib's propositions over atoms $V$ with falsity $\bot$ and negation $\neg\varphi := \varphi \Rightarrow \bot$. A *proof* from hypotheses $\Gamma$ is a list of lines, listed from the last line to the first (a DAG, so shared lines are reused), each line being a hypothesis, an axiom instance, or obtained by modus ponens from two earlier lines._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= p \;\mid\; \bot \;\mid\; A \Rightarrow B \;\mid\; A \land B \;\mid\; A \lor B \qquad (p \in V) \\
\neg A &:= (A \Rightarrow \bot), \qquad (A \Leftrightarrow B) := (A \Rightarrow B) \land (B \Rightarrow A)
\end{aligned}
$$

## Identity, Cut, and Structural Rules

A proof `IsProof` $\Gamma$ $L$ is an inductively defined list of lines: the empty proof; a hypothesis $\varphi \in \Gamma$ may be consed as a new line; an axiom instance may be consed; and modus ponens conses $\psi$ when $\varphi$ and $\varphi \Rightarrow \psi$ occur earlier in the list. There are no structural rules — proofs are DAGs of lines, and `IsProof.cut` replays a proof from $\Gamma \mathbin{+\!+} \Delta$ on top of a proof from $\Gamma$ whose lines include $\Delta$.

## Connective Rules

**Axiom schemes** (`Frege.IsAxiom`):

$$ \begin{aligned}
K:&\quad A \Rightarrow (B \Rightarrow A) \\
S:&\quad (A \Rightarrow (B \Rightarrow C)) \Rightarrow ((A \Rightarrow B) \Rightarrow (A \Rightarrow C)) \\
\mathrm{DNE}:&\quad \neg\neg A \Rightarrow A \\
\land\mathrm{Elim}_L:&\quad A \land B \Rightarrow A \qquad \land\mathrm{Elim}_R: A \land B \Rightarrow B \\
\land\mathrm{Intro}:&\quad A \Rightarrow (B \Rightarrow A \land B) \\
\lor\mathrm{Intro}_L:&\quad A \Rightarrow A \lor B \qquad \lor\mathrm{Intro}_R: B \Rightarrow A \lor B \\
\lor\mathrm{Elim}:&\quad (A \Rightarrow C) \Rightarrow ((B \Rightarrow C) \Rightarrow (A \lor B \Rightarrow C))
\end{aligned}$$

**Inference rule** — modus ponens:

$$\dfrac{A \quad A \Rightarrow B}{B} \quad (\mathrm{mp})
$$

## Additional Laws (if applicable)

$$ \begin{aligned}
&\Gamma \vDash A \;\Longrightarrow\; \text{there is a Frege proof of } A \text{ from } \Gamma
&& (\text{implicational completeness}) \\
&\text{every line of a proof from } \Gamma \text{ evaluates to } \mathrm{true} \text{ under every assignment satisfying } \Gamma
&& (\text{soundness}) \\
&\text{a proof from } \Gamma \mathbin{+\!+} \Delta \text{ yields a proof from } \Gamma \text{ of } (\Delta \Rightarrow A)
&& (\text{deduction theorem, linear overhead})
\end{aligned}$$
$$
