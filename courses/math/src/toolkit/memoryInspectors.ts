import type { CourseMemoryInspector } from '@linearbits/plugin-sdk/course-toolkit';

export const memoryInspectors: readonly CourseMemoryInspector[] = [
    {
      id: 'calculus-numerical-state-tracer',
      title: 'Step-by-Step Numerical Calculus State Tracer',
      summary:
        'Step through live floating-point and symbolic state across difference quotients, Newton root-finding, Riemann vs FTC accumulation, and Maclaurin series.',
      scenarios: [
        {
          id: 'secant-to-tangent-trace',
          title: '1. Secant-to-Tangent Difference Quotient as h → 0 on f(x) = x² at x₀ = 3',
          code: `x0 = 3.0
for h in (1.0, 0.1, 0.001, 1e-7):
    dq = ((x0 + h) ** 2 - x0 ** 2) / h   # exact limit f'(3) = 6.0`,
          steps: [
            {
              label: 'Wide secant h = 1.0',
              explanation: 'Second point sits at (4, 16). Secant slope Δy/Δx = (16 − 9)/1 = 7.0, overshooting tangent slope 6 by h = 1.0.',
              stack: [
                { name: 'x0', value: '3.0' },
                { name: 'h', value: '1.0', targetId: 'secant-state' },
                { name: 'dq', value: '7.0000000' },
              ],
              heap: [
                {
                  id: 'secant-state',
                  kind: 'Difference Quotient',
                  header: 'P = (3, 9), Q = (4, 16)',
                  fields: [
                    { label: 'Δy = f(x₀+h)−f(x₀)', value: '7.0' },
                    { label: 'secant slope 2x₀ + h', value: '7.0', highlight: true },
                    { label: '|dq − f′(3)|', value: '1.0e+00' },
                  ],
                },
              ],
            },
            {
              label: 'Tenth step h = 0.1',
              explanation: 'Shrinking h tenfold pulls Q to (3.1, 9.61) and cuts linear truncation error tenfold to 0.1.',
              stack: [
                { name: 'x0', value: '3.0' },
                { name: 'h', value: '0.1', targetId: 'secant-state' },
                { name: 'dq', value: '6.1000000' },
              ],
              heap: [
                {
                  id: 'secant-state',
                  kind: 'Difference Quotient',
                  header: 'P = (3, 9), Q = (3.1, 9.61)',
                  fields: [
                    { label: 'Δy', value: '0.61' },
                    { label: 'secant slope', value: '6.1', highlight: true },
                    { label: '|dq − f′(3)|', value: '1.0e−01' },
                  ],
                },
              ],
            },
            {
              label: 'Millisecond step h = 0.001',
              explanation: 'Q = (3.001, 9.006001) hugs P closely; secant line is visually indistinguishable from y = 6x − 9.',
              stack: [
                { name: 'x0', value: '3.0' },
                { name: 'h', value: '0.001', targetId: 'secant-state' },
                { name: 'dq', value: '6.0010000' },
              ],
              heap: [
                {
                  id: 'secant-state',
                  kind: 'Difference Quotient',
                  header: 'P = (3, 9), Q = (3.001, 9.006001)',
                  fields: [
                    { label: 'Δy', value: '0.006001' },
                    { label: 'secant slope', value: '6.001', highlight: true },
                    { label: '|dq − f′(3)|', value: '1.0e−03' },
                  ],
                },
              ],
            },
            {
              label: 'Float64 sweet spot h = 1e-7',
              explanation: 'Near √ε, forward difference reaches ~10⁻⁷ accuracy before mantissa cancellation begins to grow.',
              stack: [
                { name: 'x0', value: '3.0' },
                { name: 'h', value: '1e-07', targetId: 'secant-state' },
                { name: 'dq', value: '6.0000001' },
              ],
              heap: [
                {
                  id: 'secant-state',
                  kind: 'Difference Quotient',
                  header: 'Analytical limit f′(3) = 6',
                  fields: [
                    { label: 'secant slope', value: '6.00000009928', highlight: true },
                    { label: 'exact tangent f′(3)', value: '6.00000000000' },
                    { label: '|dq − f′(3)|', value: '9.9e−08' },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'newton-raphson-trace',
          title: '2. Newton-Raphson Quadratic Digit Doubling on f(x) = x² − 2',
          code: `x = 1.0
for k in range(1, 5):
    x = x - (x * x - 2.0) / (2.0 * x)   # converges to sqrt(2) ≈ 1.414213562373095`,
          steps: [
            {
              label: 'Initial guess x₀ = 1.0',
              explanation: 'At x₀ = 1, f(1) = −1 and tangent slope f′(1) = 2. Tangent y = −1 + 2(x − 1) crosses zero at x₁ = 1.5.',
              stack: [
                { name: 'k', value: '0 → 1' },
                { name: 'x', value: '1.500000000000', targetId: 'newton-step' },
              ],
              heap: [
                {
                  id: 'newton-step',
                  kind: 'Tangent Root Step',
                  header: 'Target √2 = 1.414213562373095',
                  fields: [
                    { label: 'f(x₀), f′(x₀)', value: '−1.0, 2.0' },
                    { label: 'x₁ = 1 − (−1)/2', value: '1.5 (3/2)', highlight: true },
                    { label: '|x₁ − √2|', value: '8.58e−02 (~1 digit)' },
                  ],
                },
              ],
            },
            {
              label: 'Step 2: x₂ = 17/12 ≈ 1.416667',
              explanation: 'Error squares from 8.6e−2 down to 2.5e−3—jumping from 1 to 3 accurate decimal digits.',
              stack: [
                { name: 'k', value: '2' },
                { name: 'x', value: '1.416666666667', targetId: 'newton-step' },
              ],
              heap: [
                {
                  id: 'newton-step',
                  kind: 'Tangent Root Step',
                  header: 'e₂ ≈ e₁² / (2√2)',
                  fields: [
                    { label: 'f(1.5), f′(1.5)', value: '+0.25, 3.0' },
                    { label: 'x₂ = 17/12', value: '1.416666666667', highlight: true },
                    { label: '|x₂ − √2|', value: '2.45e−03 (~3 digits)' },
                  ],
                },
              ],
            },
            {
              label: 'Step 3: x₃ = 577/408 ≈ 1.4142157',
              explanation: 'Error squares again to 2.1e−6, locking in 6 accurate decimal places.',
              stack: [
                { name: 'k', value: '3' },
                { name: 'x', value: '1.414215686275', targetId: 'newton-step' },
              ],
              heap: [
                {
                  id: 'newton-step',
                  kind: 'Tangent Root Step',
                  header: 'Quadratic convergence in action',
                  fields: [
                    { label: 'x₃ = 577/408', value: '1.414215686275', highlight: true },
                    { label: '|x₃ − √2|', value: '2.12e−06 (~6 digits)' },
                  ],
                },
              ],
            },
            {
              label: 'Step 4: x₄ reaches 12 accurate digits',
              explanation: 'Four tangent steps achieve 1.6e−12 accuracy; bisection would require ~40 interval halvings!',
              stack: [
                { name: 'k', value: '4' },
                { name: 'x', value: '1.414213562375', targetId: 'newton-step' },
              ],
              heap: [
                {
                  id: 'newton-step',
                  kind: 'Tangent Root Step',
                  header: 'Next step hits full IEEE-754 precision',
                  fields: [
                    { label: 'x₄ = 665857/470832', value: '1.414213562374690', highlight: true },
                    { label: '|x₄ − √2|', value: '1.59e−12 (~12 digits)' },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'riemann-vs-ftc-trace',
          title: '3. Midpoint Riemann Sum vs FTC Antiderivative on ∫₀² 3x² dx = 8',
          code: `# Exact by FTC: F(x) = x^3 -> F(2) - F(0) = 8
dx = 2.0 / 4
acc = sum(3 * (0 + (i + 0.5) * dx) ** 2 * dx for i in range(4))`,
          steps: [
            {
              label: 'Slice 0 on [0.0, 0.5] (midpoint 0.25)',
              explanation: 'Width dx = 0.5, midpoint height 3(0.25)² = 0.1875. Slice area = 0.09375 (exact x³ on [0, 0.5] is 0.125).',
              stack: [
                { name: 'i', value: '0' },
                { name: 'x_mid', value: '0.25' },
                { name: 'acc', value: '0.09375', targetId: 'riemann-acc' },
              ],
              heap: [
                {
                  id: 'riemann-acc',
                  kind: 'Accumulator vs F(x) = x³',
                  header: 'dx = 0.5 on [0, 2]',
                  fields: [
                    { label: 'slice area f(0.25)·dx', value: '0.09375', highlight: true },
                    { label: 'running sum', value: '0.09375' },
                    { label: 'exact F(0.5) − F(0)', value: '0.12500' },
                  ],
                },
              ],
            },
            {
              label: 'Slice 1 on [0.5, 1.0] (midpoint 0.75)',
              explanation: 'Midpoint height 3(0.75)² = 1.6875 adds 0.84375; cumulative sum reaches 0.9375 vs F(1) = 1.0.',
              stack: [
                { name: 'i', value: '1' },
                { name: 'x_mid', value: '0.75' },
                { name: 'acc', value: '0.93750', targetId: 'riemann-acc' },
              ],
              heap: [
                {
                  id: 'riemann-acc',
                  kind: 'Accumulator vs F(x) = x³',
                  header: 'Halfway across [0, 2]',
                  fields: [
                    { label: 'slice area f(0.75)·dx', value: '0.84375', highlight: true },
                    { label: 'running sum', value: '0.93750' },
                    { label: 'exact F(1.0) − F(0)', value: '1.00000' },
                  ],
                },
              ],
            },
            {
              label: 'Slices 2 & 3 finish [1.0, 2.0]',
              explanation: 'Midpoints 1.25 and 1.75 add 2.34375 and 4.59375, totaling 7.875 (error 0.125 with just 4 bars!).',
              stack: [
                { name: 'i', value: '3 (done)' },
                { name: 'N = 4 → N = 40', value: '7.875 → 7.99875', targetId: 'riemann-acc' },
              ],
              heap: [
                {
                  id: 'riemann-acc',
                  kind: 'Quadrature vs FTC',
                  header: 'O(1/N²) convergence to F(2) − F(0) = 8',
                  fields: [
                    { label: 'Midpoint N = 4', value: '7.87500 (err 0.125)' },
                    { label: 'Midpoint N = 40', value: '7.99875 (err 0.00125)', highlight: true },
                    { label: 'FTC F(2) − F(0)', value: '8.00000 (exact O(1))', highlight: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'maclaurin-exp-trace',
          title: '4. Maclaurin Partial Sums Tₙ(x) Hugging eˣ at x = 1',
          code: `term, total = 1.0, 1.0
for k in range(1, 7):
    term /= k          # x^k / k! computed iteratively without factorial overflow
    total += term`,
          steps: [
            {
              label: 'Degree 0 & 1: Constant + Tangent Line',
              explanation: 'T₀(1) = 1 and T₁(1) = 1 + 1 = 2.0 match height and slope at x = 0, leaving remainder 0.71828.',
              stack: [
                { name: 'k', value: '1' },
                { name: 'term', value: '1.0' },
                { name: 'total', value: '2.000000', targetId: 'taylor-state' },
              ],
              heap: [
                {
                  id: 'taylor-state',
                  kind: 'Maclaurin Accumulator',
                  header: 'Target e¹ = 2.718281828',
                  fields: [
                    { label: 'T₁(1) = 1 + 1', value: '2.000000', highlight: true },
                    { label: 'true error e − T₁(1)', value: '7.18e−01' },
                    { label: 'Lagrange bound 3/2!', value: '1.50e+00' },
                  ],
                },
              ],
            },
            {
              label: 'Degree 2 & 3: Curvature + Cubic Terms',
              explanation: 'Adding 1/2! = 0.5 and 1/3! ≈ 0.166667 bends the polynomial upward to 8/3 ≈ 2.666667.',
              stack: [
                { name: 'k', value: '3' },
                { name: 'term', value: '0.166667 (1/6)' },
                { name: 'total', value: '2.666667', targetId: 'taylor-state' },
              ],
              heap: [
                {
                  id: 'taylor-state',
                  kind: 'Maclaurin Accumulator',
                  header: 'Exact fraction 8/3',
                  fields: [
                    { label: 'T₃(1)', value: '2.666667', highlight: true },
                    { label: 'true error e − T₃(1)', value: '5.16e−02' },
                    { label: 'Lagrange bound 3/4!', value: '1.25e−01' },
                  ],
                },
              ],
            },
            {
              label: 'Degree 6: Factorial Crush (1/6! = 1/720)',
              explanation: 'Factorials outgrow every power: by k = 6, T₆(1) = 1957/720 ≈ 2.718056 is within 0.00023 of e.',
              stack: [
                { name: 'k', value: '6' },
                { name: 'term', value: '0.001389 (1/720)' },
                { name: 'total', value: '2.718056', targetId: 'taylor-state' },
              ],
              heap: [
                {
                  id: 'taylor-state',
                  kind: 'Maclaurin Accumulator',
                  header: 'Iterative term /= k avoids big-int factorials',
                  fields: [
                    { label: 'T₆(1) = 1957/720', value: '2.718056', highlight: true },
                    { label: 'true error e − T₆(1)', value: '2.26e−04' },
                    { label: 'Lagrange bound 3/7!', value: '5.95e−04' },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ];
