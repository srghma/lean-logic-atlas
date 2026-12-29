# Peano Minus ($\mathbf{PA}^-$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (too weak to represent all recursive functions; Gödel's theorems require at least Robinson's Q).

_A non-negative discrete ordered semiring: the ring axioms for $+, \cdot$ together with the order axioms for $<$. This is the base theory for all arithmetic fragments in the hierarchy._

## Language and Formulas

The arithmetic language $\mathcal{L}_{\mathrm{or}}$ has:

- Constants: $0, 1$
- Function symbols: $+, \cdot$
- Relation symbol: $<$ (with $x \leq y := x < y \lor x = y$)

$$t ::= x \mid 0 \mid 1 \mid t_1 + t_2 \mid t_1 \cdot t_2$$

$$A, B ::= t_1 = t_2 \mid t_1 < t_2 \mid \mathrm{tt} \mid \mathrm{ff} \mid A \land B \mid A \lor B \mid A \Rightarrow B \mid \forall x.\, A \mid \exists x.\, A$$

## Axioms of $\mathbf{PA}^-$

$$ \begin{aligned}
&\forall x.\, x + 0 = x && \text{(addZero)} \\
&\forall x y z.\, (x + y) + z = x + (y + z) && \text{(addAssoc)} \\
&\forall x y.\, x + y = y + x && \text{(addComm)} \\
&\forall x y.\, x < y \rightarrow \exists z < y+1.\, x + z = y && \text{(addEqOfLt)} \\
&\forall x.\, 0 \leq x && \text{(zeroLe)} \\
&0 < 1 && \text{(zeroLtOne)} \\
&\forall x.\, 0 < x \rightarrow 1 \leq x && \text{(oneLeOfZeroLt)} \\
&\forall x y z.\, x < y \rightarrow x + z < y + z && \text{(addLtAdd)} \\
&\forall x.\, x \cdot 0 = 0 && \text{(mulZero)} \\
&\forall x.\, x \cdot 1 = x && \text{(mulOne)} \\
&\forall x y z.\, (x \cdot y) \cdot z = x \cdot (y \cdot z) && \text{(mulAssoc)} \\
&\forall x y.\, x \cdot y = y \cdot x && \text{(mulComm)} \\
&\forall x y z.\, x < y \land 0 < z \rightarrow x \cdot z < y \cdot z && \text{(mulLtMul)} \\
&\forall x y z.\, x \cdot (y + z) = x \cdot y + x \cdot z && \text{(distr)} \\
&\forall x.\, \neg (x < x) && \text{(ltIrrefl)} \\
&\forall x y z.\, x < y \land y < z \rightarrow x < z && \text{(ltTrans)} \\
&\forall x y.\, x < y \lor x = y \lor y < x && \text{(ltTri)}
\end{aligned}$$

Together with the equality axioms $\mathbf{EQ}\, \mathcal{L}_{\mathrm{or}}$ (reflexivity, symmetry, transitivity, and congruence for $+, \cdot, <$).

## Derived Laws

From these axioms one can derive the familiar ordered semiring properties:
$$\begin{aligned}
&0 \cdot x = 0 && \text{(zeroMul, from mulZero + mulComm)} \\
&1 \cdot x = x && \text{(oneMul, from mulOne + mulComm)} \\
&x \leq y \leftrightarrow x < y + 1 && \text{(le\_iff\_lt\_succ)} \\
&x < y \leftrightarrow x + 1 \leq y && \text{(lt\_iff\_succ\_le)} \\
&\text{Every model of } \mathbf{PA}^- \text{ is a commutative semiring with a linear order compatible with } +, \cdot
\end{aligned}$$

## Hierarchy

$$\mathbf{EQ}\, \mathcal{L}_{\mathrm{or}} \;\subseteq\; \mathbf{R}_0 \;\subsetneq\; \mathbf{Q} \;\subsetneq\; \mathbf{PA}^- \;\subseteq\; \mathbf{IOpen} \;\subseteq\; \mathbf{I}\Sigma_0 \;\subseteq\; \cdots \;\subseteq\; \mathbf{PA}$$
$$
