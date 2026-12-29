# FO(LFP) (First-Order Logic with Least Fixed Points)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (over finite ordered structures FO(LFP) captures P, hence is decidable; pure FO(LFP) cannot express arithmetic).

_FO(LFP) is an instance of the common first-order operator syntax with a *least fixed-point* operator. An arity-$k$ binder adds one $k$-ary relation and $k$ first-order variables to its body; other free variables are parameters, fixed throughout the iteration, and terms at the application site are evaluated in the outer scope. `RawFormula` includes unchecked syntax whose total interpretation takes the intersection of pre-fixed relations — for nonpositive bodies this need not be a fixed point. `Formula` bundles the decidable well-formedness condition, checking positive recursion at every nested binder. All fixed-point laws explicitly require positivity, which implies monotonicity. Negation outside a fixed-point binder and arbitrary nesting remain available._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= \dots \;\mid\; \mathrm{lfp}^{k}\, R, \bar{x}\, \varphi(R, \bar{x}, \bar{z}) \qquad (R \text{ positive in } \varphi) \\
\mathrm{lfp}\; F &:= \bigcap \{ S \mid F(S) \subseteq S \} \qquad (\text{intersection of pre-fixed relations})
\end{aligned}
$$

## Identity, Cut, and Structural Rules

No proof rules — the semantics `realize_lfp` agrees with Mathlib's `OrderHom.lfp`: positivity of the body implies monotonicity of the induced operator (`step_monotone`), and the fixed-point and leastness laws `step_lfp`, `lfp_le` hold.

## Connective Rules

The binder binds a $k$-ary relation variable $R$ and $k$ first-order variables $\bar{x}$ in the body $\varphi$; the application site evaluates its terms in the outer scope. Nested binders are checked for positivity at every level (with the sign reversed in implication antecedents).

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{on a domain of size } n, \text{ an arity-} k \text{ fixed point stabilizes at stage } n^k
&& (\text{iterate\_card\_pow\_eq\_lfp}) \\
&\text{over finite ordered structures, FO(LFP) captures P (Immerman–Vardi)}
&& (\text{complexity capture})
\end{aligned}$$

_The native polynomial-time evaluator and the ordered characterization are in the companion computability modules._
$$
