# Log Space ($\mathbf{L}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a complexity class / descriptive-complexity framework, not a deductive theory of arithmetic).

_Deterministic logarithmic space: problems decided by a deterministic multi-tape Turing machine whose work tapes stay within $c \cdot (\log_2 n + 1)$ cells on inputs of length $n$ (any number of work tapes; input tape read-only and free). Descriptively, $\mathbf{L}$ is captured by first-order logic extended with **deterministic transitive closure**, $\mathbf{L} = \mathbf{FO}(\mathrm{DTC})$ on canonically ordered finite structures (Immerman 1987, Theorem 4.2)._

_Formalized in cslib-frontier: `Computability/Complexity/Classes/LogSpace.lean` (class $\mathbf{L}$), `Logics/FirstOrder/Operator/DeterministicTransitiveClosure.lean` ($\mathbf{FO}(\mathrm{DTC})$ syntax and semantics), `Computability/Complexity/Classes/LogSpace/FirstOrder/DeterministicTransitiveClosure/` (capture: `dtcDefinable_iff_encodedLanguage_mem_L`)._

## Formulas and Abbreviations

_$\mathbf{FO}(\mathrm{DTC})$ reuses the $\mathbf{FO}(\mathrm{TC})$ syntax; only the meaning of the closure node differs. A width-$k$ closure binds two $k$-tuples:_

$$
\mathrm{DTC}[\, \vec{x}, \vec{y} \,][\vec{u}, \vec{v}\,]\; \varphi(\vec{x}, \vec{y}, \vec{z})
\qquad (\vec{x}, \vec{y} \text{ bound } k\text{-tuples};\ \vec{z} \text{ free parameters})
$$

## Operator Semantics (Deterministic Transitive Closure)

_The **deterministic reduct** of a relation $r$ keeps an edge $\vec{x} \to \vec{y}$ only when $\vec{y}$ is the *unique* $r$-successor of $\vec{x}$. $\mathrm{DTC}$ is the reflexive transitive closure of this reduct — starting at the source tuple, it follows the unique successor as long as one exists:_

$$
\vec{u} \mathrel{\mathrm{DTC}_\varphi} \vec{v}
\;:\Longleftrightarrow\;
\vec{u} \mathrel{(\mathrm{ReflTransGen}\ \varphi^{\mathrm{det}})} \vec{v}
\qquad
\varphi^{\mathrm{det}}(\vec{x}, \vec{y}) \;=\; \varphi(\vec{x}, \vec{y}) \land \neg \exists \vec{z}.\, \varphi(\vec{x}, \vec{z}) \land \vec{z} \neq \vec{y}
$$

_Semantics in terms of Mathlib's `Relation.ReflTransGen` of the reduct. The translation `toTC` rewrites every closure body into its deterministic reduct, embedding $\mathbf{FO}(\mathrm{DTC})$ into $\mathbf{FO}(\mathrm{TC})$ (same syntax tree, $\mathrm{TC}$ interpretation). Taking the deterministic reduct is not monotone in the body, so closures may occur at any polarity, nested to any depth._

## Additional Laws (capture and inclusions)

$$
\begin{aligned}
\mathbf{L} & = \mathbf{FO}(\mathrm{DTC}) && (\text{on canonically ordered finite structures; Immerman 1987, Thm 4.2}) \\
\mathbf{FO} & \subseteq \mathbf{L} && (\text{FO model checking in log space; Immerman 1999, Thm 3.1}) \\
\mathbf{FO}(\mathrm{DTC}) & \subseteq \mathbf{FO}(\mathrm{TC}) && (\text{via } \mathrm{toTC}) \\
\mathbf{L} & \subseteq \mathbf{P} && (\text{polynomial time follows from the log-space bound})
\end{aligned}
$$
