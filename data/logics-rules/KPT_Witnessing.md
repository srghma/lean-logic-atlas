# KPT Witnessing (Krajíček–Pudlák–Takeuti Witnessing)

> **Gödel Incompleteness Status:** **Triggers Gödel 1** (KPT witnessing applies to universal first-order theories that interpret arithmetic; the witnessing theorems are about provability in such theories, which are subject to Gödel's first theorem). _(Gödel 2 applies to consistent RE extensions proving their own consistency.)_

_The Krajíček–Pudlák–Takeuti (1991, Lemma 2) *Student–Teacher Witnessing Theorem*, Herbrand's theorem for arbitrary universal first-order theories, interactive Student–Teacher protocol semantics, sharp round-count and Herbrand-width hierarchy separations, abstract conditional single-term witnessing, and a concrete finite 9-symbol, 16-axiom quantifier-free universal conditional-arithmetic base theory, all built atop Mathlib's canonical first-order language._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{KPT disjunction (multi-variable):} &\quad mvKptSubst / mvKptDisjunction / mvHerbrandDisjunction \text{ sentences} \\
\text{single-variable:} &\quad kptSubst / kptDisjunction / herbrandDisjunction \text{ sentences} \\
\text{Student strategy:} &\quad StudentTeacherStrategy \text{ with rounds } evalRound \text{ and winning conditions } winsIn / WinsOverTheory \\
\text{Teacher strategies:} &\quad TeacherStrategy \text{ (adaptive, history-dependent)}, SimpleTeacherStrategy, IsHonest, PlayTranscript
\end{aligned}
$$

## Identity, Cut, and Structural Rules

Deterministic interactive Student strategies play against adaptive Teacher strategies; play transcripts are inductive (`playTranscript`, `playPrefix`). Strategies are functorial: they inherit along embeddings of quantifier-free substructures and are invariant under isomorphism; sequential strategy concatenation appends wins.

## Connective Rules

The KPT disjunction of a universal theory $T$ and a sentence $\forall \bar{x}\, \exists \bar{y}\, \varphi$ asserts a finite set of substitution instances whose disjunction is provable; the Student–Teacher protocol makes these choices interactively over rounds.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\textbf{KPT Witnessing Theorem: } T \vdash \forall \bar{x}\, \exists \bar{y}\, \varphi \;\Longleftrightarrow\; \text{ a KPT disjunction is provable}
&& (\texttt{kpt\_witnessing\_iff}, \texttt{kpt\_multivar\_iff}) \\
&\textbf{Universal Herbrand Theorem: bidirectional characterizations for arbitrary universal theories}
&& (\texttt{herbrand\_multivar\_iff}) \\
&\text{exact equivalence between KPT disjunctions, static adversaries, adaptive Teachers, and honest Teachers}
&& (\texttt{kpt\_student\_teacher\_witnessing\_iff}) \\
&\text{sharp round-count and Herbrand-width hierarchy separations}
&& (\texttt{kpt\_round\_hierarchy\_strict}, \texttt{kpt\_one\_vs\_two\_separation}) \\
&\text{conditional single-term witnessing for the finite conditional-arithmetic base theory}
&& (\texttt{condArith\_single\_term\_witnessing\_iff})
\end{aligned}$$

_Scope note: the concrete conditional-arithmetic base theory is a finite 9-symbol, 16-axiom quantifier-free universal theory — *not* Cook's PV (1975) or KPT's PV₁ (1991); it omits Cobham's poly-time function symbols, induction on notation, $\Sigma^b_1$ bounded quantifiers, and any poly-time Turing-machine bridge. Full PV/PV₁ and $\Sigma^b_1$ witnessing remain open._
$$
