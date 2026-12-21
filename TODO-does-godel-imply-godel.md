> Are there logics where 1 is provable but not 2 or vice versa? or one godel entails the other?

No, they can come apart. Both theorems are about **theories** (axioms plus proof rules) rather than logics as such.

**G1 holds but G2 fails**

The best-known examples are Dan Willard's **self-verifying theories**. These are consistent, effectively axiomatized arithmetic theories that prove their own consistency, formulated for tableau-style proofs. They avoid G2 by not proving that multiplication is total, but they can still represent enough computation for G1 to apply.

**Weak theories, where it depends on the formulation**

Robinson's $\mathbf{Q}$ is essentially incomplete, so G1 holds. The textbook proof of G2 doesn't go through, because $\mathbf{Q}$ lacks induction and can't verify the derivability conditions. Stronger techniques (notably Pudlák's) still give versions of G2 for it, so it is not a counterexample to G2.

**G2 without G1**

There is no interesting example in the usual setting. To state G2, a theory must be able to talk about its own proofs, and that normally brings enough arithmetic for G1 too. Complete theories such as Presburger arithmetic or real closed fields escape both, since they can't express their own consistency in the required way.

**Does one entail the other?**

G2 gives G1 only with an extra soundness assumption. If $T$ satisfies G2's conditions, then $T \nvdash \mathrm{Con}(T)$. If $T$ is also $\Sigma_1$-sound, then $T \nvdash \neg\mathrm{Con}(T)$, so $\mathrm{Con}(T)$ is independent.

Without soundness this fails: $\mathbf{PA} + \neg\mathrm{Con}(\mathbf{PA})$ is consistent and _refutes_ its own consistency statement. It is still incomplete, but you need Rosser's sentence to show it.

In the other direction, G1 alone does not give G2, as Willard's theories show. The usual proof of G2 formalizes half of G1 _inside_ $T$, which takes extra strength.

**What this means for your red marking**

With your definition, pure $\mathbf{SOL}$ and $\mathbf{HOL}$ as written (deductive rules, no axiom of infinity) **shouldn't count as triggering G1/G2 in this sense**. They have a consistent, complete, decidable extension: assume there is exactly one individual. So they don't force any arithmetic.

Add an axiom of infinity and both theorems apply, provided the result is consistent. Under full semantics, pure $\mathbf{SOL}$ is incomplete in a different sense: no sound, effective proof system captures all its validities. I'd reword the color note to say which of these you mean.
