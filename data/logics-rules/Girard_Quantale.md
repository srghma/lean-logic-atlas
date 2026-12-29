# Girard Quantales ($\mathbf{GirardQuantale}$)

> **Gödel Incompleteness Status:** **Not applicable** (algebraic semantics for linear logic; not a logic capable of expressing arithmetic).

_Algebraic model of linear logic: a commutative quantale with a dualizing element for which linear negation satisfies the law of double negation. Formalized as `CommQuantale` / `GirardQuantale` in `RequestProject/Semantics/GirardQuantale.lean`._

## Formulas and Abbreviations

A **commutative quantale** $Q$ is a complete lattice with a commutative monoid multiplication distributing over arbitrary joins:

$$x * {\textstyle\bigsqcup} S \;=\; {\textstyle\bigsqcup}_{y \in S} \; x * y$$

**Residuation** (linear implication): $a \multimap b := {\bigsqcup} \{z \mid z * a \le b\}$, characterised by

$$x \le a \multimap b \;\Longleftrightarrow\; x * a \le b$$

A **Girard quantale** adds a **dualizing element** $d$ such that linear negation $a^\perp := a \multimap d$ satisfies double negation:

$$a^{\perp\perp} = a$$

## Additional Laws (Exponential / Storage Operator)

To interpret the exponentials, one adds an **exponential** $!$ satisfying Seely-style conditions:

$$ \begin{aligned}
! &\text{ monotone}, \qquad !a \le a, \qquad !a \le !!a, \\
!&(a \sqcap b) = !a * !b, \qquad !\top = 1, \qquad ?a := (!(a^\perp))^\perp
\end{aligned}$$

## Interpretation of $\mathbf{ILL^e}$ Connectives

$$\begin{aligned}
&\llbracket \top \rrbracket = 1, \quad \llbracket \bot \rrbracket = d, \quad \llbracket 1 \rrbracket = \top, \quad \llbracket 0 \rrbracket = \bot \\
&\llbracket A \otimes B \rrbracket = a * b, \quad \llbracket A \mathbin{⅋} B \rrbracket = (a^\perp * b^\perp)^\perp \\
&\llbracket A \,\&\, B \rrbracket = a \sqcap b, \quad \llbracket A \oplus B \rrbracket = a \sqcup b, \quad \llbracket {\neg}A \rrbracket = a^\perp, \quad \llbracket {!A} \rrbracket = !a, \quad \llbracket {?A} \rrbracket = (!(a^\perp))^\perp
\end{aligned}$$

A sequent $\Delta \vdash \Gamma$ is **valid** when $\prod \llbracket \Delta \rrbracket \le {\mathbin{⅋}} \llbracket \Gamma \rrbracket$, i.e. $\prod \llbracket \Delta \rrbracket * \prod \llbracket \Gamma \rrbracket^\perp \le d$.

## Key Facts

$$\begin{aligned}
&\text{Every complete Boolean algebra is a Girard quantale with exponential } (* = \sqcap,\; d = \bot,\; ! = \mathrm{id}). \\
&\textbf{Soundness of } \mathbf{ILC} \;(\iota = \mathrm{false}) \text{ in every Girard quantale with exponential.} \\
&\text{The weakly distributive rules of } \mathbf{ILC}_\iota \text{ are not sound in arbitrary Girard quantales.} \\
&\text{A Girard quantale is a (thin) polycategory; evaluation is a polyfunctor.}
\end{aligned}$$
$$
