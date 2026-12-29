# Natural Deduction for Strong Kleene Logic ($\mathbf{K}_3$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable, complete propositional logic; cannot express arithmetic).

_A natural deduction system for $\mathbf{K}_3$ [Multlog2024, Section 5], in sequent style: a judgement $\Gamma \vdash \Delta$ has a context $\Gamma$ of finite sets of *signed assumptions* (signed $\mathbf{f}$ or $\mathbf{u}$) and a set $\Delta$ of unsigned conclusions. A valuation satisfies the judgement when it gives some assumption $(s, A) \in \Gamma$ the value $s$, or makes some formula in $\Delta$ true. So an assumption $[\mathbf{f} : A]$ stands for the hypothesis that $A$ is **not false**, and a formula under both signs $[\mathbf{f} : A], [\mathbf{u} : A]$ for the hypothesis that it **is true**. Each connective has an introduction rule for $\mathbf{t}$ and two elimination rules, for $\mathbf{f}$ and $\mathbf{u}$, each with a *major premise* concluding the eliminated formula from an assumption of it under the other undesignated sign. Formalized as `Kleene.NaturalDeduction.Derivation` in `Manyvalued/Logics/Kleene/NaturalDeduction/Basic.lean`._

## Judgements

$$\Gamma ::= \text{a finite set of signed formulas } [s : A] \qquad\qquad \Delta ::= \text{a finite set of formulas} \qquad\qquad \Gamma \vdash \Delta$$

$$v \vDash \Gamma \vdash \Delta \;:\Longleftrightarrow\; \big(\exists\, [s : A] \in \Gamma.\; v(A) = s\big) \;\lor\; \big(\exists\, B \in \Delta.\; v(B) = \mathbf{t}\big)$$

_Equivalently: every valuation that refutes all assumptions (gives each $[s : A]$ a value $\neq s$) makes some conclusion true. There is no weakening rule; weakening of assumptions and conclusions is a derived rule (`Derivation.weaken`). Contexts may contain $\mathbf{t}$-signed formulas, but no rule uses them._

## Identity Rule

$$\dfrac{[\mathbf{f} : A] \in \Gamma \quad [\mathbf{u} : A] \in \Gamma \quad A \in \Delta}{\Gamma \vdash \Delta} \; (\mathrm{ass})$$

_A formula assumed under **both** undesignated signs may be concluded._

## Connective Rules

Introduction rules (for the value $\mathbf{t}$):

$$\dfrac{\Gamma, [\mathbf{f} : A] \vdash \Delta}{\Gamma \vdash \Delta, \neg A} \; (\neg i_{\mathbf{t}}) \qquad\qquad \dfrac{\Gamma, [\mathbf{f} : A] \vdash \Delta, B}{\Gamma \vdash \Delta, A \to B} \; (\to i_{\mathbf{t}})$$

$$\dfrac{\Gamma \vdash \Delta, A \quad \Gamma \vdash \Delta, B}{\Gamma \vdash \Delta, A \land B} \; (\land i_{\mathbf{t}}) \qquad\qquad \dfrac{\Gamma \vdash \Delta, A, B}{\Gamma \vdash \Delta, A \lor B} \; (\lor i_{\mathbf{t}})$$

Elimination rules (for the values $\mathbf{f}$ and $\mathbf{u}$; the first premise is the _major premise_):

$$\dfrac{\Gamma, [\mathbf{u} : \neg A] \vdash \Delta, \neg A \quad \Gamma \vdash \Delta, A}{\Gamma \vdash \Delta} \; (\neg e_{\mathbf{f}}) \qquad\qquad \dfrac{\Gamma, [\mathbf{f} : \neg A] \vdash \Delta, \neg A \quad \Gamma, [\mathbf{u} : A] \vdash \Delta}{\Gamma \vdash \Delta} \; (\neg e_{\mathbf{u}})$$

$$\dfrac{\Gamma, [\mathbf{u} : A \land B] \vdash \Delta, A \land B \quad \Gamma, [\mathbf{f} : A], [\mathbf{f} : B] \vdash \Delta}{\Gamma \vdash \Delta} \; (\land e_{\mathbf{f}})$$

$$\dfrac{\Gamma, [\mathbf{f} : A \land B] \vdash \Delta, A \land B \quad \Gamma, [\mathbf{u} : B] \vdash \Delta, B \quad \Gamma, [\mathbf{u} : A], [\mathbf{u} : B] \vdash \Delta \quad \Gamma, [\mathbf{u} : A] \vdash \Delta, A}{\Gamma \vdash \Delta} \; (\land e_{\mathbf{u}})$$

$$\dfrac{\Gamma, [\mathbf{u} : A \lor B] \vdash \Delta, A \lor B \quad \Gamma, [\mathbf{f} : B] \vdash \Delta \quad \Gamma, [\mathbf{f} : A] \vdash \Delta}{\Gamma \vdash \Delta} \; (\lor e_{\mathbf{f}})$$

$$\dfrac{\Gamma, [\mathbf{f} : A \lor B] \vdash \Delta, A \lor B \quad \Gamma, [\mathbf{f} : B], [\mathbf{u} : B] \vdash \Delta \quad \Gamma, [\mathbf{u} : A], [\mathbf{u} : B] \vdash \Delta \quad \Gamma, [\mathbf{f} : A], [\mathbf{u} : A] \vdash \Delta}{\Gamma \vdash \Delta} \; (\lor e_{\mathbf{u}})$$

$$\dfrac{\Gamma, [\mathbf{u} : A \to B] \vdash \Delta, A \to B \quad \Gamma, [\mathbf{f} : B] \vdash \Delta \quad \Gamma \vdash \Delta, A}{\Gamma \vdash \Delta} \; (\to e_{\mathbf{f}})$$

$$\dfrac{\Gamma, [\mathbf{f} : A \to B] \vdash \Delta, A \to B \quad \Gamma, [\mathbf{f} : B], [\mathbf{u} : B] \vdash \Delta \quad \Gamma, [\mathbf{u} : A], [\mathbf{u} : B] \vdash \Delta \quad \Gamma, [\mathbf{u} : A] \vdash \Delta, A}{\Gamma \vdash \Delta} \; (\to e_{\mathbf{u}})$$

## Key Facts (Soundness and Completeness)

$$ \begin{aligned}
&\textbf{Soundness:} && \Gamma \vdash \Delta \text{ derivable} \;\Longrightarrow\; \Gamma \vdash \Delta \text{ valid} \\
&\textbf{Completeness:} && \Gamma \vdash \Delta \text{ valid, with all assumptions signed } \mathbf{f} \text{ or } \mathbf{u} \;\Longrightarrow\; \Gamma \vdash \Delta \text{ derivable}
\end{aligned}$$

_A judgement is valid iff its finite set of signed formulas (assumptions, plus the conclusions signed $\mathbf{t}$) is valid; every cut-free derivable sequent yields an ND-derivable judgement, with the $\mathbf{f}$- and $\mathbf{u}$-signed formulas as assumptions and the $\mathbf{t}$-signed formulas as conclusions._
$$
