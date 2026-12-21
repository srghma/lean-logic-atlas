# Zermelo Set Theory ($\mathbf{Z}$), Foundation pre-855

> **Gödel Incompleteness Status:** **Can prove Gödel 1 and Gödel 2.** $\mathbf{Z}$ (with the Axiom of Infinity) defines $\omega$ by separation and interprets $\mathbf{PA}$, so it can prove $\mathrm{Con}(\mathbf{PA})$ and formalize its own syntax; if consistent, it can prove neither its own consistency (**Gödel 2**) nor decide every true sentence (**Gödel 1**).

_First-order set theory in the language $\mathcal{L}_{\mathrm{set}} = \{\in\}$ (with equality), over classical first-order logic with equality ($\mathbf{EQ}\;\mathcal{L}_{\mathrm{set}}$). $\mathbf{Z}$ is Zermelo set theory: the $\mathbf{ZF}$ axioms **without** the axiom schema of replacement. Reference: Schindler, _Set Theory: Exploring Independence and Truth_ [Sch14]._

Implemented in `Foundation/FirstOrder/SetTheory/Basic/Axioms.lean` (`LO.FirstOrder.SetTheory.Zermelo`, notation $\mathbf{Z}$, status: verified).

## Formulas and Abbreviations

_Terms are individual variables $x, y, z, \dots$; atomic formulas are $x = y$ and $x \in y$, closed under the first-order connectives and quantifiers. Sentences are closed formulas of $\mathcal{L}_{\mathrm{set}}$._ Defined abbreviations:

$$
\begin{aligned}
x \subseteq y &::= \forall z \in x,\, z \in y && (\text{subset}) \\
\mathrm{isEmpty}(x) &::= \forall y,\, y \notin x && (\text{empty}) \\
\mathrm{isNonempty}(x) &::= \exists y,\, y \in x && (\text{nonempty}) \\
\mathrm{isSucc}(y, x) &::= \forall z,\, z \in y \leftrightarrow z = x \lor z \in x && (y = x \cup \{x\}, \text{ successor})
\end{aligned}
$$

## Underlying Logic

$\mathbf{Z}$ contains the whole equality theory $\mathbf{EQ}\;\mathcal{L}_{\mathrm{set}}$: classical first-order logic with equality (identity, cut, structural rules, connective and quantifier rules of $\mathbf{LK}$ with equality axioms $\mathrm{refl}$ / $\mathrm{subst}$).

## Axioms of $\mathbf{Z}$

$$
\begin{aligned}
\text{empty set:} &  \exists e,\, \forall y,\, y \notin e \\
\text{extensionality:} &  \forall x\, y,\, x = y \leftrightarrow \forall z,\, (z \in x \leftrightarrow z \in y) \\
\text{pairing:} &  \forall x\, y,\, \exists z,\, \forall w,\, w \in z \leftrightarrow w = x \lor w = y \\
\text{union:} &  \forall x,\, \exists y,\, \forall z,\, z \in y \leftrightarrow \exists w \in x,\, z \in w \\
\text{power set:} &  \forall x,\, \exists y,\, \forall z,\, z \in y \leftrightarrow z \subseteq x \\
\text{infinity:} &  \exists I,\, (\exists e,\, \mathrm{isEmpty}(e) \land e \in I) \land \forall x \in I,\, \exists s,\, \mathrm{isSucc}(s, x) \land s \in I \\
\text{foundation:} &  \forall x,\, \mathrm{isNonempty}(x) \rightarrow \exists y \in x,\, \forall z \in x,\, z \notin y
\end{aligned}
$$

## Axiom Schema

$$
\text{separation (} \varphi \text{ with one free variable):}\quad \forall x,\, \exists y,\, \forall z,\, z \in y \leftrightarrow z \in x \land \varphi(z)
$$

_Unlike $\mathbf{ZF}$, $\mathbf{Z}$ has **no** axiom schema of replacement._

## Additional Laws

$$
\begin{aligned}
\mathbf{ZC} &:= \mathbf{Z} \cup \mathbf{AC} && (\text{Zermelo with the Axiom of Choice}) \\
\mathbf{Z} &\subseteq \mathbf{ZF}, \quad \mathbf{ZC} \subseteq \mathbf{ZFC} && (\text{containment in the Fraenkel theories})
\end{aligned}
$$

_The Axiom of Choice (`Axiom.choice`) is a well-ordering-style choice principle._
