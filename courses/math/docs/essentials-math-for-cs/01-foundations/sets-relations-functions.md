# Sets, Relations, and Functions

## Motivation

Types, schemas, hash keys, graph edges, state machines, and “is this mapping invertible?” are all set/relation/function language. Discrete math and databases sit on this layer; so do bijections used in counting and cryptography.

## Core definitions and notation

### Sets

A **set** is a collection of distinct elements. Write $x \in A$, $A \subseteq B$, $\emptyset$ for empty.

Common operations:

$$
\begin{align*}
A \cup B &= \{x \mid x\in A \lor x\in B\} \\
A \cap B &= \{x \mid x\in A \land x\in B\} \\
A \setminus B &= \{x \mid x\in A \land x\notin B\} \\
A \times B &= \{(a,b) \mid a\in A,\, b\in B\} \quad\text{(Cartesian product)} \\
\mathcal{P}(A) &= \{ S \mid S \subseteq A \} \quad\text{(power set)}
\end{align*}
$$

**Cardinality** $|A|$: number of elements (finite case). For infinite sets, CS mostly needs “countable vs uncountable” intuition, not cardinal arithmetic.

**Set builder:** $\{ n \in \mathbb{Z} \mid n \bmod 2 = 0 \}$ even integers.

### Relations

A **binary relation** $R$ on $A$ (or from $A$ to $B$) is a subset of $A\times A$ (or $A\times B$). Write $a\,R\,b$ for $(a,b)\in R$.

Properties of a relation $R$ on $A$:

| Property | Meaning |
|----------|---------|
| Reflexive | $\forall a.\, a\,R\,a$ |
| Symmetric | $a\,R\,b \Rightarrow b\,R\,a$ |
| Antisymmetric | $a\,R\,b \land b\,R\,a \Rightarrow a=b$ |
| Transitive | $a\,R\,b \land b\,R\,c \Rightarrow a\,R\,c$ |

Special relations:

- **Equivalence relation:** reflexive + symmetric + transitive. Partitions $A$ into **equivalence classes**.
- **Partial order:** reflexive + antisymmetric + transitive (e.g. $\subseteq$, dependency orders, topological constraints).
- **Total (linear) order:** partial order where every pair is comparable.

### Functions

A **function** $f: A \to B$ assigns each $a\in A$ exactly one $f(a)\in B$.

- **Domain** $A$, **codomain** $B$, **image** $f(A)=\{f(a)\mid a\in A\}$
- **Injective (1-1):** $f(a_1)=f(a_2)\Rightarrow a_1=a_2$
- **Surjective (onto):** $\forall b\in B.\, \exists a.\, f(a)=b$
- **Bijective:** injective and surjective — invertible; $|A|=|B|$ when finite

Composition: $(g\circ f)(a) = g(f(a))$. Identity: $\mathrm{id}_A(a)=a$.

### Counting with functions (preview)

For finite $A,B$:

- Number of functions $A\to B$: $|B|^{|A|}$
- Number of injections (if $|A|\le|B|$): $P(|B|,|A|)=|B|!/(|B|-|A|)!$
- Number of bijections ($|A|=|B|=n$): $n!$

See [Combinatorics](../02-discrete/combinatorics.md).

## Key theorems / identities

- **De Morgan for sets:** $\overline{A\cup B}=\overline{A}\cap\overline{B}$, $\overline{A\cap B}=\overline{A}\cup\overline{B}$
- **Inclusion–exclusion (two sets):** $|A\cup B|=|A|+|B|-|A\cap B|$
- **Equivalence ⇒ partition:** classes are nonempty, disjoint, and cover $A$
- **Pigeonhole principle:** if $n$ pigeons go into $m<n$ holes, some hole has at least two. Strengthened: some hole has at least $\lceil n/m\rceil$.
- **Schröder–Bernstein (awareness):** if there are injections in both directions between two sets, a bijection exists — useful conceptual tool for infinite cardinalities.

## Worked CS examples

### 1. Hashing as a function

A hash $h: U \to \{0,\ldots,m-1\}$ is a function from keys to buckets. Collisions are $h(k_1)=h(k_2)$ with $k_1\neq k_2$ — failure of injectivity. Uniform hashing assumptions are probability statements about this function family ([Probability](../03-probability/probability.md)).

### 2. Equivalence classes and union–find

“Same connected component” is an equivalence relation on graph vertices. Union–find maintains the partition. Path compression is an implementation detail; the mathematical object is the equivalence classes.

### 3. Partial orders and build systems

File $A$ depends on $B$ induces a partial order on build targets (if acyclic). A topological order exists iff the dependency graph is acyclic, that is, iff the transitive closure of the dependency relation is a strict partial order.

### 4. Bijection for encoding

Encoding $k$-subsets of $\{1,\ldots,n\}$ as integers $0.. \binom{n}{k}-1$ is designing a bijection. Ranking/unranking combinatorial objects is applied bijective thinking.

### 5. Pigeonhole in algorithms

Among any 13 integers, two have difference divisible by 12 (remainders $\bmod 12$ are 12 holes). In CS: birthday paradox / collision bounds are probabilistic pigeonhole cousins.

## Common pitfalls

- Confusing $\subseteq$ with $\in$ (`{1} ⊆ {1,2}` vs `1 ∈ {1,2}`)
- Calling a relation a function when some inputs have multiple or zero images
- “Inverse function” when the map is not bijective (partial inverses / left-right inverses are subtler)
- Assuming every partial order is total
- Writing $A \times B$ when you meant multiset or bag semantics (SQL)

## Practice checklist

- [ ] Prove that “same string length” is an equivalence relation on finite strings; describe the classes
- [ ] Decide injective / surjective / bijective for $f:\mathbb{Z}\to\mathbb{Z}$, $f(n)=2n$
- [ ] Count functions from a 3-element set of roles to a 5-element set of permissions
- [ ] Give a CS example of a partial order that is not total
- [ ] Apply pigeonhole: show that in any set of 13 people, two share a birth-month (assume 12 months)

## Next

Return to [section README](README.md), then continue to [02 Discrete](../02-discrete/README.md).
