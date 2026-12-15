# Statistics for CS

## Motivation

A/B tests, model metrics, observability SLOs, and “is this regression real?” are statistical questions. CS needs estimator intuition and error literacy more than a full stats degree.

## Core definitions and notation

### Population vs sample

- **Population / data-generating process:** the true distribution
- **Sample:** observed data $X_1,\ldots,X_n$, often modeled i.i.d.
- **Parameter:** unknown constant $\theta$ (mean, click-through rate, …)
- **Statistic / estimator:** function of the sample $\hat\theta=\hat\theta(X_1,\ldots,X_n)$

### Bias, variance, MSE

$$
\mathrm{Bias}(\hat\theta)=\mathbb{E}[\hat\theta]-\theta
$$

$$
\mathrm{MSE}(\hat\theta)=\mathbb{E}[(\hat\theta-\theta)^2]=\mathrm{Var}(\hat\theta)+\mathrm{Bias}(\hat\theta)^2
$$

**Bias–variance tradeoff:** decreasing bias often increases variance (classic in ML model capacity).

### Point estimation workhorses

- **Sample mean** $\bar X=\frac{1}{n}\sum X_i$: unbiased for $\mu$, variance $\sigma^2/n$
- **Sample proportion** $\hat p$: mean of Bernoullis
- **MLE (awareness):** choose $\theta$ maximizing likelihood of the data

### Confidence intervals (operational reading)

A 95% CI procedure means: in repeated sampling, ~95% of constructed intervals contain the true parameter—not “95% probability the parameter is in *this* interval” in the frequentist story. Practically: wider interval ⇒ more uncertainty; $n$ up ⇒ typically narrower.

Rough Wald interval for a proportion:

$$
\hat p \pm z\sqrt{\frac{\hat p(1-\hat p)}{n}}
$$

($z\approx 1.96$ for 95%; poor when $n\hat p$ is tiny—use better intervals then.)

### Hypothesis testing (lite)

- $H_0$: null (e.g. no difference)
- $H_1$: alternative
- **p-value:** probability, under $H_0$, of data at least as extreme as observed
- **Type I / II errors:** false reject / false accept of $H_0$
- **Power:** $1 - \Pr(\text{Type II})$

Do not treat $p<0.05$ as “effect is important.” Effect size and sample size matter.

### Metrics for classifiers / systems

| Metric | Meaning |
|--------|---------|
| Accuracy | Fraction correct (fails on imbalance) |
| Precision | $\mathrm{TP}/(\mathrm{TP}+\mathrm{FP})$ |
| Recall (sensitivity) | $\mathrm{TP}/(\mathrm{TP}+\mathrm{FN})$ |
| F1 | Harmonic mean of precision and recall |
| ROC AUC | Ranking quality across thresholds |
| Calibration | Do predicted probabilities match frequencies? |

For systems: latency percentiles (p50/p95/p99), error rates, availability — same statistical caution about sample size and dependence over time.

### Overfitting as a statistical idea

Training error underestimates true risk. Holdout / cross-validation estimate generalization. Regularization and early stopping trade bias vs variance.

## Key theorems / identities

- **Law of large numbers:** $\bar X \to \mu$ (in probability) as $n\to\infty$
- **Central limit theorem:** $\sqrt{n}(\bar X-\mu)/\sigma \Rightarrow \mathcal{N}(0,1)$ approximately for large $n$
- **Bias–variance decomposition** of MSE (above)
- **Hoeffding (link):** finite-sample concentration for bounded variables — justifies “more samples ⇒ tighter estimates”

## Worked CS examples

### 1. A/B test sketch

Control CTR $p_C$, treatment $p_T$. Estimate $\hat p_T-\hat p_C$ with a CI or two-proportion test. Peeking repeatedly without correction inflates false positives.

### 2. Imbalanced malware / fraud detection

99% negatives: 99% accuracy by always predicting negative. Precision/recall (or PR-AUC) beat accuracy. Threshold choice is a product decision with base rates.

### 3. Latency percentiles

Sample 1k requests: p99 estimate is noisy (order statistics need more data in the tail). Dependence (diurnal traffic) violates i.i.d.; still report CIs / uncertainty when you can.

### 4. ML generalization

High train accuracy, low val accuracy ⇒ overfitting (low bias on train, high variance of the fit). Adding data, simplifying model, or regularizing can move the bias–variance balance ([Optimization basics](../05-analysis/optimization-basics.md)).

### 5. Bootstrap (awareness)

Resample data with replacement to approximate sampling distribution of a statistic when analytic variance is hard—common in offline metric analysis.

## Common pitfalls

- Multiple comparisons / p-hacking
- Confusing statistical significance with practical significance
- Ignoring base rates (precision collapses when positives are rare)
- Treating non-i.i.d. logs as i.i.d. samples
- Leakage between train and test
- Reporting a single point estimate without uncertainty

## Practice checklist

- [ ] Compute bias of an estimator in a toy example (e.g. $\hat\theta=\max X_i$ for uniform $[0,\theta]$)
- [ ] Explain MSE = variance + bias² in one sentence
- [ ] Given precision and recall, say which moves when you raise the classification threshold
- [ ] Sketch why peeking at an A/B test daily is dangerous
- [ ] Estimate how many samples you need for a proportion CI of width ~0.02 (order-of-magnitude)

## Next

Return to [section README](README.md), then continue to [04 Linear Algebra](../04-linear-algebra/README.md).
