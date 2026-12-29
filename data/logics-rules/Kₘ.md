# Kₘ (Minimal Multimodal Normal Modal Logic)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (propositional multimodal modal logic over Kripke frames; satisfiability is decidable for the basic systems, and it cannot express arithmetic without arithmetized frames).

_The minimal multimodal normal modal logic with *indexed* (polyadic) modalities, parameterized over a signature $\tau$ of modal operators formalised as a polynomial functor (`PFunctor`), generalising modal similarity types (Blackburn–de Rijke–Venema). A modal proposition is an atom, falsehood, negation, disjunction, or a generalised possibility (*triangle*) $\triangle[op]\, \varphi_s$ for an operator $op : \tau.A$ with a map of propositions $\varphi_s : \tau.B\; op \to Proposition$. A model is a Kripke frame (worlds with a relation $r\; op$ for each operator) equipped with a valuation of atoms at worlds._

## Formulas and Abbreviations

$$
\begin{aligned}
\varphi &::= p \;\mid\; \bot \;\mid\; \neg \varphi \;\mid\; \varphi_1 \lor \varphi_2 \;\mid\; \triangle[op]\, (\varphi_i)_{i : \tau.B\, op} \qquad (p \in Atom,\; op : \tau.A) \\
\text{satisfaction:} &\quad m, w \vDash \triangle[op]\, \varphi_s \;\Longleftrightarrow\; \exists\, ws : \tau.B\, op \to World,\; m.r\; op\; w\; ws \;\land\; \forall i,\; m, ws(i) \vDash \varphi_s(i)
\end{aligned}
$$

Derived: $\top$, $\land$, $\Rightarrow$, and the indexed diamond/box modalities obtained from the triangle by choosing the argument map.

## Identity, Cut, and Structural Rules

No sequent rules in the semantics module — satisfaction `Satisfies m w φ` is defined recursively: atoms by the valuation $m.v\; w\; p$, falsehood as $False$, negation as $\neg$, disjunction as $\lor$, and the triangle by the existential successor-map condition above. A _judgement_ bundles a model, a world, and a proposition: $Modal[m, w \vDash \varphi]$.

## Connective Rules

The triangle constructor generalises the unimodal diamond: $\triangle[op]$ quantifies existentially over a family of successor worlds indexed by $\tau.B\; op$, related by the operator relation $r\; op$.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{the semantics is recursive and decidable on finite frames}
&& (\text{satisfaction clauses}) \\
&\text{the multimodal framework specializes to the unimodal cube (K, T, B, D, S4, S5, and the 15-system cube) in cslib's unimodal modules}
&& (\text{unimodal specialization}) \\
&\text{ALC description logic interpretations translate directly into cslib modal models}
&& (\texttt{Interpretation.toModal})
\end{aligned}$$

_The database notes that cslib has multimodal `Proposition`/`Model` types (`Cslib.Logic.Modal`); the BTL proposition is a type alias, and the full multimodal K cube is not yet formalized._
$$
