# First-Order Interpretation

> **Gödel Incompleteness Status:** **Not applicable** (framework, not a logic).

_Direct and mutual first-order interpretations between theories. A framework for relating different first-order theories._

## Direct Interpretation

A **direct interpretation** $\pi$ from a theory $T$ in language $L_1$ to a language $L_2$ consists of:

$$ \begin{aligned}
&\mathrm{domain}: && \text{a } L_1\text{-formula defining the domain of the interpretation} \\
&\mathrm{rel}: && \text{for each } k\text{-ary relation } R \text{ of } L_2, \text{ an } L_1\text{-formula} \\
&\mathrm{func}: && \text{for each } k\text{-ary function } f \text{ of } L_2, \text{ an } L_1\text{-formula defining its graph}
\end{aligned}$$

with conditions:

$$\begin{aligned}
&T \vdash \exists x.\, \mathrm{domain}(x) && \text{(domain nonempty)} \\
&T \vdash \forall \vec{x}.\, (\bigwedge_i \mathrm{domain}(x_i)) \rightarrow \exists! y.\, \mathrm{domain}(y) \land \mathrm{func}_f(\vec{x}, y) && \text{(func defined)} \\
&T \vdash \forall x y.\, \mathrm{domain}(x) \land \mathrm{domain}(y) \rightarrow (R_{=}(x, y) \leftrightarrow x = y) && \text{(preserve equality)}
\end{aligned}$$

## Translation

Given a direct interpretation $\pi$, formulas in $L_2$ are translated to formulas in $L_1$:

$$\begin{aligned}
&\forall_{[\pi]} \varphi := \forall x.\, (\mathrm{domain}(x) \rightarrow \varphi) \\
&\exists_{[\pi]} \varphi := \exists x.\, (\mathrm{domain}(x) \land \varphi)
\end{aligned}$$

Atomic relations and functions are translated using $\pi.\mathrm{rel}$ and $\pi.\mathrm{func}$.

## Mutual Interpretation

Two theories $T_1$ and $T_2$ are **mutually interpretable** ($T_1 \bowtie T_2$) if there exist direct interpretations $T_1 \triangleright T_2$ and $T_2 \triangleright T_1$.

## Key Properties

- **Interpretability**: $T_1 \triangleright T_2$ means every theorem of $T_2$ translates to a theorem of $T_1$.
- **Mutual interpretability**: $T_1 \bowtie T_2$ is an equivalence relation.
- **Example**: $\mathbf{R}_0 \bowtie \mathbf{R}$ (Cobham's theories are mutually interpretable).
- **Essential undecidability**: If $T_1 \triangleright T_2$ and $T_2$ is essentially undecidable, then $T_1$ is also essentially undecidable.
$$
