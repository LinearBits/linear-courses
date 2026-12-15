# Calculus Essentials

## Motivation

Loss landscapes, learning rates, continuous-time models of algorithms, and “how fast does this grow?” arguments use calculus. For CS, derivatives are primarily **linear approximations** and **rates of change**.

## Core definitions and notation

### Limits and continuity (working view)

$f$ is continuous at $a$ if $f(x)\to f(a)$ as $x\to a$. CS rarely proves this from first principles; you care when discontinuities break models (ReLU is fine; hard thresholds in objectives can hurt).

### Derivative (1D)

$$
f'(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}
$$

Interpretation: slope; best linear approximation $f(x+h)\approx f(x)+f'(x)h$.

**Common rules:**

| Rule | Formula |
|------|---------|
| Product | $(uv)'=u'v+uv'$ |
| Quotient | $(u/v)'=(u'v-uv')/v^2$ |
| Chain | $(f\circ g)'=(f'\circ g)\,g'$ |
| Exp / log | $(e^x)'=e^x$, $(\ln x)'=1/x$ |
| Power | $(x^n)'=nx^{n-1}$ |

### Partial derivatives and gradients

For $f:\mathbb{R}^n\to\mathbb{R}$,

$$
\nabla f(x)=\bigl(\partial_{x_1}f,\ldots,\partial_{x_n}f\bigr)^\top
$$

Directional derivative in unit direction $u$: $\nabla f(x)^\top u$.  
**Steepest ascent** direction: $\nabla f(x)$; steepest descent: $-\nabla f(x)$.

**Hessian** $H_f(x)$: matrix of second partials $H_{ij}=\partial_{x_i}\partial_{x_j}f$. Symmetric when mixed partials are continuous.

### Jacobian

For $f:\mathbb{R}^n\to\mathbb{R}^m$, Jacobian $J_f$ is the $m\times n$ matrix of all first partials. Linearization: $f(x+h)\approx f(x)+J_f(x)h$.

### Taylor expansion

1D:

$$
f(x+h)=f(x)+f'(x)h+\frac{1}{2}f''(x)h^2+o(h^2)
$$

Multivariable:

$$
f(x+h)\approx f(x)+\nabla f(x)^\top h+\frac{1}{2}h^\top H_f(x)h
$$

Local quadratic models drive Newton methods and curvature intuition.

### Integrals (what CS needs)

- Antiderivatives / FTC for closed forms occasionally
- Definite integrals as continuous analogues of sums (expectation of continuous RVs, normalizing constants)
- Numerical integration rarely hand-rolled; know that $\int_a^b f$ is area / accumulation

### Series and growth (touchpoints)

- Geometric series: $\sum_{k=0}^{\infty} r^k=1/(1-r)$ for $|r|<1$
- Harmonic sum: $H_n=\sum_{k=1}^n 1/k=\ln n+\Theta(1)$ — appears in QuickSort, coupon collector cousins
- Exponential vs polynomial growth: $n^c = o(a^n)$ for $a>1$

## Key theorems / identities

- **Chain rule** — backbone of backpropagation
- **Mean value theorem (awareness):** $f(b)-f(a)=f'(c)(b-a)$ for some $c$ — used in proofs about rates
- **Gradient zero ⇒ critical point;** second-derivative / Hessian tests classify min/max/saddle (in nice cases)
- **Lipschitz continuity:** $\|f(x)-f(y)\|\le L\|x-y\|$ — controls how wild a function is; appears in optimization guarantees

## Worked CS examples

### 1. Backprop is chain rule

Loss $\mathcal{L}(W)= \ell(f_W(x),y)$. Gradients w.r.t. weights multiply local Jacobians along the computational graph. Autodiff implements this systematically.

### 2. Softmax + cross-entropy derivative

Softmax $\sigma(z)_i=e^{z_i}/\sum_j e^{z_j}$. Combined with cross-entropy, the gradient with respect to the logits $z$ simplifies to $\hat p - y$ — a standard “why does this gradient look so clean?” moment.

### 3. Harmonic numbers in algorithms

Expected comparisons in QuickSort involve $H_n$. Integral approximation $\int_1^n (1/x)\,dx=\ln n$ explains the $\ln n$ factor.

### 4. Continuous approximations of discrete processes

Random walks ↔ diffusion; discrete GD ↔ gradient flow $\dot x=-\nabla f(x)$. Useful for intuition when reading theory papers.

### 5. Finite differences for debugging

Approximate $\partial f/\partial x_i$ by $(f(x+\varepsilon e_i)-f(x))/\varepsilon$ to check autodiff — calculus as a testing tool.

## Common pitfalls

- Forgetting chain rule when composing layers
- Treating discrete steps as if derivatives always exist (argmax, ReLU subgradients)
- Confusing Jacobian shapes in reverse- vs forward-mode autodiff
- Taylor: using a local approximation far from the expansion point
- $\log$ base confusion in asymptotics vs calculus identities

## Practice checklist

- [ ] Differentiate $\ln(1+e^{-x})$ (softplus cousin) by hand
- [ ] Write $\nabla f$ for $f(x)=\frac{1}{2}\|Ax-b\|_2^2$
- [ ] State the second-order Taylor expansion of a multivariable $f$
- [ ] Approximate $H_n$ with $\ln n$ and check for $n=10$
- [ ] Explain in one sentence why backprop is chain rule

## Next

[Optimization basics](optimization-basics.md)
