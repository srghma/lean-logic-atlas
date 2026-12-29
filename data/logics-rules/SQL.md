# SQL (Resolved Scalar SQL Expressions)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2** (a scalar expression semantics for SQL; database query evaluation is decidable and cannot express arithmetic in the pure fragment).

_`Expr n` is a scalar SQL expression over a row of $n$ columns: literals, typed `NULL`, column references by position (`Expr.col i` with $i : Fin\; n$, so a reference to a missing column cannot be written), the operators of `Cslib.SQL.Scalar`, `e IN (v₁, …, vₖ)` over a literal list, and `CASE WHEN c THEN a ELSE b END`._

## Formulas and Abbreviations

$$
\begin{aligned}
e &::= \text{literal} \;\mid\; \mathrm{NULL}_t \;\mid\; \mathrm{col}\; i \;\mid\; e \;op\; e \;\mid\; e \;\mathrm{IN}\; (v_1, \dots, v_k) \;\mid\; \mathrm{CASE}\; \mathrm{WHEN}\; c \;\mathrm{THEN}\; a \;\mathrm{ELSE}\; b \;\mathrm{END} \\
&\quad (i : \mathrm{Fin}\; n)
\end{aligned}
$$

`Expr.eval r e` evaluates $e$ on the row $r$. Evaluation is _strict_ and goes from left to right: every operand is evaluated, and the first error is the result. The one exception is `CASE`, which evaluates only the branch it takes, so an error in the other branch is not raised. A `WHERE` or `ON` predicate is read through `Expr.evalTruth`, which also rejects a non-boolean result.

## Identity, Cut, and Structural Rules

Moving an expression across a scope boundary is explicit: `Expr.rename ρ` reindexes the columns, and `Expr.subst σ` replaces column $i$ by an expression $σ\; i$.

## Connective Rules

The scalar operators of `Cslib.SQL.Scalar` combine subexpressions; `IN` ranges over a literal list; `CASE` selects one branch.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{evaluating a substituted expression is evaluating the original on the row of results of } σ
&& (\texttt{eval\_subst}, \text{ provided every } σ\; i \text{ succeeds}) \\
&\text{renaming is evaluation on the reindexed row}
&& (\texttt{eval\_rename}) \\
&\text{for joins (rows } Fin.append\text{), an expression moved to the left or right side reads its own side}
&& (\texttt{eval\_rename\_castAdd/natAdd}) \\
&\texttt{lowerLeft}/\texttt{lowerRight} \text{ decide whether an expression over a joined row reads only one side}
&& (\text{and return it over that side})
\end{aligned}$$

_This adapts and redesigns the expressions of `sql_equiv` (Evelyn Mitchell): references are resolved positions, the fragment is scalar, and evaluation is structural and total._
$$
