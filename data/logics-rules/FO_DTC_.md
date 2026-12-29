# FO(DTC) (First-Order Logic with Deterministic Transitive Closure)

> **Gödel Incompleteness Status:** **Cannot prove Gödel 1 or Gödel 2 in its pure form** (over finite ordered structures FO(DTC) captures L, hence is decidable; pure FO(DTC) cannot express arithmetic).

_FO(DTC) extends first-order logic with the *deterministic transitive closure* operator. The deterministic reduct of a relation $r$ keeps an edge $x \rightarrow y$ only when $y$ is the unique $r$-successor of $x$; DTC is the reflexive transitive closure of this reduct: starting at the source tuple, it follows the unique successor as long as one exists. **FO(DTC) reuses the syntax of FO(TC)**: a formula is an `Operator.Formula L TC.shape Γ α` read with `DTC.interpretation`; only the meaning of the closure node differs. Since taking the deterministic reduct is not monotone in the body, there is no positivity policy: deterministic closure may occur at any polarity, nested to any depth._

## Formulas and Abbreviations

$$
\begin{aligned}
A, B &::= \dots \;\mid\; \mathrm{TC}^{k}\, (\bar{x}, \bar{y})\, \lambda \bar{x}\bar{y}.\, \varphi(\bar{x}, \bar{y}, \bar{z}) \quad (\text{closure node, width } k) \\
\mathrm{DTC}\text{-semantics:} &\quad \bar{a} \text{ reaches } \bar{b} \text{ by following unique successors of } \varphi
\end{aligned}
$$

The translation `toTC` rewrites every closure body $\varphi(\bar{x}, \bar{y})$ into $\varphi(\bar{x}, \bar{y}) \land \neg \exists \bar{z}\, (\varphi(\bar{x}, \bar{z}) \land \bar{z} \neq \bar{y})$, which expresses the deterministic reduct; read with TC semantics, the result means what the original formula means with DTC semantics — embedding FO(DTC) into FO(TC).

## Identity, Cut, and Structural Rules

No proof rules — the semantics `DTC.interpretation` is given in terms of `Relation.ReflTransGen` of the reduct: $\bar{a}$ reaches $\bar{b}$ iff there is a finite path in the deterministic reduct from $\bar{a}$ to $\bar{b}$.

## Connective Rules

The closure node binds two $k$-tuples in one formula body and is applied to two $k$-tuples of terms; free parameters are held fixed along the path, and bodies may contain nested closure operators. Width zero is allowed.

## Additional Laws (if applicable)

$$ \begin{aligned}
&\text{on deterministic bodies, deterministic closure coincides with ordinary closure}
&& (\text{interpretation\_iff\_of\_rightUnique}) \\
&\text{the translation } toTC \text{ preserves meaning from DTC to TC semantics}
&& (\mathbf{FO(DTC)} \subseteq \mathbf{FO(TC)}) \\
&\text{over finite ordered structures, FO(DTC) captures L (Immerman, Theorem 4.2)}
&& (\text{complexity capture})
\end{aligned}$$
$$
