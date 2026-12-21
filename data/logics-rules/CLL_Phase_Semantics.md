# Phase Semantics for Classical Linear Logic ($\mathbf{CLL}$)

> **Gödel Incompleteness Status:** Not applicable (semantics for linear logic; not an arithmetic theory).

_Phase semantics is a denotational semantics for classical linear logic [Girard1987, Girard1995]: propositions are interpreted as **facts** — subsets of a commutative monoid closed under biorthogonal closure — formalised in cslib (`Cslib.Logic.CLL.PhaseSpace`). Soundness and completeness theorems are TODO._

## Phase Spaces

A **phase space** is a commutative monoid $(M, \cdot, 1)$ equipped with a distinguished subset $\bot \subseteq M$ (`class PhaseSpace`):

$$X \multimap Y := \{m \mid \forall x \in X.\, m \cdot x \in Y\}, \qquad X^\perp := X \multimap \bot$$

The **biorthogonal closure** $X \mapsto X^{\perp\perp}$ is a closure operator: extensive ($X \subseteq X^{\perp\perp}$), monotone, idempotent ($X^{\perp\perp\perp} = X^\perp$). A **fact** is a set equal to its biorthogonal closure: $\mathrm{isFact}\;X \iff X = X^{\perp\perp}$ (`Fact` type). Facts are closed under arbitrary intersections, and $X^{\perp\perp}$ is the smallest fact containing $X$ (`biorth_least_fact`).

## Operations on Facts

With $X \cdot Y$ the pointwise product and $I$ the idempotents belonging to $1$:

$$X^\perp \quad\text{(linear negation of a fact; cslib postfix \texttt{ᗮ})} \qquad X \otimes Y := (X \cdot Y)^{\perp\perp} \quad\text{(tensor)}$$

$$X \mathbin{\parr} Y := (X^\perp \cdot Y^\perp)^\perp \quad\text{(par)} \qquad X \multimap Y := (X \cdot Y^\perp)^\perp = \{m \mid \forall x \in X.\, m\cdot x \in Y\}$$

$$X \mathbin{\&} Y := X \cap Y \quad\text{(with)} \qquad X \oplus Y := (X \cup Y)^{\perp\perp} \quad\text{(oplus)}$$

$$!X := ((X \cap I)^\perp)^\perp \quad\text{(of course)} \qquad {?}X := (X^\perp \cap I)^\perp \quad\text{(why not)}$$

Constants: $1 := \bot^\perp$, $0 := \top^\perp$, $\bot := \{1\}^\perp$, $\top := M$.

## Key Laws

$$(X^\perp)^\perp = X, \qquad (\bot)^\perp = 1, \qquad (1)^\perp = \bot, \qquad (\top)^\perp = 0, \qquad (0)^\perp = \top$$

$$1 \otimes X = X, \qquad \bot \mathbin{\parr} X = X, \qquad \top \mathbin{\&} X = X, \qquad 0 \oplus X = X$$

$$(X \otimes Y)^\perp = X^\perp \mathbin{\parr} Y^\perp, \qquad (X \oplus Y)^\perp = X^\perp \mathbin{\&} Y^\perp \quad\text{(De Morgan)}$$

$$X \otimes (Y \oplus Z) = (X \otimes Y) \oplus (X \otimes Z), \qquad X \mathbin{\parr} (Y \mathbin{\&} Z) = (X \mathbin{\parr} Y) \mathbin{\&} (X \mathbin{\parr} Z)$$

A fact $X$ is **valid** (`IsValid`) when $1 \in X$; $X \mathbin{\&} Y$ is valid iff both $X$ and $Y$ are.

## Interpretation of Propositions

Given a valuation $v$ of atoms to facts, $\llbracket P \rrbracket_v$ (`interpProp`) maps: $\mathrm{atom}\;a \mapsto v(a)$, $\mathrm{atomDual}\;a \mapsto (v(a))^\perp$, $1 \mapsto 1$, $0 \mapsto 0$, $\top \mapsto \top$, $\bot \mapsto \bot$, and each connective to its fact operation ($\otimes$, $\parr$, $\&$, $\oplus$, $!$, ${?}$).
