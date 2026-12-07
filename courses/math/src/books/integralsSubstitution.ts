import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, num, r3, sample } from './helpers.js';

export const lab = practice({
  code: `import math

def midpoint(f, a, b, n=10_000):
    dx = (b - a) / n
    return sum(f(a + (i + 0.5) * dx) for i in range(n)) * dx

# Integral of 6x(x^2 + 1)^2 on [0, 1] -> u = x^2 + 1 on [1, 2], int 3u^2 du = u^3
x_num = midpoint(lambda x: 6 * x * (x * x + 1) ** 2, 0.0, 1.0)
u_exact = 2**3 - 1**3
print(f"polynomial u-sub : midpoint {x_num:.6f}, exact F(u(1)) - F(u(0)) = {u_exact}")

# Integral of 2x * exp(-x^2) on [0, b] -> u = x^2 on [0, b^2], int exp(-u) du = 1 - exp(-b^2)
for b in (0.5, 1.0, 2.0):
    approx = midpoint(lambda x: 2 * x * math.exp(-x * x), 0.0, b)
    exact = 1 - math.exp(-b * b)
    print(f"b = {b:.1f} -> u in [0, {b * b:>4.2f}]: midpoint {approx:.6f}, exact {exact:.6f}")
`,
  caption: 'Changing x to u = g(x) and transforming endpoints turns chain-rule products into basic integrals',
  expectedStdout:
    'polynomial u-sub : midpoint 7.000000, exact F(u(1)) - F(u(0)) = 7\n' +
    'b = 0.5 -> u in [0, 0.25]: midpoint 0.221199, exact 0.221199\n' +
    'b = 1.0 -> u in [0, 1.00]: midpoint 0.632121, exact 0.632121\n' +
    'b = 2.0 -> u in [0, 4.00]: midpoint 0.981684, exact 0.981684\n',
  challenge:
    'Integrate x * exp(-x**2) instead of 2x * exp(-x**2): adjust the constant factor for du = 2x dx and predict half the area.',
});

const xIntegrand = (x: number) => 2 * x * Math.exp(-x * x);
const uIntegrand = (u: number) => Math.exp(-u);
const xCurve = sample(xIntegrand, 0, 2.2, 120);
const uCurve = sample(uIntegrand, 0, 4.4, 120);

function xAreaFrame(b: number, hint: string): DoodlePlotFrame {
  const area = 1 - Math.exp(-b * b);
  return {
    hint,
    shade: { curve: 0, from: 0, to: r3(b), tone: 'blue' },
    points: [{ x: r3(b), y: r3(xIntegrand(b)), tone: 'blue', label: `b = ${num(b, 2)}` }],
    board: [
      { label: 'x range', value: `[0, ${num(b, 2)}]`, tone: 'blue' },
      { label: 'u = x²', value: `[0, ${num(b * b, 2)}]`, tone: 'purple' },
      { label: 'area', value: num(area, 4), tone: 'green' },
    ],
  };
}

const xPlot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { min: 0, max: 2.2, label: 'x' },
  y: { min: 0, max: 1.05, label: 'y' },
  curves: [{ points: xCurve, tone: 'blue', label: '2x e^(−x²)' }],
  frames,
});

export const book: PackLessonBook = {
  definition: {
    keyword: 'Integration by substitution',
    examples: ['∫ f(g(x))g′(x) dx = ∫ f(u) du', 'u = x² → du = 2x dx', '∫₀¹ 2x e^(x²) dx = ∫₀¹ eᵘ du'],
  },
  comic: {
    title: 'Did you update the bounds too?',
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: '# int_0^1 6x(x^2 + 1)^2 dx with u = x^2 + 1\n1**3 - 0**3',
        output: '1',
        bubble: 'I substituted u = x² + 1 to get u³, then plugged in 0 and 1!',
      },
      {
        speaker: 'b',
        mood: 'happy',
        code: 'u0, u1 = 0**2 + 1, 1**2 + 1\nu1**3 - u0**3',
        output: '7',
        bubble: '0 and 1 were x-values! At x = 0, u = 1; at x = 1, u = 2, so 2³ − 1³ = 7.',
      },
    ],
  },
  quiz: [
    {
      prompt: 'Which differentiation rule does u-substitution run in reverse?',
      choices: ['Product rule', 'Quotient rule', 'Chain rule', 'Power rule alone'],
      answerIndex: 2,
      explanation:
        'Since d/dx[F(g(x))] = F′(g(x))·g′(x) by the chain rule, integrating f(g(x))·g′(x) with u = g(x) recovers F(u) + C.',
    },
    {
      prompt: 'When applying u = x² + 3 to the definite integral ∫₁² 2x cos(x² + 3) dx, what does it become in u?',
      choices: ['∫₁² cos(u) du', '∫₄⁷ cos(u) du', '2 ∫₄⁷ cos(u) du', '∫₃⁴ cos(u) du'],
      answerIndex: 1,
      explanation:
        'du = 2x dx absorbs the 2x factor cleanly, and the limits map via u(1) = 1² + 3 = 4 and u(2) = 2² + 3 = 7.',
    },
    {
      prompt: 'To evaluate ∫ x e^(x²) dx with u = x², how do you handle the missing factor of 2 in du = 2x dx?',
      choices: [
        'Pull x outside the integral sign',
        'Write x dx = (1/2) du and evaluate (1/2) ∫ eᵘ du',
        'Substitute u = x instead of u = x²',
        'Add +2 inside the integrand',
      ],
      answerIndex: 1,
      explanation:
        'Constant factors move freely across ∫, whereas variable factors like x never can: x dx = (1/2) du.',
    },
    {
      prompt: 'What is ∫₋₂² 2x (x² + 1)³ dx?',
      choices: ['624', '0', '312', '16'],
      answerIndex: 1,
      explanation:
        'With u = x² + 1, both endpoints give u(−2) = 5 and u(2) = 5, so ∫₅⁵ u³ du = 0 (an odd integrand over [−2, 2]).',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Warp x into u',
    title: 'Equal areas under 2x e^(−x²) and e^(−u)',
    tone: 'blue',
    body: [
      'Watch [[blue|2x e^(−x²)]] accumulate area from 0 to b. Stretching or compressing x into **u = x²** reshapes every slice width by du = 2x dx.',
      'The total area on x ∈ [0, b] matches the elementary integral ∫ e^(−u) du = **1 − e^(−b²)** on u ∈ [0, b²].',
    ],
    scene: xPlot('Accumulating ∫₀ᵇ 2x e^(−x²) dx via u = x²', [
      xAreaFrame(0.5, 'b = 0.5: x ∈ [0, 0.5] maps to u ∈ [0, 0.25], area 1 − e^(−0.25) = 0.2212.'),
      xAreaFrame(0.707, 'Near the peak x = 1/√2 ≈ 0.71: u reaches 0.50, area 1 − e^(−0.5) = 0.3935.'),
      xAreaFrame(1.0, 'b = 1.0: x ∈ [0, 1] maps to u ∈ [0, 1], area 1 − e⁻¹ = 0.6321.'),
      xAreaFrame(1.5, 'b = 1.5: u reaches 2.25, area 1 − e^(−2.25) = 0.8946.'),
      {
        ...xAreaFrame(2.0, 'b = 2.0: u spans [0, 4], area 1 − e⁻⁴ = 0.9817.'),
        say: { text: '∫₀ᵇ 2x e^(−x²) dx = ∫₀^(b²) e^(−u) du = 1 − e^(−b²)', tone: 'green' },
      },
    ]),
  },
  doodles: {
    title: 'Run the chain rule in reverse',
    kicker: 'Spot an inner function beside its derivative, swap to u, and update the bounds',
    steps: [
      {
        id: 'story',
        label: 'Unpack the chain',
        title: 'Spot the inner derivative in disguise',
        tone: 'teal',
        body: [
          'The chain rule turns F(g(x)) into **f(g(x)) · g′(x)**. When an integral shows an inside expression g(x) multiplied by its own derivative g′(x), you are looking at a chain rule waiting to be undone.',
          'Rename [[purple|u = g(x)]] and bundle **g′(x) dx = du** into a single clean variable.',
        ],
        scene: {
          kind: 'story',
          headline: 'Fold g(x) and g′(x) dx into u and du',
          props: [
            { icon: 'puzzle', label: 'f(g(x)) g′(x)', sub: 'chain product', tone: 'orange' },
            { icon: 'key', label: 'u = g(x)', sub: 'du = g′(x) dx', tone: 'purple' },
            { icon: 'trophy', label: '∫ f(u) du', sub: 'simple integral', tone: 'green' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'substitute', tone: 'purple' },
            { from: 1, to: 2, label: 'simplifies to', tone: 'green' },
          ],
          footer: 'Constants scale easily; missing x factors do not.',
        },
      },
      {
        id: 'two-ways',
        label: 'Expand or substitute',
        title: 'Foil 10th powers or substitute in 2 lines?',
        tone: 'pink',
        body: [
          'Expanding 2x(x² + 1)¹⁰ into eleven polynomial terms works in principle, and fails completely on 2x e^(−x²).',
          'With [[green|u = x² + 1]] and du = 2x dx, the entire integral collapses into ∫ u¹⁰ du = u¹¹/11 + C.',
        ],
        scene: {
          kind: 'cards',
          headline: 'How to integrate 2x(x² + 1)¹⁰ dx',
          cards: [
            {
              title: 'Expand powers',
              lines: ['binomial expansion', '11 huge terms', 'fails on e^(−x²)'],
              value: 'painful',
              tone: 'red',
              icon: 'scroll',
            },
            {
              title: 'u-Substitution',
              lines: ['u = x² + 1', 'du = 2x dx', '∫ u¹⁰ du = u¹¹/11'],
              value: 'instant',
              tone: 'green',
              icon: 'rocket',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'x-space',
        label: 'Area in x-space',
        title: 'A humped curve in x: 2x e^(−x²)',
        tone: 'blue',
        body: [
          'In x-coordinates, y = 2x e^(−x²) starts at 0, peaks near x = 0.71, then decays.',
          'From x = 0 to x = 2, the shaded area is **0.9817**—hard to guess without spotting 2x as the derivative of x².',
        ],
        scene: xPlot('Shaded area in x on [0, 2]', [
          xAreaFrame(1.0, 'On x ∈ [0, 1], area is 0.6321.'),
          xAreaFrame(2.0, 'On x ∈ [0, 2], area is 0.9817.'),
        ]),
      },
      {
        id: 'u-space',
        label: 'Same area in u-space',
        title: 'A simple exponential in u: e^(−u)',
        tone: 'purple',
        body: [
          'Put u = x² so du = 2x dx. As x runs from 0 to 2, u runs from **0² = 0** to **2² = 4**.',
          'The integral becomes ∫₀⁴ e^(−u) du = [−e^(−u)]₀⁴ = **1 − e⁻⁴ ≈ 0.9817**: exact same area, elementary antiderivative!',
        ],
        scene: {
          kind: 'plot',
          headline: 'Transformed integral ∫₀⁴ e^(−u) du',
          x: { min: 0, max: 4.4, label: 'u' },
          y: { min: 0, max: 1.05, label: 'y' },
          curves: [{ points: uCurve, tone: 'purple', label: 'e^(−u)' }],
          frames: [
            {
              hint: 'x ∈ [0, 1] becomes u ∈ [0, 1]: area 1 − e⁻¹ = 0.6321.',
              shade: { curve: 0, from: 0, to: 1, tone: 'purple' },
              points: [{ x: 1, y: r3(Math.exp(-1)), tone: 'purple', label: 'u = 1' }],
              board: [
                { label: 'u bounds', value: '[0, 1]', tone: 'purple' },
                { label: '1 − e⁻¹', value: '0.6321', tone: 'green' },
              ],
            },
            {
              hint: 'x ∈ [0, 2] becomes u ∈ [0, 4]: area 1 − e⁻⁴ = 0.9817, identical to x-space!',
              shade: { curve: 0, from: 0, to: 4, tone: 'purple' },
              points: [{ x: 4, y: r3(Math.exp(-4)), tone: 'purple', label: 'u = 4' }],
              board: [
                { label: 'u bounds', value: '[0, 4]', tone: 'purple' },
                { label: '1 − e⁻⁴', value: '0.9817', tone: 'green' },
              ],
              say: { text: 'new variable, new bounds, exact same area', tone: 'green' },
            },
          ],
        },
      },
      {
        id: 'bounds-rule',
        label: 'Transform the bounds',
        title: 'Four clean steps for definite u-sub',
        tone: 'orange',
        body: [
          'Once you convert a, b into g(a), g(b), evaluate F(u) directly at the u-endpoints—never mix x-limits with a u-antiderivative.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Definite substitution checklist',
          rows: [
            { left: '1. Pick u', right: 'u = g(x)' },
            { left: '2. Match du', right: 'du = g′(x) dx' },
            { left: '3. Bounds', right: 'a → g(a), b → g(b)' },
            { left: '4. Subtract', right: 'F(g(b)) − F(g(a))' },
          ],
          footer: 'No need to substitute back to x on definite integrals.',
        },
      },
      {
        id: 'code',
        label: 'Doodles → code',
        title: 'From doodles to Python',
        tone: 'blue',
        body: [
          'midpoint() integrates in x-coordinates numerically with 10,000 slices, confirming to six decimals that F(g(b)) − F(g(a)) in u-space gives the exact answer.',
        ],
        note: 'Midpoint quadrature has O(Δx²) error, so 10,000 slices match all six printed decimals.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'def midpoint(f, a, b, n=10_000)',
              note: 'numerical check in original x-space',
              tone: 'blue',
              role: 'setup',
              why: 'Summing f at slice midpoints tests our symbolic u-substitution independently.',
            },
            {
              match: 'u_exact = 2**3 - 1**3',
              note: 'u = x² + 1 maps [0, 1] → [1, 2]',
              tone: 'purple',
              role: 'result',
              why: '6x dx = 3 du turns 6x(x² + 1)² dx into 3u² du, whose antiderivative u³ gives 8 − 1 = 7.',
            },
            {
              match: 'for b in (0.5, 1.0, 2.0)',
              note: 'sweep upper x-limit b',
              tone: 'orange',
              role: 'loop',
              why: 'Watch how u’s upper bound b² stretches faster than b.',
            },
            {
              match: 'exact = 1 - math.exp(-b * b)',
              note: '∫₀^(b²) e^(−u) du = 1 − e^(−b²)',
              tone: 'green',
              role: 'result',
              why: 'Rayleigh probability density CDF: exact closed form thanks to [[green|u = x²]].',
            },
          ],
          cost: { time: 'four 10,000-slice checks → O(n)', space: 'generator sum → O(1)' },
        },
      },
    ],
  },
  game: 'prefix-sum',
  similar: ['ext-math-integrals-fundamental-theorem', 'ext-math-derivatives-rules'],
};
