# FO(IFP) (First-Order Logic with Inflationary Fixed Points)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (over finite structures FO(IFP) = FO(LFP) captures P, hence is decidable; pure FO(IFP) cannot express arithmetic).

_FO(IFP) extends first-order logic with an unrestricted, possibly non-monotone *inflationary* fixed-point operator on the shared operator syntax. An arity-$k$ binder binds one $k$-ary relation variable and $k$ first-order variables (reusing the LFP shape and the unrestricted PFP policy), with **no positivity constraint**. Given a relation transformer $F : \mathcal{P}(\mathrm{Fin}\; k \to M) \to \mathcal{P}(\mathrm{Fin}\; k \to M)$, the inflationary iteration starts at $\mathrm{stage}\; F\; 0 = \emptyset$ and sets $\mathrm{stage}\; F\; (m+1) = \mathrm{stage}\; F\; m \cup F(\mathrm{stage}\; F\; m)$. The total semantics $\mathrm{ifpVal}\; F = \bigcup_{m : \mathbb{N}} \mathrm{stage}\; F\; m$ stabilizes by stage $|M|^k$ on every finite structure._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= \dots \;\mid\; \mathrm{ifp}^{k}\, R, \bar{x}\, \varphi(R, \bar{x}, \bar{z}) \qquad (\text{arity-} k \text{ inflationary binder, no positivity constraint}) \\
\mathrm{stage}\; F\; 0 &= \emptyset, & \mathrm{stage}\; F\; (m+1) &= \mathrm{stage}\; F\; m \cup F(\mathrm{stage}\; F\; m) \\
\mathrm{ifpVal}\; F &= \bigcup_{m} \mathrm{stage}\; F\; m
\end{aligned}
$$

## Identity, Cut, and Structural Rules

No proof rules — semantics is the inflationary iteration `ifpVal`. On finite structures it agrees with the partial fixed point of the inflated operator, $\mathrm{ifpVal}\; F = \mathrm{pfpVal}(\mathrm{inflate}\; F)$, and with the least fixed point $\mathrm{lfp}$ for monotone $F$.

## Connective Rules

The binder may be nested arbitrarily and used at any polarity (unlike LFP, no positivity check is required); other free variables are parameters, fixed throughout the iteration.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{finite stabilization at stage } |M|^k
&& (\text{stage\_card\_eq\_ifpVal}) \\
&\text{every checked FO(LFP) formula agrees with its IFP interpretation on every finite structure}
&& (\mathbf{FO(LFP)} \subseteq \mathbf{FO(IFP)}) \\
&\textbf{Gurevich–Shelah theorem: } \mathbf{FO(IFP)} = \mathbf{FO(LFP)} \text{ on finite structures}
&& (\text{via a } (2k{+}1)\text{-ary positive LFP stage comparison})
\end{aligned}$$

_(On infinite structures, `ifpVal` captures the $\omega$-stage union rather than the transfinite closure ordinal; the classical Gurevich–Shelah theorem applies to finite structures.)_
$$
