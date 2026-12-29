# Robinson Arithmetic ($\mathbf{Q}$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1** (finitely axiomatized, essentially incomplete: any consistent extension is incomplete). **Cannot prove Gödel 2** (too weak to formalize its own syntax).

_Robinson's finitely axiomatized arithmetic. The weakest theory that can represent all recursive functions and thus triggers Gödel's first incompleteness theorem._

## Language and Formulas

Same as $\mathbf{PA}^-$: language $\mathcal{L}_{\mathrm{or}}$ with $0, 1, +, \cdot, <$.

## Axioms of $\mathbf{Q}$

$$ \begin{aligned}
&\forall a.\, a + 1 \neq 0 && \text{(succNeZero)} \\
&\forall a b.\, a + 1 = b + 1 \rightarrow a = b && \text{(succInj)} \\
&\forall a.\, a = 0 \lor \exists b.\, a = b + 1 && \text{(zeroOrSucc)} \\
&\forall a.\, a + 0 = a && \text{(addZero)} \\
&\forall a b.\, a + (b + 1) = (a + b) + 1 && \text{(addSucc)} \\
&\forall a.\, a \cdot 0 = 0 && \text{(mulZero)} \\
&\forall a b.\, a \cdot (b + 1) = a \cdot b + a && \text{(mulSucc)} \\
&\forall a b.\, a < b \leftrightarrow \exists c.\, c + (a + 1) = b && \text{(ltDef)}
\end{aligned}$$

Together with the equality axioms $\mathbf{EQ}\, \mathcal{L}_{\mathrm{or}}$.

## Key Properties

- **Finitely axiomatizable**: $\mathbf{Q}$ has exactly 7 non-logical axioms (plus equality).
- **Essentially undecidable**: Every consistent extension of $\mathbf{Q}$ is undecidable.
- ** Represents recursive functions**: $\mathbf{Q}$ can represent all recursive functions via Gödel numbering.
- **Countermodel for $\neg\forall x. x+1 \neq x$**: The structure $\omega + 1$ (natural numbers plus a top element $\top$ with $\top + 1 = \top$) models $\mathbf{Q}$ but satisfies $\exists x. x+1 = x$.

## Hierarchy

$$\mathbf{EQ}\, \mathcal{L}_{\mathrm{or}} \;\subseteq\; \mathbf{R}_0 \;\subsetneq\; \mathbf{R} \;\subsetneq\; \mathbf{Q} \;\subsetneq\; \mathbf{PA}^-$$

Note: $\mathbf{R}_0 \subsetneq \mathbf{Q}$ because $\mathbf{Q}$ proves $\forall x. x+0 = x$ but $\mathbf{R}_0$ does not (countermodel: $\omega+1$ with $\top + 0 = 0$).
$$
