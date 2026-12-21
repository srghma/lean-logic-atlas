# Geometry of Interaction for MLL ($\mathbf{GoI}$), Foundation pre-855

> **Gödel Incompleteness Status:** Not applicable — the Geometry of Interaction is a **semantics** (an interpretation of $\mathbf{MLL}$ proofs as permutations / partial computations), not a deductive system.

_A simplified Geometry of Interaction semantics for multiplicative linear logic (Foundation-pre-855), after Girard, _Geometry of Interaction V: Logic in the hyperfinite factor_ [Gir11] and Seiller, _Interaction graphs: multiplicatives_ [Sei12]. A **project** $\mathbb{a}$ on a carrier $\alpha$ is a pair of a **wager** $\mathbb{a}.\mathrm{wager} \in \mathbb{N}$ (a remnant of self-closed cycles) and a **plot** $\mathbb{a}.\mathrm{plot}$, a permutation of the loci $\alpha$. Proofs of $\mathbf{MLL}$ are interpreted as projects; cut becomes composition (execution / trace); facts are **conducts**, i.e. biorthogonal-closed sets of projects._

Implemented in `Foundation/LinearLogic/MLL/GoI.lean` (`LO.Propositional.LinearLogic.Multiplicative.GoI`, status: verified).

## Projects

$$
\mathbb{a} = (\mathbb{a}.\mathrm{wager},\; \mathbb{a}.\mathrm{plot}) \in \mathrm{Project}(\alpha)
\qquad
\mathbb{a}.\mathrm{wager} \in \mathbb{N},\quad \mathbb{a}.\mathrm{plot} \in \mathrm{Equiv.Perm}(\alpha)
$$

$$
\begin{aligned}
\text{sum } (+):\quad & \mathbb{a} + \mathbb{b} \in \mathrm{Project}(\alpha \oplus \beta), & (\mathbb{a}+\mathbb{b}).\mathrm{wager} &= \mathbb{a}.\mathrm{wager} + \mathbb{b}.\mathrm{wager}, & (\mathbb{a}+\mathbb{b}).\mathrm{plot} &= \mathbb{a}.\mathrm{plot} + \mathbb{b}.\mathrm{plot} \\
\text{unit } (1):\quad & 1 \in \mathrm{Project}(\alpha), & 1.\mathrm{wager} &= 0, & 1.\mathrm{plot} &= \mathrm{id}_\alpha \\
\text{composition } (\ast):\quad & \mathbb{a} \ast \mathbb{b} \in \mathrm{Project}(\alpha), & (\mathbb{a}\ast\mathbb{b}).\mathrm{wager} &= \mathbb{a}.\mathrm{wager} + \mathbb{b}.\mathrm{wager}, & (\mathbb{a}\ast\mathbb{b}).\mathrm{plot} &= \mathbb{a}.\mathrm{plot} \circ \mathbb{b}.\mathrm{plot} \\
\text{delocate:}\quad & \mathbb{a}.\mathrm{delocate}\; \varphi \in \mathrm{Project}(\beta) \text{ for } \varphi : \alpha \simeq \beta, & & \text{conjugation of the plot along } \varphi
\end{aligned}
$$

## Measurement and Polarity

For finite carriers, the **trace** $\mathbb{a}.\mathrm{tr} := \mathbb{a}.\mathrm{wager} + \mathrm{tr}(\mathbb{a}.\mathrm{plot})$ (number of cycles of the permutation, plus the wager), and the **measurement**

$$
⟪ \mathbb{a} \mid \mathbb{b} ⟫ := (\mathbb{a} \ast \mathbb{b}).\mathrm{tr}
\qquad\qquad
\mathbb{a} \;⟂\; \mathbb{b} \;:\iff\; ⟪ \mathbb{a} \mid \mathbb{b} ⟫ = 1
\quad (\text{polarity})
$$

## Execution (Cut)

**Trace** of a project along a predicate $P$ collects the closed cycles of the plot; **execution** composes a project with an argument and traces off the $P$-loci:

$$
\mathbb{f}.\mathrm{execution}\; \mathbb{a} := (\mathbb{f} \ast \mathbb{a}.\mathrm{subtypeExtend}).\mathrm{trace}\; P
\qquad\qquad
\mathbb{f} \mathbin{∷} \mathbb{a} := \text{execution summed over } \alpha \oplus \beta \to \beta
$$

## Conducts (Facts)

$$
A^{\perp} := \{\, \mathbb{b} \mid \forall \mathbb{a} \in A,\; \mathbb{a} \;⟂\; \mathbb{b} \,\}
\qquad
\mathrm{IsConduct}(A) :\iff A = A^{\perp\perp}
$$

$$
\begin{aligned}
A \otimes B &:= \{\, \mathbb{a} + \mathbb{b} \mid \mathbb{a} \in A,\, \mathbb{b} \in B \,\}^{\perp\perp} && (\text{tensor of conducts}) \\
A \mathbin{\text{⅋}} B &:= \{\, \mathbb{a} + \mathbb{b} \mid \mathbb{a} \in A^{\perp},\, \mathbb{b} \in B^{\perp} \,\}^{\perp} && (\text{par of conducts}) \\
A \multimap B &:= \{\, \mathbb{f} \mid \forall \mathbb{a} \in A,\; \mathbb{f} \mathbin{∷} \mathbb{a} \in B \,\} && (\text{lolli of conducts})
\end{aligned}
$$

## Additional Laws

$$
\begin{aligned}
(\mathbb{f}.\mathrm{execution}\; \mathbb{a}) \ast \mathbb{b} &:= (\mathbb{f} \ast \mathbb{b}.\mathrm{subtypeExtend}).\mathrm{execution}\; \mathbb{a} && (\text{execution\_mul}) \\
(\mathbb{f} \mathbin{∷} \mathbb{a}) \ast \mathbb{b} &:= \mathbb{f} \ast (1 + \mathbb{b}) \mathbin{∷} \mathbb{a} && (\text{executionSum\_mul}) \\
⟪ \mathbb{f} \mid \mathbb{a} + \mathbb{b} ⟫ &:= ⟪ \mathbb{f} \mathbin{∷} \mathbb{a} \mid \mathbb{b} ⟫ && (\text{execution\_adjoint}) \\
\mathbb{f} \mathbin{∷} \mathbb{a} \;⟂\; \mathbb{b} &\iff \mathbb{f} \;⟂\; \mathbb{a} + \mathbb{b} && (\text{execution\_adjoint\_polar})
\end{aligned}
$$

_A project $\mathbb{a}$ is **successful** if $\mathbb{a} \ast \mathbb{a} = 1$ and its plot has full support; a conduct is successful if it contains a successful project._
