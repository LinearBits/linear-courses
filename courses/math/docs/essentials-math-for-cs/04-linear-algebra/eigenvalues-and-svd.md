# Eigenvalues and SVD

## Motivation

PageRank, PCA, stability of linear dynamical systems, spectral graph theory, and nearly every “compress this matrix” story use eigenstructure or SVD. You need geometric intuition: stretch factors and principal directions.

## Core definitions and notation

### Eigenvalues and eigenvectors

For square $A\in\mathbb{R}^{n\times n}$,

$$
Av=\lambda v,\quad v\neq 0
$$

$\lambda$: **eigenvalue**; $v$: **eigenvector**. The map stretches $v$ by $\lambda$ (or reverses if negative).

**Characteristic polynomial:** $\det(A-\lambda I)=0$.

**Spectrum:** the set of eigenvalues.

### Diagonalization

If $A$ has a basis of eigenvectors (columns of $P$), then

$$
A=PDP^{-1},\quad D=\mathrm{diag}(\lambda_1,\ldots,\lambda_n)
$$

**Symmetric real matrices** are orthogonally diagonalizable: $A=QDQ^\top$ with $Q$ orthogonal, real eigenvalues. This is the spectral theorem you will actually use.

### Singular Value Decomposition (SVD)

For any $A\in\mathbb{R}^{m\times n}$,

$$
A=U\Sigma V^\top
$$

- $U\in\mathbb{R}^{m\times m}$, $V\in\mathbb{R}^{n\times n}$ orthogonal
- $\Sigma$ rectangular diagonal with nonnegative **singular values** $\sigma_1\ge\sigma_2\ge\cdots\ge 0$

Singular values are square roots of eigenvalues of $A^\top A$ (or $AA^\top$).

**Thin / compact SVD:** keep only the first $r=\mathrm{rank}(A)$ components.

### PCA connection

Center data matrix $X$, then PCA principal directions are eigenvectors of the covariance $\propto X^\top X$, equivalently right singular vectors of $X$. Projecting onto top-$k$ components minimizes reconstruction error among rank-$k$ approximations.

### Low-rank approximation (Eckart–Young)

Best rank-$k$ approximation to $A$ in Frobenius (or spectral) norm is truncating SVD to top $k$ singular values/vectors. This is the theorem behind compression and latent-factor models.

## Key theorems / identities

- **Spectral theorem (real symmetric):** orthogonal diagonalization, real $\lambda$
- **Rayleigh quotient:** $\frac{x^\top Ax}{x^\top x}$ for symmetric $A$ extremized by eigenvectors
- **Power iteration:** repeatedly apply $A$ and normalize → converges to dominant eigenvector under mild conditions (PageRank flavor)
- **Condition number** $\kappa(A)=\sigma_{\max}/\sigma_{\min}$: sensitivity of linear solves; large $\kappa$ ⇒ numerical pain
- **Trace / determinant:** $\mathrm{tr}(A)=\sum\lambda_i$, $\det(A)=\prod\lambda_i$ (over $\mathbb{C}$, counting multiplicity)

## Worked CS examples

### 0. Tiny eigen-decomposition (worked)

$$
A=\begin{pmatrix}2&1\\1&2\end{pmatrix}
$$

Characteristic polynomial: $\det(A-\lambda I)=(2-\lambda)^2-1=\lambda^2-4\lambda+3=(\lambda-1)(\lambda-3)$.

- $\lambda=3$: $(A-3I)v=0\Rightarrow \begin{pmatrix}-1&1\\1&-1\end{pmatrix}v=0\Rightarrow v\propto(1,1)^\top$
- $\lambda=1$: $v\propto(1,-1)^\top$

So $A$ stretches the $(1,1)$ direction by 3 and the orthogonal $(1,-1)$ direction by 1. Symmetric ⇒ eigenvectors orthogonal — spectral theorem in miniature.

### 1. PageRank

Google matrix $M$ is a stochastic matrix (columns or rows sum to 1, depending on convention). Stationary distribution $\pi$ satisfies $M\pi=\pi$ (eigenvalue 1). Power iteration / damping finds it. Graph structure → linear algebra.

### 2. PCA for visualization / denoising

Take high-dimensional features, keep top principal components. Variance explained by component $i$ is proportional to $\lambda_i$ (or $\sigma_i^2$).

### 3. Latent semantic analysis / recommendations

Approximate term–document or user–item matrix by low-rank SVD. Inner products in latent space estimate affinity.

### 4. Stability of $x_{t+1}=Ax_t$

Trajectory grows if any $|\lambda|>1$, decays if all $|\lambda|<1$. Same spectral idea appears in analyzing linear recurrent systems.

### 5. Pseudoinverse via SVD

$$
A^{+}=V\Sigma^{+}U^\top
$$

Invert nonzero singular values. Numerically stable route to least-squares solutions.

## Common pitfalls

- Assuming every matrix is diagonalizable (not true; Jordan form exists—rarely needed in CS practice)
- Mixing left/right eigenvectors and row/column-stochastic conventions in Markov chains
- Interpreting negative eigenvalues without context (for PSD covariances they should not appear)
- Keeping singular vectors but forgetting to center data for PCA
- Using eigen-decomposition on a non-symmetric matrix and expecting orthogonal $P$

## Practice checklist

- [ ] Find eigenvalues/eigenvectors of a simple $2\times 2$ symmetric matrix
- [ ] Explain SVD vs eigen-decomposition: which applies to rectangular $A$?
- [ ] State Eckart–Young in one sentence
- [ ] Connect PageRank to “eigenvector of eigenvalue 1”
- [ ] Say what a huge condition number means for `solve(A,b)`

## Next

Return to [section README](README.md), then continue to [05 Analysis](../05-analysis/README.md).
