# Minimal Logic ($\mathbf{LJ^m}$ / $\mathbf{IL.LJm}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional logic; cannot express arithmetic).

_Minimal logic: the sequent calculus $\mathbf{LJ}$ *without* right weakening of the empty succedent; hence no ex falso quodlibet. This is the explicit rule figure of $\mathbf{LJ}$ in the source paper. Formalized as `IL.LJm` in `RequestProject/Semantics/Heyting.lean`._

_Contexts $\Delta$ are multisets (exchange is implicit); the right-hand side $\gamma$ has at most one formula._

## Formulas and Abbreviations

$$A, B ::= X \mid \top \mid \mathrm{ff} \mid A \,\&\, B \mid A \lor B \mid A \Rightarrow B$$

$$\neg A := (A \Rightarrow \mathrm{ff})$$

## Identity, Cut, and Structural Rules

$$ \dfrac{}{A \vdash A} \quad (\mathrm{id})
\qquad
\dfrac{\Delta \vdash B \quad B, \Delta' \vdash \gamma}{\Delta, \Delta' \vdash \gamma} \quad (\mathrm{cut})$$

$$\dfrac{\Delta \vdash \gamma}{A, \Delta \vdash \gamma} \quad (\mathrm{weak}_L)
\qquad
\dfrac{A, A, \Delta \vdash \gamma}{A, \Delta \vdash \gamma} \quad (\mathrm{contr}_L)$$

_There is no right weakening $\Delta \vdash / \Delta \vdash B$ — this is what distinguishes $\mathbf{LJ^m}$ from full $\mathbf{LJ}$._

## Connective Rules

Units:

$$\dfrac{\Delta \vdash \gamma}{\Delta, \top \vdash \gamma} \quad (\top_L)
\qquad
\dfrac{}{\vdash \top} \quad (\top_R)
\qquad
\dfrac{}{\mathrm{ff} \vdash} \quad (\mathrm{ff}_L)
\qquad
\dfrac{\Delta \vdash}{\Delta \vdash \mathrm{ff}} \quad (\mathrm{ff}_R)$$

Connectives:

$$\dfrac{\Delta, A_i \vdash \gamma}{\Delta, A_1 \,\&\, A_2 \vdash \gamma} \quad (\&_{Li})
\qquad
\dfrac{\Delta \vdash B_1 \quad \Delta \vdash B_2}{\Delta \vdash B_1 \,\&\, B_2} \quad (\&R)$$

$$\dfrac{\Delta, A_1 \vdash \gamma \quad \Delta, A_2 \vdash \gamma}{\Delta, A_1 \lor A_2 \vdash \gamma} \quad (\lor_L)
\qquad
\dfrac{\Delta \vdash B_i}{\Delta \vdash B_1 \lor B_2} \quad (\lor_{Ri})$$

$$\dfrac{\Delta \vdash A \quad B, \Delta \vdash \gamma}{A \Rightarrow B, \Delta \vdash \gamma} \quad (\Rightarrow_L)
\qquad
\dfrac{A, \Delta \vdash B}{\Delta \vdash A \Rightarrow B} \quad (\Rightarrow_R)$$

## Additional Laws (Models and Non-Theorems)

$$\begin{aligned}
&\mathrm{ff} \Rightarrow A \text{ is \textbf{not} derivable (no ex falso; } \texttt{not\_ex falso}\text{)} \\
&\mathbf{LJ^m} \subseteq \mathbf{LJ} \text{ (every minimal proof is an intuitionistic proof)} \\
&\text{Algebraic models: generalized Heyting algebras with an arbitrary element interpreting } \mathrm{ff} \\
&\text{(soundness and completeness hold for this semantics); for Heyting algebras } (\mathrm{ff} \mapsto \bot)\text{, } \mathbf{LJ^m} \text{ is sound.}
\end{aligned}$$
$$
