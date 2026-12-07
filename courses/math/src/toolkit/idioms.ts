import type { CourseIdiomTranslator } from '@linearbits/plugin-sdk/course-toolkit';

export const idiomTranslators: readonly CourseIdiomTranslator[] = [
    {
      id: 'symbolic-to-numerical-calculus',
      title: 'Symbolic-to-Computational Calculus Idiom Translator',
      summary:
        'Side-by-side upgrades turning fragile textbook transcriptions into numerically stable, bug-free Python implementations.',
      beforeLabel: 'Analytic / Naive Numerical Form',
      afterLabel: 'Stable Calculus & Numerical Form',
      pairs: [
        {
          id: 'centered-difference',
          title: 'Reducing Cancellation in Finite-Difference Gradient Checks',
          category: 'Numerical Derivatives',
          metric: '~10⁻¹¹ vs ~10⁻² error for sin at x = 1',
          beforeCode: `# A tiny h can amplify rounding error in f(x + h) - f(x).
h = 1e-15
grad = (f(x + h) - f(x)) / h`,
          afterCode: `# Centered O(h^2) difference at h = 1e-5 balances truncation & roundoff
h = 1e-5
grad = (f(x + h) - f(x - h)) / (2.0 * h)`,
          whyItMatters:
            'Subtracting nearly equal values leaves little room for rounding error before division by h amplifies it. A centered difference cancels the leading truncation term. For f(x) = sin(x) at x = 1, h = 10⁻⁵ gives an absolute error near 10⁻¹¹.',
          itemId: 'ext-math-derivatives-tangents',
        },
        {
          id: 'small-to-large-summation',
          title: 'Summing Shrinking Series Tails Without Precision Drift',
          category: 'Infinite Series',
          metric: 'Accurate sum of the sampled terms',
          beforeCode: `# Large running sum swallows tiny 1/k^2 tail additions
total = 0.0
for k in range(1, 1_000_001):
    total += 1.0 / (k * k)`,
          afterCode: `# Sum smallest terms first (or use compensated math.fsum)
total = math.fsum(1.0 / (k * k) for k in range(1_000_000, 0, -1))`,
          whyItMatters:
            'Adding small terms to a large accumulator can lose low-order bits. Summing from smallest to largest reduces this loss, and math.fsum tracks rounding errors in the additions. The omitted tail still contributes truncation error.',
          itemId: 'ext-math-series-convergence',
        },
        {
          id: 'chain-rule-outer-inner',
          title: 'Composite Loss Derivative (Never Drop Inner g′(x))',
          category: 'Chain Rule',
          metric: 'Exact gradient',
          beforeCode: `# BUG: differentiated outer log(1 + u) but forgot du/dx = exp(x)!
def d_softplus_bad(x):
    return 1.0 / (1.0 + math.exp(x))`,
          afterCode: `# Chain rule: (1 / (1 + e^x)) * e^x = 1 / (1 + e^(-x)) (sigmoid)
def d_softplus(x):
    return 1.0 / (1.0 + math.exp(-x)) if x >= 0 else math.exp(x) / (1.0 + math.exp(x))`,
          whyItMatters:
            'Differentiating ln(1 + eˣ) requires multiplying outer 1/(1 + eˣ) by inner d/dx[eˣ] = eˣ, yielding the logistic sigmoid σ(x)—with branch-safe overflow protection for large ±x.',
          itemId: 'ext-math-derivatives-rules',
        },
        {
          id: 'signed-vs-total-area',
          title: 'Total Distance Traveled vs Net Signed Displacement',
          category: 'Definite Integrals',
          metric: 'Physical distance ≥ 0',
          beforeCode: `# Forward and backward motion cancel to 0 on [0, 2*pi]!
net = sum(math.sin(t) for t in mids) * dt`,
          afterCode: `# Integrate speed |v(t)| when measuring total distance or L1 energy
distance = sum(abs(math.sin(t)) for t in mids) * dt`,
          whyItMatters:
            '∫₀^(2π) sin(t) dt = 0 is the net displacement (you returned to start), whereas total distance traveled is ∫₀^(2π) |sin(t)| dt = 4.',
          itemId: 'ext-math-integrals-fundamental-theorem',
        },
        {
          id: 'definite-usub-bounds',
          title: 'Definite u-Substitution: Transform Endpoints Immediately',
          category: 'u-Substitution',
          metric: 'Zero variable mix-ups',
          beforeCode: `# BUG: plugged x-limits [0, 1] into antiderivative F(u) = u^3!
# For int_0^1 6x*(x^2 + 1)^2 dx:
wrong = 1**3 - 0**3   # gives 1 instead of 7`,
          afterCode: `# Map x-bounds through u(x) = x^2 + 1 BEFORE evaluating F(u)
u_lo, u_hi = 0**2 + 1, 1**2 + 1
exact = u_hi**3 - u_lo**3   # 2^3 - 1^3 = 7`,
          whyItMatters:
            'Once dx is replaced by du, the integral lives in u-coordinates. Mapping [a, b] → [g(a), g(b)] eliminates back-substitution errors.',
          itemId: 'ext-math-integrals-substitution',
        },
        {
          id: 'taylor-range-reduction',
          title: 'Range Reduction Before Evaluating Taylor Polynomials',
          category: 'Taylor Approximation',
          metric: 'Keeps |w| ≤ 0.2 for positive finite x',
          beforeCode: `# DIVERGES! Maclaurin series for ln(1 + z) only converges on (-1, 1]
z = 3.0   # computing ln(4)
bad = sum(((-1)**(k - 1)) * (z**k) / k for k in range(1, 30))`,
          afterCode: `import math

def log_approx(x: float) -> float:
    # For positive finite x, write x = m * 2**exponent with m near 1.
    m, exponent = math.frexp(x)
    if m < 0.75:
        m *= 2.0
        exponent -= 1
    w = (m - 1.0) / (m + 1.0)
    log_m = 2.0 * sum(w ** (2 * k + 1) / (2 * k + 1) for k in range(20))
    return exponent * math.log(2.0) + log_m

good = log_approx(4.0)`,
          whyItMatters:
            'Writing x = m·2ᵉ with 0.75 ≤ m < 1.5 keeps w = (m−1)/(m+1) small. Use the series for ln(m) = 2·atanh(w), then add e·ln(2). Applying the transform directly to extreme x can round w to ±1.',
          itemId: 'ext-math-series-taylor',
        },
        {
          id: 'safeguarded-newton',
          title: 'Safeguarded Newton-Bisection Root Solver',
          category: 'Root Finding',
          metric: 'Shrinks a sign-changing bracket each step',
          beforeCode: `# Crashes or shoots to infinity if f'(x) == 0 or tangent overshoots
for _ in range(20):
    x = x - f(x) / df(x)`,
          afterCode: `# Assume continuous f and opposite signs at the ends of a finite-width bracket.
flo = f(lo)
while hi - lo > 1e-12:
    width = hi - lo
    mid = lo + width / 2.0
    if mid in (lo, hi):
        break
    slope = df(mid)
    cand = mid - f(mid) / slope if slope != 0 else mid
    x = cand if abs(cand - mid) <= width / 4.0 else mid
    fx = f(x)
    if fx == 0:
        lo = hi = x
        break
    if (flo < 0) == (fx < 0):
        lo, flo = x, fx
    else:
        hi = x
x = lo + (hi - lo) / 2.0`,
          whyItMatters:
            'Pure Newton can divide by zero or cycle. A candidate in the middle half of a valid sign-change bracket reduces its width by at least one quarter. Otherwise bisect. A small bracket bounds the error in the root position even when the function values are small throughout the interval.',
          itemId: 'ext-math-series-approximation',
        },
        {
          id: 'related-rates-order',
          title: 'Related Rates: Symbolic Constraint Derivative Before Snapshot Values',
          category: 'Implicit & Related Rates',
          metric: 'Preserves time dependence',
          beforeCode: `# BUG: froze x = 6 before differentiating x(t)^2 + y(t)^2 = 100
# d/dt [36 + y^2] = 2*y*(dy/dt) = 0  ->  dy_dt = 0.0`,
          afterCode: `# Differentiate x(t)^2 + y(t)^2 = L^2 symbolically -> 2x*vx + 2y*vy = 0
def vertical_rate(x: float, y: float, vx: float) -> float:
    return -(x / y) * vx`,
          whyItMatters:
            'An instantaneous measurement x(t₀) = 6 is a snapshot, not a time-invariant constant. Differentiate the relationship first so every moving coordinate contributes its velocity.',
          itemId: 'ext-math-derivatives-implicit',
        },
        {
          id: 'midpoint-over-left-riemann',
          title: 'Midpoint Quadrature Over Left-Endpoint Loops',
          category: 'Numerical Integration',
          metric: 'O(1/N²) vs O(1/N)',
          beforeCode: `# O(1/N) left Riemann sum on [0, 1] for 3*x^2 (exact = 1):
dx = 1.0 / 100
left_sum = sum(3 * (i * dx) ** 2 for i in range(100)) * dx   # 0.98505 (err 1.5e-2)`,
          afterCode: `# The same 100 calls at slice midpoints reduce the error by 598x.
dx = 1.0 / 100
mid_sum = sum(3 * ((i + 0.5) * dx) ** 2 for i in range(100)) * dx   # 0.999975 (err 2.5e-5)`,
          whyItMatters:
            'Shifting sample points by +0.5·dx costs zero extra function evaluations and cancels linear slope error on every subinterval.',
          itemId: 'ext-math-integrals-riemann',
        },
      ],
    },
  ];
