# Polynomial Hierarchy ($\mathbf{PH}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a complexity class / descriptive-complexity framework, not a deductive theory of arithmetic).

_The polynomial hierarchy: levels $\Sigma_k^p, \Pi_k^p$ defined by polynomial-time verifiers with $k$ alternating quantifiers over polynomially bounded certificates — $A \in \Sigma_k^p$ iff $a \in A \leftrightarrow \exists w_1\, \forall w_2\, \exists w_3 \dots\, V(a, w_1 \dots w_k) = \mathrm{true}$ — and $\mathbf{PH} = \bigcup_k \Sigma_k^p$. Descriptively, the second-order alternation hierarchy captures it level by level: $\Sigma_k^1 = \Sigma_k^p$ and $\Pi_k^1 = \Pi_k^p$ for every $k \geq 1$, and full second-order logic captures $\mathbf{PH}$ ($\mathbf{SO} = \mathbf{PH}$, Stockmeyer 1976)._

_Formalized in cslib-frontier: `Computability/Complexity/Classes/PH.lean` (classes $\Sigma_k^p, \Pi_k^p, \mathbf{PH}$), `Logics/SecondOrder/Alternation.lean` (prenex alternating sentences $\Sigma_k^1 / \Pi_k^1$), `Computability/Complexity/Stockmeyer.lean` (capture: $\mathbf{SO} = \mathbf{PH}$)._

## Formulas and Abbreviations

_A **prenex alternating second-order sentence** with $k$ alternating blocks of relation quantifiers over a first-order matrix:_

$$
Q_1 \vec{R}_1\, Q_2 \vec{R}_2 \dots Q_k \vec{R}_k,\; \varphi
\qquad (Q_i = \exists \text{ or } \forall \text{ alternating};\ \varphi \text{ first-order})
$$

_Classes of finite structures defined by sentences starting with an existential block ($\Sigma_k^1$) or a universal block ($\Pi_k^1$) form the levels $\Sigma_k^1$ and $\Pi_k^1$ of the second-order alternation hierarchy._

## Semantics

_Each relation-quantifier block ranges over all relations of the given arities on the structure; the matrix is evaluated in the resulting expansion. Every full second-order sentence admits an equivalent prenex alternating sentence (prenex normalization, on arbitrary structures), so:_

$$
\mathbf{SO} \;=\; \bigcup_{k} \Sigma_k^1 \;=\; \bigcup_{k} \Pi_k^1
$$

## Additional Laws (capture and level structure)

$$
\begin{aligned}
\Sigma_k^1 & = \Sigma_k^p \qquad \Pi_k^1 = \Pi_k^p && (k \geq 1; \text{ Stockmeyer 1976, level by level}) \\
\mathbf{SO}\text{-definable} & \Longleftrightarrow \text{isomorphism-closed and query language in } \mathbf{PH} && (\mathbf{SO} = \mathbf{PH}) \\
\Sigma_1^1 & = \mathbf{ESO} = \mathbf{NP} && (\text{Fagin, } k = 1) \\
\Sigma_0^p & = \Pi_0^p = \mathbf{P}, \qquad \Sigma_1^p = \mathbf{NP}, \qquad \Pi_1^p = \mathbf{coNP} \\
\Pi_k^p & = \text{complements of } \Sigma_k^p, \qquad \mathbf{PH} = \bigcup_k \Sigma_k^p = \bigcup_k \Pi_k^p
\end{aligned}
$$

_Level inclusions: $\Sigma_k^p \cup \Pi_k^p \subseteq \Sigma_{k+1}^p \cap \Pi_{k+1}^p$ (a block of length $0$ is a vacuous quantifier); $\Pi_k \subseteq \Sigma_k$ would collapse the hierarchy to $\Sigma_k$._
