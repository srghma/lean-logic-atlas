# Relation Algebras ($\mathbf{RelationAlgebra}$)

> **Gödel Incompleteness Status:** Not applicable (algebraic framework for relations; not an arithmetic theory in the sense of Gödel's theorems).

_Relation algebras in the sense of Tarski — not to be confused with relational algebra — are Boolean-algebra extensions designed for the algebraic analysis of relations $\alpha \to \alpha \to \mathrm{Prop}$ [Maddux2006], formalised in cslib (`Cslib.RelationAlgebra`). Notational differences from the literature: `star` is **converse**, and the monoid reduct for **composition** uses multiplicative notation._

## Definition

`class RelationAlgebra α` extends `BooleanAlgebra α`, `Monoid α`, `StarMul α` with three axioms:

$$(a \sqcup b) \cdot c = a \cdot c \sqcup b \cdot c \qquad (\texttt{sup\_mul})$$

$$\mathrm{star}\;(a \sqcup b) = \mathrm{star}\;a \sqcup \mathrm{star}\;b \qquad (\texttt{star\_sup})$$

$$\mathrm{star}\;a \cdot (a \cdot b)^c \leq b^c \qquad (\texttt{tarski})$$

Here $\cdot$ is composition, $1$ the identity relation, $\mathrm{star}$ converse, and $^c$ Boolean complement.

## Tarski's Original Axioms

`RelationAlgebra.ofTarski` constructs a relation algebra from Tarski's original ten axioms: `sup_comm`, `sup_assoc`, `huntington` (for the Boolean part, via a Huntington algebra), `mul_assoc`, `mul_one`, `star_involutive`, `star_mul`, `sup_mul`, `star_sup`, `tarski`.

## Hierarchy and Derived Laws

- `CompleteRelationAlgebra`: over a complete Boolean algebra; `CompleteAtomicRelationAlgebra`: over a complete **atomic** Boolean algebra.
- Converse is an order automorphism (`starOrderIso`, `star_mono`): $\mathrm{star}\;a \leq \mathrm{star}\;b \iff a \leq b$, and $\mathrm{star}$ preserves $\bot$, $\sqcap$, $^c$, and $\setminus$ (`star_bot`, `star_inf`, `star_compl`, `star_sdiff`).
- Residuals are available via the imported `Residual` development (alongside the Huntington-algebra construction of the Boolean part).
