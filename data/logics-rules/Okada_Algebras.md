# Okada Closed-Set Algebras ($\mathbf{Okada}$)

> **Gödel Incompleteness Status:** **Not applicable** (algebraic semantics framework; not a logic capable of expressing arithmetic).

_The algebraic core of Okada's semantic proof of cut-elimination: given a provability relation satisfying left weakening and left contraction, the closed sets of contexts form a generalized Heyting algebra. Formalized as `Okada.Sys` / `Okada.Closed` in `RequestProject/Semantics/Okada.lean`._

## Formulas and Abbreviations

A **provability system** $\mathcal{S}$ consists of a relation $R\; \Delta\; d$ between multisets $\Delta$ of formulas ("contexts") and succedents $d$, satisfying:

$$\dfrac{R\; \Delta\; d}{R\; (\Gamma + \Delta)\; d} \quad (\text{left weakening})
\qquad
\dfrac{R\; (\Gamma + \Gamma + \Delta)\; d}{R\; (\Gamma + \Delta)\; d} \quad (\text{left contraction})$$

## Identity, Cut, and Structural Rules

**Basic sets** and the **closure** operator:

$$\lfloor \Theta \vdash d \rfloor = \{\, \Delta \mid R\; (\Delta + \Theta)\; d \,\}, \qquad cl(X) = \bigcap\, \{\, \text{basic sets containing } X \,\}$$

A set $X$ is **closed** when $cl(X) \subseteq X$.

## Connective Rules (Algebraic Structure)

The closed sets $\mathrm{Closed}(\mathcal{S})$ form a **generalized Heyting algebra**:

$$\begin{aligned}
X \sqcap Y &= X \cap Y, & X \sqcup Y &= cl(X \cup Y), \\
X \Rightarrow Y &= \{\, \Delta \mid \forall \Gamma \in X,\; \Delta + \Gamma \in Y \,\}, & \top &= \mathcal{P}(\text{all contexts})
\end{aligned}$$

## Key Facts

$$\begin{aligned}
&\text{Closed sets are closed under adding hypotheses (by weakening) and under contraction.} \\
&\text{Used to show that a sequent calculus \textbf{without a general cut rule} still derives everything} \\
&\text{that a calculus sound for generalized Heyting algebras derives (e.g. } \mathbf{IL.LJm} \text{ to } \mathbf{INC}\text{).}
\end{aligned}$$
