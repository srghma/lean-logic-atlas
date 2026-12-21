# Polynomial Time ($\mathbf{P}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a complexity class / descriptive-complexity framework, not a deductive theory of arithmetic).

_Deterministic polynomial time: problems decided by a Boolean function computable in polynomial time on multi-tape Turing machines (equivalently, decidable within time and space bounded by polynomials in the encoded input length; a polynomial time bound alone suffices). Descriptively, $\mathbf{P}$ is captured by first-order logic extended with **least fixed points**, $\mathbf{P} = \mathbf{FO}(\mathrm{LFP})$ on canonically ordered finite structures (Immerman–Vardi 1986)._

_Formalized in cslib-frontier: `Computability/Complexity/Classes/P.lean` (class $\mathbf{P}$), `Logics/FirstOrder/Operator/LeastFixedPoint.lean` ($\mathbf{FO}(\mathrm{LFP})$ syntax and semantics), `Computability/Complexity/Classes/P/FirstOrder/` (poly-time model checker), `Computability/Complexity/ImmermanVardi.lean` (capture: `lfpDefinable_iff_encodedLanguage_mem_P`)._

## Formulas and Abbreviations

_An arity-$k$ **least fixed-point binder** adds one $k$-ary relation variable $R$ and $k$ first-order variables to its body; other free variables are parameters fixed throughout the iteration:_

$$
\mathrm{lfp}[\, R, \vec{x} \,].\; \varphi(R, \vec{x}, \vec{z})
\qquad (R \text{ occurs positively in } \varphi)
$$

## Operator Semantics (Least Fixed Point)

_For a monotone relation transformer $F$ (guaranteed by syntactic positivity of the body), the least fixed point is the intersection of all pre-fixed relations:_

$$
\mathrm{lfp}(F) \;=\; \bigcap \{ R \mid \forall \vec{y}.\, F(R)(\vec{y}) \Rightarrow \vec{y} \in R \}
\;=\; F^{\uparrow\omega}(\emptyset)
$$

_agrees with Mathlib's `OrderHom.lfp`. On a domain of size $n$ and arity $k$, the iteration stabilizes at stage $n^k$ (`iterate_card_pow_eq_lfp`). Syntactic positivity implies semantic monotonicity (`step_monotone`); negation outside a fixed-point binder and arbitrary nesting remain available._

## Additional Laws (capture and fixed-point laws)

$$
\begin{aligned}
F(\mathrm{lfp}(F)) & = \mathrm{lfp}(F) && (\text{fixed-point law, } F \text{ monotone}) \\
R \text{ pre-fixed } &\Rightarrow \mathrm{lfp}(F) \subseteq R && (\text{leastness law}) \\
\mathbf{P} & = \mathbf{FO}(\mathrm{LFP}) && (\text{on canonically ordered finite structures; Immerman--Vardi 1986}) \\
\mathbf{FO}(\mathrm{LFP}) & \subseteq \mathbf{FO}(\mathrm{PFP}) && (\text{on finite structures, LFP agrees with PFP})
\end{aligned}
$$

_The forward direction compiles a fixed $\mathbf{FO}(\mathrm{LFP})$ sentence to a native polynomial-time model checker; the converse compiles a polynomial-time machine into a positive local tableau and pulls back along the canonical full-tuple interpretation._
