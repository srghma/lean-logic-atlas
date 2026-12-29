# Existential Second-Order Logic ($\mathbf{ESO}$ / $\Sigma^1_1$)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (over finite structures ESO is decidable — satisfiability is NP-complete by Fagin's theorem — and cannot express arithmetic without additional vocabulary).

_An existential second-order sentence $\exists R_1 \dots R_k\, \varphi$ over a language $L$ quantifies finitely many relation variables $R_1, \dots, R_k$ of given arities over a first-order sentence $\varphi$ of $L$ extended by them. It holds in an $L$-structure $M$ when some relations $R_1, \dots, R_k$ on $M$ make $\varphi$ true, that is, when some expansion of $M$ by these relations is a model of $\varphi$ (Fagin; Immerman, Section 7.1). A class of finite structures is **ESO-definable** when some ESO sentence holds in exactly its members — Fagin's *generalized spectra*._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{sentence } \Phi &::= \exists R_1 \dots R_k\, \varphi \qquad (\varphi \text{ a first-order sentence over } L \cup \{R_1, \dots, R_k\}) \\
\text{relation language } \mathit{varLanguage}(k_1, \dots, k_m) &::= \{R_1^{(k_1)}, \dots, R_m^{(k_m)}\}
\end{aligned}
$$

The relation variables form the relational language `ESO.varLanguage arity`, and $\varphi$ is a sentence of first-order logic over the sum $L \mathbin{+}\mathit{varLanguage}(\bar{k})$.

## Identity, Cut, and Structural Rules

No proof rules — ESO is an evaluated syntax with expansion semantics `Sentence.Realize`: $M \models \exists \bar{R}\, \varphi$ iff some expansion $(M, \bar{R}^M) \models \varphi$.

## Connective Rules

The first-order matrix $\varphi$ is an ordinary first-order sentence; the only second-order construct is the leading block of existential relation quantifiers. First-order sentences embed via `ofSentence`.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{Fagin's theorem: the ESO-definable classes of finite structures are exactly the NP-decidable ones}
&& (\text{generalized spectra} = \mathrm{NP}) \\
&\text{ESO-definable classes contain the FO-definable ones and are closed under } \cap, \cup, \text{ and isomorphism}
&& (\text{closure properties}) \\
&\text{truth is invariant under isomorphism of expansions}
&& (\text{isomorphism invariance})
\end{aligned}$$
$$
