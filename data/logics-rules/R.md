# Tarski–Mostowski–Robinson Arithmetic ($\mathbf{R}$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1** (essentially undecidable: Tarski–Mostowski–Robinson 1953). **Cannot prove Gödel 2** (too weak to formalize its own syntax).

_$\mathbf{R}_0$ plus the axiom scheme saying every element is comparable to each numeral. Mutually interpretable with $\mathbf{R}_0$ and essentially undecidable._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

## Axioms of $\mathbf{R}$

$$ \begin{aligned}
&\text{All axioms of } \mathbf{R}_0 \\
&\forall n \in \mathbb{N}.\; \forall x.\, x \leq \overline{n} \lor \overline{n} \leq x && \text{(Ω₅)}
\end{aligned}$$

## Key Properties

- **Mutually interpretable with $\mathbf{R}_0$**: There is a direct interpretation $\mathbf{R}_0 \triangleright \mathbf{R}$ (Cobham translation) and $\mathbf{R} \triangleright \mathbf{R}_0$.
- **Essentially undecidable**: Every consistent extension is undecidable.
- **Not finitely axiomatizable**: Same proof as $\mathbf{R}_0$ (local finite satisfiability + no finite model).
- **Strictly stronger than $\mathbf{R}_0$**: $\mathbf{R}$ proves $\forall x. x \leq 0 \lor 0 \leq x$ (instance of Ω₅ with $n=0$), which $\mathbf{R}_0$ cannot prove.
- **$\mathbf{R} \subsetneq \mathbf{Q}$**: $\mathbf{Q}$ proves $\forall x. x+0 = x$ which $\mathbf{R}$ cannot prove (countermodel: $\omega+1$).

## Hierarchy

$$\mathbf{EQ}\, \mathcal{L}_{\mathrm{or}} \;\subseteq\; \mathbf{R}_0 \;\subsetneq\; \mathbf{R} \;\subsetneq\; \mathbf{Q} \;\subsetneq\; \mathbf{PA}^-$$
$$
