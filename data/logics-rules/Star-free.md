# Star-free (Star-Free Regular Expressions over Finite Words)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a class of regular languages, decidable; cannot express arithmetic). _(McNaughton–Papert: star-free languages are exactly the FO[<]-definable languages of finite words.)_

_A *star-free expression* is built from $\emptyset$ and single letters by union, complement, and concatenation (Libkin, Definition 7.25), with complement taken relative to all words `List α`. A language is *star-free* when some star-free expression denotes it. Star-free languages are regular, by the closure properties of regular languages._

## Formulas and Abbreviations

$$
\begin{aligned}
e &::= \emptyset \;\mid\; a \;\mid\; e_1 \cup e_2 \;\mid\; \overline{e} \;\mid\; e_1 \cdot e_2 \qquad (a \in \alpha \text{ a letter}) \\
L(e) &::= \text{the language denoted by } e, \text{ with complement relative to } \alpha^*
\end{aligned}
$$

Other presentations start from $\emptyset$, $\{\varepsilon\}$, and the letters, or from all finite languages; over a finite alphabet they define the same class, because $\{\varepsilon\}$ and every finite language are star-free in the sense above.

## Identity, Cut, and Structural Rules

No proof rules — `matches'` gives the language denoted by an expression; `matchEpsilon` decides whether the empty word belongs to it, computed structurally.

## Connective Rules

The expression constructors: union $\cup$, complement $\overline{\;\;}$ (relative to all words), and concatenation $\cdot$, starting from $\emptyset$ and single letters.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{star-free languages are regular}
&& (\text{closure under the regular operations}) \\
&\{\varepsilon\} \text{ is star-free} \;\Longleftrightarrow\; \text{ the alphabet is finite}
&& (\text{over an infinite alphabet, some letter does not occur in a given expression}) \\
&\text{over a finite alphabet, } \{\varepsilon\}, \text{ every finite language, and every length-one language are star-free}
&& (\text{closure properties}) \\
&\textbf{McNaughton–Papert: } \mathbf{FO[<]}\, \text{definable languages} \;=\; \text{ star-free languages}
&& (\text{logic–automata correspondence})
\end{aligned}$$
$$
