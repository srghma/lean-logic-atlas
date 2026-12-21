# Calculus of Communicating Systems ($\mathbf{CCS}$)

> **Gödel Incompleteness Status:** Not applicable (process calculus; not an arithmetic theory).

_Milner's CCS [Milner80], as presented in [Sangiorgi2011], formalised in cslib (`Cslib.CCS`). The semantics (`CCS.lts`) adopts constant definitions ($K = P$): constants are defined processes, not just names._

## Actions and Processes

$$\mu ::= \mathrm{name}\, a \mid \mathrm{coname}\, a \mid \tau$$

$$P, Q ::= 0 \mid \mu.P \mid (P \mid Q) \mid (P + Q) \mid \nu a.\, P \mid \mathrm{const}\, c$$

(in cslib: `Act` with `name`/`coname`/`τ`; `Process` with `nil`, `pre`, `par`, `choice`, `res`, `const`; notation `` `(CCS| ...) ``.)

## Coactions and Visibility

Two actions are **coactions** when they are a name and its coname on the same channel:

$$\mathrm{Co}\;(\mathrm{name}\, a)\;(\mathrm{coname}\, a), \qquad \mathrm{Co}\;(\mathrm{coname}\, a)\;(\mathrm{name}\, a)$$

$\mathrm{Co}$ is symmetric (`Co.symm`); coactions are visible (`co_isVisible`), i.e. different from $\tau$. `IsVisible` holds of `name` and `coname` actions only.

## Contexts

Syntactic contexts with a single hole $\cdot$ (`Context`: `hole`, `pre`, `parL`, `parR`, `choiceL`, `choiceR`, `res`; filling written $C\langle[P]\rangle$):

$$C ::= \cdot \mid \mu.C \mid (C \mid Q) \mid (P \mid C) \mid (C + Q) \mid (P + C) \mid \nu a.\, C$$

**Completeness** (`Context.complete`): every process $P$ can be written as $C\langle[0]\rangle$ or $C\langle[\mathrm{const}\;c]\rangle$ for some context $C$.
