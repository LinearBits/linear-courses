import type { CourseRefactorClinic } from '@linearbits/plugin-sdk/course-toolkit';

export const refactorClinics: readonly CourseRefactorClinic[] = [
    {
      id: 'calculus-bug-and-sign-clinic',
      title: 'Calculus Sign, Chain-Rule & Numerical Stability Clinic',
      summary:
        'Spot and repair 8 classic symbolic and numerical calculus bugs before they silently corrupt gradients, integrals, or solvers.',
      drills: [
        {
          id: 'drill-missing-chain-factor',
          title: 'Gaussian Bell-Curve Derivative Missing Inner Factor',
          category: 'Chain Rule',
          symptom: 'Gradient descent on f(x) = exp(-x**2) moves in the wrong direction for every x < 0!',
          buggyCode: `import math

def d_gaussian(x: float) -> float:
    # Differentiate exp(-x^2)
    return -math.exp(-x * x)`,
          prompt: 'Why does d_gaussian(x) have the wrong sign for x < 0 and wrong magnitude everywhere except x = 0.5?',
          choices: [
            {
              label: 'Multiply by the inner derivative d/dx[-x²] = -2x via the Chain Rule.',
              correct: true,
              fixedCode: `import math

def d_gaussian(x: float) -> float:
    return -2.0 * x * math.exp(-x * x)`,
              feedback:
                'Exact! With u = −x², d/dx[eᵘ] = eᵘ · u′ = −2x · e^(−x²): positive for x < 0 (rising up the bell) and negative for x > 0.',
            },
            {
              label: 'Bring the exponent -x² down using the Power Rule: -x² * exp(-x² - 1).',
              feedback: 'Power rule applies to variable bases xⁿ with constant n, never to constant base e^(g(x)).',
            },
            {
              label: 'Square the exponential: math.exp(-x * x) ** 2.',
              feedback: 'Squaring belongs to Quotient Rule denominators, not exponential chain derivatives.',
            },
          ],
        },
        {
          id: 'drill-quotient-sign-flip',
          title: 'Reversed Quotient Rule Numerator on Sigmoid Ratio',
          category: 'Quotient Rule',
          symptom: 'Computed slope of x / (1 + x²) is negative at x = 0 instead of +1!',
          buggyCode: `def d_ratio(x: float) -> float:
    u, du = x, 1.0
    v, dv = 1.0 + x * x, 2.0 * x
    return (u * dv - du * v) / (v * v)`,
          prompt: 'Which fix restores the true Quotient Rule derivative (1 − x²) / (1 + x²)²?',
          choices: [
            {
              label: 'Drop the denominator square and divide by v.',
              feedback: 'The denominator must remain v²; the bug is the subtraction order in the numerator.',
            },
            {
              label: 'Use (du * v - u * dv) / (v * v) ("Low d-High minus High d-Low").',
              correct: true,
              fixedCode: `def d_ratio(x: float) -> float:
    u, du = x, 1.0
    v, dv = 1.0 + x * x, 2.0 * x
    return (du * v - u * dv) / (v * v)`,
              feedback:
                'Correct! Subtraction is not commutative: u′v − uv′ = 1·(1 + x²) − x·(2x) = 1 − x², giving +1 at x = 0.',
            },
            {
              label: 'Replace subtraction with addition: (du * v + u * dv) / (v * v).',
              feedback: 'Addition is for the Product Rule (uv)′, whereas v⁻¹ contributes a minus sign.',
            },
          ],
        },
        {
          id: 'drill-catastrophic-cancellation',
          title: 'Zeroed-Out Finite Difference at h = 1e-16',
          category: 'Numerical Stability',
          symptom: 'Unit-test gradient checker reports numerical derivative 0.0 for sin(1.0) instead of cos(1.0) ≈ 0.5403!',
          buggyCode: `import math

def numeric_slope(f, x: float) -> float:
    h = 1e-16   # "smaller h means closer to limit h -> 0!"
    return (f(x + h) - f(x)) / h`,
          prompt: 'Why did shrinking h to 1e-16 ruin the derivative, and how should you fix it?',
          choices: [
            {
              label: 'Use centered difference (f(x + h) - f(x - h)) / (2 * h) with h = 1e-5.',
              correct: true,
              fixedCode: `import math

def numeric_slope(f, x: float) -> float:
    h = 1e-5
    return (f(x + h) - f(x - h)) / (2.0 * h)`,
              feedback:
                'Spot on! At x = 1.0, 1.0 + 1e-16 rounds right back to 1.0 in IEEE-754 float64 (ε ≈ 2.2e-16). Centered difference at h = 1e-5 achieves ~10⁻¹¹ accuracy.',
            },
            {
              label: 'Make h even smaller (h = 1e-30) so float underflows cleanly.',
              feedback: '1.0 + 1e-30 is identically 1.0 in float64, guaranteeing (f(1) − f(1))/h = 0.0.',
            },
            {
              label: 'Use h = 1.0 to avoid all floating-point rounding.',
              feedback: 'h = 1.0 avoids roundoff but introduces massive O(h) secant truncation error.',
            },
          ],
        },
        {
          id: 'drill-usub-unmapped-bounds',
          title: 'Definite u-Substitution Using Untransformed x-Limits',
          category: 'u-Substitution',
          symptom: 'Exact u-sub formula for ∫₀² 2x/(x² + 1) dx returns ln(2) ≈ 0.693 instead of ln(5) ≈ 1.609!',
          buggyCode: `import math

def integrate_rational_usub(b: float) -> float:
    # int_0^b 2x / (x^2 + 1) dx -> let u = x^2 + 1, du = 2x dx -> int 1/u du = ln(u)
    return math.log(b) - math.log(1.0)`,
          prompt: 'What went wrong when evaluating ln(u) at the upper limit?',
          choices: [
            {
              label: 'The antiderivative of 1/u is -1/u², not ln|u|.',
              feedback: '−1/u² is the derivative of 1/u; the antiderivative of 1/u is indeed ln|u|.',
            },
            {
              label: 'Map both bounds through u(x) = x² + 1: u(0) = 1 and u(b) = b² + 1.',
              correct: true,
              fixedCode: `import math

def integrate_rational_usub(b: float) -> float:
    u_lo, u_hi = 0.0**2 + 1.0, b * b + 1.0
    return math.log(u_hi) - math.log(u_lo)`,
              feedback:
                'Exactly! At x = 2, u = 2² + 1 = 5 (and at b = 0, math.log(0) would have crashed!). Mapping bounds gives ln(b² + 1) − ln(1) = ln(5).',
            },
            {
              label: 'Multiply the result by 2x after taking the logarithm.',
              feedback: '2x dx was already absorbed into du, and x cannot appear outside a definite integral.',
            },
          ],
        },
        {
          id: 'drill-blind-lhopital',
          title: 'Blind L’Hôpital Rule on a Non-Indeterminate Fraction',
          category: 'Limits',
          symptom: 'Student code differentiates top and bottom of cos(x)/(x + 1) at x = 0 and claims the limit is 0 instead of 1!',
          buggyCode: `import math

# Compute lim_{x -> 0} cos(x) / (x + 1)
limit_val = -math.sin(0.0) / 1.0   # differentiated top and bottom`,
          prompt: 'Why did differentiating numerator and denominator produce a false limit?',
          choices: [
            {
              label: 'L’Hôpital requires 0/0 or ±∞/±∞; here cos(0)/(0 + 1) = 1/1 = 1 by direct substitution.',
              correct: true,
              fixedCode: `import math

# Continuous with nonzero denominator at x = 0 -> substitute directly!
limit_val = math.cos(0.0) / (0.0 + 1.0)   # 1.0`,
              feedback:
                'Right! Applying f′/g′ when f(c)/g(c) is 1/1 is invalid and destroys the true limit.',
            },
            {
              label: 'L’Hôpital requires differentiating a second time to get -cos(0)/0.',
              feedback: 'Applying L’Hôpital when the precondition 0/0 fails is the root bug.',
            },
            {
              label: 'The derivative of cos(x) is +sin(x), which would fix it.',
              feedback: 'd/dx[cos x] = −sin x, and +sin(0)/1 would still falsely give 0 instead of 1.',
            },
          ],
        },
        {
          id: 'drill-newton-plus-sign',
          title: 'Runaway Newton Step Climbing Uphill',
          category: 'Root Finding',
          symptom: 'Starting at x = 2.0 for x³ − 10 = 0, the incorrect iteration visits 1.833, 1.453, and 0.357, moving away from ∛10 ≈ 2.154.',
          buggyCode: `def cube_root_10() -> float:
    x = 2.0
    for _ in range(6):
        x = x + (x**3 - 10.0) / (3.0 * x * x)
    return x`,
          prompt: 'Which sign sends the iterates away from the root?',
          choices: [
            {
              label: 'The derivative of x³ − 10 should be 3x³ instead of 3x².',
              feedback: 'By the Power Rule, d/dx[x³ − 10] = 3x² is already right.',
            },
            {
              label: 'Subtract f(x)/f′(x): x = x - (x**3 - 10.0) / (3.0 * x * x).',
              correct: true,
              fixedCode: `def cube_root_10() -> float:
    x = 2.0
    for _ in range(6):
        x = x - (x**3 - 10.0) / (3.0 * x * x)
    return x`,
              feedback:
                'Solving f(xₖ) + f′(xₖ)(xₖ₊₁ − xₖ) = 0 requires subtracting f(xₖ)/f′(xₖ). Since f(2) = −2 and f′(2) = 12, the correct first step increases x to 13/6 ≈ 2.167.',
            },
            {
              label: 'Invert the fraction to f′(x) / f(x).',
              feedback: 'Units of x require (height) / (height per x) = f(x) / f′(x).',
            },
          ],
        },
        {
          id: 'drill-early-snapshot',
          title: 'Frozen Balloon Radius in Related-Rates Volume',
          category: 'Related Rates',
          symptom: 'Inflating a spherical balloon at dV/dt = 100 cm³/s when r = 5 cm reports dr/dt = 0!',
          buggyCode: `import math

# V = (4/3) * pi * r^3; plug r = 5 in: V = (500/3)*pi -> dV/dt = 0?!
dr_dt = 0.0`,
          prompt: 'How do you relate dV/dt and dr/dt at the instant r = 5 cm?',
          choices: [
            {
              label: 'Differentiate V(t) = (4/3)π r(t)³ with respect to t first: dV/dt = 4π r² (dr/dt), then plug in r = 5.',
              correct: true,
              fixedCode: `import math

dV_dt, r = 100.0, 5.0
dr_dt = dV_dt / (4.0 * math.pi * r * r)   # 1 / pi ≈ 0.3183 cm/s`,
              feedback:
                'Exact! Chain rule gives dV/dt = 4πr²(dr/dt)—surface area times radial speed—so dr/dt = 100 / (100π) = 1/π cm/s.',
            },
            {
              label: 'Divide Volume directly by r: dr_dt = dV_dt / ((4/3) * pi * r**3).',
              feedback: 'Differentiating r³ brings down factor 3, turning (4/3)πr³ into surface area 4πr².',
            },
            {
              label: 'Differentiate with respect to π instead of t.',
              feedback: 'π is a true mathematical constant; time t is the independent variable.',
            },
          ],
        },
        {
          id: 'drill-leibniz-sign-and-cutoff',
          title: 'Off-by-One Sign & Stopping Test in Alternating ln(2)',
          category: 'Alternating Series',
          symptom: 'Alternating harmonic sum returns −0.6931 (negative!) and stops one term too early for strict tolerance tol!',
          buggyCode: `def ln2_approx(tol: float) -> float:
    total, k = 0.0, 1
    while 1.0 / k > tol:
        total += ((-1) ** k) / k
        k += 1
    return total`,
          prompt: 'Which fix repairs both the sign of ln(2) and the strict Leibniz bound |S − Sₙ| < tol?',
          choices: [
            {
              label: 'Start with (-1)**(k - 1) so k = 1 is +1, and loop while 1.0 / k >= tol so the first omitted term satisfies b_{n+1} < tol.',
              correct: true,
              fixedCode: `def ln2_approx(tol: float) -> float:
    total, k = 0.0, 1
    while 1.0 / k >= tol:
        total += ((-1) ** (k - 1)) / k
        k += 1
    return total`,
              feedback:
                'Nailed both! (−1)^(k−1) starts at +1 − 1/2 + 1/3…, and continuing while 1/k >= tol guarantees the first skipped term b_{n+1} is strictly less than tol.',
            },
            {
              label: 'Take abs() of every term inside sum so the result is positive.',
              feedback: 'Taking abs() turns the series into the positive harmonic series Σ 1/k, which diverges to ∞!',
            },
            {
              label: 'Start k at 0 instead of 1.',
              feedback: 'k = 0 divides by zero in 1.0 / k.',
            },
          ],
        },
      ],
    },
  ];
