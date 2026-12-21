# SKI Combinatory Logic ($\mathbf{SKI}$)

> **Gödel Incompleteness Status:** Not applicable in the strict sense (Turing-complete calculus; not an arithmetic theory, though it can encode undecidable computations).

_The SKI basis of combinatory logic, with syntax and operational semantics (reduction rules), formalised in cslib (`Cslib.SKI`). Notation: $\mathbin{\cdot}$ for application, $\mapsto$ for single-step reduction, $\twoheadrightarrow$ for multi-step reduction._

## Terms

$$t ::= S \mid K \mid I \mid t \mathbin{\cdot} t$$

(in cslib: `SKI` with constructors `S`, `K`, `I`, `app`; infix $\mathbin{\cdot}$ is `app`. The size of a term is its number of combinators.)

## Reduction Rules

Single-step reduction `Red` ($\mapsto$):

$$S\,x\,y\,z \mapsto x\,z\,(y\,z) \qquad (\texttt{red\_S})$$

$$K\,x\,y \mapsto x \qquad (\texttt{red\_K}) \qquad\qquad I\,x \mapsto x \qquad (\texttt{red\_I})$$

with congruence rules on the head and tail of an application:

$$\dfrac{x \mapsto x'}{x\,y \mapsto x'\,y} \;(\texttt{red\_head}) \qquad\qquad \dfrac{y \mapsto y'}{x\,y \mapsto x\,y'} \;(\texttt{red\_tail})$$

Multi-step reduction `MRed` ($\twoheadrightarrow$) is the reflexive-transitive closure of $\mapsto$, with derived parallel/step lemmas (`parallel_mRed`, `MRed.head`, `MRed.tail`).
