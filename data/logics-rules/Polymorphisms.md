# Polymorphisms (Relational Polymorphisms & CSP Algebras)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a universal-algebra / CSP framework; preservation is decidable for finite structures, no arithmetic).

_An operation *preserves* a relation when its coordinatewise application to tuples in that relation again belongs to the relation. Relations are ordinary sets of functions, so the coordinate and operation index types need not be finite. Empty index types include nullary relations and operations. For finite nonempty index types this is Chen, Definition 3.10; allowing arbitrary index types also includes infinitary and nullary operations and relations._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{relation } R &::= \text{a set of tuples (functions from an index type to a domain)} \\
f \text{ preserves } R &\;\Longleftrightarrow\; f(R^\alpha) \subseteq R \qquad (\texttt{IsPolymorphism}, \text{ coordinatewise application})
\end{aligned}
$$

## Identity, Cut, and Structural Rules

Preservation passes to the elementary relational constructions underlying primitive-positive definitions:

$$ \dfrac{f \text{ preserves } R_1 \qquad f \text{ preserves } R_2}{f \text{ preserves } R_1 \cap R_2} \quad (\texttt{iInter})
\qquad
\dfrac{f \text{ preserves } R}{f \text{ preserves } R \text{ after variable substitution}} \quad (\texttt{substitute})
\qquad
\dfrac{f \text{ preserves } R}{f \text{ preserves } R \text{ after existential projection}} \quad (\texttt{project})
$$

## Connective Rules

No logical connectives — this is the preservation interface between operations and relations (CSP polymorphisms).

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{preservation of conjunctions, variable substitutions, and existential projections}
&& (\texttt{iInter}, \texttt{substitute}, \texttt{project}) \\
&\text{these are the elementary preservation rules underlying primitive-positive definitions}
&& (\text{pp-definability direction})
\end{aligned}$$

_The companion development formalizes symmetric polymorphisms for basic LP / width-1 CSPs, symmetric algebras, symmetric absorption, and subdirect products (universal algebra)._
$$
