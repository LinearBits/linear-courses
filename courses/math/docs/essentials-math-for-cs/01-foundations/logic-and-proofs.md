# Logic and Proofs

## Motivation

Computer science is applied logic with deadlines. Specs, type systems, boolean circuits, SAT, database queries, and correctness arguments all live here. If you cannot parse $\forall x.\exists y.P(x,y)$, you will misread API contracts, security policies, and papers.

## Core definitions and notation

### Propositional logic

A **proposition** is a statement that is true or false.

| Connective | Symbol | Meaning |
|------------|--------|---------|
| Conjunction | $P \land Q$ | Both |
| Disjunction | $P \lor Q$ | At least one (inclusive) |
| Negation | $\lnot P$ | Not |
| Implication | $P \Rightarrow Q$ | If $P$ then $Q$ |
| Biconditional | $P \Leftrightarrow Q$ | Iff |

**Truth table for implication** (the usual trap):

| $P$ | $Q$ | $P \Rightarrow Q$ |
|-------|-------|---------------------|
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |

False premises make implications vacuously true. In specs: “if the request is authenticated, then authorize” does not constrain unauthenticated requests.

**Useful equivalences:**

$$
\begin{align*}
P \Rightarrow Q &\equiv \lnot P \lor Q \\
\lnot(P \land Q) &\equiv \lnot P \lor \lnot Q \quad\text{(De Morgan)} \\
\lnot(P \lor Q) &\equiv \lnot P \land \lnot Q \\
P \Rightarrow Q &\equiv \lnot Q \Rightarrow \lnot P \quad\text{(contrapositive)}
\end{align*}
$$

### Predicate logic

Predicates have variables. Quantifiers bind them:

- $\forall x.\, P(x)$ — for all $x$, $P(x)$
- $\exists x.\, P(x)$ — there exists an $x$ such that $P(x)$

**Negating quantifiers:**

$$
\lnot \forall x.\, P(x) \equiv \exists x.\, \lnot P(x), \qquad
\lnot \exists x.\, P(x) \equiv \forall x.\, \lnot P(x)
$$

**Order matters.** $\forall x.\exists y.\, \mathrm{loves}(x,y)$ (“everyone loves someone”) is not $\exists y.\forall x.\, \mathrm{loves}(x,y)$ (“someone is loved by everyone”).

### Proof techniques you need

1. **Direct proof** — assume $P$, derive $Q$.
2. **Proof by contrapositive** — prove $\lnot Q \Rightarrow \lnot P$.
3. **Proof by contradiction** — assume $P \land \lnot Q$, derive absurdity.
4. **Proof by cases** — cover a partition of possibilities.
5. **Construction** — exhibit an object that satisfies the claim (common for “there exists”).
6. **Induction** — on $\mathbb{N}$ or on structure (trees, lists, ASTs).

### Mathematical induction

To prove $P(n)$ for all integers $n \ge n_0$:

1. **Base case:** prove $P(n_0)$.
2. **Inductive step:** assume $P(k)$ for some $k \ge n_0$ (**inductive hypothesis**), prove $P(k+1)$.

**Strong induction:** assume $P(n_0),\ldots,P(k)$ and prove $P(k+1)$. Useful for recurrence relations and “any integer factors into primes.”

**Structural induction:** induct on the shape of a recursively defined object (binary trees, formulas, programs).

### Loop invariants (induction for code)

A **loop invariant** $I$ is a predicate such that:

1. $I$ holds before the loop starts
2. If $I$ holds at the start of an iteration and the loop body runs, $I$ still holds afterward
3. When the loop exits, $I$ plus the exit condition imply the postcondition

This is induction on the iteration count.

## Key theorems / identities

- **Law of excluded middle** (classical): $P \lor \lnot P$.
- **Modus ponens:** from $P$ and $P \Rightarrow Q$, conclude $Q$.
- **Resolution / CNF thinking:** SAT solvers and many verification tools work after converting formulas to conjunctive normal form.
- **Well-ordering principle:** every nonempty subset of $\mathbb{N}$ has a least element — equivalent workhorse to induction.

## Worked CS examples

### 1. Contrapositive in API design

Claim: “If the token is valid, the handler returns 200.”  
Contrapositive: “If the handler did not return 200, the token was not valid.”  
Useful when debugging from response codes backward to causes—but only if the original claim was actually true (status codes have other failure modes).

### 2. Induction on binary trees

Claim: a full binary tree with $n$ internal nodes has $n+1$ leaves.

- Base: a single leaf has $0$ internal nodes and $1$ leaf.
- Step: a tree is root + left subtree + right subtree with $n_L + n_R + 1$ internal nodes; by the IH its leaves number $(n_L+1)+(n_R+1)=n+1$.

The skill is matching the inductive structure to the recursive data structure.

### 3. Loop invariant for binary search

Invariant idea: if the target exists, it lies in `lo..hi` (inclusive bounds depending on implementation). Each iteration shrinks the range while preserving the invariant; exit implies not found or found at `mid`.

### 4. Quantifiers in security policies

“Every user has a role” is $\forall u.\exists r.\, \mathrm{HasRole}(u,r)$.  
“There is a role that every user has” is $\exists r.\forall u.\, \mathrm{HasRole}(u,r)$.  
Confusing these is how you ship a broken authorization rule.

## Common pitfalls

- Treating $\Rightarrow$ as causation or temporal “then”
- Forgetting inclusive-or for $\lor$
- Swapping quantifier order
- Induction that assumes $P(k)$ but never uses it (or skips the base)
- “Proof by example” (one case is not $\forall$)
- Off-by-one in induction bounds (`n ≥ 0` vs `n ≥ 1`)

## Practice checklist

- [ ] Negate $\forall x.\exists y.\, (P(x) \Rightarrow Q(x,y))$ correctly
- [ ] Rewrite an implication as a disjunction and as a contrapositive
- [ ] Write a base + inductive step for “merge sort uses $O(n\log n)$ comparisons” at the recurrence level
- [ ] State a loop invariant for insertion sort’s outer loop
- [ ] Explain why $\exists\forall$ and $\forall\exists$ differ with a one-sentence CS story

## Next

[Sets, relations, and functions](sets-relations-functions.md)
