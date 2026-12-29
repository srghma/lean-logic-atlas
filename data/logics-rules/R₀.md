# Cobham's Theory ($\mathbf{R}_0$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1** (essentially undecidable: Tarski–Mostowski–Robinson 1953). **Cannot prove Gödel 2** in the Lean formalization (the incomplete theorem additionally needs $[\mathbf{T}.\Delta_1]$ and $[\mathrm{SoundOnHierarchy}\; \mathbf{\Sigma}_1]$ instances not provided for $\mathbf{R}_0$ — but G1 applies via essential undecidability).

_The weakest arithmetic theory in the Tarski–Mostowski–Robinson hierarchy. Has numeral axioms for addition and multiplication but lacks the full bounded-quantifier axiom._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

## Axioms of $\mathbf{R}_0$

$$ \begin{aligned}
&\text{All equality axioms } \mathbf{EQ}\, \mathcal{L}_{\mathrm{or}} \\
&\forall n m \in \mathbb{N}.\; \overline{n} + \overline{m} = \overline{n+m} && \text{(Ω₁)} \\
&\forall n m \in \mathbb{N}.\; \overline{n} \cdot \overline{m} = \overline{n \cdot m} && \text{(Ω₂)} \\
&\forall n \in \mathbb{N}.\; \forall x.\, x < \overline{n} \leftrightarrow \bigvee_{i < n} x = \overline{i} && \text{(Ω₃)}
\end{aligned}$$

where $\overline{n}$ denotes the numeral for $n$.

## Key Properties

- **Locally finitely satisfiable**: Every finite subset has a finite model ($\mathrm{Fin}(N+1)$ for large enough $N$).
- **No finite model**: $\mathbf{R}_0$ has no finite model (the numerals are all distinct).
- **Not finitely axiomatizable**: Follows from local finite satisfiability + no finite model.
- **Essentially undecidable**: Proved in `R0/Undecidability.lean`.
- **$\Sigma_1$-complete**: Any $\Sigma_1$ sentence true in $\mathbb{N}$ is provable in any extension of $\mathbf{R}_0$.

## Countermodels

- **$\omega + 1$** (with $\top + 0 = 0$): models $\mathbf{R}_0$ but $\neg \forall x. x+0 = x$.
- **$\mathbb{N}$ with isolated point** ($\top$ incomparable to all naturals): models $\mathbf{R}_0$ but $\neg \forall x. x \leq 0 \lor 0 \leq x$.

## Hierarchy

$$\mathbf{EQ}\, \mathcal{L}_{\mathrm{or}} \;\subseteq\; \mathbf{R}_0 \;\subsetneq\; \mathbf{R} \;\subsetneq\; \mathbf{Q} \;\subsetneq\; \mathbf{PA}^-$$
$$
