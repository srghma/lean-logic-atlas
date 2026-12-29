# Extended Frege ($\mathbf{EF}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (propositional proof system; cannot express arithmetic).

_An extension of the Frege system with the Cook–Reckhow *extension rule*: a fresh propositional atom $v$ may be introduced as an abbreviation for an arbitrary formula $\psi$ via the biconditional $v \Leftrightarrow \psi$. Proofs are lists of lines from the last line to the first; the standard size measure is the **total symbol size**, summing the formula node count over all lines._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= p \;\mid\; \bot \;\mid\; A \Rightarrow B \;\mid\; A \land B \;\mid\; A \lor B \qquad (p \in V) \\
\neg A &:= (A \Rightarrow \bot), \qquad (A \Leftrightarrow B) := (A \Rightarrow B) \land (B \Rightarrow A)
\end{aligned}
$$

## Identity, Cut, and Structural Rules

As in Frege: hypotheses, axiom instances, and modus ponens may be consed as new lines; `EF.IsProof.cut_frege` replays any Frege derivation from $\Gamma \mathbin{+\!+} \Delta$ on top of an $\mathbf{EF}$ derivation already containing $\Delta$, and every Frege proof embeds into $\mathbf{EF}$ with identical lines and symbol size (`Frege.IsProof.toEF`).

## Connective Rules

**Frege axiom schemes and modus ponens** — exactly as in $\mathbf{F}$ (schemes $K$, $S$, $\mathrm{DNE}$, the $\land/\lor$ introduction and elimination schemes; rule $\mathrm{mp}$).

**Extension rule** — introduce a fresh atom:

$$\dfrac{}{v \Leftrightarrow \psi} \quad (\mathrm{ext}),\qquad v \text{ fresh: } v \text{ does not occur in } \psi, \text{ in any } \gamma \in \Gamma, \text{ in the target } \varphi, \text{ or in any earlier line.}$$

## Additional Laws (if applicable)

$$ \begin{aligned}
&\mathbf{EF} \text{ is sound and implicationally complete; it refutes exactly the unsatisfiable CNFs}
&& (\text{soundness \& completeness}) \\
&\text{a straight-line De Morgan Boolean program with } g \text{ shared gates compiles into } g \text{ extension axioms}
&& (\text{circuit wire-extension, size} \le 11 \cdot g) \\
&\text{satisfying valuations of the extension axioms are precisely those carrying the circuit trace on every wire}
&& (\text{trace correctness})
\end{aligned}$$
$$
