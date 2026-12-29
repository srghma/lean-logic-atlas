# LTL (Linear Temporal Logic)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (LTL satisfiability/validity is decidable — PSPACE-complete — via Büchi compilation; cannot express arithmetic).

_Linear temporal logic on $\omega$-traces with next ($X$), until ($U$), eventually ($F$), and globally ($G$) modalities, compiled to Büchi automata with decidable satisfiability and validity (cslib-frontier). The syntax, trace semantics, Büchi compilation, and satisfiability decision procedure are all formalized; LTL is equivalent to FO[<] on $\omega$-words._

## Formulas and Abbreviations

$$
\begin{aligned}
\varphi &::= p \;\mid\; \top \;\mid\; \bot \;\mid\; \neg \varphi \;\mid\; \varphi \land \varphi \;\mid\; \varphi \lor \varphi \;\mid\; X\, \varphi \;\mid\; \varphi\, U\, \psi \;\mid\; F\, \varphi \;\mid\; G\, \varphi \qquad (p \text{ an atomic proposition}) \\
F\, \varphi &:= \top\, U\, \varphi, & G\, \varphi &:= \neg F\, \neg \varphi
\end{aligned}
$$

## Identity, Cut, and Structural Rules

No proof rules — semantics is trace-based: a formula is evaluated on an $\omega$-trace (an infinite sequence of states), with $X\, \varphi$ holding at position $i$ when $\varphi$ holds at $i+1$, and $\varphi\, U\, \psi$ holding when $\psi$ eventually holds and $\varphi$ holds until then.

## Connective Rules

The temporal modalities $X$ (next), $U$ (until), $F$ (eventually), $G$ (globally) combine with the Boolean connectives; derived modalities $F$ and $G$ are defined from $U$ and negation.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{every LTL formula compiles to a finite nondeterministic Büchi automaton recognizing its traces}
&& (\text{Büchi compilation}) \\
&\text{LTL satisfiability and validity are decidable}
&& (\text{via Büchi nonemptiness and complementation}) \\
&\text{LTL is equivalent to FO[<] on } \omega\text{-words}
&& (\text{expressive equivalence})
\end{aligned}$$
$$
