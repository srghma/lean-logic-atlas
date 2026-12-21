# Description Logic ALC ($\mathbf{ALC}$)

> **Gödel Incompleteness Status:** Not applicable (description logic; cannot express arithmetic).

_Attributive Language with Complements: a syntactic variant of the multimodal logic $\mathbf{K}_m$. Role names are unary modal operators, concept names are atoms, $\forall R.C$ is $\Box_R C$ and $\exists R.C$ is $\Diamond_R C$. Concepts are multimodal propositions over the signature of roles; interpretations are the corresponding Kripke structures._

## Formulas and Abbreviations (Concepts)

$$
C, D ::= A \mid \top \mid \bot \mid C \sqcap D \mid C \sqcup D \mid \neg C \mid \exists R.C \mid \forall R.C
$$

where $A$ ranges over concept names and $R$ over role names.

$$
\top := \neg\bot, \qquad C \sqsubseteq D := \neg C \sqcup D, \qquad C \equiv D := (C \sqsubseteq D) \sqcap (D \sqsubseteq C)
$$

## Semantic Interpretations

An interpretation $\mathcal{I} = (\Delta^{\mathcal{I}}, \cdot^{\mathcal{I}})$ consists of:

$$
\Delta^{\mathcal{I}} \quad \text{(domain)}, \qquad
A^{\mathcal{I}} \subseteq \Delta^{\mathcal{I}} \quad \text{(concept extension)}, \qquad
R^{\mathcal{I}} \subseteq \Delta^{\mathcal{I}} \times \Delta^{\mathcal{I}} \quad \text{(role relation)}
$$

**Instance checking** $\mathcal{I}, x \models C$:

$$
\begin{aligned}
\mathcal{I}, x \models A &\iff x \in A^{\mathcal{I}} \\
\mathcal{I}, x \models C \sqcap D &\iff \mathcal{I}, x \models C \text{ and } \mathcal{I}, x \models D \\
\mathcal{I}, x \models C \sqcup D &\iff \mathcal{I}, x \models C \text{ or } \mathcal{I}, x \models D \\
\mathcal{I}, x \models \neg C &\iff \mathcal{I}, x \not\models C \\
\mathcal{I}, x \models \exists R.C &\iff \exists y.\; (x, y) \in R^{\mathcal{I}} \text{ and } \mathcal{I}, y \models C \\
\mathcal{I}, x \models \forall R.C &\iff \forall y.\; (x, y) \in R^{\mathcal{I}} \implies \mathcal{I}, y \models C
\end{aligned}
$$

## Terminological Axioms (TBox)

A **TBox** $\mathcal{T}$ is a set of terminological axioms:

$$
\text{TAxiom} ::= C \sqsubseteq D \;\; (\text{concept inclusion}) \;\mid\; C \equiv D \;\; (\text{concept equality})
$$

**Satisfaction** of a TBox axiom in $\mathcal{I}$:

$$
\begin{aligned}
\mathcal{I} \models C \sqsubseteq D &\iff \forall x \in \Delta^{\mathcal{I}}.\; \mathcal{I}, x \models C \implies \mathcal{I}, x \models D \\
\mathcal{I} \models C \equiv D &\iff C^{\mathcal{I}} = D^{\mathcal{I}} \quad (\text{logical equivalence in } \mathcal{I})
\end{aligned}
$$

**Global consequence** $\mathcal{T} \models \alpha$:

$$
\mathcal{T} \models \alpha \;\iff\; \forall \mathcal{I}.\; \mathcal{I} \models \mathcal{T} \implies \mathcal{I} \models \alpha
$$

## Assertions (ABox)

An **ABox** $\mathcal{A}$ is a set of assertions about named individuals:

$$
\text{Assertion} ::= C(a) \;\; (\text{concept assertion}) \;\mid\; R(a, b) \;\; (\text{role assertion})
$$

**Satisfaction** with an individual interpretation $\iota$:

$$
\begin{aligned}
\mathcal{I}, \iota \models C(a) &\iff \mathcal{I}, \iota(a) \models C \\
\mathcal{I}, \iota \models R(a, b) &\iff (\iota(a), \iota(b)) \in R^{\mathcal{I}}
\end{aligned}
$$

## Example: Family TBox

$$
\begin{aligned}
\text{Woman} &\equiv \text{Person} \sqcap \text{Female} \\
\text{Man} &\equiv \text{Person} \sqcap \neg\text{Woman} \\
\text{Mother} &\equiv \text{Woman} \sqcap \exists\text{hasChild}.\text{Person} \\
\text{Father} &\equiv \text{Man} \sqcap \exists\text{hasChild}.\text{Person} \\
\text{Parent} &\equiv \text{Father} \sqcup \text{Mother} \\
\text{Grandmother} &\equiv \text{Mother} \sqcap \exists\text{hasChild}.\text{Parent} \\
\text{MotherWithoutDaughter} &\equiv \text{Mother} \sqcap \forall\text{hasChild}.\neg\text{Woman} \\
\text{Wife} &\equiv \text{Woman} \sqcap \exists\text{hasHusband}.\text{Man}
\end{aligned}
$$

_Note: Number restrictions (e.g., $\geq 3\; \text{hasChild}$) are not expressible in $\mathbf{ALC}$; they require graded modalities beyond $\mathbf{K}_m$._
