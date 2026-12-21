# Coherence Spaces

> **Gödel Incompleteness Status:** Not applicable — coherence spaces are a denotational **semantics** for linear logic, not a deductive system.

_Denotational semantics for linear logic (Foundation-pre-855): a **coherence space** is a web (type) $\alpha$ equipped with a reflexive, symmetric **coherence relation** $x \mathrel{⁐} y$; its **points** are the cliques of the web. Linear connectives are interpreted as coherence-space constructions: $\bot / \top$, $\otimes$, $\mathbin{\text{⅋}}$, $\&$, $\oplus$, linear negation $(-)^\perp$, and (stable) functions. Reference: Girard–Lafont–Taylor, _Proofs and Types_ [G.T.L89]._

Implemented in `Foundation/Semantics/CoherenceSpace/Basic.lean` (`LO.CoherenceSpace`, status: verified).

## Coherence, Incoherence, and Cliques

$$
\begin{aligned}
x \mathrel{⁐} y & && (\text{coherence: reflexive and symmetric}) \\
x \mathrel{≍} y &:= \neg(x \mathrel{⁐} y) \lor x = y && (\text{incoherence}) \\
x \mathrel{⌣} y &:= \neg(x \mathrel{⁐} y) && (\text{strict incoherence}) \\
x \mathrel{⌢} y &:= x \mathrel{⁐} y \land x \neq y && (\text{strict coherence})
\end{aligned}
$$

$$
x \mathrel{⌢} y \;\lor\; x = y \;\lor\; x \mathrel{⌣} y
\qquad (\text{trichotomy})
$$

$$
\mathrm{IsClique}(s) := \forall x \in s,\, \forall y \in s,\; x \mathrel{⁐} y
\qquad
\mathrm{Point}(\alpha) := \{\, s \subseteq \alpha \mid \mathrm{IsClique}(s) \,\}
$$

_The points of a coherence space form a dcpo: directed unions of cliques are cliques (`Point.colimit`), and binary meets are given by intersection._

## Connective Constructions

$$
\begin{aligned}
\bot:\quad & x \mathrel{⁐} y \iff x = y
& \top:\quad & x \mathrel{⁐} y \iff \mathrm{True} \\
\text{base spaces:} &\quad & \mathrm{Top},\ \mathrm{Zero},\ \mathrm{One} = \{\star\},\ \mathrm{Bot},\ \mathrm{PEmpty},\ \mathrm{Unit},\ \mathrm{Bool}
\text{ carry } \bot\text{- or } \top\text{-coherence}
\end{aligned}
$$

$$
\begin{aligned}
(\text{linear negation } \alpha^\perp):\quad & \langle a_0 \rangle \mathrel{⁐} \langle a_1 \rangle \iff a_0 \mathrel{≍} a_1 \\
(\text{tensor } \alpha \otimes \beta):\quad & \langle a_0, b_0 \rangle \mathrel{⁐} \langle a_1, b_1 \rangle \iff a_0 \mathrel{⁐} a_1 \land b_0 \mathrel{⁐} b_1 \\
(\text{par } \alpha \mathbin{\text{⅋}} \beta):\quad & \langle a_0, b_0 \rangle \mathrel{⁐} \langle a_1, b_1 \rangle \iff (a_0 = a_1 \land b_0 = b_1) \lor a_0 \mathrel{⌢} a_1 \lor b_0 \mathrel{⌢} b_1 \\
(\text{lolli } \alpha \multimap \beta):\quad & \alpha \multimap \beta := (\alpha^\perp) \mathbin{\text{⅋}} \beta
\end{aligned}
$$

$$
\begin{aligned}
(\text{with } \alpha \,\&\, \beta):\quad & \mathrm{inl}\ a_0 \mathrel{⁐} \mathrm{inl}\ a_1 \iff a_0 \mathrel{⁐} a_1,\quad
\mathrm{inr}\ b_0 \mathrel{⁐} \mathrm{inr}\ b_1 \iff b_0 \mathrel{⁐} b_1,\\
& \mathrm{inl}\ a \mathrel{⁐} \mathrm{inr}\ b \text{ and } \mathrm{inr}\ b \mathrel{⁐} \mathrm{inl}\ a \text{ always} \\
(\text{plus } \alpha \oplus \beta):\quad & \mathrm{inl}\ a_0 \mathrel{⁐} \mathrm{inl}\ a_1 \iff a_0 \mathrel{⁐} a_1,\quad
\mathrm{inr}\ b_0 \mathrel{⁐} \mathrm{inr}\ b_1 \iff b_0 \mathrel{⁐} b_1
\end{aligned}
$$

## Stable Functions

For an indexed family $\rho : \iota \to \mathrm{Type}$ of coherence spaces, the function space $(i : \iota) \to \rho\, i$ carries **stable coherence**:

$$
f \mathrel{⁐} g \iff f = g \lor \exists i,\; f\, i \mathrel{⌢} g\, i
\qquad\qquad
f \mathrel{⌢} g \iff \exists i,\; f\, i \mathrel{⌢} g\, i
$$

_The identity clique $\mathrm{id} \in \mathrm{Point}(\alpha \multimap \alpha)$ is $\{\, \langle \langle a \rangle, a \rangle \mid a \in \alpha \,\}._
