# Bicartesian Closed Categories ($\mathbf{BCC}$)

> **Gödel Incompleteness Status:** **Not applicable** (categorical semantics for propositional logic; not a logic capable of expressing arithmetic).

_Categorical model of intuitionistic propositional logic ($\mathbf{IPC}$): a cartesian closed category (finite products and exponentials) which also has finite coproducts (binary coproducts and an initial object). Formalized via `CategoryTheory.PosetReflection` in `RequestProject/Semantics/BicartesianClosed.lean`._

## Formulas and Abbreviations

Intuitionistic formulas are interpreted as objects:

$$\llbracket X \rrbracket = V(X), \quad \llbracket \top \rrbracket = \mathbb{1}, \quad \llbracket \mathrm{ff} \rrbracket = \bot, \quad \llbracket A \,\&\, B \rrbracket = \llbracket A \rrbracket \otimes \llbracket B \rrbracket$$

$$\llbracket A \lor B \rrbracket = \llbracket A \rrbracket \amalg \llbracket B \rrbracket, \qquad \llbracket A \Rightarrow B \rrbracket = \llbracket A \rrbracket \Rightarrow \llbracket B \rrbracket \;(\text{exponential})$$

A sequent $A_1, \ldots, A_n \vdash B$ is interpreted as a morphism $\llbracket A_1 \rrbracket \otimes \cdots \otimes \llbracket A_n \rrbracket \longrightarrow \llbracket B \rrbracket$.

## Identity, Cut, and Structural Rules

The **posetal reflection** of a bicartesian closed category $C$ (objects modulo $X \sim Y$ iff morphisms both ways exist, ordered by existence of morphisms) is a **Heyting algebra**:

$$ \begin{aligned}
&\text{meet} = \text{product } (\otimes), \quad \text{join} = \text{coproduct } (\amalg), \\
&\text{implication} = \text{exponential } ({\cdot} \Rightarrow {\cdot}), \quad \top = \text{terminal}, \quad \bot = \text{initial}
\end{aligned}$$

## Key Facts

$$\begin{aligned}
&\textbf{Soundness of } \mathbf{LJ} \text{ in every bicartesian closed category:} \\
&\quad A_1, \ldots, A_n \vdash B \text{ provable} \;\Longrightarrow\; \text{there is a morphism } {\textstyle\bigotimes_i} \llbracket A_i \rrbracket \longrightarrow \llbracket B \rrbracket \\
&\quad A_1, \ldots, A_n \vdash \text{ provable} \;\Longrightarrow\; \text{there is a morphism } {\textstyle\bigotimes_i} \llbracket A_i \rrbracket \longrightarrow \bot
\end{aligned}$$

_Heyting algebras are exactly the thin bicartesian closed categories (their posetal reflections)._
$$
