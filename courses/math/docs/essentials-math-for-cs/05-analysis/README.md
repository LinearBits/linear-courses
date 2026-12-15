# 05 — Analysis Essentials

Derivatives, gradients, and optimization: enough continuous math to train models and reason about rates.

## Learning goals

- Differentiate common scalar and multivariable functions used in ML
- Read Taylor approximations and Lipschitz / smoothness language
- Understand gradient descent and convexity at a working level

## Suggested order

1. [Calculus essentials](calculus-essentials.md) — derivatives, gradients, Taylor, chain rule
2. [Optimization basics](optimization-basics.md) — convexity, GD/SGD, regularization

## Why this section

Backprop is chain rule. Learning rates and curvature are calculus. You do not need epsilon-delta real analysis; you need derivatives as linear approximations and gradients as steepest ascent directions.

## Prerequisites

[04 Linear Algebra](../04-linear-algebra/README.md) for multivariable gradients and Hessians as matrices. Probability helps for expected loss.

## After this section

Continue to [06 CS Bridge](../06-cs-bridge/README.md).
