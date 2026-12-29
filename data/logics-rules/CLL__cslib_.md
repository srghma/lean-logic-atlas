# CLL (cslib) (Classical Linear Logic)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (propositional linear logic; decidable, and cannot express arithmetic in its pure propositional form).

_Propositional classical linear logic (cslib). Propositions are built from atoms $x$ and their duals $x^\perp$, the units $1$, $0$ (zero), $\top$, $\bot$, the multiplicatives $a \otimes b$ (tensor) and $a \mathbin{⅋} b$ (par), the additives $a \oplus b$ (oplus) and $a \mathbin{\&} b$ (with), and the exponentials $!a$ (bang) and $ʔa$ (why not, written `quest`). Linear implication is $a \multimap b := a^\perp \mathbin{⅋} b$. A *sequent* is a **multiset** of propositions (one-sided calculus), and proofs are proof-relevant derivations `Proof` of a sequent. The module's TODO list includes first-order polymorphism and cut elimination._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= x \;\mid\; x^\perp \;\mid\; 1 \;\mid\; 0 \;\mid\; \top \;\mid\; \bot \;\mid\; A \otimes B \;\mid\; A \mathbin{⅋} B \;\mid\; A \oplus B \;\mid\; A \mathbin{\&} B \;\mid\; !A \;\mid\; ʔA \\
A \multimap B &:= A^\perp \mathbin{⅋} B, & \text{dual } A^\perp &::= \text{De Morgan dual with involution}
\end{aligned}
$$

A sequent $\Gamma$ is a multiset of propositions; `allQuest Γ` checks that every proposition of $\Gamma$ is a why-not $ʔA$.

## Identity, Cut, and Structural Rules

$$ \dfrac{}{{A, A^\perp}} \quad (\mathrm{ax})
\qquad
\dfrac{A, \Gamma \quad A^\perp, \Delta}{\Gamma + \Delta} \quad (\mathrm{cut})
$$

$$ \dfrac{\Gamma}{ʔA, \Gamma} \quad (\mathrm{weaken})
\qquad
\dfrac{ʔA, ʔA, \Gamma}{ʔA, \Gamma} \quad (\mathrm{contract})
\qquad
\dfrac{\Gamma.\mathrm{allQuest} \qquad A, \Gamma}{!A, \Gamma} \quad (\mathrm{bang})
$$

## Connective Rules

$$ \dfrac{}{{1}} \quad (\mathrm{one})
\qquad
\dfrac{\Gamma}{\bot, \Gamma} \quad (\mathrm{bot})
\qquad
\dfrac{}{\top, \Gamma} \quad (\mathrm{top})
$$

$$ \dfrac{A, B, \Gamma}{(A \mathbin{⅋} B), \Gamma} \quad (\mathbin{⅋})
\qquad
\dfrac{A, \Gamma \quad B, \Delta}{(A \otimes B), \Gamma + \Delta} \quad (\otimes)
$$

$$ \dfrac{A, \Gamma}{(A \oplus B), \Gamma} \quad (\oplus_1)
\qquad
\dfrac{B, \Gamma}{(A \oplus B), \Gamma} \quad (\oplus_2)
\qquad
\dfrac{A, \Gamma \quad B, \Gamma}{(A \mathbin{\&} B), \Gamma} \quad (\&)
$$

$$ \dfrac{A, \Gamma}{ʔA, \Gamma} \quad (\mathrm{quest})
$$

_There is no rule for zero $0$._

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{derived inversion principles: } \mathbin{⅋}\text{-inversion, } \bot\text{-inversion, and } \&\text{-inversions (first and second component)}
&& (\texttt{parrInversion}, \texttt{botInversion}, \texttt{withInversion}_1/2) \\
&\text{logical equivalence } A \equiv B \text{ is given by derivability of } \{A^\perp, B\} \text{ and } \{B^\perp, A\}
&& (\text{proof-relevant equivalence}) \\
&\text{a cut-free proof subtype } CutFreeProof \text{ is defined; the cut-elimination theorem is a TODO on main}
&& (\text{cut elimination pending})
\end{aligned}$$

_References: Girard, *Linear Logic: its syntax and semantics* (1995). The unity-of-logic repository provides the polarized two-sided sequent calculus LLK and phase semantics; cslib also provides phase-space semantics (`PhaseSpace`)._
$$
