# Asymptotics and Complexity

## Motivation

Big-O is how CS compares algorithms without stopwatching every input. It is mathematics about **function growth**, then applied to time/space as functions of input size.

## Core definitions and notation

Let $f,g:\mathbb{N}\to\mathbb{R}_{\ge 0}$ (ignore tiny $n$ issues; asymptotics care about large $n$).

$$
\begin{align*}
f(n)=O(g(n)) &\iff \exists\, c>0,\, n_0:\ \forall n\ge n_0,\ f(n)\le c\,g(n) \\
f(n)=\Omega(g(n)) &\iff \exists\, c>0,\, n_0:\ \forall n\ge n_0,\ f(n)\ge c\,g(n) \\
f(n)=\Theta(g(n)) &\iff f=O(g)\ \text{and}\ f=\Omega(g) \\
f(n)=o(g(n)) &\iff f(n)/g(n)\to 0 \\
f(n)=\omega(g(n)) &\iff f(n)/g(n)\to\infty
\end{align*}
$$

**Reading:** $O$ upper bound (up to constant), $\Omega$ lower bound, $\Theta$ tight, $o$ strictly slower growth.

### Common hierarchy (slow → fast)

$$
1 \prec \log n \prec \sqrt{n} \prec n \prec n\log n \prec n^2 \prec n^3 \prec 2^n \prec n! \prec n^n
$$

($\prec$ means “grows strictly slower” in the usual CS ranking.)

### Recurrences

**Master theorem** for $T(n)=aT(n/b)+f(n)$ with $a\ge 1$, $b>1$. Let $c_{\mathrm{crit}}=\log_b a$.

1. If $f(n)=O(n^{c_{\mathrm{crit}}-\varepsilon})$ for some $\varepsilon>0$, then $T(n)=\Theta(n^{c_{\mathrm{crit}}})$.
2. If $f(n)=\Theta(n^{c_{\mathrm{crit}}}\log^{k} n)$ for $k\ge 0$, then $T(n)=\Theta(n^{c_{\mathrm{crit}}}\log^{k+1} n)$.  
   Common special case $k=0$: $f(n)=\Theta(n^{c_{\mathrm{crit}}})$ ⇒ $T(n)=\Theta(n^{c_{\mathrm{crit}}}\log n)$.
3. If $f(n)=\Omega(n^{c_{\mathrm{crit}}+\varepsilon})$ for some $\varepsilon>0$ and regularity $a f(n/b)\le c f(n)$ for $c<1$ and large $n$, then $T(n)=\Theta(f(n))$.

**Examples:** mergesort $a=2,b=2,f=\Theta(n)$ ⇒ case 2 ⇒ $\Theta(n\log n)$.  
Strassen-style $T(n)=7T(n/2)+\Theta(n^2)$: $c_{\mathrm{crit}}=\log_2 7\approx 2.81>2$ ⇒ case 1 ⇒ $\Theta(n^{\log_2 7})$.

**Unfolding / tree method:** draw recursion tree, sum costs per level — builds intuition when Master does not apply cleanly.

**Substitution:** guess $T(n)\le cn\log n$, prove by induction (strengthen the guess with lower-order terms if the induction fails). This is the workhorse when the form is awkward.

**Akra–Bazzi / annihilators:** advanced tools for uneven splits or linear nonhomogeneous recurrences.

### Complexity classes (map, not a course)

| Class | Informal |
|-------|----------|
| **P** | Decidable in poly time on deterministic TM |
| **NP** | Verifiable in poly time; “guess + check” |
| **NP-complete** | Hardest in NP under poly-time reductions |
| **PSPACE** | Poly space |
| **EXPTIME** | Exponential time |

**Polynomial reductions:** $A\le_p B$ means $A$ is “no harder than” $B$ up to poly overhead. Proving NP-hardness = reduce a known hard problem to yours.

## Key theorems / identities

- Limit test: if $\lim f/g = L\in(0,\infty)$ then $f=\Theta(g)$; if $0$ then $f=o(g)$; if $\infty$ then $g=o(f)$
- $\log_b n = \Theta(\log_2 n)$ — log base is a constant factor
- Stirling: $n!\sim\sqrt{2\pi n}\,(n/e)^n$ — explains $n!$ growth
- **Cook–Levin (awareness):** SAT is NP-complete — starting point for hardness proofs

## Worked CS examples

### 1. Loop analysis

```text
for i in 1..n:
  for j in 1..i:
    O(1) work
```

Inner work $i$ → total $\sum_{i=1}^n i=\Theta(n^2)$.

### 2. Divide and conquer

Mergesort: $T(n)=2T(n/2)+\Theta(n)\Rightarrow T(n)=\Theta(n\log n)$.  
Binary search: $T(n)=T(n/2)+\Theta(1)\Rightarrow T(n)=\Theta(\log n)$.

### 3. Amortized vs worst-case

Dynamic array doubling: worst-case insert $O(n)$, amortized $O(1)$. Asymptotics can refer to amortized cost — say so explicitly.

### 4. Lower bounds

Comparison sorting: information-theoretic $\Omega(n\log n)$ in the comparison model (decision tree height). Matches mergesort/heapsort upper bounds ⇒ $\Theta(n\log n)$ optimal for that model.

### 5. Pseudo-polynomial

Knapsack DP $O(nW)$ is poly in numeric value $W$, not in input bit length $\log W$ — “pseudo-polynomial.” Complexity cares about encoding size.

## Common pitfalls

- Saying “$O(n^2)$ worst case” when you mean $\Theta$ (or vice versa)
- Dropping logs carelessly ($n$ vs $n\log n$ matters)
- Average-case vs worst-case vs amortized confusion
- Claiming NP-complete means “slow on my laptop” without a reduction story
- Constants and lower-order terms still matter in engineering even when asymptotics hide them

## Practice checklist

- [ ] Prove $n^2+3n=O(n^2)$ from the definition (find $c,n_0$)
- [ ] Rank $n\log n$, $n^{1.5}$, $2^n$, $n!$ by growth
- [ ] Solve $T(n)=4T(n/2)+n$ with Master theorem
- [ ] Explain why comparison sorting needs $\Omega(n\log n)$ comparisons
- [ ] Distinguish amortized $O(1)$ append from worst-case $O(1)$ append

## Next

[Information theory](information-theory.md)
