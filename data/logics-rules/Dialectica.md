# Dialectica Interpretation

> **Gödel Incompleteness Status:** **Not applicable** (semantics/framework, not a logic).

_The Dialectica interpretation: a realizability-style semantics for intuitionistic logic using a game between two players (Eloise and Abelard)._

## Players

$$\text{Players} = \{\text{Eloise } (\mathcal{E}), \text{ Abelard } (\mathcal{A})\}$$

## Arguments (Witnesses and Counters)

For each formula $\varphi$ and player $P$, the type of arguments $\mathrm{Argument}(P, \varphi)$ is defined by induction:

$$ \begin{aligned}
&\mathrm{Argument}(P, \bot) = \mathrm{Unit} \\
&\mathrm{Argument}(P, p) = \mathrm{Unit} \text{ for atomic } p \\
&\mathrm{Argument}(\mathcal{E}, \varphi \land \psi) = \mathrm{Argument}(\mathcal{E}, \varphi) \times \mathrm{Argument}(\mathcal{E}, \psi) \\
&\mathrm{Argument}(\mathcal{A}, \varphi \land \psi) = \mathrm{Argument}(\mathcal{A}, \varphi) + \mathrm{Argument}(\mathcal{A}, \psi) \\
&\mathrm{Argument}(\mathcal{E}, \varphi \lor \psi) = \mathrm{Argument}(\mathcal{E}, \varphi) + \mathrm{Argument}(\mathcal{E}, \psi) \\
&\mathrm{Argument}(\mathcal{A}, \varphi \lor \psi) = \mathrm{Argument}(\mathcal{A}, \varphi) \times \mathrm{Argument}(\mathcal{A}, \psi) \\
&\mathrm{Argument}(\mathcal{E}, \varphi \rightarrow \psi) = (\mathrm{Argument}(\mathcal{E}, \varphi) \rightarrow \mathrm{Argument}(\mathcal{E}, \psi)) \times (\mathrm{Argument}(\mathcal{E}, \varphi) \rightarrow \mathrm{Argument}(\mathcal{A}, \psi) \rightarrow \mathrm{Argument}(\mathcal{A}, \varphi)) \\
&\mathrm{Argument}(\mathcal{A}, \varphi \rightarrow \psi) = \mathrm{Argument}(\mathcal{E}, \varphi) \times \mathrm{Argument}(\mathcal{A}, \psi)
\end{aligned}$$

## Witnesses and Counters

$$\mathrm{Witness}(\varphi) = \mathrm{Argument}(\mathcal{E}, \varphi), \qquad \mathrm{Counter}(\varphi) = \mathrm{Argument}(\mathcal{A}, \varphi)$$

## Realizability

The realizability relation $\llbracket w \mid c \rrbracket \Vdash_V \varphi$ is defined by induction:

$$\begin{aligned}
&\llbracket () \mid () \rrbracket \Vdash_V \bot \iff \mathrm{False} \\
&\llbracket () \mid () \rrbracket \Vdash_V p \iff V(p) \\
&\llbracket \langle \theta_1, \theta_2 \rangle \mid \mathrm{inl}\,\pi_1 \rrbracket \Vdash_V \varphi \land \psi \iff \llbracket \theta_1 \mid \pi_1 \rrbracket \Vdash_V \varphi \\
&\llbracket \langle \theta_1, \theta_2 \rangle \mid \mathrm{inr}\,\pi_2 \rrbracket \Vdash_V \varphi \land \psi \iff \llbracket \theta_2 \mid \pi_2 \rrbracket \Vdash_V \psi \\
&\llbracket \mathrm{inl}\,\theta_1 \mid \langle \pi_1, \pi_2 \rangle \rrbracket \Vdash_V \varphi \lor \psi \iff \llbracket \theta_1 \mid \pi_1 \rrbracket \Vdash_V \varphi \\
&\llbracket \mathrm{inr}\,\theta_2 \mid \langle \pi_1, \pi_2 \rangle \rrbracket \Vdash_V \varphi \lor \psi \iff \llbracket \theta_2 \mid \pi_2 \rrbracket \Vdash_V \psi \\
&\llbracket \langle f, g \rangle \mid \langle \theta, \pi \rangle \rrbracket \Vdash_V \varphi \rightarrow \psi \iff (\llbracket \theta \mid g(\theta, \pi) \rrbracket \Vdash_V \varphi \rightarrow \llbracket f(\theta) \mid \pi \rrbracket \Vdash_V \psi)
\end{aligned}$$

## Validity

$$\Vdash \varphi \iff \exists w.\, \forall V, c.\, \llbracket w \mid c \rrbracket \Vdash_V \varphi$$

## Key Properties

- **Sound for intuitionistic logic**: If $\varphi$ is provable in intuitionistic logic, then $\Vdash \varphi$.
- **Witnesses and counters**: Eloise provides witnesses, Abelard provides counters.
- **Game semantics**: The Dialectica interpretation can be seen as a game semantics for intuitionistic logic.
$$
