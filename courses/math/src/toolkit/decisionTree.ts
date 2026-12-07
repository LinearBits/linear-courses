import type { CourseDecisionTree } from '@linearbits/plugin-sdk/course-toolkit';

export const decisionTree: CourseDecisionTree = {
    id: 'calculus-method-selector',
    title: 'Calculus & Convergence Strategy Wizard',
    summary:
      'Diagnose indeterminate limits, pick the right derivative or integration technique, and select a decisive series convergence test.',
    rootId: 'root',
    nodes: {
      root: {
        prompt: 'Which kind of calculus problem are you solving?',
        context: 'Start by identifying whether you are taking a limit, differentiating, integrating, or testing an infinite series.',
        options: [
          { label: 'Evaluating a limit lim f(x) as x → c or x → ∞', nextId: 'limits-entry' },
          { label: 'Differentiating a function, curve, or coupled rate', nextId: 'derivatives-entry' },
          { label: 'Computing a definite, improper, or numerical integral', nextId: 'integrals-entry' },
          { label: 'Testing an infinite series Σ aₖ or bounding truncation error', nextId: 'series-entry' },
        ],
      },
      'limits-entry': {
        prompt: 'What happens when you try direct substitution or inspect end behavior?',
        context: 'Always test direct substitution first before reaching for heavy algebraic or L’Hôpital machinery.',
        options: [
          {
            label: 'Direct substitution gives a finite real number L on a continuous domain',
            result: {
              title: 'Direct Substitution by Continuity',
              recommendation:
                'Polynomials, exponentials, rationals (away from zero denominators), and trig functions equal their limits at every domain point.',
              complexity: 'O(1) evaluation',
              snippet: 'lim_{x -> c} f(x) = f(c)   # valid whenever f is continuous at c',
              itemIds: ['ext-math-limits-continuity'],
            },
          },
          { label: 'Substitution produces the indeterminate form 0 / 0', nextId: 'limits-zero-over-zero' },
          { label: 'Input grows to ±∞ in a ratio of polynomials, logs, powers, or exponentials', nextId: 'limits-infinity' },
          { label: 'An oscillating factor like sin(1/x) or cos(n) prevents direct limit splitting', nextId: 'limits-oscillating' },
        ],
      },
      'limits-zero-over-zero': {
        prompt: 'What structure produces the 0 / 0 indeterminate form?',
        options: [
          {
            label: 'Polynomial or radical quotient where (x − c) cancels algebraically',
            result: {
              title: 'Factor, Rationalize, and Cancel (x − c)',
              recommendation:
                'Factor numerator and denominator (or multiply by the conjugate for square roots), cancel the zero-producing factor (x − c) for x ≠ c, then substitute.',
              complexity: 'Exact algebraic limit',
              snippet: '(x**2 - a**2) / (x - a) == x + a   # for x != a -> limit is 2*a',
              itemIds: ['ext-math-limits-intuition', 'ext-math-fill-the-hole'],
            },
          },
          {
            label: 'Trigonometric small-angle ratio such as sin(kθ) / θ near 0',
            result: {
              title: 'Unit-Circle Squeeze Identity lim sin(u)/u = 1',
              recommendation:
                'Match the angle argument u = kθ (in radians!) and apply cos u ≤ sin(u)/u ≤ 1 to evaluate the limit to k.',
              complexity: 'Squeeze proof',
              snippet: 'lim_{theta -> 0} sin(k * theta) / theta = k * lim_{u -> 0} sin(u) / u = k',
              itemIds: ['ext-math-limits-squeeze'],
            },
          },
        ],
      },
      'limits-infinity': {
        prompt: 'Which families compete as n → ∞?',
        options: [
          {
            label: 'Rational function P(n) / Q(n) of two polynomials',
            result: {
              title: 'Divide by Highest Denominator Power',
              recommendation:
                'Only leading terms survive: equal degrees converge to the leading-coefficient ratio, lower top degree → 0, higher top degree → ±∞.',
              complexity: 'Θ-class comparison',
              snippet: 'lim_{n -> inf} (6*n**2 - n + 4) / (4*n**2 + 7) = 6 / 4 = 3 / 2',
              itemIds: ['ext-math-limits-growth-rates', 'ext-math-ratio-at-infinity'],
            },
          },
          {
            label: 'Mixed hierarchy: log n vs nᵏ vs bⁿ vs n!',
            result: {
              title: 'Asymptotic Growth Ladder (log n ≪ nᵏ ≪ bⁿ ≪ n!)',
              recommendation:
                'Every logarithm loses to every positive power nᵏ (k > 0), every polynomial loses to bⁿ (b > 1), and every exponential loses to n!.',
              complexity: 'lim slower / faster = 0',
              snippet: '# Growth order as n -> inf:\n# log(n) << n**k << b**n << math.factorial(n)',
              itemIds: ['ext-math-limits-growth-rates'],
            },
          },
        ],
      },
      'limits-oscillating': {
        prompt: 'Does an envelope multiplier shrink the oscillation amplitude to zero?',
        options: [
          {
            label: 'Yes — bounded wave (like |sin(1/x)| ≤ 1) multiplied by a factor tending to 0',
            result: {
              title: 'Apply the Squeeze (Sandwich) Theorem',
              recommendation:
                'Start with −1 ≤ sin(…) ≤ 1, multiply by |g(x)| ≥ 0 to form −|g(x)| ≤ f(x) ≤ |g(x)|, and watch both walls converge to 0.',
              complexity: 'Pinching bounds',
              snippet: '-x**2 <= x**2 * math.sin(1 / x) <= x**2   # both +-x**2 -> 0',
              itemIds: ['ext-math-limits-squeeze', 'ext-math-squeeze-corridor'],
            },
          },
          {
            label: 'No — the upper and lower envelopes stay a fixed distance apart (e.g. sin(1/x) alone)',
            result: {
              title: 'Two-Sided Limit Does Not Exist (Oscillatory DNE)',
              recommendation:
                'Exhibit two sequences approaching c along peaks and troughs with different outputs (e.g., 1/(2πk + π/2) → +1 vs 1/(2πk − π/2) → −1).',
              complexity: 'Disproof by two subsequences',
              snippet: 'x_peak = 1 / (2 * math.pi * k + math.pi / 2)   # sin(1/x) == +1 forever',
              itemIds: ['ext-math-limits-intuition', 'ext-math-limits-squeeze'],
            },
          },
        ],
      },
      'derivatives-entry': {
        prompt: 'How is the relationship or objective defined?',
        options: [
          { label: 'Explicit formula y = f(x) built from products, quotients, or nested compositions', nextId: 'derivatives-explicit' },
          { label: 'Implicit curve F(x, y) = c or time-coupled quantities x(t), y(t)', nextId: 'derivatives-implicit-node' },
          { label: 'Maximizing or minimizing an objective subject to a constraint', nextId: 'derivatives-opt-node' },
        ],
      },
      'derivatives-explicit': {
        prompt: 'What is the outermost operation of y = f(x)?',
        options: [
          {
            label: 'Product u(x)·v(x) or Quotient u(x)/v(x)',
            result: {
              title: 'Product Rule (u′v + uv′) or Quotient Rule ((u′v − uv′)/v²)',
              recommendation:
                'Differentiate one factor at a time—never multiply derivatives directly. In quotients, guard the sign of −uv′ and square the denominator.',
              complexity: 'Exact symbolic derivative',
              snippet: 'du_dx = u_prime * v + u * v_prime\ndq_dx = (u_prime * v - u * v_prime) / (v ** 2)',
              itemIds: ['ext-math-derivatives-rules', 'ext-math-product-rule-reading'],
            },
          },
          {
            label: 'Nested composition f(g(x)) such as exp(−x²) or (3x² + 5)⁴',
            result: {
              title: 'Chain Rule: Outer Derivative × Inner Derivative',
              recommendation:
                'Evaluate f′ at the untouched inner expression g(x), then multiply by g′(x). This exact rule powers backpropagation across neural layers.',
              complexity: 'O(depth) chain multiplication',
              snippet: '# d/dx [f(g(x))] = f_prime(g(x)) * g_prime(x)\nd_loss = outer_grad(g_x) * inner_grad(x)',
              itemIds: ['ext-math-derivatives-rules', 'ext-math-derivatives-tangents'],
            },
          },
        ],
      },
      'derivatives-implicit-node': {
        prompt: 'Are you finding a geometric slope dy/dx or coupling time rates dx/dt and dy/dt?',
        options: [
          {
            label: 'Geometric curve slope dy/dx on an equation like x² + y² = r²',
            result: {
              title: 'Implicit Differentiation via Chain Rule on y(x)',
              recommendation:
                'Differentiate every term with respect to x, multiplying any y-derivative by dy/dx, then solve linearly for dy/dx.',
              complexity: 'Avoids ± branch splitting',
              snippet: '# 2*x + 2*y*(dy/dx) = 0  =>  dy/dx = -x / y   (for y != 0)',
              itemIds: ['ext-math-derivatives-implicit'],
            },
          },
          {
            label: 'Coupled physical velocities dx/dt and dy/dt at a snapshot instant',
            result: {
              title: 'Related Rates: Differentiate Constraint in t First',
              recommendation:
                'Keep all changing variables symbolic while applying d/dt; isolate the target rate, and substitute instantaneous measurements last.',
              complexity: 'Exact instantaneous rate',
              snippet: '# From x(t)**2 + y(t)**2 = L**2:\ndy_dt = -(x / y) * dx_dt',
              itemIds: ['ext-math-derivatives-implicit', 'ext-math-sliding-ladder'],
            },
          },
        ],
      },
      'derivatives-opt-node': {
        prompt: 'How do you locate and verify the global optimum?',
        options: [
          {
            label: 'Smooth single-variable objective on [a, b] or open domain',
            result: {
              title: 'Critical Points (f′ = 0 or DNE) + Sign/Concavity + Endpoints',
              recommendation:
                'Eliminate extra variables using the constraint, solve f′(x) = 0, verify peak vs valley via sign flip (+ → − for max) or f″(c), and compare boundary endpoints.',
              complexity: 'Closed-form or root solve',
              snippet: '# Maximize A(x) = x*(10 - x): A_prime(x) = 10 - 2*x == 0 -> x = 5, A_double_prime = -2 < 0',
              itemIds: ['ext-math-derivatives-optimization', 'ext-math-garden-fence'],
            },
          },
        ],
      },
      'integrals-entry': {
        prompt: 'What does your integral look like?',
        options: [
          { label: 'Known elementary antiderivative F′ = f on a finite interval [a, b]', nextId: 'integrals-symbolic' },
          { label: 'Composite integrand f(g(x))·g′(x) with an inner expression and its derivative', nextId: 'integrals-usub' },
          { label: 'Infinite domain [a, ∞) or black-box function without a closed-form antiderivative', nextId: 'integrals-numeric-or-improper' },
        ],
      },
      'integrals-symbolic': {
        prompt: 'Do you want net signed change or total unsigned area/distance?',
        options: [
          {
            label: 'Net signed accumulation (e.g., net tank volume or displacement)',
            result: {
              title: 'Fundamental Theorem of Calculus Part 2: F(b) − F(a)',
              recommendation:
                'Find any antiderivative F with F′ = f and subtract endpoint values F(b) − F(a) in O(1) evaluations.',
              complexity: 'O(1) endpoint difference',
              snippet: 'net_change = F(b) - F(a)',
              itemIds: ['ext-math-integrals-fundamental-theorem', 'ext-math-signed-tank-change'],
            },
          },
          {
            label: 'Total unsigned area or distance traveled ∫ |v(t)| dt',
            result: {
              title: 'Split at Zero-Crossings Before Applying FTC',
              recommendation:
                'Solve f(x) = 0 inside (a, b), integrate each sign-constant subinterval separately, and add absolute values.',
              complexity: 'Piecewise exact FTC',
              snippet: '# Split where v(t) == 0 so positive and negative lobes do not cancel!',
              itemIds: ['ext-math-integrals-riemann', 'ext-math-integrals-fundamental-theorem'],
            },
          },
        ],
      },
      'integrals-usub': {
        prompt: 'Are you evaluating a definite integral with numeric bounds [a, b]?',
        options: [
          {
            label: 'Yes — definite integral ∫ₐᵇ f(g(x)) g′(x) dx',
            result: {
              title: 'Definite u-Substitution with Transformed Bounds [g(a), g(b)]',
              recommendation:
                'Set u = g(x), match du = g′(x) dx (scaling any constant factor), map bounds to u(a) and u(b), and evaluate F(g(b)) − F(g(a)) directly in u.',
              complexity: 'Exact change of variables',
              snippet: '# int_a^b 2*x*exp(-x**2) dx -> int_{a**2}^{b**2} exp(-u) du = exp(-a**2) - exp(-b**2)',
              itemIds: ['ext-math-integrals-substitution', 'ext-math-u-sub-power'],
            },
          },
        ],
      },
      'integrals-numeric-or-improper': {
        prompt: 'Is the domain unbounded [a, ∞) or finite [a, b] with no elementary antiderivative (like e^(−x²))?',
        options: [
          {
            label: 'Unbounded tail ∫ₐ^∞ f(x) dx (power tail x⁻ᵖ or probability density)',
            result: {
              title: 'Improper Limit lim_{b → ∞} ∫ₐᵇ f(x) dx & p-Test (p > 1)',
              recommendation:
                'Integrate on [a, b] first, then take b → ∞. Power tails c/xᵖ converge iff p > 1; exponential densities λe^(−λx) integrate to 1.',
              complexity: 'Tail limit check',
              snippet: '# For p > 1: int_a^inf c / x**p dx = c / ((p - 1) * a**(p - 1))',
              itemIds: ['ext-math-integrals-improper', 'ext-math-endless-tail'],
            },
          },
          {
            label: 'Smooth black-box or non-elementary integrand on finite [a, b]',
            result: {
              title: 'Midpoint or Trapezoidal Numerical Quadrature (O(h²) Error)',
              recommendation:
                'Sample slice midpoints a + (i + 0.5)·dx rather than left/right endpoints: first-order slope errors cancel on every slice, cutting error from O(h) to O(h²).',
              complexity: 'O(N) evaluations, O(1/N²) error',
              snippet: 'dx = (b - a) / n\napprox = sum(f(a + (i + 0.5) * dx) for i in range(n)) * dx',
              itemIds: ['ext-math-integrals-riemann', 'ext-math-right-edge-rectangles'],
            },
          },
        ],
      },
      'series-entry': {
        prompt: 'Inspect the terms aₖ of your infinite series Σ aₖ:',
        context: 'First check whether lim aₖ = 0; if lim aₖ ≠ 0, the series diverges immediately by the nth-term test!',
        options: [
          {
            label: 'lim_{k → ∞} aₖ ≠ 0 (or fails to exist)',
            result: {
              title: 'Diverges Immediately by the nth-Term Divergence Test',
              recommendation:
                'If the individual terms do not shrink to 0, partial sums keep jumping and can never settle—even if signs alternate.',
              complexity: 'Instant O(1) check',
              snippet: '# Warning: lim a_k == 0 is NECESSARY, never sufficient (harmonic 1/k still diverges!)',
              itemIds: ['ext-math-series-convergence'],
            },
          },
          {
            label: 'Constant ratio aₖ₊₁ / aₖ = r (geometric) or factorials/exponentials',
            result: {
              title: 'Geometric Formula a/(1 − r) or Ratio Test L = lim |aₖ₊₁ / aₖ|',
              recommendation:
                'Geometric series converge to a/(1 − r) iff |r| < 1. For factorial/exponential mixes, L < 1 proves absolute convergence and L > 1 proves divergence.',
              complexity: 'Exponential error decay O(|r|ⁿ)',
              snippet: '# Ratio test: L = lim |a_{k+1} / a_k|\n# L < 1 -> converges absolutely; L > 1 -> diverges; L == 1 -> inconclusive!',
              itemIds: ['ext-math-series-convergence', 'ext-math-geometric-sum', 'ext-math-series-taylor'],
            },
          },
          {
            label: 'Positive power decay 1 / kᵖ (where Ratio Test gives L = 1)',
            result: {
              title: 'Integral & p-Series Test (Converges iff p > 1)',
              recommendation:
                'Compare Σ 1/kᵖ against ∫₁^∞ x⁻ᵖ dx: harmonic p = 1 grows like ln n (diverges), while p = 2 converges to π²/6.',
              complexity: 'Remainder O(1 / n^(p−1))',
              snippet: '# p > 1 -> converges; p <= 1 -> diverges (harmonic p=1 is the exact boundary)',
              itemIds: ['ext-math-series-convergence', 'ext-math-integrals-improper'],
            },
          },
          {
            label: 'Alternating signs (−1)^(k−1) bₖ with bₖ > 0 decreasing to 0',
            result: {
              title: 'Alternating Series Test & Leibniz Remainder Bound |S − Sₙ| ≤ bₙ₊₁',
              recommendation:
                'Monotone shrinking magnitudes tending to 0 guarantee convergence, and the very first omitted term bₙ₊₁ bounds the exact truncation error.',
              complexity: 'Guaranteed bound b_{n+1}',
              snippet: '# Stop as soon as b_{n+1} < tol:\nerr_bound = b(n + 1)   # |S - S_n| <= b_{n+1}',
              itemIds: ['ext-math-series-alternating', 'ext-math-alternating-bound'],
            },
          },
        ],
      },
    },
  };
