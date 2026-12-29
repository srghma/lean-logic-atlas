# Semantics of Strong Kleene Logic ($\mathbf{K}_3$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (decidable, complete propositional logic; cannot express arithmetic).

_Semantics of Kleene's strong three-valued logic [Kleene1952]: formulas are evaluated in the three-element truth algebra $\{\mathbf{f}, \mathbf{u}, \mathbf{t}\}$ with truth order $\mathbf{f} < \mathbf{u} < \mathbf{t}$; negation is complement, conjunction is meet, disjunction is join, and $A \to B$ has value $a^c \sqcup b$. Formalized as `Kleene.Formula` / `Kleene.Valuation.eval` in `Manyvalued/Logics/Kleene/Semantics.lean`, over the truth algebra `Kleene.Value` in `Cslib/Logics/Kleene/Basic.lean`._

## Truth Values

The truth values $\mathbf{f}$ (false), $\mathbf{u}$ (unknown), $\mathbf{t}$ (true) form a bounded linear order (the _truth order_), with meet $\sqcap$ and join $\sqcup$:

$$\mathbf{f} < \mathbf{u} < \mathbf{t}, \qquad \bot = \mathbf{f}, \quad \top = \mathbf{t}, \qquad a \land b = a \sqcap b = \min(a, b), \quad a \lor b = a \sqcup b = \max(a, b)$$

The _complement_ $a^c$ swaps $\mathbf{t}$ and $\mathbf{f}$ and fixes $\mathbf{u}$, and satisfies the De Morgan laws:

$$\mathbf{f}^c = \mathbf{t}, \qquad \mathbf{u}^c = \mathbf{u}, \qquad \mathbf{t}^c = \mathbf{f}, \qquad (a \sqcap b)^c = a^c \sqcup b^c, \quad (a \sqcup b)^c = a^c \sqcap b^c$$

The _information order_ $a \sqsubseteq b \;:\Longleftrightarrow\; a = \mathbf{u} \lor a = b$ is a partial order in which $\mathbf{u}$ lies below both (incomparable) definite values; every operation is monotone in it, and $\sqcap$, $\sqcup$, ${}^c$ are the greatest monotone extensions of Boolean $\&$, $\mid$, $!$.

## Formulas and Abbreviations

$$A, B ::= X \mid \neg A \mid A \land B \mid A \lor B \mid A \to B$$

A _valuation_ $v$ assigns a truth value to each atom, $v : \mathrm{Atom} \to \{\mathbf{f}, \mathbf{u}, \mathbf{t}\}$, and evaluation is compositional:

$$v(\neg A) = v(A)^c, \qquad v(A \land B) = v(A) \sqcap v(B), \qquad v(A \lor B) = v(A) \sqcup v(B), \qquad v(A \to B) = v(A)^c \sqcup v(B)$$

## Truth Tables

Negation and implication (from $a \to b = a^c \sqcup b$):

$$ \begin{aligned}
\neg \mathbf{f} &= \mathbf{t} & \neg \mathbf{u} &= \mathbf{u} & \neg \mathbf{t} &= \mathbf{f} \\
\mathbf{f} \to b &= \mathbf{t} & & & \\
\mathbf{u} \to \mathbf{f} &= \mathbf{u} & \mathbf{u} \to \mathbf{u} &= \mathbf{u} & \mathbf{u} \to \mathbf{t} &= \mathbf{t} \\
\mathbf{t} \to \mathbf{f} &= \mathbf{f} & \mathbf{t} \to \mathbf{u} &= \mathbf{u} & \mathbf{t} \to \mathbf{t} &= \mathbf{t}
\end{aligned}$$

Conjunction and disjunction are the min and max in the truth order $\mathbf{f} < \mathbf{u} < \mathbf{t}$: e.g. $\mathbf{u} \land \mathbf{t} = \mathbf{u}$, $\mathbf{u} \lor \mathbf{f} = \mathbf{u}$, $\mathbf{f} \land b = \mathbf{f}$, $\mathbf{t} \lor b = \mathbf{t}$.

## Satisfaction, Tautology, and Entailment

A valuation *satisfies* a formula when it evaluates to $\mathbf{t}$; *entailment* is preservation of satisfaction:

$$v \vDash A \;:\Longleftrightarrow\; v(A) = \mathbf{t} \qquad\qquad \Gamma \vDash A \;:\Longleftrightarrow\; \forall v.\; \big(\forall B \in \Gamma.\; v \vDash B\big) \Rightarrow v \vDash A$$

$$A \equiv B \;:\Longleftrightarrow\; \{A\} \vDash B \;\text{and}\; \{B\} \vDash A \qquad (\text{e.g. } A \to B \equiv \neg A \lor B)$$

**$\mathbf{K}_3$ has no tautologies**: there is no formula $A$ with $v(A) = \mathbf{t}$ for all valuations $v$ — the valuation assigning $\mathbf{u}$ to every atom gives every formula the value $\mathbf{u}$ (`not_tautology`). Entailment nonetheless validates the expected structural facts, e.g. $A \land B \vDash A$, $A \land B \vDash B$, $A \vDash A \land A$, $A \vDash A \lor A$, and modus ponens $A, A \to B \vDash B$.
$$
