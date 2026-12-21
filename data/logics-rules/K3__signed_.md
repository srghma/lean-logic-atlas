# Signed Formulas for Strong Kleene Logic ($\mathbf{K}_3$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable, complete propositional logic; cannot express arithmetic).

_A *signed formula* is a pair of a truth value and a formula; the proof systems of [Multlog2024] for $\mathbf{K}_3$ act on collections of signed formulas: the sequents of the sequent calculus, and the assumptions of natural deduction. A valuation satisfies a finite set of signed formulas when some signed formula $(s, A)$ in it has $A$ evaluating to $s$ — the set is read disjunctively, as a sequent is. Formalized as `Kleene.SignedFormula` in `Manyvalued/Logics/Kleene/SignedFormula.lean`._

## Formulas and Abbreviations

The *signs* are the three truth values, written $\mathbf{f}$, $\mathbf{u}$, $\mathbf{t}$ (written $f$, $*$, $t$ in [Multlog2024]):

$$s ::= \mathbf{f} \mid \mathbf{u} \mid \mathbf{t} \qquad\qquad [s : A] \;:\text{a signed formula (pair } (s, A)\text{)}$$

## Satisfaction and Validity

A valuation $v$ satisfies a finite set $\Gamma$ of signed formulas when **some** signed formula in it is matched by the value of its formula:

$$v \vDash \Gamma \;:\Longleftrightarrow\; \exists\, [s : A] \in \Gamma.\; v(A) = s \qquad\qquad \vdash \Gamma \;:\Longleftrightarrow\; \forall v.\; v \vDash \Gamma$$

So $[\mathbf{f} : A]$ is satisfied when $A$ is false, $[\mathbf{u} : A]$ when $A$ is unknown, and $[\mathbf{t} : A]$ when $A$ is true; the empty set is never satisfied.

## Decidability

Validity is **decidable**: the value of a formula depends only on the values of the atoms occurring in it, so it suffices to check the finitely many assignments of truth values to the atoms of $\Gamma$ (`Signed.valid_iff_forall_extend`, `Decidable (Signed.Valid Γ)`).

## Entailment

Consequence from finitely many premises $\Delta$ to a conclusion $A$ is expressed by the signed set $[\mathbf{f}, \mathbf{u} : \Delta], [\mathbf{t} : A]$ — each premise signed with $\mathbf{f}$ and with $\mathbf{u}$, the conclusion signed with $\mathbf{t}$:

$$\Delta \vDash A \;\Longleftrightarrow\; \vdash [\mathbf{f}, \mathbf{u} : \Delta], [\mathbf{t} : A] \qquad (\text{[Multlog2024], Proposition 9})$$

Hence consequence from finitely many premises is decidable (`Signed.valid_ofEntailment_iff`, `Decidable (Entails Δ A)`).
