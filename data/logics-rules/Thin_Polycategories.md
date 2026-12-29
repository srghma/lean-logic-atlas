# Thin Polycategories and Coloured Operads ($\mathbf{ThinPolycategory}$)

> **Gödel Incompleteness Status:** **Not applicable** (categorical framework; not a logic capable of expressing arithmetic).

_Proof-irrelevant ("thin") versions of polycategories and coloured operads: the hom-sets are propositions, so all coherence laws hold automatically and the structures consist only of identities and composition. A polycategory has morphisms with many inputs and many outputs — exactly the shape of the identity and cut rules of a two-sided (classical) sequent calculus; a coloured operad is the special case with exactly one output — the shape of an intuitionistic sequent calculus. Formalized in `RequestProject/Semantics/Polycategory.lean`._

_Symmetry (the action of permutations on inputs and outputs) is built in by using multisets of colours._

## Formulas and Abbreviations

Four thin structures over a type of colours $C$:

$$ \begin{aligned}
&\textbf{Thin polycategory} && \mathrm{Hom}\; \Gamma\; \Delta \quad (\Gamma, \Delta \text{ finsets}) \\
&\textbf{Thin multiset polycategory} && \mathrm{Hom}\; \Gamma\; \Delta \quad (\Gamma, \Delta \text{ multisets; for linear logic}) \\
&\textbf{Thin coloured operad} && \mathrm{Hom}\; \Gamma\; B \quad (\Gamma \text{ finset, single output } B) \\
&\textbf{Thin multiset coloured operad} && \mathrm{Hom}\; \Gamma\; B \quad (\Gamma \text{ multiset, single output } B)
\end{aligned}$$

Each structure has **identities** and **composition**:

$$\dfrac{}{A \to A} \quad (\mathrm{id})
\qquad
\dfrac{\Gamma \to A, \Delta \quad A, \Gamma' \to \Delta'}{\Gamma, \Gamma' \to \Delta, \Delta'} \quad (\mathrm{comp} \;=\; \text{cut shape})$$

## Identity, Cut, and Structural Rules

**Polyfunctors** and **operad functors** between thin structures: a map of colours preserving morphisms:

$$\dfrac{P.\mathrm{Hom}\; \Gamma\; \Delta}{Q.\mathrm{Hom}\; (\Gamma.\mathrm{map}\; f)\; (\Delta.\mathrm{map}\; f)} \quad (f : C \to D)$$

Every polycategory has an underlying coloured operad (restrict to morphisms with exactly one output).

## Key Facts (Instances)

$$\begin{aligned}
&\text{A distributive lattice } L \text{ is a thin polycategory:} & \mathrm{Hom}\; \Gamma\; \Delta &\;:\Longleftrightarrow\; {\textstyle\bigwedge} \Gamma \le {\textstyle\bigvee} \Delta \\
&\text{A Girard quantale } Q \text{ is a thin multiset polycategory:} & \mathrm{Hom}\; \Gamma\; \Delta &\;:\Longleftrightarrow\; {\textstyle\prod} \Gamma * {\textstyle\prod} \Delta^\perp \le d \\
&\text{A meet-semilattice with top (Heyting algebra) } L \text{ is a thin coloured operad:} & \mathrm{Hom}\; \Gamma\; B &\;:\Longleftrightarrow\; {\textstyle\bigwedge} \Gamma \le B
\end{aligned}$$
$$
