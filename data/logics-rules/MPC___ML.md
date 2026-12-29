# Minimal Propositional Logic ($\mathbf{MPC}$ / $\mathbf{ML}$)

_Weakest constructive propositional core: single-conclusion sequents ($\Delta \vdash C$, with exactly one formula on the right), without ex falso quodlibet ($\mathrm{ff}_L$). In the sequent calculus presentation below, contexts $\Delta$ are multisets (exchange is implicit) and $\mathrm{ff}$ behaves as an uninterpreted falsum constant._

## Formulas and Abbreviations

$$
A, B ::= X \mid \mathrm{tt} \mid \mathrm{ff} \mid A \land B \mid A \lor B \mid A \Rightarrow B
$$

$$
\neg A := (A \Rightarrow \mathrm{ff}), \qquad (A \Leftrightarrow B) := (A \Rightarrow B) \land (B \Rightarrow A)
$$

> **Lean note on connectives & negation:** In `Foundation/Logic/LogicSymbol.lean`, formulas are abstract over `[LogicalConnective F] [LogicalNeutral F]`, providing `⊤`, `⊥`, `∼`, `🡒`, `⋏`, `⋎`, and the derived `φ 🡘 ψ := (φ 🡒 ψ) ⋏ (ψ 🡒 φ)` (`LogicalConnective.iff`). Syntactic abbreviation `∼φ = φ 🡒 ⊥` is captured by `NegAbbrev F`, while `Entailment.Minimal` (`Foundation/Propositional/Entailment/Minimal.lean`) keeps `∼` primitive and only assumes the weaker system-level equivalence `NegationEquiv` (`𝓢 ⊢ ∼φ 🡘 (φ 🡒 ⊥)`), which is automatically derived whenever `NegAbbrev F` holds.

## Identity, Cut, and Structural Rules

$$
\dfrac{}{A \vdash A} \quad (\mathrm{id})
\qquad
\dfrac{\Delta \vdash B \quad B, \Delta' \vdash C}{\Delta, \Delta' \vdash C} \quad (\mathrm{cut})
$$

$$
\dfrac{\Delta \vdash C}{A, \Delta \vdash C} \quad (\mathrm{weak}_L)
\qquad
\dfrac{A, A, \Delta \vdash C}{A, \Delta \vdash C} \quad (\mathrm{contr}_L)
\qquad
\dfrac{\Delta \vdash C}{\mathrm{tt}, \Delta \vdash C} \quad (\mathrm{tt}_L)^*
\qquad
\dfrac{}{\vdash \mathrm{tt}} \quad (\mathrm{tt}_R)
$$

_\*Note: $\mathrm{tt}_L$ is derivable from $\mathrm{weak}_L$._

## Connective Rules

$$
\dfrac{A_1, \Delta \vdash C}{A_1 \land A_2, \Delta \vdash C} \quad (\land_{L1})
\qquad
\dfrac{A_2, \Delta \vdash C}{A_1 \land A_2, \Delta \vdash C} \quad (\land_{L2})
\qquad
\dfrac{\Delta \vdash B_1 \quad \Delta \vdash B_2}{\Delta \vdash B_1 \land B_2} \quad (\land_R)
$$

$$
\dfrac{A_1, \Delta \vdash C \quad A_2, \Delta \vdash C}{A_1 \lor A_2, \Delta \vdash C} \quad (\lor_L)
\qquad
\dfrac{\Delta \vdash B_1}{\Delta \vdash B_1 \lor B_2} \quad (\lor_{R1})
\qquad
\dfrac{\Delta \vdash B_2}{\Delta \vdash B_1 \lor B_2} \quad (\lor_{R2})
$$

$$
\dfrac{\Delta \vdash A \quad B, \Delta \vdash C}{A \Rightarrow B, \Delta \vdash C} \quad (\Rightarrow_L)
\qquad
\dfrac{A, \Delta \vdash B}{\Delta \vdash A \Rightarrow B} \quad (\Rightarrow_R)
$$

## Fundamental $\mathbf{MPC}$ Laws

$$
\begin{aligned}
A &\Rightarrow (B \Rightarrow A) && (\text{K / weakening}) \\
(A \Rightarrow B \Rightarrow C) &\Rightarrow ((A \Rightarrow B) \Rightarrow (A \Rightarrow C)) && (\text{S / distribution}) \\
(A \Rightarrow B) &\Rightarrow (\neg B \Rightarrow \neg A) && (\text{contraposition}) \\
A &\Rightarrow \neg\neg A && (\text{double negation intro}) \\
\neg\neg\neg A &\Leftrightarrow \neg A && (\text{triple negation})
\end{aligned}
$$

---

## Lean Formalization (`Foundation`)

Unlike the Gentzen sequent presentation above, `Foundation` formalizes minimal propositional logic as a **Hilbert-style axiomatic system** and derives sequent-style context judgments on top of it:

- **Core files:**
  - `Foundation/Vorspiel/NotationClass.lean` — operator classes (`Tilde` `∼`, `Arrow` `🡒`, `Wedge` `⋏`, `Vee` `⋎`).
  - `Foundation/Logic/LogicSymbol.lean` — `FFL.LogicalConnective`, `FFL.LogicalNeutral`, `FFL.LogicalConnective.iff` (`🡘`), `FFL.NegAbbrev`.
  - `Foundation/Logic/Entailment.lean` — `FFL.Entailment` (`𝓢 ⊢ φ`), `Axiomatized` (`prfAxm`, `weakening`/`wk`), `StrongCut` (`cut`), `Deduction` (`deduction`, `deduction_iff`).
  - `Foundation/Propositional/Entailment/Minimal.lean` — Hilbert axioms (`FFL.Axioms.*`), `FFL.Entailment.Minimal`, derived context systems (`FiniteContext`, `Context`), and minimal logic theorems.
  - `Foundation/Propositional/Hilbert/Basic.lean` — concrete Hilbert calculus instantiation of `Entailment.Minimal`.

### Hilbert Axioms (`Foundation/Propositional/Entailment/Minimal.lean`)

`FFL.Entailment.Minimal` is a typeclass extending:

| Typeclass           | Axiom / Rule                                   | Lean Signature                        |
| :------------------ | :--------------------------------------------- | :------------------------------------ |
| `ModusPonens 𝓢`     | `mdp` (`⨀`)                                    | `𝓢 ⊢ φ 🡒 ψ → 𝓢 ⊢ φ → 𝓢 ⊢ ψ`           |
| `NegationEquiv 𝓢`   | `neg_equiv` (`Axioms.NegEquiv`)                | `𝓢 ⊢ ∼φ 🡘 (φ 🡒 ⊥)`                    |
| `HasAxiomVerum 𝓢`   | `verum` (`Axioms.Verum`)                       | `𝓢 ⊢ ⊤`                               |
| `HasAxiomImplyK 𝓢`  | `implyK` (`Axioms.ImplyK`)                     | `𝓢 ⊢ φ 🡒 ψ 🡒 φ`                       |
| `HasAxiomImplyS 𝓢`  | `implyS` (`Axioms.ImplyS`)                     | `𝓢 ⊢ (φ 🡒 ψ 🡒 χ) 🡒 (φ 🡒 ψ) 🡒 φ 🡒 χ`   |
| `HasAxiomAndElim 𝓢` | `and₁`, `and₂` (`Axioms.AndElim₁`, `AndElim₂`) | `𝓢 ⊢ φ ⋏ ψ 🡒 φ`, `𝓢 ⊢ φ ⋏ ψ 🡒 ψ`      |
| `HasAxiomAndInst 𝓢` | `and₃` (`Axioms.AndInst`)                      | `𝓢 ⊢ φ 🡒 ψ 🡒 φ ⋏ ψ`                   |
| `HasAxiomOrInst 𝓢`  | `or₁`, `or₂` (`Axioms.OrInst₁`, `OrInst₂`)     | `𝓢 ⊢ φ 🡒 φ ⋎ ψ`, `𝓢 ⊢ ψ 🡒 φ ⋎ ψ`      |
| `HasAxiomOrElim 𝓢`  | `or₃` (`Axioms.OrElim`)                        | `𝓢 ⊢ (φ 🡒 χ) 🡒 (ψ 🡒 χ) 🡒 (φ ⋎ ψ 🡒 χ)` |

### Contexts and Sequent Rule Correspondence

Although `Foundation/Vorspiel/Multiset.lean` and `Multiset.adjunctiveSet` (`Foundation/Vorspiel/AdjunctiveSet.lean`) exist, `Minimal.lean` represents contexts using lists and sets rather than multisets:

- `FiniteContext F 𝓢` (`Γ ⊢[𝓢] φ` := `𝓢 ⊢ ⋀Γ 🡒 φ`, with `Γ : List F`)
- `Context F 𝓢` (`Γ *⊢[𝓢] φ` := `∃ Δ : List F, (∀ ψ ∈ Δ, ψ ∈ Γ) ∧ Δ ⊢[𝓢] φ`, with `Γ : Set F`)

Both `FiniteContext` and `Context` carry instances of `Entailment.Minimal`, `Axiomatized`, and `Deduction` (`FiniteContext` also has `StrongCut`), so every sequent rule in $\mathbf{MPC}$ corresponds to a derived rule in `Minimal.lean`:

| Sequent Rule                 | `FiniteContext` / `Context` Correspondence                                                                                                                | Hilbert-Level Correspondence                                                             |
| :--------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------- |
| $(\mathrm{id})$              | `FiniteContext.id`, `FiniteContext.by_axm`, `FiniteContext.by_axm₀`, `Context.by_axm`                                                                     | `C_id` (`𝓢 ⊢ φ 🡒 φ`)                                                                     |
| $(\mathrm{cut})$             | `StrongCut (FiniteContext F 𝓢) (FiniteContext F 𝓢)` (`StrongCut.cut`); single-formula cut via `FiniteContext.deduct` + `FiniteContext.mdp'` + `weakening` | `C_trans` (`𝓢 ⊢ φ 🡒 ψ → 𝓢 ⊢ ψ 🡒 χ → 𝓢 ⊢ φ 🡒 χ`); generalized form `cut` (`Minimal.lean`) |
| $(\mathrm{weak}_L)$          | `FiniteContext.weakening` (`List.Subset`), `Context.weakening` (`Set.Subset`), `Axiomatized.to_adjoin`                                                    | `C_of_conseq` / `dhyp`, `left_K_intro_right`                                             |
| $(\mathrm{contr}_L)$         | Implicit in `FiniteContext.weakening` (`(A :: A :: Δ) ⊆ (A :: Δ)`) and `Context` (`Set`)                                                                  | `C_of_CC` (`𝓢 ⊢ φ 🡒 φ 🡒 ψ → 𝓢 ⊢ φ 🡒 ψ`)                                                  |
| $(\mathrm{tt}_L)^*$          | Derivable via `FiniteContext.weakening` / `Context.weakening`                                                                                             | `left_K_intro_right`                                                                     |
| $(\mathrm{tt}_R)$            | `Entailment.HasAxiomVerum` instances on `FiniteContext` and `Context.minimal`                                                                             | `HasAxiomVerum.verum`, `CV` (`𝓢 ⊢ φ 🡒 ⊤`)                                                |
| $(\land_{L1}), (\land_{L2})$ | `K_left` / `K_right` on `by_axm₀` + `deduct` + `mdp` + `weakening`                                                                                        | `HasAxiomAndElim.and₁`, `and₂`, `left_K_intro_left`, `left_K_intro_right`                |
| $(\land_R)$                  | `K_intro` (via `Entailment.Minimal` instance on `FiniteContext`/`Context`)                                                                                | `HasAxiomAndInst.and₃`, `K_intro`, `CK_of_C_of_C`                                        |
| $(\lor_L)$                   | `FiniteContext.deduct` / `Context.deduct` + `left_A_intro` + `deductInv` (or `of_C_of_C_of_A` / `A_cases`)                                                | `HasAxiomOrElim.or₃`, `left_A_intro`, `of_C_of_C_of_A`                                   |
| $(\lor_{R1}), (\lor_{R2})$   | `A_intro_left`, `A_intro_right` (via `Entailment.Minimal` instance on `FiniteContext`/`Context`)                                                          | `HasAxiomOrInst.or₁`, `or₂`, `A_intro_left`, `A_intro_right`                             |
| $(\Rightarrow_L)$            | `deduct` + `weakening` + `by_axm₀` + `mdp` twice                                                                                                          | `inner_mdp` (`𝓢 ⊢ φ ⋏ (φ 🡒 ψ) 🡒 ψ`)                                                      |
| $(\Rightarrow_R)$            | `FiniteContext.deduct`, `Context.deduct` (`Deduction.ofInsert`)                                                                                           | — (Deduction Theorem into Hilbert implication)                                           |

### Fundamental Laws in Lean (`Foundation/Propositional/Entailment/Minimal.lean`)

| Law                                                                                             | Lean Identifier                 | Type                                |
| :---------------------------------------------------------------------------------------------- | :------------------------------ | :---------------------------------- |
| $A \Rightarrow (B \Rightarrow A)$                                                               | `HasAxiomImplyK.implyK`         | `𝓢 ⊢ φ 🡒 ψ 🡒 φ`                     |
| $(A \Rightarrow B \Rightarrow C) \Rightarrow ((A \Rightarrow B) \Rightarrow (A \Rightarrow C))$ | `HasAxiomImplyS.implyS`         | `𝓢 ⊢ (φ 🡒 ψ 🡒 χ) 🡒 (φ 🡒 ψ) 🡒 φ 🡒 χ` |
| $(A \Rightarrow B) \Rightarrow (\neg B \Rightarrow \neg A)$                                     | `CCCNN`                         | `𝓢 ⊢ (φ 🡒 ψ) 🡒 (∼ψ 🡒 ∼φ)`           |
| $A \Rightarrow \neg\neg A$                                                                      | `dni`                           | `𝓢 ⊢ φ 🡒 ∼∼φ`                       |
| $\neg\neg\neg A \Leftrightarrow \neg A$                                                         | `tneIff` (from `tne` and `dni`) | `𝓢 ⊢ ∼∼∼φ 🡘 ∼φ`                     |
