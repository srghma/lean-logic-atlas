# Nondeterministic Log Space ($\mathbf{NL}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a complexity class / descriptive-complexity framework, not a deductive theory of arithmetic).

_Nondeterministic logarithmic space: problems decided by one nondeterministic multi-tape Turing machine whose every computation prefix stays within $c \cdot (\log_2 n + 1)$ work-tape cells, with every branch halting and acceptance by some path outputting $[\mathrm{true}]$. Descriptively, $\mathbf{NL}$ is captured by first-order logic extended with **transitive closure**, $\mathbf{NL} = \mathbf{FO}(\mathrm{TC}) = \mathbf{FO}(\text{positive } \mathrm{TC})$ on canonically ordered finite structures (Immerman)._

_Formalized in cslib-frontier: `Computability/Complexity/Classes/LogSpace.lean` (class $\mathbf{NL}$), `Logics/FirstOrder/Operator/TransitiveClosure.lean` ($\mathbf{FO}(\mathrm{TC})$ syntax and semantics), `Computability/Complexity/Classes/LogSpace/FirstOrder/TransitiveClosure/Converse.lean` (capture)._

## Formulas and Abbreviations

_A width-$k$ closure operator binds two $k$-tuples in one formula body and is applied to two $k$-tuples of terms:_

$$
\mathrm{TC}[\, \vec{x}, \vec{y} \,][\vec{u}, \vec{v}\,]\; \varphi(\vec{x}, \vec{y}, \vec{z})
\qquad (\vec{x}, \vec{y} \text{ bound } k\text{-tuples};\ \vec{z} \text{ free parameters, held fixed along the path})
$$

_Width zero is allowed: there is one empty tuple (even on an empty domain), and its reflexive reachability always holds._

## Operator Semantics (Transitive Closure)

_The interpretation of $\mathrm{TC}$ is the **reflexive** transitive closure of the relation defined by the body, between the endpoint tuples:_

$$
\vec{u} \mathrel{\mathrm{TC}_\varphi} \vec{v}
\;:\Longleftrightarrow\;
\vec{u} \mathrel{(\mathrm{ReflTransGen}\ \lambda \vec{x}\,\vec{y}.\, \varphi(\vec{x}, \vec{y}))} \vec{v}
$$

_Consequences: reflexivity ($\vec{u} \mathrel{\mathrm{TC}_\varphi} \vec{u}$), edge inclusion ($\varphi(\vec{u},\vec{v}) \Rightarrow \vec{u} \mathrel{\mathrm{TC}_\varphi} \vec{v}$), and composition of paths (transitivity). Closure is monotone in its body, so $\mathrm{TC}$ may be restricted to positive occurrences without loss of capture power._

## Additional Laws (capture and inclusions)

$$
\begin{aligned}
\mathbf{NL} & = \mathbf{FO}(\mathrm{TC}) = \mathbf{FO}(\text{positive } \mathrm{TC})
&& (\text{on canonically ordered finite structures}) \\
\mathbf{L} & \subseteq \mathbf{NL} \subseteq \mathbf{P} && (\text{via } \mathbf{FO}(\mathrm{DTC}) \subseteq \mathbf{FO}(\mathrm{TC}) \subseteq \mathbf{P})
\end{aligned}
$$

_The converse direction ($\mathbf{NL} \subseteq \mathbf{FO}(\mathrm{TC})$) encodes a machine configuration as a tuple of registers on the power universe $\mathrm{Fin}(n^K)$ and asserts acceptance by one positive closure: $\exists X\, Y.\; \mathrm{start}(X) \land \mathrm{accept}(Y) \land \mathrm{TC}[\mathrm{step}](X, Y)$._
