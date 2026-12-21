# Second-Order Logic (pre-855) ($\mathbf{SOL}$)

> **Gödel Incompleteness Status ($\textbf{Can prove Gödel 1 and Gödel 2}$):** as a logic, $\mathbf{SOL}$ under _full (standard) semantics_ characterizes $(\mathbb{N}, 0, S, +, \times)$ categorically via the second-order Peano axioms, so no sound, recursively enumerable proof system can be complete (**Gödel 1**), and any sound RE extension interpreting $\mathbf{PA}$ / $\mathbf{Z}_2$ cannot prove its own consistency (**Gödel 2**). This pre-855 snapshot formalizes the **syntax, a one-sided sequent calculus ($\mathbf{LK}^2$), and a set-theoretic semantics**; it does not yet include the arithmetic theories that would instantiate Gödel 1/2 inside the system.

_The Foundation **pre-855** snapshot of second-order logic: monadic second-order formula syntax with bound/free predicate variables, a one-sided classical sequent calculus, and a set-theoretic semantics with a domain of sets. Formally in `Foundation-pre-855/Foundation/SecondOrder/` (`Syntax/Formula.lean`, `Syntax/Rew.lean`, `Derivation.lean`, `Semantics.lean`)._

_Extends $\mathbf{FOL}$ with monadic predicate variables $X$ applied to single terms and second-order quantifiers $\forall^1, \exists^1$. Sequents are one-sided lists of propositions (multisets up to weakening); negation is De Morgan and involutive._

## Formulas and Abbreviations

_Semiformulae are indexed by bound first-order variables $n$ and bound second-order variables $N$:_

$$
\begin{aligned}
A, B ::= &\; R\,(\vec{t}) \mid {\sim} R\,(\vec{t}) && (\text{relation symbols, positive/negative}) \\
&\mid t \in\# X \mid t \notin\# X && (X : \text{bound predicate variable, monadic}) \\
&\mid t \in\& X \mid t \notin\& X && (X : \text{free predicate variable}) \\
&\mid \top \mid \bot \mid A \land B \mid A \lor B \\
&\mid \forall^0 A \mid \exists^0 A && (\text{first-order quantifiers}) \\
&\mid \forall^1 A \mid \exists^1 A && (\text{second-order quantifiers})
\end{aligned}
$$

$$
\sim A \text{ by De Morgan (involutive)}, \qquad A \Rightarrow B := {\sim} A \lor B
$$

$$\mathrm{Formula}\ L\ \Xi\ \xi := \mathrm{Semiformula}\ L\ \Xi\ \xi\ 0\ 0, \qquad \mathrm{Sentence}\ L := \mathrm{Semiformula}\ L\ \mathrm{Empty}\ \mathrm{Empty}\ 0\ 0$$

## Identity, Cut, and Structural Rules ($\mathbf{LK}^2$, one-sided)

$$
\dfrac{}{\vdash A, {\sim} A} \quad (\mathrm{identity})
\qquad
\dfrac{A, \Gamma \vdash \qquad {\sim} A, \Gamma \vdash}{\Gamma \vdash} \quad (\mathrm{cut})
$$

$$
\dfrac{\Gamma \vdash}{\Delta \vdash} \quad (\mathrm{wk},\ \Gamma \subseteq \Delta)
\qquad
\dfrac{}{\vdash \top} \quad (\mathrm{verum})
$$

## Connective and Quantifier Rules ($\mathbf{LK}^2$)

$$
\dfrac{A, \Gamma \vdash \qquad B, \Gamma \vdash}{A \land B, \Gamma \vdash} \quad (\land)
\qquad
\dfrac{A, B, \Gamma \vdash}{A \lor B, \Gamma \vdash} \quad (\lor)
$$

$$
\dfrac{A^{\mathrm{free}_0}, \ \mathrm{shift}_0(\Gamma) \vdash}{\forall^0 A, \Gamma \vdash} \quad (\forall^0)
\qquad
\dfrac{A[t], \Gamma \vdash}{\exists^0 A, \Gamma \vdash} \quad (\exists^0)
$$

$$
\dfrac{A^{\mathrm{free}_1}, \ \mathrm{shift}_1(\Gamma) \vdash}{\forall^1 A, \Gamma \vdash} \quad (\forall^1)
\qquad
\dfrac{A[\!\![X]\!\!], \Gamma \vdash}{\exists^1 A, \Gamma \vdash} \quad (\exists^1)
$$

_$\mathrm{shift}_0 / \mathrm{shift}_1$ and the free/substitution operations are the bound-variable rewriting of `Syntax/Rew.lean` (retrusion of `Fin` indices)._

## Semantics

_A set-theoretic structure extends a first-order structure by a domain of sets:_

$$
\mathrm{Struc}_2(L) \;=\; \mathrm{FirstOrder.Struc}\ L \text{ extended with } \mathrm{sets} : \mathrm{Set}(\mathrm{Set}\ \mathrm{Dom})
$$

_predicate variables $X$ range over the sets in $\mathrm{sets}$ (full semantics when $\mathrm{sets}$ is the full powerset)._

## Additional Laws

$$
\begin{aligned}
\sim\sim A & = A && (\text{double negation; De Morgan involutivity}) \\
\sim(A \land B) & = {\sim}A \lor {\sim}B, \qquad \sim(\forall^0 A) = \exists^0 {\sim}A, \qquad \sim(\forall^1 A) = \exists^1 {\sim}A && (\text{De Morgan dualities})
\end{aligned}
$$

_Note: this snapshot's predicate variables are **monadic** ($t \in\# X$ applies $X$ to a single term); the post-855 Foundation development (`Foundation/SecondOrder/`) generalizes to the full relational second-order LK with $n$-ary predicate variables and Tarski semantics._
