# Church's Implicational Relevance Logic ($\mathbf{R^\to}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable propositional relevance logic; cannot express arithmetic).

_The implicational fragment of relevance logic in the form introduced by Alonzo Church, *The weak theory of implication* (1951). Church's "use" criterion: a formula may only be listed among the premises of a deduction if it is actually used — weakening is forbidden, contraction is kept. Formalized as `Relevance.Formula` / `Relevance.Thm` in `RequestProject/Relevance/Church.lean`._

## Formulas and Abbreviations

$$A, B ::= X \mid A \to B$$

## Identity, Cut, and Structural Rules

Church's Hilbert-style system has **modus ponens** as its only rule and four axiom schemes:

$$ \begin{aligned}
I: &\quad A \to A && (\text{identity}) \\
B: &\quad (A \to B) \to ((C \to A) \to (C \to B)) && (\text{prefixing}) \\
C: &\quad (A \to (B \to C)) \to (B \to (A \to C)) && (\text{permutation}) \\
W: &\quad (A \to (A \to B)) \to (A \to B) && (\text{contraction})
\end{aligned}$$

$$\dfrac{\vdash A \to B \quad \vdash A}{\vdash B} \quad (\text{modus ponens})$$

_The weakening axiom $K: A \to (B \to A)$ of intuitionistic/classical logic is deliberately absent._

## Deductions from Hypotheses

Church's notion of deduction tracks hypotheses as a multiset; every hypothesis (with its multiplicity) must be used:

$$\dfrac{}{A \vdash A} \quad (\text{hyp})
\qquad
\dfrac{\vdash A}{\vdash A} \quad (\text{thm})
\qquad
\dfrac{\Gamma \vdash A \to B \quad \Gamma' \vdash A}{\Gamma, \Gamma' \vdash B} \quad (\text{mp})
\qquad
\dfrac{A, A, \Gamma \vdash B}{A, \Gamma \vdash B} \quad (\text{contr})$$

## Additional Laws (Derived Theorems)

$$\begin{aligned}
&\text{prefixing as a rule}, \quad \text{permutation as a rule}, \quad \text{suffixing: } (A \to B) \to ((B \to C) \to (A \to C)) \\
&\text{transitivity as a rule}, \quad \text{assertion: } A \to ((A \to B) \to B) \\
&K: A \to (B \to A) \text{ is \textbf{not} a theorem (proved via the Sugihara matrix).}
\end{aligned}$$
$$
