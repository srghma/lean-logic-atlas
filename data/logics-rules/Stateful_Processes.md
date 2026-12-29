# Stateful Processes ($\mathbf{SP}$)

> **Gödel Incompleteness Status:** Not applicable (process calculus; not an arithmetic theory).

_A process calculus where processes communicate via message passing [Montesi2023], formalised in cslib (`Cslib.StatefulProcesses`). Used to model implementations of choreographic programs and as abstract representations compilable to executable languages. Follows a modular semantics: a **symbolic** semantics from which a **concrete** semantics is derived by adding stores (process memory) [Acclavio2026]._

## Local Signatures

A local signature $L$ provides typed local variables $L.\mathrm{Var}\;\alpha$ and local expressions $L.\mathrm{Expr}\;\alpha$ (written with the `mechExpr` notation, e.g. $\{f\;\$x\;\$y\}$).

## Prefixes

$$\mathit{prf} ::= x \coloneqq e \;\mid\; p\,!\,e \;\mid\; p\,?\,x \;\mid\; p \oplus l$$

(in cslib: `Prefix` with `assign` — assign a local variable; `sendValue` — send a value to participant $p$; `recvValue` — receive a value into $x$ from $p$; `sendLabel` — send selection label $l$ to $p$.)

## Processes

$$P ::= 0 \mid \mathit{prf}\,;\, P \mid p\;\&\;\mathit{branches} \mid \mathbf{if}\; e\; \mathbf{then}\; P_1\; \mathbf{else}\; P_2 \mid \mathrm{call}\; \mathit{proc}\;\, ps$$

(in cslib: `Process` with `nil`, `pre`, `recvLabel` — branch on a received label over a list of (label, process) pairs; `cond` — branch on a local computation with a `HasTrue` guard; `call`.)

## Symbolic Semantics

Symbolic actions:

$$\alpha ::= \mathrm{assign}\;x\;e \mid \mathrm{sendValue}\;p\;e \mid \mathrm{recvValue}\;p\;x \mid \mathrm{sendLabel}\;p\;l \mid \mathrm{recvLabel}\;p\;l \mid \mathrm{condThen}\;e \mid \mathrm{condElse}\;e$$

`Act.isInternal` holds of `assign`, `condThen`, `condElse` (actions not meant to interact with another process).

Symbolic transitions (`Process.Tr`), collected into the LTS `Process.lts`:

$$ \dfrac{}{\mathrm{pre};\mathit{prf};P \xrightarrow{\mathit{prf.toAct}} P} \qquad
\dfrac{}{\mathbf{if}\;e\;\mathbf{then}\;P_1\;\mathbf{else}\;P_2 \xrightarrow{\mathrm{condThen}\;e} P_1} \qquad
\dfrac{}{\mathbf{if}\;e\;\mathbf{then}\;P_1\;\mathbf{else}\;P_2 \xrightarrow{\mathrm{condElse}\;e} P_2}$$

$$\dfrac{(l, P) \in \mathit{branches}}{p\;\&\;\mathit{branches} \xrightarrow{\mathrm{recvLabel}\;p\;l} P}$$

**Limitations:** no process polymorphism (procedures take no process parameters); recursion is syntax-only (tail-recursive fragment).
$$
