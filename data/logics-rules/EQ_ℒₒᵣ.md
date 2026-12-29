# Pure Equality Theory ($\mathbf{EQ}\, \mathcal{L}_{\mathrm{or}}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (pure equality logic is decidable; cannot express arithmetic).

_The equality axioms for first-order logic in the arithmetic language $\mathcal{L}_{\mathrm{or}}$. This is the logical basis for all arithmetic theories._

## Language

The arithmetic language $\mathcal{L}_{\mathrm{or}}$ has:

- Constants: $0, 1$
- Function symbols: $+, \cdot$ (binary)
- Relation symbols: $=$ (equality), $<$ (strict order)

## Axioms of $\mathbf{EQ}\, \mathcal{L}_{\mathrm{or}}$

$$ \begin{aligned}
&\forall x.\, x = x && \text{(refl)} \\
&\forall x y.\, x = y \rightarrow y = x && \text{(symm)} \\
&\forall x y z.\, x = y \land y = z \rightarrow x = z && \text{(trans)} \\
&\forall x_1 \dots x_n y_1 \dots y_n.\; \bigwedge_{i=1}^n x_i = y_i \rightarrow f(x_1,\dots,x_n) = f(y_1,\dots,y_n) && \text{(funcExt, for } f \in \{+, \cdot\}) \\
&\forall x_1 \dots x_n y_1 \dots y_n.\; \bigwedge_{i=1}^n x_i = y_i \rightarrow (R(x_1,\dots,x_n) \leftrightarrow R(y_1,\dots,y_n)) && \text{(relExt, for } R \in \{<\})
\end{aligned}$$

## Key Properties

- **Decidable**: The pure equality theory is decidable.
- **Base theory**: Every arithmetic theory ($\mathbf{Q}, \mathbf{PA}, \mathbf{I}\Sigma_n, \dots$) extends $\mathbf{EQ}\, \mathcal{L}_{\mathrm{or}}$.
- **Finite axiomatization**: $\mathbf{EQ}\, \mathcal{L}_{\mathrm{or}}$ is finitely axiomatizable (5 axiom schemes).

## Hierarchy

$$\mathbf{EQ}\, \mathcal{L}_{\mathrm{or}} \;\subseteq\; \mathbf{R}_0 \;\subseteq\; \mathbf{R} \;\subseteq\; \mathbf{Q} \;\subseteq\; \mathbf{PA}^- \;\subseteq\; \cdots \;\subseteq\; \mathbf{PA}$$
$$
