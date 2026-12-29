# PCA (Partial Combinatory Algebras)

> **Gödel Incompleteness Status:** **Can prove Gödel 1 and Gödel 2** (Kleene's first model on $\mathbb{N}$ — indices of partial recursive functions — interprets arithmetic, so realizability over it triggers Gödel's theorems).

_A *partial combinatory algebra* (pca) is a set $A$ with a partial binary application, written $a \cdot b$, and two elements $k$ and $s$ such that, for all $a$, $b$ and $c$: $k \cdot a \cdot b = a$; $s \cdot a \cdot b$ is defined; and $s \cdot a \cdot b \cdot c \simeq (a \cdot c) \cdot (b \cdot c)$, where $\simeq$ is *Kleene equality*: one side is defined exactly when the other is, and then they are equal. Application associates to the left, and an application is defined only when its two arguments are. Pcas are the models of realizability: Kleene's first model on the natural numbers (indices of partial recursive functions) and his second model on Baire space are the standard examples._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{application:} &\quad a \cdot b : Part\; A \qquad (\text{a partial value}) \\
\text{Kleene equality:} &\quad x \simeq y \;\hat{=}\; x = y \text{ in } Part\; A \\
\text{combinators:} &\quad k \cdot a \cdot b = a, \qquad s \cdot a \cdot b \cdot c \simeq (a \cdot c) \cdot (b \cdot c)
\end{aligned}
$$

Application of two partial values, `ap app x y`, is defined when $x$ and $y$ are and `app` is defined at their values.

## Identity, Cut, and Structural Rules

Terms with variables in $Fin\; n$ and constants in the carrier have partial values `eval`. **Combinatory completeness**: every term built from variables, constants, and application can be abstracted over its last variable — `abs` is bracket abstraction, and `dom_eval_abs` / `ap_eval_abs` say that the abstraction always denotes and that applying it to $a$ evaluates the term with $a$ in place of the last variable. The identity combinator is $i = s \cdot k \cdot k$, with `app_i`: $i \cdot a = a$. A _sub-pca_ is a subset containing $k$ and $s$ and closed under application.

## Connective Rules

No inference rules — the pca axioms are the two combinatory equations above, with Kleene equality.

## Additional Laws (if applicable)

$$ \begin{aligned}
&i \cdot a = a
&& (\texttt{app\_i}) \\
&\text{bracket abstraction always denotes, and applying it evaluates the term}
&& (\text{combinatory completeness}) \\
&\text{Kleene's first model on } \mathbb{N} \text{ and second model on Baire space are standard pcas}
&& (\text{realizability models})
\end{aligned}$$

_A pca is a `structure` on its carrier rather than a class, because realizability uses many pcas on one carrier (Kleene's first model relative to each oracle lives on $\mathbb{N}$; sub-pcas share the ambient application). The axioms follow van Oosten, Chapter 1, §1.1, which does not require $k \neq s$._
$$
