# S1S (Monadic Second-Order Theory of One Successor)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** ($\mathrm{S1S}$ is decidable — Büchi's theorem — and its pure form cannot express arithmetic; it characterizes $(\mathbb{N}, <)$ with monadic set quantification).

_The monadic second-order theory of one successor: MSO over $\omega$-words, with semantics over $(\mathbb{N}, <)$ for infinite words `ωSequence α`. Reusing cslib's canonical nondeterministic Büchi automata, ω-languages, and ω-regular languages, the module formalizes **Büchi's theorem**: over a finite alphabet, an ω-language is S1S-definable iff it is ω-regular (accepted by a finite nondeterministic Büchi automaton). The module also provides computable finite Büchi automata, computable Büchi complementation via transition-matrix profiles, and computable S1S satisfiability and validity decision procedures._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= P_a(x) \;\mid\; x < y \;\mid\; x \in X \;\mid\; \bot \;\mid\; A \Rightarrow B \;\mid\; \exists x.\, A \;\mid\; \exists X.\, A \\
&\quad (x, y \text{ position variables over } \mathbb{N};\; X \text{ set variables};\; a \in \alpha)
\end{aligned}
$$

The syntax is WordMSO's monadic second-order syntax (`Formula`, `Sentence`, `ExtLetter`, `Formula.exSets`) read over $(\mathbb{N}, <)$: `Formula.OmegaRealize`, `Sentence.omegaLanguage`, `OmegaDefinable`. The extended alphabet `ExtLetter α m n` annotates variables.

## Identity, Cut, and Structural Rules

No proof rules — semantics is MSO satisfaction over $\omega$-words. The sentence `buchiSentence` describes accepting runs of a finite nondeterministic Büchi automaton.

## Connective Rules

As in WordMSO: atoms $P_a(x)$, $x < y$, $x \in X$; connectives $\bot$, $\Rightarrow$; quantifiers over positions and set variables.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\textbf{Büchi's theorem (1962): over a finite alphabet, an ω-language is S1S-definable} \\
&\qquad \Longleftrightarrow \text{ it is ω-regular (accepted by a finite nondeterministic Büchi automaton)}
&& (\mathrm{S1S} = \omega\text{-regular}) \\
&\text{computable Büchi complementation yields decidable S1S satisfiability and validity}
&& (\text{decidability of S1S})
\end{aligned}$$

_References: Büchi (1962); Thomas, Automata on Infinite Objects; Languages, Automata, and Logic._
$$
