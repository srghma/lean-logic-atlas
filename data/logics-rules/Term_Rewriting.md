# Term Rewriting (Term Rewriting and Critical Pairs)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (first-order term rewriting over arbitrary signatures; arithmetized rewriting systems can express computation, triggering Gödel's theorems).

_First-order term rewriting systems (TRSs), single-step contextual reduction, critical pairs via disjoint variable renaming and most general unifiers, and the Knuth–Bendix / Huet critical-pair theorem (Jantzen, Vol. III, Ch. 5, §3; Baader–Nipkow, §6.2). Combining local confluence with cslib's generic Newman's lemma yields the confluence characterization for terminating term rewriting systems._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{rule } r &::= lhs \rightarrow rhs \qquad (Cslib.TermRewriting.Rule) \\
\text{step } s \rightarrow_R t &::= \text{rewriting at a position } p \text{ under a substitution} \\
\text{critical pair} &::= \text{overlap of two rules at a non-variable position with an MGU, excluding trivial self-root overlaps}
\end{aligned}
$$

Critical pairs are formed by renaming the two rules apart into $\alpha \oplus \alpha$ via $Sum.inl$ / $Sum.inr$ and unifying at a non-variable position (Martelli–Montanari unification); `criticalPairsOfList` computably enumerates them for a finite list of rules.

## Identity, Cut, and Structural Rules

Single-step rewriting `Step` at a position under a substitution is equivalent to rewriting under CSLib single-hole contexts (`step_iff_exists_context`), with `LawfulCongruence` for the equational closure `Relation.EqvGen (Step R)`.

## Connective Rules

A rewrite step replaces an instance of $lhs$ by the corresponding instance of $rhs$ at any position of a term.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\textbf{Critical-pair theorem: if every rule satisfies } termVars(rhs) \subseteq termVars(lhs) \text{ and all critical pairs are joinable,} \\
&\qquad \text{ then } Step\; R \text{ is locally confluent on } L.Term\; \beta \text{ for every variable type } \beta
&& (\text{local confluence}) \\
&\textbf{Knuth–Bendix: a terminating TRS is confluent iff all its critical pairs are joinable}
&& (\text{via Newman's lemma; no extra variable-inclusion hypothesis}) \\
&\text{termination over a nonempty term algebra implies } termVars(rhs) \subseteq termVars(lhs) \text{ for every rule}
&& (\text{automatic variable inclusion}) \\
&\text{the computable enumeration is sound and complete for finite TRSs}
&& (\texttt{criticalPairsOfList})
\end{aligned}$$
$$
