# Information Theory

## Motivation

Compression, coding, feature usefulness, and ML losses (cross-entropy, KL) are information-theoretic. A few definitions unlock a large fraction of papers and systems talk.

## Core definitions and notation

Assume discrete random variable $X$ with $\Pr(X=x)=p(x)$. Logs are base 2 ⇒ units in **bits** (base $e$ ⇒ nats).

### Entropy

$$
H(X)=-\sum_x p(x)\log p(x)
$$

Average surprise / uncertainty in $X$. Bounds: $0\le H(X)\le\log|\mathrm{support}|$ for finite support; max at uniform.

### Joint and conditional entropy

$$
\begin{align*}
H(X,Y)&=-\sum_{x,y}p(x,y)\log p(x,y) \\
H(X\mid Y)&=\sum_y p(y)H(X\mid Y=y)=H(X,Y)-H(Y)
\end{align*}
$$

**Chain rule:** $H(X,Y)=H(X)+H(Y\mid X)$.

### Mutual information

$$
I(X;Y)=H(X)-H(X\mid Y)=H(Y)-H(Y\mid X)=H(X)+H(Y)-H(X,Y)
$$

Nonnegative. Zero iff $X\perp Y$. “How much knowing $Y$ reduces uncertainty about $X$.”

### KL divergence (relative entropy)

$$
D_{\mathrm{KL}}(P\|Q)=\sum_x p(x)\log\frac{p(x)}{q(x)}
$$

Not symmetric; not a metric. Measures extra bits to code samples from $P$ using a code built for $Q$. $D_{\mathrm{KL}}(P\|Q)\ge 0$, zero iff $P=Q$ (on the same support assumptions).

### Cross-entropy

$$
H(P,Q)=-\sum_x p(x)\log q(x)=H(P)+D_{\mathrm{KL}}(P\|Q)
$$

ML classifiers minimize cross-entropy between one-hot (or true) labels and predicted distribution $q=\mathrm{model}$.

### Source coding (what Shannon buys you)

- **Entropy rate** lower-bounds average lossless code length
- Huffman / arithmetic coding approach these limits under conditions
- **Channel capacity** (awareness): max mutual information over input distributions — speed limit for reliable communication

## Key theorems / identities

- $I(X;Y)=D_{\mathrm{KL}}(p(x,y)\|p(x)p(y))$
- **Data processing inequality:** if $X\to Y\to Z$ is a Markov chain, $I(X;Z)\le I(X;Y)$ — processing cannot create information about $X$
- **Jensen / information inequality:** $D_{\mathrm{KL}}\ge 0$
- Fano / converse results exist for harder limits — optional depth

## Worked CS examples

### 0. Entropy by hand

Fair coin: $H=-\bigl(\tfrac12\log_2\tfrac12+\tfrac12\log_2\tfrac12\bigr)=1$ bit.

Biased coin $p=\Pr(H)=0.9$:  
$H=-(0.9\log_2 0.9+0.1\log_2 0.1)\approx 0.469$ bits — less uncertainty, shorter ideal codes on average.

Two independent fair bits: $H(X_1,X_2)=2$. If the second bit copies the first, $H(X_1,X_2)=1$ and $I(X_1;X_2)=1$.

### 1. Cross-entropy loss

Training with CE is maximum-likelihood under a categorical model, equivalently minimizing $H(p_{\mathrm{data}},p_{\mathrm{model}})$. Softmax outputs are the $q(x)$. For a one-hot label $y^*$, $H=-\log q_{y^*}$: only the predicted probability of the correct class matters.

### 2. KL in variational inference / distillation

VAEs minimize a KL term between approximate posterior and prior. Knowledge distillation often matches student/teacher distributions via KL.

### 3. Feature selection intuition

High mutual information $I(X;Y)$ suggests feature $X$ informs label $Y$ — careful: MI does not imply causal usefulness and estimation is hard in high dimensions.

### 4. Compression

English text entropy ≪ $\log|\mathrm{alphabet}|$ per character because of redundancy. gzip exploits statistical structure; Shannon says you cannot beat entropy on average for i.i.d. sources.

### 5. Decision trees

Information gain = mutual information between split feature and label — greedy entropy reduction.

## Common pitfalls

- Treating KL as symmetric distance
- Mixing bits and nats ($\log_2$ vs $\ln$) when comparing numbers
- Estimating MI/entropy naively in high dimensions (bias, sample hunger)
- Assuming low entropy ⇒ easy learning (task structure matters)
- Forgetting that differential (continuous) entropy $h(X)$ can be negative — discrete entropy is the CS default

## Practice checklist

- [ ] Compute $H(X)$ for a fair coin and a coin with $\Pr(\mathrm{heads})=0.9$
- [ ] Show $H(X\mid X)=0$
- [ ] Expand $H(P,Q)=H(P)+D_{\mathrm{KL}}(P\|Q)$
- [ ] Explain why CE loss with one-hot labels equals $-\log q_{y^*}$
- [ ] State data processing inequality in one CS sentence (e.g. pipeline features)

## Next

[Cryptography math](cryptography-math.md)
