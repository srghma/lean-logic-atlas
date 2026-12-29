# SO(LFP) (Second-Order Logic with Least Fixed Points)

> **Gödel Incompleteness Status:** **Can prove Gödel 1 and Gödel 2 under full semantics** (as SOL; over finite structures, definability is decidable). _(SO(LFP) extends relational SO with a least-fixed-point operator on mixed tuples.)_

_SO(LFP) extends relational second-order logic by a least-fixed-point operator on mixed tuples. A fixed-point application binds a recursive predicate, whose arguments are a block of elements and a block of relations, and tests membership of a specified mixed tuple in the least fixed point of its body. It is the least-fixed-point counterpart of the transitive-closure operator of SOL, sharing its `MixedTuple` arguments; recursive predicate variables and environments reuse the scoped-variable machinery. Second-order quantification continues to range over ordinary relations on elements, as in plain SO._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= \dots \;\mid\; \mathrm{lfp}\, R(\bar{x}, \bar{X})\, \varphi(R, \bar{x}, \bar{X}, \bar{z})\; (\bar{t}, \bar{T}) \qquad (R \text{ positive in } \varphi) \\
\mathrm{lfp}\; F &:= \bigcap \{ S \mid F(S) \subseteq S \} \qquad (\text{least fixed point of the monotone body operator})
\end{aligned}
$$

The syntax, with recursive predicates typed by the `Shape` of their arguments, is this library's formulation. `BoundedFormula` is unchecked syntax; `BoundedFormula.Positive` checks that each bound predicate occurs only positively in its own body, also below nested binders and with the sign reversed in implication antecedents; `Sentence` and `LFPDefinable` admit checked formulas only.

## Identity, Cut, and Structural Rules

No proof rules — satisfaction `BoundedFormula.Realize` interprets every fixed-point binder by the intersection of the pre-fixed sets of the body. `operator` / `realize_lfp` bridge to Mathlib's `OrderHom.lfp` for positive bodies.

## Connective Rules

A fixed-point application binds a recursive predicate $R$ over a block of elements $\bar{x}$ and a block of relations $\bar{X}$ in the body $\varphi$, and tests membership of a specified mixed tuple $(\bar{t}, \bar{T})$ in the least fixed point. Positivity is checked at every nesting level.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{positivity implies monotonicity: satisfaction is monotone in the predicates a formula uses positively}
&& (\text{and antitone in those used negatively}) \\
&\text{every SO-definable class is SO(LFP)-definable}
&& (\mathbf{SO} \subseteq \mathbf{SO(LFP)})
\end{aligned}$$

_This development defines satisfaction and finite-structure definability; complexity capture is a separate result._
$$
