# Nondeterministic Polynomial Time ($\mathbf{NP}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a complexity class / descriptive-complexity framework, not a deductive theory of arithmetic).

_Nondeterministic polynomial time: problems with polynomial-time verifiable certificates — $A \in \mathbf{NP}$ when there is a polynomial $p$ and a polynomial-time function $V$ such that $a \in A$ iff some certificate $w$ of length exactly $p(|\mathrm{enc}\, a|)$ makes $V(a, w)$ true; equivalently, projections of polynomially balanced witness sets in $\mathbf{P}$, or problems decided in polynomial time by nondeterministic machines. Descriptively, $\mathbf{NP}$ is captured by **existential second-order logic**, $\mathbf{NP} = \mathbf{ESO}$ (Fagin 1974)._

_Formalized in cslib-frontier: `Computability/Complexity/Classes/NP.lean` (class $\mathbf{NP}$), `Logics/SecondOrder/Existential.lean` ($\mathbf{ESO}$ sentences and definability), `Computability/Complexity/Fagin/` (capture, ordered and unordered)._

## Formulas and Abbreviations

_An **existential second-order sentence** quantifies finitely many relation variables over a first-order matrix:_

$$
\exists R_1 \dots R_k,\; \varphi
\qquad (R_i \text{ of arity } n_i;\ \varphi \text{ a first-order sentence over } L \text{ extended by } R_1, \dots, R_k)
$$

_It holds in an $L$-structure $M$ when some expansion of $M$ by relations $R_1, \dots, R_k$ is a model of $\varphi$._

## Semantics and Definability

_A class $K$ of finite structures is **$\mathbf{ESO}$-definable** when some existential second-order sentence holds in exactly its finite members (Fagin's *generalized spectra*). The $\mathbf{ESO}$-definable classes:_

$$
\begin{aligned}
&\text{contain the first-order definable classes} \\
&\text{are closed under intersection and union} \\
&\text{are closed under isomorphism}
\end{aligned}
$$

## Additional Laws (capture and separations)

$$
\begin{aligned}
\mathbf{NP} & = \mathbf{ESO} && (\text{Fagin 1974; on ordered structures: every NP query is } \mathbf{ESO}\text{-definable and conversely}) \\
\mathbf{FO} & \subsetneq \mathbf{ESO} && (\text{strict, e.g. graph connectivity}) \\
\text{Monadic } \mathbf{ESO} & \subsetneq \mathbf{ESO} && (\text{connectivity is } \mathbf{ESO}\text{- but not monadic-}\'\mathbf{ESO}\text{-definable; Fagin 1975}) \\
\text{MonadicNP} & \neq \text{MonadicCoNP} && (\text{monadic } \mathbf{NP} \text{ is not closed under complement; Fagin 1975}) \\
\mathbf{L} & \not\subseteq \text{MonadicNP} && (\text{connectivity is in } \mathbf{L} \text{ by Reingold, yet not monadic-}\mathbf{ESO}\text{-definable})
\end{aligned}
$$
