# Vectors and Matrices

## Motivation

A feature vector, an RGB pixel, a word embedding, and a force in a physics engine are vectors. Linear layers, graph adjacency, and camera transforms are matrices. Thinking “map” not “spreadsheet” is the upgrade.

## Core definitions and notation

### Vectors

Column vectors $v\in\mathbb{R}^n$. Operations:

- Addition / scalar multiplication (vector space axioms)
- **Dot product:** $u^\top v = \sum_i u_i v_i$
- **Euclidean norm:** $\|v\|_2=\sqrt{v^\top v}$
- **Cosine similarity:** $\cos\theta = \frac{u^\top v}{\|u\|\|v\|}$

Other norms used in CS: $\|v\|_1=\sum|v_i|$, $\|v\|_\infty=\max|v_i|$.

**Orthogonal:** $u^\top v=0$. **Orthonormal:** orthogonal and unit length.

### Matrices as linear maps

$A\in\mathbb{R}^{m\times n}$ defines $x\mapsto Ax$ from $\mathbb{R}^n$ to $\mathbb{R}^m$.

- **Columns of $A$:** images of basis vectors
- **Row view:** each output coordinate is a dot product with a row

**Matrix multiplication** $AB$: compose linear maps ($B$ then $A$). Associative, not commutative.

**Transpose** $A^\top$: $(A^\top)_{ij}=A_{ji}$. For real vectors, $u^\top v$ is the scalar product.

**Identity** $I$, **inverse** $A^{-1}$ when square and full rank: $AA^{-1}=I$.

### Subspaces and factorizations of meaning

- **Column space** $\mathrm{Col}(A)$: span of columns — reachable outputs $Ax$
- **Nullspace** $\mathrm{Null}(A)$: $\{x\mid Ax=0\}$
- **Rank:** dimension of column space (= row space dimension)
- **Rank-nullity:** $\mathrm{rank}(A)+\dim\mathrm{Null}(A)=n$ for $A\in\mathbb{R}^{m\times n}$

### Solving linear systems

$Ax=b$:

- Unique solution if $A$ square invertible
- No solution if $b\notin\mathrm{Col}(A)$
- Infinitely many if nullspace nontrivial and $b$ reachable

**Gaussian elimination / LU** are the algorithmic backbone; numerically use library solvers (LAPACK, etc.).

### Least squares

When $Ax=b$ is overdetermined, minimize $\|Ax-b\|_2^2$. Normal equations:

$$
A^\top A\,\hat x = A^\top b
$$

If $A$ has full column rank, $\hat x=(A^\top A)^{-1}A^\top b=A^{+}b$ (Moore–Penrose via left inverse). Prefer QR / SVD numerically over forming $A^\top A$ blindly.

## Key theorems / identities

$$
\begin{align*}
(AB)^\top &= B^\top A^\top \\
(AB)^{-1} &= B^{-1}A^{-1} \quad\text{(when invertible)} \\
\|Ax\| &\le \|A\|_{\mathrm{op}}\|x\|
\end{align*}
$$

- **Orthogonal matrices** ($Q^\top Q=I$): preserve norms and angles; inverses are transposes
- **Positive semidefinite (PSD):** $x^\top Ax\ge 0$ for all $x$ (symmetric $A$); appear in kernels and covariances

## Worked CS examples

### 1. Linear layers and embeddings

A dense layer $y=Wx+b$ is an affine map. Embedding lookup is selecting a row/column of a matrix. Dimension $d$ is the ambient vector space for similarity search (cosine / dot product).

### 2. Graph adjacency and Laplacian

Adjacency matrix $A$; degree matrix $D$; Laplacian $L=D-A$. Quadratic form $x^\top Lx=\sum_{\{i,j\}\in E}(x_i-x_j)^2$ measures smoothness over the graph—used in spectral clustering.

### 3. Least squares regression

Fit $y\approx X\beta$ for features $X$. Residual $\|X\beta-y\|$ is the training error in linear regression. Ridge adds $\lambda\|\beta\|^2$ — see optimization.

### 4. Computer graphics transforms

Translation/rotation/scale as matrices (often $4\times 4$ homogeneous coordinates). Composition = multiply matrices in the correct order.

### 5. Recommendation / collaborative filtering (sketch)

User–item matrices, low-rank approximations: “preferences live in a low-dimensional latent space” — SVD chapter makes this precise.

## Common pitfalls

- Row vs column convention (ML papers vary; be consistent)
- Multiplying incompatible shapes
- Using inverse when you should solve a system (`solve(A,b)` not `inv(A)@b`)
- Ill-conditioned $A^\top A$ (columns nearly dependent)
- Confusing elementwise product with matrix product

## Practice checklist

- [ ] Compute a $2\times 2$ matrix–vector product by hand and interpret columns
- [ ] Check whether three vectors in $\mathbb{R}^2$ must be linearly dependent
- [ ] Set up normal equations for a 2-feature least-squares toy
- [ ] Explain cosine similarity vs Euclidean distance for embeddings
- [ ] State rank-nullity for a $3\times 5$ matrix of rank 2

## Next

[Eigenvalues and SVD](eigenvalues-and-svd.md)
