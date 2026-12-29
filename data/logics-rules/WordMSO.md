# WordMSO (Monadic Second-Order Logic on Finite Words)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (MSO on finite words is decidable — Büchi–Elgot–Trakhtenbrot — and cannot express arithmetic).

_Monadic second-order logic over finite words with alphabet $\alpha$ (Libkin, Section 7.4; Thomas, Section 3). A word $w$ of length $\ell$ is the structure with universe the positions $\mathrm{Fin}\; \ell$, their natural order $<$, and for each letter $a$ the unary predicate $P_a = \{i \mid w\, i = a\}$. Formulas have first-order variables ranging over positions and monadic second-order (set) variables ranging over sets of positions. Unlike the existential second-order sentences of ESO (one block of existential relation quantifiers over a first-order matrix), MSO allows arbitrary nesting and alternation of set quantifiers, restricted to unary relations._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= P_a(x) \;\mid\; x < y \;\mid\; x \in X \;\mid\; \bot \;\mid\; A \Rightarrow B \;\mid\; \exists x.\, A \;\mid\; \exists X.\, A \\
&\quad (x, y \text{ first-order position variables};\; X \text{ a set variable};\; a \in \alpha)
\end{aligned}
$$

Variables are de Bruijn-style: `Formula α m n` has $m$ free first-order and $n$ free set variables, indexed by $\mathrm{Fin}\; m$ and $\mathrm{Fin}\; n$; a quantifier binds the last index. Derived connectives: $\neg$, $\top$, $\land$, $\lor$, $\forall$, $\forall X$, equality $x = y$, finite conjunctions/disjunctions. The first and last positions and the successor relation are defined from $<$: `first`, `last`, `succ`. `Formula.IsFO` is the first-order fragment, without set quantifiers.

## Identity, Cut, and Structural Rules

No proof rules — semantics `Formula.Realize` is satisfaction in the word structure under an assignment of the free variables. A _sentence_ is a formula without free variables and defines the language of the words whose structure satisfies it. The empty word is the empty structure, in which every existential quantifier is false and every universal quantifier is true.

## Connective Rules

Atoms $P_a(x)$, $x < y$, $x \in X$; connectives $\bot$, $\Rightarrow$; existential quantifiers over both sorts (with the derived universal quantifiers and Boolean connectives).

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{every FO-definable language is MSO-definable}
&& (\mathbf{FO[<]} \subseteq \mathbf{WordMSO}) \\
&\text{Büchi–Elgot–Trakhtenbrot: MSO-definable languages of finite words are exactly the regular languages}
&& (\text{automata equivalence})
\end{aligned}$$

_The companion modules compile MSO formulas to Büchi automata (for $\omega$-words, S1S) and provide the monadic restriction `IsMonadic` of relational second-order logic._
$$
