# Combinatorics

## Motivation

Complexity analysis, hashing, DP state spaces, test-case design, and “how many ways?” interview questions are counting problems. Combinatorics turns structure into closed forms (or at least into binomials and factorials you can reason about).

## Core definitions and notation

### Sum and product rules

- **Sum rule:** if disjoint choices $A$ or $B$, total $|A|+|B|$.
- **Product rule:** if a sequence of independent choices, multiply the options.

### Factorials and permutations

$$
n! = n\cdot(n-1)\cdots 1, \quad 0! = 1
$$

**Permutations** (order matters): number of injective sequences of length $k$ from $n$:

$$
P(n,k) = \frac{n!}{(n-k)!}
$$

### Combinations (order does not matter)

$$
\binom{n}{k} = \frac{n!}{k!(n-k)!}
$$

Read “$n$ choose $k$”: number of $k$-subsets of an $n$-set.

**Binomial theorem:**

$$
(x+y)^n = \sum_{k=0}^{n} \binom{n}{k} x^{n-k} y^k
$$

Special case: $\sum_k \binom{n}{k} = 2^n$ (power set size).

### Stars and bars

Number of ways to place $n$ indistinguishable items into $k$ distinguishable bins (nonnegative counts):

$$
\binom{n+k-1}{k-1}
$$

For positive counts, replace $n$ with $n-k$.

### Multinomial coefficients

Ways to partition $n$ distinct items into labeled groups of sizes $n_1,\ldots,n_r$:

$$
\binom{n}{n_1,\ldots,n_r} = \frac{n!}{n_1!\cdots n_r!}
$$

### Bijection method

Show two sets have the same size by exhibiting a bijection. Often cleaner than formulas.

### Recurrences (counting by structure)

Many counts satisfy recurrences:

- Fibonacci-style tilings: $a_n = a_{n-1}+a_{n-2}$
- Catalan numbers: correctly matched parentheses, BSTs, Dyck paths:

$$
C_n = \frac{1}{n+1}\binom{2n}{n} = \sum_{i=0}^{n-1} C_i C_{n-1-i},\quad C_0=1
$$

## Key theorems / identities

$$
\begin{align*}
\binom{n}{k} &= \binom{n}{n-k} \\
\binom{n}{k} &= \binom{n-1}{k} + \binom{n-1}{k-1} \quad\text{(Pascal)} \\
k\binom{n}{k} &= n\binom{n-1}{k-1}
\end{align*}
$$

**Inclusion–exclusion (general):**

$$
\Bigl|\bigcup_{i=1}^{m} A_i\Bigr|
= \sum |A_i|
- \sum_{i<j}|A_i\cap A_j|
+ \sum_{i<j<k}|A_i\cap A_j\cap A_k|
- \cdots
+ (-1)^{m+1}|A_1\cap\cdots\cap A_m|
$$

**Pigeonhole** (from foundations): quantitative collision lower bounds.

## Worked CS examples

### 1. Password / keyspace size

Length-$\ell$ passwords over alphabet size $\sigma$: $\sigma^\ell$ (product rule). Bits of security $\approx \ell\log_2\sigma$.

### 2. Hash collision counting

Number of functions from $n$ keys to $m$ buckets: $m^n$. Number of injective ones: $P(m,n)$. Fraction injective ≈ birthday-style collision analysis when $n\sim\sqrt{m}$.

### 3. DP state spaces

“Number of subsets of size $k$” → $\binom{n}{k}$ states. “Sequences with $n$ steps of three move types” → $3^n$. Naming the combinatorial object tells you if DP is feasible.

### 4. Catalan structures

Number of binary tree shapes with $n$ nodes, valid bracket strings of length $2n$, and monotonic lattice paths under the diagonal are all $C_n$. One recurrence, many CS appearances.

### 5. Inclusion–exclusion for derangements

Derangements $!n$ (permutations with no fixed points):

$$
!n = n!\sum_{k=0}^{n}\frac{(-1)^k}{k!} \approx \frac{n!}{e}
$$

Appears in “hat check,” matching problems, and some randomized algorithm analyses.

## Common pitfalls

- Order matters vs not (permutations vs combinations)
- Distinguishable vs indistinguishable objects/bins
- Overcounting by symmetry (divide by the size of the symmetry group carefully)
- Off-by-one in stars and bars (nonnegative vs positive)
- Using $\binom{n}{k}$ when repetition is allowed (that needs stars and bars or $\binom{n+k-1}{k}$)

## Practice checklist

- [ ] Count 8-character passwords from `[a-z0-9]` and convert to bits
- [ ] Compute $\binom{10}{3}$ two ways (formula and Pascal identity)
- [ ] Explain why BST count with $n$ keys is Catalan (sketch recurrence)
- [ ] Use inclusion–exclusion: count integers $1..100$ divisible by 2 or 3 or 5
- [ ] Decide product vs sum rule for “login with email **or** phone, then a 6-digit OTP”

## Next

[Graph theory](graph-theory.md)
