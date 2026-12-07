# Optimization Basics

## Motivation

Training neural nets, fitting regressions, tuning hyperparameters, and many resource-allocation problems are optimization: minimize a loss (possibly with constraints). CS needs the vocabulary of convexity, gradients, and iterative methods.

## Core definitions and notation

### Problem form

$$
\min_{x\in\mathcal{X}} f(x)
$$

- $f$: objective / loss
- $\mathcal{X}$: feasible set (often $\mathbb{R}^n$, sometimes constrained)

**Global vs local min:** global beats every feasible point; local beats a neighborhood. Nonconvex nets have many local minima / saddles.

### Convexity

- Set $\mathcal{X}$ **convex:** line segments between points stay in $\mathcal{X}$
- Function $f$ **convex:** $f(tx+(1-t)y)\le t f(x)+(1-t)f(y)$ for $t\in[0,1]$

For differentiable $f$: convex iff $f(y)\ge f(x)+\nabla f(x)^\top(y-x)$.  
For twice differentiable: Hessian PSD everywhere.

**Why care:** local minima of convex problems are global; SGD analyses often assume convexity or smoothness for guarantees. Deep nets are nonconvex but borrow the toolkit.

### Smoothness

$f$ is $L$-smooth if $\nabla f$ is $L$-Lipschitz:

$$
\|\nabla f(x)-\nabla f(y)\|\le L\|x-y\|
$$

Controls safe step sizes in gradient descent ($\eta \lesssim 1/L$).

### Gradient descent

$$
x_{t+1}=x_t-\eta\nabla f(x_t)
$$

- $\eta$: learning rate / step size
- Too large: diverge; too small: crawl

**Stochastic gradient descent (SGD):** use noisy unbiased estimate $g_t$ with $\mathbb{E}[g_t\mid x_t]=\nabla f(x_t)$ (minibatch). Trades variance for cheaper iterations.

### Variants you will meet

| Method | Idea |
|--------|------|
| Momentum / Nesterov | Accumulate velocity |
| Adam / RMSProp | Adaptive per-coordinate scales |
| Newton / quasi-Newton | Use curvature (Hessian or approx.) |
| Projected GD | Descend then project onto $\mathcal{X}$ |
| Constrained / Lagrange | Enforce equality/inequality constraints |

### Regularization

$$
\min_x \; \ell(x)+\lambda\,R(x)
$$

- $R(x)=\|x\|_2^2$: ridge / weight decay — shrinks weights
- $R(x)=\|x\|_1$: lasso — encourages sparsity

Bias–variance link: stronger regularization → more bias, less variance.

## Key theorems / identities

- **First-order necessary condition:** if unconstrained local min and $f$ differentiable, then $\nabla f(x^*)=0$
- **Convex + $\nabla f(x^*)=0$ ⇒ global min**
- **GD on smooth convex $f$:** with proper $\eta$, $f(x_t)-f^*\le O(1/t)$ (classic rate; many refinements exist)
- **Strong convexity** ($\mu>0$): $f(y)\ge f(x)+\nabla f(x)^\top(y-x)+\frac{\mu}{2}\|y-x\|^2$ — linear convergence rates for GD

You do not need to reproduce full proofs; recognize what assumptions buy which rates.

## Worked CS examples

### 1. Linear regression as optimization

$\min_\beta \|X\beta-y\|_2^2$: convex quadratic; closed form via normal equations, or GD if $n,d$ huge.

### 2. Logistic regression / neural net training

Minimize empirical cross-entropy. Nonconvex for deep nets; Adam + good init + regularization is engineering on top of gradient descent.

### 3. Learning rate schedules

Constant, step decay, cosine annealing — all about trading progress vs stability as the landscape curvature effectively changes.

### 4. Early stopping as implicit regularization

Stop before training loss bottoms out to improve validation loss — capacity control without an explicit $R(x)$.

### 5. Constrained allocation

Maximize throughput subject to CPU/memory budgets: linear / convex programming shapes; Lagrange multipliers appear as shadow prices in the math.

## Common pitfalls

- Interpreting training loss decrease as generalization improvement
- Exploding/vanishing gradients (architecture + init + residual connections)
- Comparing optimizers without controlling learning rate / regularization
- Assuming nonconvex critical points are “good” minima (saddles abound)
- Ignoring scaling of features (affects curvature and effective $\eta$)

## Practice checklist

- [ ] Prove from the definition that $x^2$ is convex on $\mathbb{R}$
- [ ] Write one GD update for $f(x)=\frac{1}{2}(x-3)^2$
- [ ] Explain why minibatches estimate the full gradient
- [ ] Connect $\lambda\|w\|_2^2$ to weight decay in one sentence
- [ ] Name one symptom of $\eta$ too large and one of $\eta$ too small

## Next

Return to [section README](README.md), then continue to [06 CS Bridge](../06-cs-bridge/README.md).
