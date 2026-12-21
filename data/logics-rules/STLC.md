# Simply Typed Lambda Calculus ($\mathbf{STLC}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (strongly normalizing with decidable type checking; cannot express arithmetic).

_The simply typed $\lambda$-calculus with a **locally nameless** representation of syntax [Chargueraud2012], formalised in cslib (`Cslib.LambdaCalculus.LocallyNameless.Stlc`). Terms are those of the untyped $\lambda$-calculus; typing is an extrinsic derivation over contexts._

## Types

$$\sigma, \tau ::= b \mid \sigma \to \tau$$

(in cslib: `Ty Base` with `base : Base → Ty Base` and `arrow`, written ⤳; base types come from a type `Base`.)

## Typing Rules

Contexts $\Gamma$ are lists of typed free variables $\langle x, \sigma\rangle$ (`Context Var (Ty Base)`), with a well-formedness judgement $\Gamma\checkmark$:

$$\dfrac{\Gamma\checkmark \quad \langle x, \sigma\rangle \in \Gamma}{\Gamma \vdash \mathrm{fvar}\;x \;:\; \sigma} \;(\texttt{var})$$

$$\dfrac{\forall x \notin L.\; \Gamma, \langle x, \sigma\rangle \vdash t \mathbin{\text{\textasciicircum}} \mathrm{fvar}\;x \;:\; \tau}{\Gamma \vdash \lambda\,t \;:\; \sigma \to \tau} \;(\texttt{abs}, \text{ with freshness set } L)$$

$$\dfrac{\Gamma \vdash t \;:\; \sigma \to \tau \quad \Gamma \vdash t' \;:\; \sigma}{\Gamma \vdash t\;t' \;:\; \tau} \;(\texttt{app})$$

(in cslib: `Typing Γ t τ`, notation $\Gamma \vdash t \;:\; \tau$.)

## Metatheory

- **Permutation** (`Typing.perm`) and **weakening** (`Typing.weaken`) of derivations along context extension.
- **Local closure** (`Typing.lc`): typing derivations exist only for locally closed terms.
- **Substitution** (`Typing.typing_subst_head`): if $\Gamma, x:\sigma \vdash t : \tau$ and $\Gamma \vdash s : \sigma$ then $\Gamma \vdash t[x := s] : \tau$.
- **Preservation under opening** (`Typing.preservation_open`).
- Type **safety** and **strong normalization** are formalised in `Safety.lean` and `StrongNorm.lean`.
