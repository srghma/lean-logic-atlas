# IMP (Imperative Language Semantics)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (the IMP language's syntax is primitive recursive and Gödel-numbered; the language can express arithmetic computation, so arithmetized extensions trigger Gödel's theorems).

_The abstract syntax of the minimal imperative programming language IMP: arithmetic expressions `AExp`, Boolean expressions `BExp`, and statements `Stmt` with assignment, sequential composition, conditional, and `while` loops. Each syntactic sort carries a canonical bijective Gödel numbering (`Denumerable`), and all syntax constructors are primitive recursive._

## Formulas and Abbreviations

$$
\begin{aligned}
AExp &::= n \;\mid\; x \;\mid\; AExp + AExp \;\mid\; AExp - AExp \;\mid\; AExp \cdot AExp \;\mid\; \dots \\
BExp &::= \mathrm{true} \;\mid\; \mathrm{false} \;\mid\; \neg BExp \;\mid\; BExp \land BExp \;\mid\; AExp = AExp \;\mid\; AExp < AExp \;\mid\; \dots \\
Stmt &::= x := AExp \;\mid\; Stmt \;\mathbin{;}\; Stmt \;\mid\; \mathrm{if}\; BExp\; \mathrm{then}\; Stmt\; \mathrm{else}\; Stmt \;\mid\; \mathrm{while}\; BExp\; \mathrm{do}\; Stmt \;\mid\; \mathrm{noop}
\end{aligned}
$$

`Stmt.noop` is the no-op statement ($x_0 := x_0$). The encodings `encodeAExp`, `encodeBExp`, `encodeStmt` and their inverses `decodeAExp`, `decodeBExp`, `decodeStmt` yield `Denumerable` instances — exact bijections (`decodeStmt_encodeStmt`, `encodeStmt_decodeStmt`).

## Identity, Cut, and Structural Rules

No proof rules in the syntax module — semantics is given by the companion modules (Hoare logic, weakest preconditions, cost Hoare) over state-transition specifications of IMP programs.

## Connective Rules

The statement constructors: assignment, sequential composition, conditional, `while` loop, and no-op; expressions are built from numerals, variables, and arithmetic/Boolean operators.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{all syntax constructors are primitive recursive}
&& (\texttt{primrec\_aexp\_*}, \texttt{primrec\_bexp\_*}, \texttt{primrec\_stmt\_*}) \\
&\text{the Gödel numbering is an exact bijection between syntax and codes}
&& (\text{denumerability})
\end{aligned}$$
$$
