# FO(PFP) (First-Order Logic with Partial Fixed Points)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (over finite structures FO(PFP) captures PSPACE, hence is decidable; pure FO(PFP) cannot express arithmetic).

_FO(PFP) extends first-order logic with an unrestricted, possibly non-monotone *partial* fixed-point operator on the shared operator syntax (Vardi; Abiteboul–Vianu; Immerman). An arity-$k$ binder introduces one $k$-ary relation variable and $k$ bound elements, matching the LFP shape, but with **no positivity constraint**. Given an arbitrary relation transformer $F$, we iterate from the empty relation $\emptyset$: if some stage $t$ reaches a fixed point $F^{[t+1]}\emptyset = F^{[t]}\emptyset$, the partial fixed point $\mathrm{pfpVal}\; F$ is that unique fixed point $F^{[t]}\emptyset$; otherwise (if the sequence oscillates indefinitely without stabilizing), $\mathrm{pfpVal}\; F = \emptyset$._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= \dots \;\mid\; \mathrm{pfp}^{k}\, R, \bar{x}\, \varphi(R, \bar{x}, \bar{z}) \qquad (\text{no positivity constraint}) \\
F^{[0]}\emptyset &= \emptyset, & F^{[t+1]}\emptyset &= F(F^{[t]}\emptyset) \\
\mathrm{pfpVal}\; F &:= \begin{cases} F^{[t]}\emptyset & \text{if } F^{[t+1]}\emptyset = F^{[t]}\emptyset \text{ for some } t \\ \emptyset & \text{otherwise (oscillation)} \end{cases}
\end{aligned}
$$

## Identity, Cut, and Structural Rules

No proof rules — semantics is `pfpVal`, characterized by `pfpVal_eq_of_fix` (fixed point) and `pfpVal_eq_empty_of_forall_ne` (non-stabilization).

## Connective Rules

The binder may be nested arbitrarily and used at any polarity; on a finite universe $M$ of size $n$ there are $2^{n^k}$ candidate $k$-ary relations, so by pigeonhole any stabilizing sequence reaches its fixed point strictly before stage $2^{n^k}$ and stays fixed at stage $2^{n^k}$.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{finite powerset pigeonhole bound at stage } 2^{|M|^k}
&& (\text{iterate\_two\_pow\_eq\_interpretation}) \\
&\text{on finite structures, every FO(LFP) formula agrees with its FO(PFP) semantics}
&& (\mathbf{FO(LFP)} \subseteq \mathbf{FO(PFP)}) \\
&\text{full-tuple interpretations pull back FO(PFP) sentences preserving truth}
&& (\text{tuple pullback})
\end{aligned}$$
$$
