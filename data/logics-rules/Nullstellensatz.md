# Nullstellensatz ($\mathbf{NS}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (algebraic propositional refutation system; cannot express arithmetic).

_A Nullstellensatz proof of a polynomial $q$ from a list $F$ of input polynomials is an identity $\sum_i F_i \cdot P_i = q$ with a certificate $P$ of polynomial multipliers; a *refutation* proves $1$, expressing a contradiction from the input equations $f = 0$. Coefficients lie in a commutative semiring. Size is $\sum_i \|P_i\| \cdot \|F_i\|$ (counting monomial pairs before products are collected); degree bounds input degree plus multiplier degree for each nonzero multiplier._

## Formulas and Abbreviations

$$
\text{certificate identity:}\qquad \sum_{i} F_i \cdot P_i \;=\; q
\qquad
\text{refutation:}\qquad \sum_{i} F_i \cdot P_i \;=\; 1
$$

## Identity, Cut, and Structural Rules

Proofs are closed under the certificate operations `NS.IsProof.single` (an input $F_i$ proves itself with multiplier $1$), `NS.IsProof.add` (addition of certificates), and `NS.IsProof.mul_left` (polynomial multiplication of a certificate).

## Connective Rules

No inference rules — the certificate identity is the entire proof object.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{every common zero of the inputs is a zero of the proved polynomial}
&& (\text{soundness}) \\
&\text{over nontrivial coefficients, a refutable system has no common zero}
&& (\text{refutation soundness}) \\
&\text{if every input has total degree} \leq d_0, \text{ a refutation can be replaced, without increasing size,} \\
&\qquad \text{by one of degree} \leq d_0 \cdot \text{size}
&& (\text{degree control by gap truncation})
\end{aligned}$$
$$
