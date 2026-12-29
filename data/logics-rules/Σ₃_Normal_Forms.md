# Σ₃ Normal Forms ($\Sigma_3^k$ / $\Pi_3^k$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (depth-three formula normal forms / circuit complexity; cannot express arithmetic).

_A $\Sigma_3^k$ formula for a Boolean function $f$ is an OR of formulas in conjunctive normal form of width at most $k$ computing $f$ (`IsSigmaThree`); $\Sigma_3^k(f)$ is the least number of formulas in one such OR (`sigmaThreeSize`); dually $\Pi_3^k(f) = \Sigma_3^k(\neg f)$ (`IsPiThree`, `piThreeSize`). These depth-three formulas of bottom fan-in $k$ are the normal forms studied in the satisfiability coding lemma._

## Formulas and Abbreviations

$$
\begin{aligned}
\Sigma_3^k(f) &::= \min \{ m \mid f \text{ is computed by an OR of } m \text{ CNFs of width} \leq k \} \\
\Pi_3^k(f) &:= \Sigma_3^k(\neg f) \qquad (\text{De Morgan duality}) \\
\text{minterm} &::= \text{the CNF formula of unit clauses accepting a single input}
\end{aligned}
$$

## Identity, Cut, and Structural Rules

No proof rules — these are normal-form size measures on Boolean functions.

## Connective Rules

A $\Sigma_3^k$ formula has the shape

$$
f(x) \;=\; \bigvee_{j=1}^{m} \;\bigwedge_{i=1}^{w_j} \; \ell_{j,i}(x)
\qquad (w_j \leq k)
$$

an OR of width-$k$ CNFs.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\Pi_3^k(f) = \Sigma_3^k(\neg f)
&& (\text{De Morgan duality}) \\
&|f^{-1}(1)| \;\leq\; \Sigma_3^k(f) \cdot 2^{(1 - 1/k + \varepsilon) N + C D}
&& (\text{if the true inputs of } f \text{ contain no subcube of dimension } D) \\
&\Sigma_3^k(f) \;\geq\; 2^{(1/k - \varepsilon) n} \text{ for all large } n
&& (\text{subcube dispersers need exponentially many formulas}) \\
&\text{the exponent } 1/k \text{ cannot be improved: parity is an OR of } 2^{n/k - 1} \text{ formulas of width } k
&& (\text{tightness})
\end{aligned}$$
$$
