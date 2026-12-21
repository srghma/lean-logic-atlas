# Strong Kleene Three-Valued Logic Algebra ($\mathbf{K3}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (finite-valued, decidable; cannot express arithmetic).

_The truth values of Kleene's strong three-valued logic [Kleene1952] as an **algebra**: a bounded linear order $\mathrm{false} < \mathrm{unknown} < \mathrm{true}$ (the truth order) with meet, join, and complement giving Kleene's conjunction, disjunction, and negation. These are also the truth values of SQL [Codd1979], where a comparison involving $\mathrm{NULL}$ evaluates to $\mathrm{unknown}$. Formalised in cslib (`Cslib.Logic.Kleene`)._

## Truth Values and Truth Order

$$\mathrm{Value} ::= \mathrm{true} \mid \mathrm{false} \mid \mathrm{unknown}$$

$$\mathrm{false} < \mathrm{unknown} < \mathrm{true} \qquad (\text{linear order, bounded: } \bot = \mathrm{false},\ \top = \mathrm{true})$$

## Connectives

Meet $\sqcap$ (Kleene $\land$) and join $\sqcup$ (Kleene $\lor$):

$$\mathrm{false} \sqcap a = \mathrm{false}, \qquad \mathrm{true} \sqcap a = a, \qquad \mathrm{false} \sqcup a = a, \qquad \mathrm{true} \sqcup a = \mathrm{true}$$

Complement ${}^c$ (Kleene $\neg$): swaps $\mathrm{true}$ and $\mathrm{false}$, fixes $\mathrm{unknown}$:

$$\mathrm{true}^c = \mathrm{false}, \qquad \mathrm{false}^c = \mathrm{true}, \qquad \mathrm{unknown}^c = \mathrm{unknown}, \qquad a^{cc} = a$$

**De Morgan laws** (`compl_inf`, `compl_sup`):

$$(a \sqcap b)^c = a^c \sqcup b^c, \qquad (a \sqcup b)^c = a^c \sqcap b^c$$

The embedding $\mathrm{ofBool}$ commutes with all operations: $\mathrm{ofBool}\;(!b) = (\mathrm{ofBool}\;b)^c$, $\mathrm{ofBool}\;(a \mathrel{\&\&} b) = \mathrm{ofBool}\;a \sqcap \mathrm{ofBool}\;b$, $\mathrm{ofBool}\;(a \mathrel{||} b) = \mathrm{ofBool}\;a \sqcup \mathrm{ofBool}\;b$.

## Information Order

The **information order** $\sqsubseteq$ (`InfoLE`) is distinct from the truth order: $\mathrm{unknown}$ lies below every value, and the definite values are incomparable — the flat domain on $\mathrm{Bool}$:

$$a \sqsubseteq b \iff a = \mathrm{unknown} \lor a = b$$

Every operation is **monotone** in $\sqsubseteq$, and $\sqcap$, $\sqcup$, ${}^c$ are the **greatest monotone extensions** of $\&\&$, $||$, $!$ (`infoLE_inf_of_extends` etc.); ${}^c$ is the only monotone extension of $!$ (`eq_compl_of_extends`).
