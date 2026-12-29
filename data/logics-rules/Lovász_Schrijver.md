# Lovász–Schrijver ($\mathbf{LS}$, $\mathbf{LS}_+$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (lift-and-project refutation system over $0/1$ inequalities; cannot express arithmetic).

_The Lovász–Schrijver lift-and-project calculi and the dynamic Positivstellensatz derivations of Grigoriev–Hirsch–Pasechnik. Variants are ordered `boxLift` $\leq$ $\mathbf{LS}$ $\leq$ $\mathbf{LS}_+$: `boxLift` is the fractional box-lift subsystem, sound over $[0,1]^n$; $\mathbf{LS}$ and $\mathbf{LS}_+$ are the full lift-and-project operators. Proofs are line proofs closed under the variant's rules, with a round hierarchy `LS.InRound` exactly equivalent to derivability._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{lines:} &\quad \text{integer linear inequalities } \sum_v a_v x_v \geq b \text{ over } x \in \{0,1\}^V \\
\text{variants:} &\quad \mathbf{boxLift} \;\leq\; \mathbf{LS} \;\leq\; \mathbf{LS}_+ \\
\text{rounds:} &\quad \mathbf{LS}.\mathrm{InRound}\; r \;\Longleftrightarrow\; \mathbf{LS}.\mathrm{IsProof}
\end{aligned}$$

## Identity, Cut, and Structural Rules

Proofs are line proofs (`LS.IsProof`) from a hypothesis set of inequalities; `LS.DerivableInSize` and `LS.RefutableInSize` bound the number of lines. The round hierarchy satisfies `LS.InRound.exists_isProof` and `LS.IsProof.inRound`: derivability within $r$ rounds coincides with $r$-round derivations.

## Connective Rules

The rules `LS.rules` of the chosen variant (`LS.Variant`): lift-and-project closure steps for $\mathbf{LS}$ / $\mathbf{LS}_+$, and the fractional box-lift steps for $\mathbf{boxLift}$.

## Additional Laws (if applicable)

$$\begin{aligned}
&\text{sound over } \{0,1\}^V \text{ for } \mathbf{LS}, \mathbf{LS}_+ \text{, and over } [0,1]^V \text{ for } \mathbf{boxLift}
&& (\text{soundness}) \\
&\mathbf{Resolution} \leq_p \mathbf{LS} \leq_p \mathbf{LS}_+ \text{, and } \mathbf{LS} \text{ / } \mathbf{LS}_+ \text{ are refutation complete}
&& (\text{simulation \& completeness}) \\
&\mathbf{LS}_+ \text{ refutes the pigeonhole principle } \mathrm{PHP}^m_n \ (m > n) \text{ in round } 1, \text{ while } \mathbf{LS} \text{ needs rank} \geq n - 1
&& (\mathbf{LS} \subsetneq \mathbf{LS}_+ \text{ separation}) \\
&\mathbf{LS} \text{ and } \mathbf{LS}_+ \text{ have exact rank } n \text{ on the Chvátal–Cook–Hartmann half-cube corner system}
&& (\text{unconditional lower bounds})
\end{aligned}$$
$$
