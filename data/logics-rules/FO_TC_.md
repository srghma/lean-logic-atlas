# FO(TC) (First-Order Logic with Transitive Closure)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (over finite ordered structures FO(TC) captures NL, hence is decidable; pure FO(TC) cannot express arithmetic).

_FO(TC) extends first-order logic with the *tuple transitive closure* operator. The operator of width $k$ binds two $k$-tuples in one formula body and is applied to two $k$-tuples of terms. Its interpretation is the **reflexive** transitive closure of the relation defined by the body. Free parameters are held fixed along the path, and bodies may contain nested closure operators. Width zero is allowed: there is one empty tuple, even on an empty domain, and its reflexive reachability always holds._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= \dots \;\mid\; \mathrm{tc}^{k}\, (\bar{x}, \bar{y})\, \varphi(\bar{x}, \bar{y}, \bar{z}) \qquad (\text{width-} k \text{ closure node}) \\
\bar{a} \text{ reaches } \bar{b} &\;\Longleftrightarrow\; \bar{a} = \bar{b} \;\lor\; \text{a nonempty finite } \varphi\text{-path from } \bar{a} \text{ to } \bar{b}
\end{aligned}
$$

The constructors `pair`, `left`, `right` concatenate and split the endpoint tuples.

## Identity, Cut, and Structural Rules

No proof rules — semantics `realize_tc` is given in terms of Mathlib's `Relation.ReflTransGen` of the body relation, with parameters held fixed.

## Connective Rules

The closure is monotone in its body relation (`interpretation_respects`); the derived laws give reflexivity (`realize_tc_refl`), edge inclusion (`realize_tc_of_body`), and composition of paths (`realize_tc_trans`).

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{reflexivity, edge inclusion, and transitivity of the closure relation}
&& (\text{realize\_tc\_refl / \_of\_body / \_trans}) \\
&\text{over finite ordered structures, FO(TC) captures NL (Immerman)}
&& (\text{complexity capture})
\end{aligned}$$

_This development provides logical syntax and semantics, not a complexity-class capture theorem._
$$
