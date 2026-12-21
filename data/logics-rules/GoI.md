# Geometry of Interaction ($\mathbf{GoI}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a semantics construction for the decidable propositional logic $\mathbf{MLL}$; it is not a theory of arithmetic).

_Simplified Geometry of Interaction for multiplicative linear logic without neutrals (unit-free $\mathbf{MLL}$), after Girard (*GoI V*) and Seiller (*Interaction graphs: multiplicatives*). A **project** $\mathfrak{a}$ over a carrier $\alpha$ is a pair of a *wager* $\mathfrak{a}.\mathrm{wager} \in \mathbb{N}$ (a remnant of self-closed cycles) and a *plot* $\mathfrak{a}.\mathrm{plot} \in \mathrm{Perm}(\alpha)$ (a permutation of loci). Projects compose by $+$ (disjoint sum of loci) and $*$ (composition of plots), and interact via **execution** $\mathbin{\text{∷}}$ (trace), inducing a phase semantics of **conducts**._

_Formalized in `Foundation-pre-855/Foundation/LinearLogic/MLL/GoI.lean` (structure `MLL.GoI.Project`, verified) on top of `Foundation/LinearLogic/MLL/Propositional.lean`._

## Formulas and Abbreviations

_MLL formulas (unit-free), with De Morgan negation $\sim$ and linear implication:_

$$
\varphi, \psi ::= \mathrm{atom}\ p \mid \mathrm{natom}\ p \mid \varphi \otimes \psi \mid \varphi \mathbin{\text{⅋}} \psi
$$

$$
\sim\,\mathrm{atom}\ p = \mathrm{natom}\ p, \qquad \sim(\varphi \otimes \psi) = {\sim}\varphi \mathbin{\text{⅋}} {\sim}\psi, \qquad \varphi \multimap \psi := {\sim}\varphi \mathbin{\text{⅋}} \psi
$$

_Sequents are lists of formulas, $\Gamma ::= [\varphi_1, \dots, \varphi_n]$; a **proof** of $\varphi$ is a derivation of the singleton sequent $[\varphi]$._

## Identity, Cut, and Structural Rules

_$\mathbf{MLL}$ has no weakening and no contraction (linearity); exchange is an explicit rule._

$$
\dfrac{}{\vdash \mathrm{atom}\ p,\ \mathrm{natom}\ p} \quad (\mathrm{id})
\qquad
\dfrac{\varphi, \Gamma \vdash \qquad {\sim}\varphi, \Delta \vdash}{\Gamma, \Delta \vdash} \quad (\mathrm{cut})
$$

$$
\dfrac{\Gamma \vdash}{\Delta \vdash} \quad (\mathrm{exchange},\ \Delta \text{ a permutation of } \Gamma)
$$

## Connective Rules ($\mathbf{MLL}$)

$$
\dfrac{\varphi, \Gamma \vdash \qquad \psi, \Delta \vdash}{\varphi \otimes \psi, \ \Gamma, \Delta \vdash} \quad (\otimes)
\qquad
\dfrac{\varphi, \psi, \Gamma \vdash}{\varphi \mathbin{\text{⅋}} \psi, \ \Gamma \vdash} \quad (\text{⅋})
$$

## The GoI Algebra of Projects

$$
\mathfrak{a} = (\mathfrak{a}.\mathrm{wager},\ \mathfrak{a}.\mathrm{plot}) \in \mathbb{N} \times \mathrm{Perm}(\alpha)
$$

$$
\begin{aligned}
\mathfrak{a} + \mathfrak{b} \ (\text{over } \alpha \oplus \beta) &::= \bigl(\mathfrak{a}.\mathrm{wager} + \mathfrak{b}.\mathrm{wager},\ \mathfrak{a}.\mathrm{plot} \oplus \mathfrak{b}.\mathrm{plot}\bigr) \\
1 &::= (0,\ \mathrm{id}) \\
\mathfrak{a} * \mathfrak{b} &::= \bigl(\mathfrak{a}.\mathrm{wager} + \mathfrak{b}.\mathrm{wager},\ \mathfrak{a}.\mathrm{plot} \cdot \mathfrak{b}.\mathrm{plot}\bigr) \\
\mathfrak{a}.\mathrm{delocate}\ \varphi &::= \text{transport of the plot along } \varphi : \alpha \simeq \beta
\end{aligned}
$$

## Measurement, Polarity, and Execution

$$
\mathfrak{a}.\mathrm{tr} := \mathfrak{a}.\mathrm{wager} + \mathfrak{a}.\mathrm{plot}.\mathrm{tr}
\qquad
\langle \mathfrak{a} \mid \mathfrak{b} \rangle := (\mathfrak{a} * \mathfrak{b}).\mathrm{tr}
\qquad
\mathfrak{a} \perp \mathfrak{b} \;:\Longleftrightarrow\; \langle \mathfrak{a} \mid \mathfrak{b} \rangle = 1
$$

$$
\mathfrak{f} \mathbin{\text{∷}} \mathfrak{a} \;=\; \bigl(\mathfrak{f} * \mathfrak{a}.\mathrm{subtypeExtend}\bigr).\mathrm{trace}\ P
\qquad (\text{execution; } \mathfrak{a} \text{ lives on the } P\text{-loci})
$$

## Additional Laws (GoI algebra and phase semantics)

$$
\begin{aligned}
(\mathfrak{a}_1 + \mathfrak{b}_1) * (\mathfrak{a}_2 + \mathfrak{b}_2) & = \mathfrak{a}_1 * \mathfrak{a}_2 + \mathfrak{b}_1 * \mathfrak{b}_2 && (\text{distributivity of } * \text{ over } +) \\
\langle \mathfrak{a} \mid \mathfrak{b} \rangle & = \langle \mathfrak{b} \mid \mathfrak{a} \rangle && (\text{commutativity of measurement}) \\
\langle \mathfrak{f} \mid \mathfrak{a} + \mathfrak{b} \rangle & = \langle \mathfrak{f} \mathbin{\text{∷}} \mathfrak{a} \mid \mathfrak{b} \rangle && (\text{execution adjoint}) \\
\mathfrak{f} \mathbin{\text{∷}} \mathfrak{a} \perp \mathfrak{b} & \Longleftrightarrow \mathfrak{f} \perp \mathfrak{a} + \mathfrak{b} && (\text{polarity adjoint}) \\
(\mathfrak{f} \mathbin{\text{∷}} \mathfrak{a}) * \mathfrak{b} & = (\mathfrak{f} * \mathfrak{b}.\mathrm{subtypeExtend}) \mathbin{\text{∷}} \mathfrak{a} && (\text{execution--multiplication}) \\
A^{\perp\perp\perp} & = A^{\perp} \qquad A \subseteq A^{\perp\perp} && (\text{tripoler; bipoler closure})
\end{aligned}
$$

_Where $A^{\perp} := \{\mathfrak{b} \mid \forall \mathfrak{a} \in A,\ \mathfrak{a} \perp \mathfrak{b}\}$ is the **poler**. A **conduct** is a set $A$ with $A = A^{\perp\perp}$; conducts carry the phase-semantics connectives:_

$$
\begin{aligned}
A \otimes B &:= \{\mathfrak{a} + \mathfrak{b} \mid \mathfrak{a} \in A,\ \mathfrak{b} \in B\}^{\perp\perp} \\
A \mathbin{\text{⅋}} B &:= \{\mathfrak{a} + \mathfrak{b} \mid \mathfrak{a} \in A^{\perp},\ \mathfrak{b} \in B^{\perp}\}^{\perp} \\
A \multimap B &:= \{\mathfrak{f} \mid \forall \mathfrak{a} \in A,\ \mathfrak{f} \mathbin{\text{∷}} \mathfrak{a} \in B\}
\end{aligned}
$$

_A project $\mathfrak{a}$ is **successful** when $\mathfrak{a} * \mathfrak{a} = 1$ and its plot has full support (no fixed loci)._
