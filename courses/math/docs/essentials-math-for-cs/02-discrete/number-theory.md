# Number Theory

## Motivation

Hashing, PRNGs, checksums, RSA/Diffie–Hellman intuition, cyclic buffers, calendar arithmetic, and many competitive-programming tricks rest on integers and modular arithmetic. You need computational fluency more than deep analytic number theory.

## Core definitions and notation

### Divisibility and gcd

- $d \mid n$: $d$ divides $n$ (exists integer $k$ with $n=dk$)
- $\gcd(a,b)$: greatest common divisor
- $\mathrm{lcm}(a,b)=|ab|/\gcd(a,b)$ for nonzero integers

**Euclidean algorithm:** $\gcd(a,b)=\gcd(b, a\bmod b)$, with $\gcd(a,0)=|a|$. Runs in $O(\log \min(a,b))$ steps.

**Bézout’s identity:** there exist integers $x,y$ with $\gcd(a,b)=ax+by$. Extended Euclid finds $x,y$.

### Primes and factorization

- **Prime:** $p>1$ with no positive divisors other than $1$ and $p$
- **Fundamental theorem of arithmetic:** unique factorization into primes (up to order)
- **Coprime:** $\gcd(a,b)=1$

### Modular arithmetic

$a \equiv b \pmod{m}$ means $m \mid (a-b)$. Residue classes $\mathbb{Z}/m\mathbb{Z}$ form a ring.

Operations mod $m$: addition, subtraction, multiplication well-defined. Division by $a$ works when $\gcd(a,m)=1$: multiply by **modular inverse** $a^{-1}$ with $a\cdot a^{-1}\equiv 1\pmod{m}$.

### Euler’s totient and classic theorems

$\varphi(n)$: count of $k\in\{1,\ldots,n\}$ with $\gcd(k,n)=1$.

- If $n=\prod p_i^{e_i}$, then $\varphi(n)=n\prod_{p\mid n}(1-1/p)$
- **Euler:** if $\gcd(a,n)=1$, then $a^{\varphi(n)}\equiv 1\pmod{n}$
- **Fermat (special case):** if $p$ prime and $p\nmid a$, then $a^{p-1}\equiv 1\pmod{p}$
- **Chinese Remainder Theorem (CRT):** if $m_1,\ldots,m_k$ pairwise coprime, system $x\equiv a_i\pmod{m_i}$ has unique solution mod $M=\prod m_i$

### Fast exponentiation

Compute $a^e \bmod m$ in $O(\log e)$ multiplications by binary exponentiation (square-and-multiply). Same idea as `pow(a,e,m)` in Python.

## Key theorems / identities

$$
\begin{align*}
\gcd(a,b)\cdot\mathrm{lcm}(a,b) &= |ab| \\
a^{\varphi(n)} &\equiv 1 \pmod{n} \quad(\gcd(a,n)=1) \\
a^{p-1} &\equiv 1 \pmod{p} \quad(p\nmid a,\ p\text{ prime})
\end{align*}
$$

**Wilson’s theorem (awareness):** $(p-1)! \equiv -1\pmod{p}$ iff $p$ is prime.

**Order** of $a$ mod $n$: smallest positive $k$ with $a^k\equiv 1\pmod{n}$ (when $\gcd(a,n)=1$). Divides $\varphi(n)$.

## Worked CS examples

### 1. Hash tables and power-of-two masks

If table size $m=2^k$, then $x \bmod m$ is $x \& (m-1)$. For prime $m$ (the division method), $x \bmod m$ depends on every bit of $x$, not just the low $k$; the math is modular reduction either way.

### 2. Congruences for cyclic buffers

Index arithmetic `i = (i + 1) % n` is living in $\mathbb{Z}/n\mathbb{Z}$. Off-by-one bugs are often wrong residue handling.

### 3. Extended Euclid for modular inverse

RSA and many contests need $a^{-1}\bmod m$. Extended Euclid solves $ax+my=1$ when $\gcd(a,m)=1$; $x\bmod m$ is the inverse. Fermat works when $m$ is prime: $a^{-1}\equiv a^{m-2}\pmod{m}$.

### 4. CRT for combining moduli (worked)

Solve $x\equiv 2\pmod{3}$, $x\equiv 3\pmod{5}$, $x\equiv 2\pmod{7}$.

- $M=3\cdot 5\cdot 7=105$
- $M_1=35$, $M_2=21$, $M_3=15$
- Inverses: $35y_1\equiv 1\pmod{3}$ ⇒ $2y_1\equiv 1\pmod{3}$ ⇒ $y_1=2$
- $21y_2\equiv 1\pmod{5}$ ⇒ $y_2=1$
- $15y_3\equiv 1\pmod{7}$ ⇒ $y_3=1$
- $x\equiv 2\cdot 35\cdot 2 + 3\cdot 21\cdot 1 + 2\cdot 15\cdot 1 = 140+63+30=233\equiv 23\pmod{105}$

Check: $23\equiv 2\pmod{3}$, $23\equiv 3\pmod{5}$, $23\equiv 2\pmod{7}$. Same pattern appears in calendars, packing constraints, and RSA CRT optimizations.

### 4b. Binary exponentiation (worked)

Compute $3^{13}\bmod 7$. Binary of 13 is $1101_2=8+4+1$:

- $3^1\equiv 3$, $3^2\equiv 2$, $3^4\equiv 4$, $3^8\equiv 2\pmod{7}$
- $3^{13}=3^8\cdot 3^4\cdot 3^1\equiv 2\cdot 4\cdot 3=24\equiv 3\pmod{7}$

Or Fermat: $3^6\equiv 1\pmod{7}$, so $3^{13}=3^{6\cdot 2+1}\equiv 3\pmod{7}$.

### 5. Primality and factoring (awareness)

Trial division to $\sqrt{n}$; Miller–Rabin for probable primes; factoring hardness underpins RSA. You need the interface (what is hard vs easy: multiply easy, factor hard; modexp easy, discrete log hard) more than full cryptanalysis—see [Cryptography math](../06-cs-bridge/cryptography-math.md).

### 6. GCD in algorithms

- Reduce fractions
- Frog jump / “reachability on a line with steps $a,b$”: reachable distances are multiples of $\gcd(a,b)$ (Frobenius coin problem for two coprime integers is a related classic)
- Polling periods and beat frequencies

## Common pitfalls

- Confusing remainder operator with mathematical mod for negative numbers (language-dependent)
- Assuming inverses exist when $\gcd(a,m)\neq 1$
- Overflow in intermediate products before reduction (use careful modular mul)
- Applying Fermat when modulus is composite
- Thinking “random mod $p$” is uniformly random if the input distribution is skewed

## Practice checklist

- [ ] Run Euclid by hand: $\gcd(252,198)$
- [ ] Find inverse of $7$ mod $40$ via extended Euclid
- [ ] Compute $3^{100}\bmod 7$ using Fermat + reduction of exponent
- [ ] Solve $x\equiv 1\pmod{4}$, $x\equiv 2\pmod{5}$ via CRT
- [ ] Explain why `x % 2^k` equals a bitmask when $x\ge 0$

## Next

Return to [section README](README.md), then continue to [03 Probability](../03-probability/README.md).
