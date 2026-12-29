# Choreography ($\mathbf{Choreography}$)

> **Gödel Incompleteness Status:** Not applicable (process model; not an arithmetic theory).

_A choreography defines the collective behaviour of a system of communicating participants [Montesi2023], formalised in cslib (`Cslib.Languages.Mech.Choreography`). Polymorphic in participant, selection-label, and procedure-name types; guards may have any type with a designated true value (`HasTrue`, e.g. `Bool` or `Prop`)._

## Signatures and Local Expressions

A signature $S$ provides, for each participant $p$, typed local variables $S.\mathrm{Var}\;p\;\alpha$ and local expressions $S.\mathrm{Expr}\;p\;\alpha$. Local expressions use the shared `mechExpr` notation (e.g. braced Lean computations, as in `p.{$x + 1} ⮕ q.y`).

## Prefixes

$$\mathit{prf} ::= p.x \coloneqq e \;\mid\; p.e \mathbin{\text{⮕}} q.x \;\mid\; p \mathbin{\text{⮕}} q\,[l]$$

(in cslib: `Prefix` with)

- `assign`: $p$ assigns $x$ the value computed from $e$;
- `com`: $p$ communicates the evaluation of $e$ to $q$, which stores it in $x$;
- `sel`: $p$ communicates the selection label $l$ (a static tag for choice) to $q$.

## Choreographies

$$c ::= 0 \mid \mathit{prf}\,;\, c \mid \mathbf{if}\; p.e\; \mathbf{then}\; c_1\; \mathbf{else}\; c_2 \mid \mathrm{call}\; \mathit{proc}\;\, ps$$

(in cslib: `Choreography` with `nil`, `pre`, `cond`, `call`; the conditional continues as $c_1$ if $e$ evaluates to the true value of its guard type, and as $c_2$ otherwise.)

**Limitations (per the formalisation):** recursion is syntax-only (tail recursion only, no general recursion); no choreographic choice (barriers, first-come/first-served); no asynchronous communication.
