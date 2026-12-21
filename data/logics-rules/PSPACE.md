# Polynomial Space ($\mathbf{PSPACE}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a complexity class / descriptive-complexity framework, not a deductive theory of arithmetic).

_Deterministic polynomial space: problems decidable by a multi-tape Turing machine within space bounded by a polynomial in the encoded input length. Descriptively, $\mathbf{PSPACE}$ is captured by first-order logic extended with **partial fixed points**, $\mathbf{PSPACE} = \mathbf{FO}(\mathrm{PFP})$ on canonically ordered finite structures (Vardi 1982)._

_Formalized in cslib-frontier: `Logics/FirstOrder/Operator/PartialFixedPoint.lean` ($\mathbf{FO}(\mathrm{PFP})$ syntax and semantics), `Computability/Complexity/Classes/PSPACE/FirstOrder.lean` ($\mathbf{FO}(\mathrm{PFP}) \subseteq \mathbf{PSPACE}$), `Computability/Complexity/AbiteboulVianu/Ordered.lean` ($\mathbf{PSPACE} \subseteq \mathbf{FO}(\mathrm{PFP})$; capture: `pfpDefinable_iff_encodedLanguage_mem_PSPACE`)._

## Formulas and Abbreviations

_A partial-fixed-point binder reuses the $\mathbf{FO}(\mathrm{LFP})$ shape — one $k$-ary relation variable $R$ and $k$ bound elements — but with **no positivity constraint** (arbitrary variance, possibly non-monotone bodies):_

$$
\mathrm{pfp}[\, R, \vec{x} \,].\; \varphi(R, \vec{x}, \vec{z})
\qquad (R \text{ may occur at any polarity})
$$

## Operator Semantics (Partial Fixed Point)

_Iterate the relation transformer $F$ from the empty relation; if some stage stabilizes, the partial fixed point is that unique fixed point, otherwise the sequence oscillates and the value is $\emptyset$:_

$$
\mathrm{pfpVal}(F) \;=\;
\begin{cases}
F^{[t]}(\emptyset) & \text{if } F^{[t+1]}(\emptyset) = F^{[t]}(\emptyset) \text{ for some } t \\\
\emptyset & \text{if the sequence never stabilizes}
\end{cases}
$$

_On a finite universe of size $n$ and arity $k$ there are $2^{(n^k)}$ candidate relations, so by pigeonhole any stabilizing sequence reaches its fixed point strictly before stage $2^{(n^k)}$ and is fixed at stage $2^{(n^k)}$ (`iterate_two_pow_eq_interpretation`). Every monotone $\mathbf{FO}(\mathrm{LFP})$ formula agrees with its $\mathbf{FO}(\mathrm{PFP})$ semantics on finite structures._

## Additional Laws (capture and the collapse equivalence)

$$
\begin{aligned}
\mathbf{PSPACE} & = \mathbf{FO}(\mathrm{PFP}) && (\text{on canonically ordered finite structures; Vardi 1982}) \\
\mathbf{FO}(\mathrm{PFP}) & \subseteq \mathbf{PSPACE} && (\text{poly-space evaluation by truth-table iteration}) \\
\mathbf{FO}(\mathrm{LFP}) = \mathbf{FO}(\mathrm{PFP}) &\Longleftrightarrow \mathbf{P} = \mathbf{PSPACE} && (\text{on ordered structures, via Immerman--Vardi})
\end{aligned}
$$

_The converse direction ($\mathbf{PSPACE} \subseteq \mathbf{FO}(\mathrm{PFP})$) encodes a machine configuration in a binary relation over the power universe $\mathrm{Fin}(n^k)$ and iterates a non-monotone first-order update: emit the initial configuration, apply one deterministic step while active, freeze on accepting halt (PFP stabilizes at the accepting configuration), and toggle a sentinel bit on any other halt so PFP oscillates forever and evaluates to $\emptyset$._
