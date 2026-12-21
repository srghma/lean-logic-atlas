# Inference Systems Framework ($\mathbf{InferenceSystem}$)

> **Gödel Incompleteness Status:** Not applicable (generic framework for inference systems; not an arithmetic theory).

_A generic framework for **inference systems** — systems for deriving conclusions from premises — in the style of programming-language theory, formalised in cslib (`Cslib.Logic.InferenceSystem`). Intended broadly: in logic applications it captures both **satisfiability** and **proof systems** as instances, with judgements as the derived values._

## The Class

```lean
class InferenceSystem (S : Type*) (α : Type*) where
  derivation (a : α) : Sort v
```

`S` is a **tag** for the inference system and `α` the type of conclusions (e.g. sequents, judgements $\mathit{Modal}[m, w \vDash \varphi]$). A derivation `S⇓a` is a witness that `a` is derivable; its meaning is type-dependent.

## Notation and Defaults

$$S\Downarrow a \quad\text{(derivation of } a \text{ in system } S\text{)} \qquad \Downarrow a \quad\text{(default system)}$$

- `InferenceSystem.Default`: the default tag; `HasInferenceSystem α := InferenceSystem Default α` gives types a canonical system.
- `DerivableIn S a := Nonempty (S⇓a)`; `Derivable a` for the default system — derivability as a proposition, with coercions between derivations and derivability (both directions, the latter noncomputable via `Classical.choice`).
- `rwConclusion`: rewrite the conclusion of a derivation along an equality of conclusions.

## Purpose

The same interface serves proof systems (e.g. CLL `Proof`, MLL `MLL.Proof`) and semantic judgements (e.g. `Satisfies` over Kripke models, HML satisfaction), letting one development treat derivability uniformly.
