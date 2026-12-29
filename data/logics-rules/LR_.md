# LR→ Sequent Calculus for Relevance Logic ($\mathbf{LR^\to}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional relevance logic; cannot express arithmetic).

_The implicational fragment of Gentzen's $\mathbf{LJ}$ *without the weakening rule* (but with contraction): every formula in the context must actually be used. Contexts $\Delta$ are multisets (exchange is implicit). Formalized as `Relevance.LR` in `RequestProject/Relevance/Sequent.lean`._

## Formulas and Abbreviations

$$A, B ::= X \mid A \to B$$

## Identity, Cut, and Structural Rules

$$ \dfrac{}{A \vdash A} \quad (\mathrm{id})
\qquad
\dfrac{A, A, \Delta \vdash C}{A, \Delta \vdash C} \quad (\mathrm{contr})
\qquad
\dfrac{\Delta \vdash B \quad B, \Delta' \vdash C}{\Delta, \Delta' \vdash C} \quad (\mathrm{cut})$$

_There is no weakening rule — this is the relevance constraint._

## Connective Rules

$$\dfrac{\Delta \vdash A \quad B, \Delta' \vdash C}{\Delta, \Delta', A \to B \vdash C} \quad (\to_L)
\qquad
\dfrac{A, \Delta \vdash B}{\Delta \vdash A \to B} \quad (\to_R)$$

## Key Facts

$$\begin{aligned}
&\Delta \vdash C \text{ is provable in } \mathbf{LR^\to} \;\Longleftrightarrow\; A_1 \to (\cdots \to (A_n \to C)) \text{ is a theorem of Church's system} \\
&\vdash A \text{ is provable} \;\Longleftrightarrow\; A \text{ is a theorem of Church's system} \\
&\text{Church's relevant deduction theorem: } B \text{ deducible from } \Gamma, A \text{ (all used)} \;\Longleftrightarrow\; A \to B \text{ deducible from } \Gamma \\
&\text{Modus ponens is admissible; } \to_R \text{ is invertible.}
\end{aligned}$$
$$
