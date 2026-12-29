# Sazonov (Sazonov's Universal Theory of Finite Words)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (a universal theory of finite words with a polynomial-time ultrapower countermodel construction; the pure theory does not interpret arithmetic on $\mathbb{N}$).

_Theorem 3.8 of Sazonov (1980) concerns the universal theory of finite words. This is a *one-sorted* theory. Unary numbers are words of the form `encUnary n`. The language allows even arbitrary additional relation symbols, since taking a substructure requires closure only under functions; forgetting those additional relations gives the polynomial-time vocabulary. In an ultrapower of the standard words, one keeps precisely the classes represented by polynomial-time functions of one unary input — a polynomial-time ultrapower construction (cf. Bydžovský–Müller) that replaces the cut of indices in the source._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{universal theory:} &\quad universalTheory = \text{every universal sentence true of the standard words} \\
det\; \xi &::= \text{“every word has a unary index in } \xi\text{”} \\
exp &::= \text{“there exist exponentially long words”} \\
clockedSearch\; W &::= \text{“there is a program and an exponent working on all inputs in the model”}
\end{aligned}
$$

## Identity, Cut, and Structural Rules

No proof rules — the module gives semantic non-entailment results: `not_models_exp` for each sequence with the unary reindexing property, using a concrete optimal sequence `isUnaryOptimalSequence_enumeration`.

## Connective Rules

The language of finite words with unary indices; additional relation symbols may be present but are forgotten to obtain the polynomial-time vocabulary.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{the sentence } clockedSearch \text{ on finite words identifies with the existence of a polynomial-time function returning a witness on every positive instance}
&& (\texttt{standard\_clockedSearch\_iff}) \\
&\text{the countermodel rules out even non-strict length bounds, and an extra output bit makes the bound strict}
&& (\texttt{not\_models\_not\_clockedSearch}) \\
&\text{for each polynomial-time witness relation one deterministic machine meets the deadline on every input with an internal witness}
&& (\text{verified search with a binary exponent})
\end{aligned}$$

_References: Sazonov, *A logical approach to the problem “P = NP?”* (1980), Theorem 3.8 and Remark 3.9, p. 568; see also the correction in Sazonov (1981), p. 490; Bydžovský–Müller on polynomial-time ultrapowers._
$$
