# Polynomial Calculus ($\mathbf{PC}$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (algebraic propositional refutation system; cannot express arithmetic).

_A *Polynomial Calculus proof* from a list $F$ of input polynomials is a sequence in which each line is an input, a scalar linear combination of two earlier lines, or an earlier line multiplied by a variable (`PC.IsProof`). Proofs are listed from their last line to their first, so that a new line is added in front. A *refutation* contains the polynomial $1$. Proofs are sound: every line vanishes at every common zero of the inputs. The *size* is the sum of the numbers of supported monomials across all lines, counting repeated lines separately; the *degree* is the largest total degree of a line (value $0$ for the empty proof). Polynomials are formal, with coefficients in an arbitrary commutative semiring $R$._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{input polynomials:} &\quad F_0(x) = 0, \dots, F_{m-1}(x) = 0 \qquad (F_i \in R[x_1, \dots, x_n]) \\
\text{refutation:} &\quad 1 \in ls \qquad (\text{the constant polynomial } 1 \text{ appears as a line})
\end{aligned}
$$

## Identity, Cut, and Structural Rules

$$ \dfrac{}{F_i} \quad (\text{an input polynomial is a line})
\qquad
\dfrac{ls \text{ a proof from } F \qquad ls' \text{ a proof from } F}{ls \mathbin{+\!+} ls' \text{ a proof from } F} \quad (\mathrm{append})
$$

Proofs from the same inputs concatenate (`PC.IsProof.append`); zero lines may be stripped without increasing size or degree (`exists_nonzero`).

## Connective Rules

$$ \dfrac{p \quad q}{c \cdot p + d \cdot q} \quad (c, d \in R) \quad (\mathrm{lin}\text{, scalar linear combination})
\qquad
\dfrac{p}{x \cdot p} \quad (x \text{ a variable}) \quad (\mathrm{var\text{-}mul})
$$

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{every line vanishes at every common zero of the inputs}
&& (\texttt{IsProof.eval\_eq\_zero}, \text{ soundness}) \\
&\text{a monomial multiple of an input, and any nonzero finite linear combination of input polynomials, are derivable with size and degree bounds}
&& (\texttt{exists\_isProof\_monomial\_mul}, \texttt{exists\_isProof\_sum}) \\
&\text{over a field, PC refutability of the PCR encoding of a CNF coincides with unsatisfiability}
&& (\mathbf{PCR} \text{ encoding; soundness over any nontrivial commutative ring})
\end{aligned}$$

_References: de Rezende et al., *Automating Algebraic Proof Systems Is NP-Hard* (STOC 2021), §8.1, p. 217 — the same two rules, size $\sum_i \|p_i\|$, and degree; a refutation there ends with $1$, here it contains $1$ (equivalent after discarding the lines above it)._
$$
