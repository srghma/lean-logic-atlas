# Arithmetical Comprehension ($\mathbf{ACA}_0$)

> **Gödel Incompleteness Status:** **Triggers Gödel 1 and Gödel 2** (can formalize second-order syntax; can prove its own incompleteness).

_Arithmetical Comprehension: second-order arithmetic ($\mathbf{Z}_2$) restricted to arithmetical comprehension — only arithmetic formulas can define sets._

## Language

Second-order arithmetic language $\mathcal{L}_{\mathrm{or}}$ with:

- Number variables: $x, y, z, \dots$
- Set variables: $X, Y, Z, \dots$
- Membership: $x \in X$

## Axioms

$$\mathbf{ACA}_0 = \mathbf{Z}_2 \cup \{\text{arithmetical comprehension}\}$$

The arithmetical comprehension schema: for any arithmetic formula $\varphi(x)$ (no set quantifiers),
$$\forall n.\, (n \in X \leftrightarrow \varphi(n))$$

i.e., for any arithmetic property $\varphi$, there exists a set $X = \{n \mid \varphi(n)\}$.

## Key Properties

- **$\mathbf{ACA}\_0 \subseteq \mathbf{Z}\_2$**: $\mathbf{ACA}_0$ is a fragment of full second-order arithmetic.
- **Arithmetical comprehension only**: Sets can only be defined by arithmetic formulas (no set quantifiers).
- **Can prove Gödel 1 and 2**: $\mathbf{ACA}_0$ can formalize its own syntax.
- **Essentially undecidable**: Extends $\mathbf{Q}$.
- **Proof-theoretic strength**: $\mathbf{ACA}_0$ has the same proof-theoretic strength as $\mathbf{PA}$ (for first-order statements).

## Hierarchy

$$\mathbf{PA} \;\subseteq\; \mathbf{ACA}_0 \;\subseteq\; \mathbf{Z}_2$$
