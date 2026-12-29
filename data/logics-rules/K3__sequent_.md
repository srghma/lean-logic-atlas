# Sequent Calculus for Strong Kleene Logic ($\mathbf{K}_3$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable, complete propositional logic; cannot express arithmetic).

_A three-sided sequent calculus for $\mathbf{K}*3$ [Multlog2024, Section 3]: a sequent is a triple $\Gamma*{\mathbf{f}} \mid \Gamma_{\mathbf{u}} \mid \Gamma_{\mathbf{t}}$ of formulas, one component per truth value — here a single list of _signed formulas_ $[s : A]$. A valuation satisfies a sequent when some signed formula $(s, A)$ in it has $A$ evaluating to $s$. Each connective has one rule per sign; every logical rule is sound and invertible, valuation by valuation. Formalized as `Kleene.Derivation` in `Manyvalued/Logics/Kleene/SequentCalculus/Basic.lean`._

## Sequents and Signed Formulas

$$[s : A] \;:\text{a signed formula}, \quad s \in \{\mathbf{f}, \mathbf{u}, \mathbf{t}\} \qquad\qquad \Gamma ::= \text{a (finite) list of signed formulas}$$

$$v \vDash \Gamma \;:\Longleftrightarrow\; \exists\, [s : A] \in \Gamma.\; v(A) = s \qquad\qquad \vdash \Gamma \;:\Longleftrightarrow\; \forall v.\; v \vDash \Gamma$$

_Sequents are written with the active signed formula last, as $\Gamma, [s : A]$; since exchange is a rule, order is immaterial to satisfaction._

## Identity, Cut, and Structural Rules

$$\dfrac{}{[\mathbf{t} : A], [\mathbf{u} : A], [\mathbf{f} : A]} \; (\mathrm{ax}) \qquad\qquad \dfrac{\Gamma, [s : A], [s : A]}{\Gamma, [s : A]} \; (\mathrm{contr}_{v}) \qquad\qquad \dfrac{\Gamma}{\Gamma, [s : A]} \; (\mathrm{weak}_{v})$$

$$\dfrac{\Gamma, [s : A], [s' : B]}{\Gamma, [s' : B], [s : A]} \; (\mathrm{exch}) \qquad\qquad \dfrac{\Gamma, [s : A] \quad \Delta, [s' : A]}{\Gamma, \Delta} \; (\mathrm{cut}_{ss'}), \; s \neq s'$$

_The axiom introduces a formula under **all three** signs; cut is only allowed on a formula under two **distinct** signs._

## Connective Rules

Negation (one rule per sign):

$$\dfrac{\Gamma, [\mathbf{t} : A]}{\Gamma, [\mathbf{f} : \neg A]} \; (\neg_{\mathbf{f}}) \qquad\qquad \dfrac{\Gamma, [\mathbf{u} : A]}{\Gamma, [\mathbf{u} : \neg A]} \; (\neg_{\mathbf{u}}) \qquad\qquad \dfrac{\Gamma, [\mathbf{f} : A]}{\Gamma, [\mathbf{t} : \neg A]} \; (\neg_{\mathbf{t}})$$

Conjunction:

$$\dfrac{\Gamma, [\mathbf{f} : A], [\mathbf{f} : B]}{\Gamma, [\mathbf{f} : A \land B]} \; (\land_{\mathbf{f}}) \qquad\qquad \dfrac{\Gamma, [\mathbf{t} : A] \quad \Gamma, [\mathbf{t} : B]}{\Gamma, [\mathbf{t} : A \land B]} \; (\land_{\mathbf{t}})$$

$$\dfrac{\Gamma, [\mathbf{u} : B], [\mathbf{t} : B] \quad \Gamma, [\mathbf{u} : A], [\mathbf{u} : B] \quad \Gamma, [\mathbf{u} : A], [\mathbf{t} : A]}{\Gamma, [\mathbf{u} : A \land B]} \; (\land_{\mathbf{u}})$$

Disjunction:

$$\dfrac{\Gamma, [\mathbf{f} : A] \quad \Gamma, [\mathbf{f} : B]}{\Gamma, [\mathbf{f} : A \lor B]} \; (\lor_{\mathbf{f}}) \qquad\qquad \dfrac{\Gamma, [\mathbf{t} : A], [\mathbf{t} : B]}{\Gamma, [\mathbf{t} : A \lor B]} \; (\lor_{\mathbf{t}})$$

$$\dfrac{\Gamma, [\mathbf{f} : B], [\mathbf{u} : B] \quad \Gamma, [\mathbf{u} : A], [\mathbf{u} : B] \quad \Gamma, [\mathbf{f} : A], [\mathbf{u} : A]}{\Gamma, [\mathbf{u} : A \lor B]} \; (\lor_{\mathbf{u}})$$

Implication:

$$\dfrac{\Gamma, [\mathbf{f} : B] \quad \Gamma, [\mathbf{t} : A]}{\Gamma, [\mathbf{f} : A \to B]} \; (\to_{\mathbf{f}}) \qquad\qquad \dfrac{\Gamma, [\mathbf{f} : A], [\mathbf{t} : B]}{\Gamma, [\mathbf{t} : A \to B]} \; (\to_{\mathbf{t}})$$

$$\dfrac{\Gamma, [\mathbf{f} : B], [\mathbf{u} : B] \quad \Gamma, [\mathbf{u} : A], [\mathbf{u} : B] \quad \Gamma, [\mathbf{u} : A], [\mathbf{t} : A]}{\Gamma, [\mathbf{u} : A \to B]} \; (\to_{\mathbf{u}})$$

## Key Facts (Soundness, Completeness, Cut Elimination)

$$ \begin{aligned}
&\textbf{Soundness:} && \vdash \Gamma \text{ derivable} \;\Longrightarrow\; \vdash \Gamma \text{ valid} \\
&\textbf{Completeness:} && \vdash \Gamma \text{ valid} \;\Longrightarrow\; \vdash \Gamma \text{ has a cut-free derivation} \; (\text{[Multlog2024], Theorem 12}) \\.
&\textbf{Cut elimination:} && \text{cut-free derivations are closed under permutation and subset of sequents} \\
&\textbf{Decidability:} && \text{validity and derivability of a sequent are decidable} \\
&\textbf{Compactness:} && \Gamma \vDash A \text{ iff some finite } \Delta \subseteq \Gamma \text{ has } \Delta \vDash A
\end{aligned}$$

_Entailment is captured by the sequent $[\mathbf{f}, \mathbf{u} : \Delta], [\mathbf{t} : A]$: $\Delta \vDash A$ iff that sequent is valid, equivalently derivable._
$$
