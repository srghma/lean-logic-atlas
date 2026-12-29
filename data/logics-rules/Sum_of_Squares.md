# Sum of Squares ($\mathbf{SOS}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (algebraic propositional refutation system; cannot express arithmetic).

_The sum-of-squares (Positivstellensatz) proof system refutes a system of polynomial equations $f = 0$, $f \in F$, over an ordered commutative ring $R$ by exhibiting multipliers $g_i$, polynomials $s_1, \dots, s_r$, and nonnegative weights $c_1, \dots, c_r$ witnessing a contradiction. A refutation has *degree at most $d$* when every product $g_i f_i$ and every square $s_k^2$ has total degree at most $d$. The dual objects are **pseudo-expectations**: linear maps $\tilde{E}$ with $\tilde{E}\, 1 = 1$, $\tilde{E}(s^2) \geq 0$ for $2 \deg s \leq d$, and $\tilde{E}(q f) = 0$ for $f \in F$ whenever $\deg(q f) \leq d$._

## Formulas and Abbreviations

$$
\text{refutation of degree} \leq d:\qquad \sum_i g_i\, f_i \;+\; \sum_k c_k\, s_k^2 \;=\; -1
\qquad (\deg(g_i f_i) \leq d,\; 2 \deg s_k \leq d,\; c_k \geq 0)
$$

Boolean or $\pm 1$ axioms such as $x_i^2 - 1$ are not built in: they are members of $F$. Over $\mathbb{R}$, or any ring in which every nonnegative element is a sum of squares, the weights can be absorbed into the squares.

## Identity, Cut, and Structural Rules

Refutations are `SOS.Refutation F d`; refutability within degree $d$ is `SOS.RefutableInDegree`. New refutations are built from combinations of members of $F$ in any order (`RefutableInDegree.of_sum`, `of_list`).

## Connective Rules

No line-based rules — the certificate identity is the entire proof object.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{no common zero of } F \text{ can exist: the left-hand side is nonnegative at any common zero}
&& (\text{soundness}) \\
&\tilde{E} \text{ a degree-} d \text{ pseudo-expectation} \;\Longrightarrow\; \text{no refutation of degree} \leq d
&& (\text{duality; the easy direction used for lower bounds}) \\
&\text{every Nullstellensatz refutation of degree} \leq d \text{ is a sum-of-squares refutation of degree} \leq d
&& (\mathbf{NS} \leq \mathbf{SOS})
\end{aligned}$$
$$
