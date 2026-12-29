# FO[<] (First-Order Logic over Finite Words with Order)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (over finite words FO[<] defines exactly the star-free regular languages — a decidable class — and cannot express arithmetic).

_First-order logic over finite words with order. The word vocabulary over an alphabet $\alpha$ is a first-order language with no function symbols, a binary relation symbol $<$, and a unary relation symbol $P_a$ for each letter $a$. The word structure of a word $w$ interprets it on the positions $\mathrm{Fin}\; w.\mathrm{length}$, with the natural order and $P_a = \{i \mid w[i] = a\}$. The sentences of this vocabulary define exactly the first-order definable languages of WordMSO, and the translation between Mathlib formulas and the first-order word fragment preserves satisfaction in both directions._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= x = y \;\mid\; x < y \;\mid\; P_a(x) \;\mid\; \bot \;\mid\; A \Rightarrow B \;\mid\; \exists x.\, A \qquad (a \in \alpha) \\
P_a(x) &\;\hat{=}\; \text{the position } x \text{ carries letter } a
\end{aligned}
$$

Equality, which is primitive in Mathlib's formulas, becomes the derived `Formula.eq`. The first-order fragment `Formula.IsFO` of WordMSO excludes set quantifiers.

## Identity, Cut, and Structural Rules

No proof rules — semantics is first-order satisfaction in the word structure `wordStructure w`.

## Connective Rules

Ordinary first-order connectives and quantifiers over positions; the order $<$ and the letter predicates $P_a$ are the only non-logical symbols.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{a language is first-order definable iff it is the language of a sentence over the word vocabulary}
&& (\text{foDefinable\_iff\_exists\_sentence}) \\
&\text{first-order definable languages of finite words are exactly the star-free regular languages (McNaughton–Papert)}
&& (\mathbf{FO[<]} \leftrightarrow \text{star-free}) \\
&\text{first-order definable languages are regular}
&& (\text{regularity})
\end{aligned}$$

_References: Libkin, Elements of Finite Model Theory, Sections 1.3 and 7.4._
$$
