# Redundancy (LRAT / RUP / BC / RAT / SBC / ER / GER)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (propositional redundancy proof systems; cannot express arithmetic).

_Core definitions for propositional clause sets with partial assignments, supporting the redundancy-based proof systems used by modern SAT solvers: blocked clauses ($\mathbf{BC}$), resolution asymmetric tautologies ($\mathbf{RAT}$), set-blocked clauses ($\mathbf{SBC}$), extended resolution ($\mathbf{ER}$), generalized extended resolution ($\mathbf{GER}$), and the no-new-variable fragment $\mathbf{SBC}^{-}$. All definitions build on literals $V \times \mathrm{Bool}$ and set-based clause sets `ClauseSet V` ($\mathrm{Finset}\; (\mathrm{Finset}\; \mathrm{Literal}\; V)$), so clause insertion, set differences, and projection onto a literal are canonical without list-order or deduplication bookkeeping._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{literal } l &::= (v, b) \;\hat{=}\; v \;\mid\; \neg v \\
\text{clause } C &::= \text{a finite set of literals}, \qquad \text{formula } \Phi ::= \text{a finite set of clauses} \\
\text{partial assignment } \alpha &::= \text{a partial map } V \rightharpoonup \mathrm{Bool}
\end{aligned}
$$

Restriction `restrictClause` / `restrictFormula` fixes the variables of a partial assignment; `proj` projects a clause onto a literal; `Equisatisfiable` relates two clause sets via satisfiability.

## Identity, Cut, and Structural Rules

Resolution proofs (`IsResProof`) over set-based clauses include explicit nontautological weakening and nontautological resolvents: `IsResolvent`, `IsWeakening`, `IsResStep`, `IsUnitResStep`, with proof size `sizeRes` and unit propagation `UnitPropDerives`. Extended resolution adds extension steps `ExtensionStep` introducing definitional clauses (`IsExtensionSeq`, `IsERProof`).

## Connective Rules

$$ \begin{aligned}
C \text{ is blocked on } l &\;\Longleftrightarrow\; \text{every resolvent of } C \text{ on } l \text{ with a clause of } \Phi \text{ is a tautology or follows by propagation} && (\mathbf{BC}) \\
C \text{ is a RAT on } l &\;\Longleftrightarrow\; \text{every resolvent of } C \text{ on } l \text{ with a clause of } \Phi \text{ is satisfied by the assignment falsifying } l && (\mathbf{RAT}) \\
C \text{ is set-blocked} &\;\Longleftrightarrow\; \text{blocked relative to a whole set of clauses at once} && (\mathbf{SBC})
\end{aligned}$$

A redundancy proof adds clauses one at a time, each blocked / RAT / set-blocked relative to the accumulated formula; $\mathbf{ER}$ / $\mathbf{GER}$ additionally allow extension (definition) clauses, and $\mathbf{SBC}^{-}$ forbids new variables.

## Additional Laws (if applicable)

$$\begin{aligned}
&\text{adding a blocked / RAT / set-blocked clause preserves (equi)satisfiability}
&& (\text{soundness of the redundancy systems}) \\
&\text{LRAT / RUP checking is kernel-evaluated: an executable hint-checked verifier } \texttt{checkLRATRat}
&& (\text{proof checking})
\end{aligned}$$
$$
