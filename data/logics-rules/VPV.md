# VPV (Cook–Nguyen Two-Sorted Bounded Arithmetic)

> **Gödel Incompleteness Status:** **Triggers Gödel 1** (VPV is a universal theory of polynomial-time reasoning that interprets enough arithmetic to formalize its own syntax — Gödel 1 applies to consistent RE extensions; VPV itself is universal and its theorems are decidable). _(Gödel 2 applies to consistent RE extensions that prove their own consistency statements.)_

_The two-sorted bounded arithmetic theory $\mathbf{VPV}$ of Cook and Nguyen for polynomial-time reasoning (Logical Foundations of Proof Complexity, Chapters 5 and 8; following the universal presentation in §5.6 eqs. (5.37)–(5.41) and §8.1 Definitions 8.1–8.2). The module formalizes: typed de Bruijn syntax for base number terms $\mathcal{L}*A^2$ ($0, 1, +, \cdot, |X|$), the polynomial-time vocabulary $\mathcal{L}*{FP}$ (extending $\mathcal{L}*A^2$ with predecessor $pd$, the string-extensionality witness $fSE$, open-formula string comprehension $F*{\varphi,t}$ and bounded number minimization $f_{\varphi,t}$ with $\mathcal{L}_A^2$ bounds, and Cobham limited recursion $F_{G,H,t}$ with $\mathcal{L}_A^2$ length bounds), open $\mathcal{L}_{FP}$-formulas, and bounded-quantifier formulas $\Sigma_0^B(\mathcal{L}_{FP})$. Two-sorted models `VPVModel` are axiomatized strictly by the universal theory._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{sorts:} &\quad \text{numbers } (\mathbb{N}) \text{ and finite binary strings} \\
\mathcal{L}_A^2 \text{ terms:} &\quad 0 \;\mid\; 1 \;\mid\; t + s \;\mid\; t \cdot s \;\mid\; |X| \\
\mathcal{L}_{FP} \text{ terms:} &\quad \mathcal{L}_A^2 \;\cup\; pd \;\mid\; fSE \;\mid\; F_{\varphi,t} \;\mid\; f_{\varphi,t} \;\mid\; F_{G,H,t} \\
\Sigma_0^B(\mathcal{L}_{FP}) &::= \text{open formulas with number quantifiers bounded by } \mathcal{L}_{FP} \text{ terms; no string quantifiers}
\end{aligned}
$$

## Identity, Cut, and Structural Rules

No proof rules in the syntax module — `VPVModel` is a two-sorted structure satisfying the universal axioms $B1$–$B11$, $L1$, $L2$ from $2$-BASIC, the predecessor axioms $B12'$, $B12''$, the $fSE$ defining axiom and $SE'$, the bit-defining axiom of $F_{\varphi,t}$, the defining axiom of $f_{\varphi,t}$, and the base and truncated step axioms of $F_{G,H,t}$.

## Connective Rules

The schemes derivable in every `VPVModel`: open induction, order transitivity, full bit-extensionality, explicit $\mathcal{L}_A^2$ polynomial bounds for all $\mathcal{L}_{FP}$ terms, quantifier elimination from $\Sigma_0^B(\mathcal{L}_{FP})$ to open $\mathcal{L}_{FP}$-formulas (Lemma 8.3), and the $\Sigma_0^B(\mathcal{L}_{FP})$-COMP, -IND, and -MIN schemes (Lemma 8.7).

## Additional Laws (if applicable)

$$ \begin{aligned}
&B12 \text{ and } SE \text{ are derived from } B12'', \text{ the } fSE \text{ axioms, and } SE' \\
&\text{every } \mathcal{L}_{FP} \text{ number term (and the length of every } \mathcal{L}_{FP} \text{ string term) is bounded by an } \mathcal{L}_A^2 \text{ term} \\
&\text{every } \Sigma_0^B(\mathcal{L}_{FP}) \text{ formula is equivalent in every } VPVModel \text{ to its open translation } toOpen \\
&\text{the standard model } (\mathbb{N}, \mathbb{N}) \text{ (strings via } Nat.testBit \text{ and } Nat.size\text{) satisfies } VPV
&& (\text{consistency witness: } standardVPVModel)
\end{aligned}$$

_The published 2010 monograph, Chapter VIII, §VIII.2, equivalently omits fresh $f_{\varphi,t}$ symbols above the $\mathcal{L}_{FAC^0}$ layer while retaining $F_{\varphi,t}$ for all open $\mathcal{L}_{FP}$-formulas; both presentations yield the same open quantifier elimination and $\Sigma_0^B(\mathcal{L}_{FP})$ comprehension, induction, and minimization schemes._
$$
