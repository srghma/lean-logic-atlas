# Untyped Lambda Calculus ($\mathbf{\lambda}$)

> **Gödel Incompleteness Status:** Not applicable in the strict sense (Turing-complete calculus; not an arithmetic theory, though it can encode undecidable computations).

_The untyped $\lambda$-calculus with a **locally nameless** representation of syntax [Chargueraud2012], formalised in cslib (`Cslib.LambdaCalculus.LocallyNameless.Untyped`). Bound variables use de Bruijn indices; free variables range over `Var`._

## Terms

$$t ::= \mathrm{bvar}\;k \mid \mathrm{fvar}\;x \mid \lambda\,t \mid t\;t$$

(in cslib: `Term` with `bvar : ℕ → Term`, `fvar : Var → Term`, `abs`, `app`.)

## Binding Operations

Variable **opening** replaces the $i$-th bound variable by a term; **closing** replaces a free variable by a bound one:

$$t\llbracket i \rightsquigarrow s\rrbracket \;(\texttt{openRec}), \qquad t\llbracket k \leftleftarrows x\rrbracket \;(\texttt{closeRec})$$

cslib notation: opening of the closest binding is `t ^ s` (`open'`), closing is `t ^* x` (`close`); substitution of a free variable is `t[x := s]` (`Term.subst`, via `HasSubstitution`). Free variables: $\mathrm{fv}\;t$ (`Finset Var`). A term is **locally closed** (`LC`) when every bound variable is opened by an enclosing abstraction.

## Reduction

Single $\beta$-step (`Beta`, written $\mapsto_\beta$):

$$\dfrac{\mathrm{LC}(\lambda M) \quad \mathrm{LC}\;N}{(\lambda M)\;N \mapsto_\beta M \mathbin{\text{\textasciicircum}} N}$$

where $M \mathbin{\text{\textasciicircum}} N$ is opening of the closest binding (`M ^ N`).

Full $\beta$-reduction (`FullBeta`, $\mapsto_\beta^f$ / $\twoheadrightarrow_\beta^f$) is the congruence closure (`Xi`) of `Beta` — reduction anywhere in the term. Confluence of full $\beta$- and $\beta\eta$-reduction is formalised in `FullBetaConfluence.lean` and `FullBetaEtaConfluence.lean`.
