# Oracle Comp (Typed Oracle Computations)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a typed programming-language semantics for oracle programs; arithmetic would require an arithmetized oracle model).

_`OracleComp spec α` is a *terminating* program with typed oracle calls described by the specification `spec : OracleSpec ι`, which gives the response type `spec q` of each query `q : ι`. A specification is the data of a polynomial functor, and programs are its `PFunctor.FreeM`. Ordinary `do` notation applies when intermediate and result types share a universe; across different universes, programs use the free monad's explicit heterogeneous `bind` and `map`._

## Formulas and Abbreviations

$$
\begin{aligned}
\text{oracle specification } spec &::= \text{a polynomial functor giving the response type } spec\; q \text{ of each query } q : \iota \\
\text{program } M &::= \text{return } a \;\mid\; M \gg\!\!= f \;\mid\; \mathrm{query}\; q \;\mid\; \dots \qquad (M : OracleComp\; spec\; \alpha)
\end{aligned}
$$

The query, response, and result types may live in independent universes; the program itself lives in their maximum. Neither termination nor a bound on the number of queries asserts computational efficiency — that requires a separate machine-realizability predicate. Unbounded loops and nontermination are outside this language; bounded iteration uses Lean recursion.

## Identity, Cut, and Structural Rules

Programs form a free monad: `return` and heterogeneous `bind` sequence computations; `OracleComp.induction` gives structural induction on oracle programs.

## Connective Rules

$$ \dfrac{}{\mathrm{return}; a} \quad \dfrac{M \quad f}{M \gg!!= f} \quad \dfrac{q : \iota}{\mathrm{query}; q} \quad (\text{one typed oracle call})
$$

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{interpretation in any same-universe monad by answering each call with a handler (}interpret\text{), preserving sequencing; interpretations compose}
&& (\texttt{interpret\_interpret}) \\
&\text{heterogeneous call substitution into another } OracleComp \text{ composes, and on a single universe agrees with } interpret
&& (\texttt{substitute\_substitute}, \texttt{substitute\_eq\_interpret}) \\
&\text{read-only and memoryless handlers inside } StateT \text{ leave the state unchanged}
&& (\texttt{run\_interpret\_readOnly/stateless})
\end{aligned}$$

_The design follows VCVio (Devon Tuma, Quang Dao, and collaborators): `OracleSpec` and `OracleComp` are their definitions, and `interpret` is their `simulateQ`._
$$
