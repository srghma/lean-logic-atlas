# ESO-Krom ($\Sigma^1_1$-Krom)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (over finite structures, satisfiability of SO∃-Krom is decidable in polynomial time via 2-SAT — it captures NL on successor structures — and cannot express arithmetic without additional vocabulary).

_An SO∃-Krom sentence $\exists R_1 \dots R_k\, \bigwedge_i \forall \bar{x}_i\, C_i$ existentially quantifies finitely many relation variables over a conjunction of universally closed guarded 2-clauses. Each clause has the form `guard $\rightarrow (lit_1? \lor lit_2?)$`, where `guard` is a formula of the base vocabulary and $lit_1?$, $lit_2?$ are at most two signed second-order literals ($R(\bar{y})$ or $\neg R(\bar{y})$). When both literal slots are empty, a satisfied guard yields $\mathrm{False}$ (an empty ground clause); when one slot is empty, the clause is a unit clause._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{literal } lit &::= R(\bar{y}) \;\mid\; \neg R(\bar{y}) \qquad (R \text{ a relation variable}) \\
\text{clause } C &::= \mathrm{guard} \rightarrow (lit_1? \lor lit_2?) \qquad (\text{at most two signed SO literals}) \\
\text{sentence } \Phi &::= \exists R_1 \dots R_k\, \bigwedge_i \forall \bar{x}_i\, C_i
\end{aligned}
$$

`Sentence.IsQF` identifies the quantifier-free guard fragment; `Sentence.IsUnary` restricts the relation variables to monadic (unary) arity.

## Identity, Cut, and Structural Rules

No proof rules — satisfiability on a finite structure $M$ is characterized by its finite **implication graph**: $\Phi$ holds in $M$ if and only if no empty clause has a satisfied guard and no ground atom has both an implication path from its positive literal to its negative literal and a path back (`realize_iff_implicationGraph`), by the theorem of Aspvall–Plass–Tarjan for width-two CNFs.

## Connective Rules

The guarded 2-clauses act as propositional implications over ground atoms:

$$ \dfrac{\mathrm{guard} \quad lit_1}{lit_2?} \quad (\text{when the clause is } \mathrm{guard} \rightarrow (lit_1? \lor lit_2?) \text{ with one slot empty})
\qquad
\dfrac{}{\bot} \quad (\text{when both slots are empty and the guard holds})
$$

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{SO∃-Krom embeds into ordinary ESO preserving truth (}toESO\text{), hence is isomorphism-invariant}
&& (\text{fragment of } \mathbf{ESO}) \\
&\text{finite-model truth is decided by the 2-SAT implication graph (Aspvall–Plass–Tarjan)}
&& (\text{decidability over finite structures})
\end{aligned}$$

_Matching the clause shape of Grädel's textbook definition (SO-KROM / Σ¹₁-KROM); the original SO∃-Krom characterization of NL holds over successor structures with quantifier-free guards._
$$
