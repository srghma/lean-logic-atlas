# Infinite-valued (Infinite-Valued Paraconsistent Logic)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (an infinite-valued propositional logic; validity is decidable via finite-domain reduction, and it cannot express arithmetic).

_Propositional syntax, semantics, finite-domain reduction, decidability, and a Dugundji-style pigeonhole separation hierarchy for propositional logics evaluated in the truth-value algebra `TruthValue ι`. Two canonical designated-value choices give distinct consequence relations: the **single-designated matrix** (designated $= \{\mathrm{det}\; true\}$, inducing `Formula.Valid ι`) collapses to classical logic when $\iota$ is empty and agrees with strong Kleene $K_3$ on the $\{neg, conj, disj\}$ fragment when $\iota = Unit$; the **paraconsistent matrix** (designated $= \{v \mid v \neq \mathrm{det}\; false\}$) agrees with Priest's $LP$ at $\iota = Unit$ and is genuinely paraconsistent whenever $\iota$ is nonempty (indeterminate values are truth-value gluts: both $indet\; x$ and $neg(indet\; x)$ are designated), while the Law of Excluded Middle $p \lor \neg p$ remains valid._

## Formulas and Abbreviations

$$
\begin{aligned}
\varphi &::= p \;\mid\; \top \;\mid\; neg\, \varphi \;\mid\; \varphi \; conj \; \psi \;\mid\; \varphi \; eqv \; \psi \;\mid\; \varphi \; iff \; \psi \qquad (p \text{ an atom}) \\
\text{derived:} &\quad bot,\; disj,\; imp,\; gimp,\; box,\; cconj,\; cdisj,\; detOp,\; indetOp
\end{aligned}
$$

Evaluation `Formula.eval` takes values in $TruthValue\; \iota$; validity `Formula.Valid ι` requires evaluation to $\mathrm{det}\; true$ (single-designated), and `ValidIn` restricts to a subdomain `TruthValue.domain U`.

## Identity, Cut, and Structural Rules

No proof rules in the syntax module — the logical matrices `(M, designated, top, neg, conj, eqv, iff)` give evaluation, validity, and semantic consequence `LogicalMatrix.Entails`.

## Connective Rules

The primitive connectives are `atom`, `top`, `neg`, `conj`, `eqv`, `iff`; the derived connectives include classical-style implication `imp` / `gimp`, truth-determinacy `box` / `detOp`, and indeterminacy `indetOp`.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{finite-domain reduction: every formula } \varphi \text{ depends on at most } |atoms(\varphi)| \text{ indeterminate values, so validity over any infinite domain coincides with validity over } Fin\, (|atoms(\varphi)| + 2)\\
&\qquad \text{— all infinite indeterminate domains validate the same formulas, and infinite-valued validity is decidable}
&& (\text{finite-domain reduction \& decidability}) \\
&\text{Dugundji's pigeonhole formulas separate every pair of distinct finite cardinalities; over an infinite atom type the infinite-valued logic has no finite characteristic matrix}
&& (\text{strict separation hierarchy}) \\
&\text{the paraconsistent matrix is genuinely paraconsistent for nonempty } \iota \text{ (} \{a, \neg a\} \nvdash b\text{), with excluded middle valid}
&& (\text{consequence-level paraconsistency})
\end{aligned}$$

_References: Kleene (Section 64); Dunn (Section 3); Priest (Section III); Dugundji (1940)._
$$
