# Quantified Boolean Formulas ($\mathbf{QBF}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (the validity problem TQBF is PSPACE-complete; propositional quantification cannot express arithmetic). _(Gödel's theorems do not apply: QBF validity is decidable.)_

_Quantified Boolean formulas over an arbitrary type $V$ of variables: variables, the two constants, negation, conjunction, disjunction, and quantifiers $\exists v$ and $\forall v$ over the truth value of a variable (Stockmeyer–Meyer). `QBF.eval` $\sigma$ $\varphi$ is the truth value of $\varphi$ under the assignment $\sigma$; a quantifier over $v$ evaluates its body with $v$ set to each of the two truth values. The true closed formulas form the problem $\mathrm{TQBF}$, proved PSPACE-complete._

## Formulas and Abbreviations

$$
\begin{aligned}
\varphi &::= p \;\mid\; \top \;\mid\; \bot \;\mid\; \neg \varphi \;\mid\; \varphi \land \varphi \;\mid\; \varphi \lor \varphi \;\mid\; \exists v.\, \varphi \;\mid\; \forall v.\, \varphi \qquad (p, v \in V) \\
\varphi \Rightarrow \psi &:= \neg \varphi \lor \psi, \qquad \varphi \Leftrightarrow \psi := (\varphi \Rightarrow \psi) \land (\psi \Rightarrow \varphi)
\end{aligned}
$$

Derived connectives and blocks: $\bigwedge$, $\exists\!\bar{v}$, $\forall\!\bar{v}$; clauses and CNFs embed as `ofClause` / `ofCNF`. A formula is *closed* when it has no free variables; its value is then independent of the assignment.

## Identity, Cut, and Structural Rules

No proof rules — QBF is an evaluated syntax with Boolean semantics `QBF.eval`.

## Connective Rules

The quantifiers range over the two truth values:

$$\mathrm{eval}\; \sigma\; (\exists v.\, \varphi) = \mathrm{true} \;\Longleftrightarrow\; \mathrm{eval}\; \sigma[v \mapsto \mathrm{true}]\; \varphi = \mathrm{true} \;\lor\; \mathrm{eval}\; \sigma[v \mapsto \mathrm{false}]\; \varphi = \mathrm{true}
$$

$$\mathrm{eval}\; \sigma\; (\forall v.\, \varphi) = \mathrm{true} \;\Longleftrightarrow\; \mathrm{eval}\; \sigma[v \mapsto \mathrm{true}]\; \varphi = \mathrm{true} \;\land\; \mathrm{eval}\; \sigma[v \mapsto \mathrm{false}]\; \varphi = \mathrm{true}
$$

## Additional Laws (if applicable)

$$\begin{aligned}
&\text{the value of a formula depends only on its free variables}
&& (\text{eval congruence}) \\
&\text{a closed formula has the same value under every assignment}
&& (\text{closedness}) \\
&\neg \exists v.\, \varphi \;\Leftrightarrow\; \forall v.\, \neg \varphi, \qquad \neg \forall v.\, \varphi \;\Leftrightarrow\; \exists v.\, \neg \varphi
&& (\text{De Morgan for quantifiers}) \\
&\mathrm{TQBF} \text{ (true closed QBFs) is PSPACE-complete}
&& (\text{Stockmeyer–Meyer; Arora–Barak §4.2})
\end{aligned}$$
