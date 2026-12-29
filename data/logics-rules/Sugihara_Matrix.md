# Three-Element Sugihara Matrix ($\mathbf{Sugihara}$)

> **Gödel Incompleteness Status:** **Not applicable** (many-valued semantics for relevance logic; not a logic capable of expressing arithmetic).

_Three-valued matrix semantics for the implicational relevance logic $\mathbf{R^\to}$: values $\{-1, 0, 1\}$ with designated values $\{0, 1\}$. Used to show that weakening is not valid in $\mathbf{R^\to}$. Formalized as `Relevance.sugiharaImp` in `RequestProject/Relevance/Sugihara.lean`._

## Formulas and Abbreviations

Values $\{-1, 0, 1\}$ (encoded as $0, 1, 2 : \mathrm{Fin}\; 3$ in Lean); **designated values**: $0$ and $1$.

The implication of the Sugihara matrix:

$$a \to b = \begin{cases} \max(-a,\; b) & \text{if } a \le b \\ \min(-a,\; b) & \text{if } a > b \end{cases}$$

As a table (row $a$, column $b$):

$$ \begin{array}{c|ccc}
\to & -1 & 0 & 1 \\ \hline
-1 & 1 & 1 & 1 \\
0 & -1 & 0 & 1 \\
1 & -1 & -1 & 1
\end{array}$$

Evaluation of a formula under a valuation $v$: $\llbracket X \rrbracket = v(X)$, $\llbracket A \to B \rrbracket = \llbracket A \rrbracket \to \llbracket B \rrbracket$.

## Identity, Cut, and Structural Rules

**Soundness:** every theorem of Church's system for $\mathbf{R^\to}$ takes a designated value under every valuation:

$$\vdash A \;\Longrightarrow\; \llbracket A \rrbracket_v \in \{0, 1\} \quad \text{for all valuations } v$$

## Key Facts

$$\begin{aligned}
&p \to (q \to p) \text{ is \textbf{not} valid for distinct variables } p, q \;(\text{weakening axiom } K \text{ fails}) \\
&p \to p \text{ is valid, but } q \vdash p \to p \text{ is not } (q \text{ would be unused}) \\
&\text{The weakening rule is not admissible in the sequent calculus } \mathbf{LR^\to}.
\end{aligned}$$
$$
