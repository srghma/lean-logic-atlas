# Boolean Semantics ($\mathbf{CPC}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable, complete propositional logic; cannot express arithmetic).

_Boolean algebra semantics for classical logic: a sequent $\Delta \vdash \Gamma$ is valid iff $\bigwedge \llbracket \Delta \rrbracket \le \bigvee \llbracket \Gamma \rrbracket$ in every Boolean algebra under every valuation. Formalized as `CL.Formula.eval` in `RequestProject/Semantics/Boolean.lean`._

## Formulas and Abbreviations

Evaluation of a CL formula in a Boolean algebra $B$ under a valuation $v$:

$$\llbracket X \rrbracket = v(X), \quad \llbracket \mathrm{tt} \rrbracket = \top, \quad \llbracket \mathrm{ff} \rrbracket = \bot, \quad \llbracket A \land B \rrbracket = \llbracket A \rrbracket \sqcap \llbracket B \rrbracket$$

$$\llbracket A \lor B \rrbracket = \llbracket A \rrbracket \sqcup \llbracket B \rrbracket, \qquad \llbracket A \Rightarrow B \rrbracket = \llbracket A \rrbracket \Rightarrow \llbracket B \rrbracket$$

## Identity, Cut, and Structural Rules

**Validity** of a sequent $\Delta \vdash \Gamma$ in a Boolean algebra $B$ under valuation $v$:

$$\Delta \vdash \Gamma \text{ valid} \;:\Longleftrightarrow\; \bigwedge \llbracket \Delta \rrbracket \;\le\; \bigvee \llbracket \Gamma \rrbracket$$

## Connective Rules

_The connective rules of $\mathbf{LK}$ are sound for this semantics: each rule preserves validity (proved by induction on the derivation)._

## Key Facts (Soundness and Completeness)

$$ \begin{aligned}
&\textbf{Soundness:} && LK \vdash \Delta \vdash \Gamma \;\Longrightarrow\; \Delta \vdash \Gamma \text{ valid in every Boolean algebra} \\
&\textbf{Completeness:} && \Delta \vdash \Gamma \text{ valid in all Boolean algebras} \;\Longrightarrow\; LK \vdash \Delta \vdash \Gamma \\
&\textbf{Characterisation:} && LK \vdash \Delta \vdash \Gamma \;\Longleftrightarrow\; \Delta \vdash \Gamma \text{ valid in all Boolean algebras}
\end{aligned}$$

$$\begin{aligned}
&\text{The Lindenbaum–Tarski algebra of } \mathbf{CPC} \text{ (formulas modulo provable equivalence) is a Boolean algebra.} \\
&\text{Provability in } \mathbf{LK} \text{ forms a (thin) polycategory; evaluation in a Boolean algebra is a polyfunctor (soundness, categorically).}
\end{aligned}$$
$$
