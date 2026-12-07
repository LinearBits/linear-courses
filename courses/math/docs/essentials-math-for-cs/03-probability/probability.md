# Probability

## Motivation

Randomized algorithms, load balancing, hashing, packet loss, and noisy ML labels are probability in production. The core skill is turning a story into a sample space, events, and expectations—not memorizing distribution tables.

## Core definitions and notation

### Sample spaces and events

- **Sample space** $\Omega$: set of outcomes
- **Event** $A\subseteq\Omega$
- **Probability** $\Pr$ with $\Pr(\Omega)=1$, $\Pr(A)\ge 0$, and countable additivity for disjoint unions

For finite uniform spaces: $\Pr(A)=|A|/|\Omega|$.

### Conditional probability and independence

$$
\Pr(A\mid B) = \frac{\Pr(A\cap B)}{\Pr(B)} \quad(\Pr(B)>0)
$$

**Independence:** $\Pr(A\cap B)=\Pr(A)\Pr(B)$ (equivalently $\Pr(A\mid B)=\Pr(A)$ when $\Pr(B)>0$).

**Bayes’ rule:**

$$
\Pr(A\mid B) = \frac{\Pr(B\mid A)\Pr(A)}{\Pr(B)}
$$

**Law of total probability:** if $B_1,\ldots,B_n$ partition $\Omega$,

$$
\Pr(A)=\sum_i \Pr(A\mid B_i)\Pr(B_i)
$$

### Random variables

A **random variable** $X:\Omega\to\mathbb{R}$ (discrete or continuous).

- **PMF** (discrete): $p(x)=\Pr(X=x)$
- **PDF** (continuous): $\Pr(X\in A)=\int_A f(x)\,dx$
- **CDF:** $F(x)=\Pr(X\le x)$

### Expectation and variance

$$
\mathbb{E}[X]=\sum_x x\Pr(X=x)
\quad\text{or}\quad
\int x f(x)\,dx
$$

**Linearity (always):** $\mathbb{E}[aX+bY]=a\mathbb{E}[X]+b\mathbb{E}[Y]$ even when dependent.

$$
\mathrm{Var}(X)=\mathbb{E}[(X-\mathbb{E}[X])^2]=\mathbb{E}[X^2]-(\mathbb{E}[X])^2
$$

For independent $X,Y$: $\mathrm{Var}(X+Y)=\mathrm{Var}(X)+\mathrm{Var}(Y)$.

**Indicator variables:** $I_A=1$ if event $A$ occurs else $0$. Then $\mathbb{E}[I_A]=\Pr(A)$. Counting via indicators + linearity is a CS superpower.

### Common distributions (cheat sheet)

| Name | Use | Mean / notes |
|------|-----|--------------|
| Bernoulli($p$) | Single trial | $p$ |
| Binomial($n,p$) | $n$ independent Bernoullis | $np$ |
| Geometric($p$) | Trials until first success | $1/p$ (definitions vary on support) |
| Poisson($\lambda$) | Rare events / counts | $\lambda$ |
| Uniform | “No information” on an interval/set | midpoint |
| Exponential($\lambda$) | Memoryless waiting times | $1/\lambda$ |
| Gaussian($\mu,\sigma^2$) | Noise, CLT limits | $\mu$ |

### Concentration (what you need)

- **Markov:** if $X\ge 0$, $\Pr(X\ge a)\le \mathbb{E}[X]/a$
- **Chebyshev:** $\Pr(|X-\mu|\ge t)\le \mathrm{Var}(X)/t^2$
- **Chernoff / Hoeffding (awareness):** exponential tails for sums of bounded independent RVs — the math behind “with high probability” in randomized algorithms

## Key theorems / identities

- **Union bound:** $\Pr(\bigcup A_i)\le\sum\Pr(A_i)$ — blunt but ubiquitous in CS proofs
- **Linearity of expectation** — analyze complicated dependencies without independence
- **CLT (intuition):** averages of i.i.d. finite-variance RVs look Gaussian for large $n$
- **Memoryless property:** exponential (continuous) and geometric (discrete) — remaining wait forgets the past

## Worked CS examples

### 1. Hashing collisions via indicators

Throw $n$ balls into $m$ bins. Let $I_{ij}$ indicate keys $i,j$ collide. $\mathbb{E}[\text{number of colliding pairs}]=\binom{n}{2}/m$. Birthday paradox: collisions become likely near $n\approx\sqrt{m}$.

### 2. Bloom filters (false positives)

After $n$ insertions into a bit array of size $m$ with $k$ hashes, approximate false positive rate $(1-e^{-kn/m})^k$. Probability model: bits set roughly independently (approximation).

### 3. Bayes for spam / medical tests / classifiers

Prior $\Pr(\mathrm{spam})$, likelihood $\Pr(\mathrm{words}\mid\mathrm{spam})$, posterior via Bayes. Same skeleton as updating beliefs given evidence. Base-rate neglect is the classic pitfall.

### 4. Randomized QuickSort expectation

Indicator or recurrence analysis: expected comparisons $O(n\log n)$ even though worst case is $O(n^2)$. Linearity saves you from tracking full dependence.

### 5. Reliability

Independent components with failure probabilities $p_i$: series system fails if any fails → $1-\prod(1-p_i)$; parallel fails only if all fail → $\prod p_i$. Union bound if independence fails.

## Common pitfalls

- Confusing $\Pr(A\mid B)$ with $\Pr(B\mid A)$
- Assuming independence without justification
- Using $\mathbb{E}[1/X]=1/\mathbb{E}[X]$ (false in general)
- Mixing PMF and PDF units
- Geometric distribution: “trials until success” vs “failures before success”
- Thinking Markov/Chebyshev are tight (they are often loose; still useful)

## Practice checklist

- [ ] Compute $\Pr(\text{two dice sum to }7)$
- [ ] Apply Bayes with a concrete base rate (1% disease, 99% accurate test)
- [ ] Use indicators to find expected number of fixed points in a random permutation
- [ ] Bound $\Pr(X\ge 2\mu)$ with Markov for nonnegative $X$
- [ ] Explain birthday paradox at the level of “why $\sqrt{m}$?”

## Next

[Statistics for CS](statistics-for-cs.md)
