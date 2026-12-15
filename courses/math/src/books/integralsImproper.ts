import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/sdk/plugin';
import { lab as practice, num, sample } from './helpers.js';

export const lab = practice({
  code: `import math

for b in (10, 100, 10_000, 10**8):         # F(b) - F(1) for each curve
    print(f"b = {b:>9}: area of 1/x^2 = {1 - 1 / b:.8f}   area of 1/x = {math.log(b):.2f}")

lam = 0.5                                  # requests per second
def density(x):
    return lam * math.exp(-lam * x)        # exponential waiting-time density

dx = 0.001
mids = [(i + 0.5) * dx for i in range(60_000)]    # midpoints on [0, 60]
total = sum(density(x) for x in mids) * dx
mean = sum(x * density(x) for x in mids) * dx
print(f"total probability {total:.6f}, mean wait {mean:.4f} s")
print(f"P(wait > 4 s) = e^(-2) = {math.exp(-lam * 4):.4f}")
`,
  caption: 'The area under 1/x² stops at 1, the area under 1/x keeps growing, and the density totals 1',
  expectedStdout:
    'b =        10: area of 1/x^2 = 0.90000000   area of 1/x = 2.30\n' +
    'b =       100: area of 1/x^2 = 0.99000000   area of 1/x = 4.61\n' +
    'b =     10000: area of 1/x^2 = 0.99990000   area of 1/x = 9.21\n' +
    'b = 100000000: area of 1/x^2 = 0.99999999   area of 1/x = 18.42\n' +
    'total probability 1.000000, mean wait 2.0000 s\n' +
    'P(wait > 4 s) = e^(-2) = 0.1353\n',
  challenge: 'Change lam to 2 and predict the total, the mean wait and P(wait > 4 s) before you run it.',
});

const inverseSquare = sample((x) => 1 / (x * x), 1, 10, 120);
const inverse = sample((x) => 1 / x, 1, 10, 120);

type Tail = 'square' | 'inverse';

/**
 * Area under 1/x² or 1/x from 1 to b, shaded on the scene's curve `index`,
 * with its exact value 1 − 1/b or ln b on the board.
 */
function strip(tail: Tail, b: number, hint: string, index = 0): DoodlePlotFrame {
  const square = tail === 'square';
  const tone = square ? 'blue' : 'orange';
  return {
    hint,
    shade: { curve: index, from: 1, to: b, tone },
    points: [{ x: b, y: square ? 1 / (b * b) : 1 / b, tone }],
    board: [
      { label: 'b', value: String(b) },
      { label: square ? '1 − 1/b' : 'ln b', value: num(square ? 1 - 1 / b : Math.log(b), 3), tone },
    ],
  };
}

/** The two-curve animation draws only the curve whose area is being shaded. */
const both = (tail: Tail, b: number, hint: string): DoodlePlotFrame => {
  const index = tail === 'square' ? 0 : 1;
  return { ...strip(tail, b, hint, index), show: [index] };
};

const tailPlot = (tail: Tail, headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { min: 0, max: 10, label: 'x' },
  y: { min: 0, max: 1.1, label: 'y' },
  curves: [
    tail === 'square'
      ? { points: inverseSquare, tone: 'blue', label: 'y = 1/x²' }
      : { points: inverse, tone: 'orange', label: 'y = 1/x' },
  ],
  frames,
});

const lam = 0.5;
const density = (x: number) => lam * Math.exp(-lam * x);
const densityCurve = sample(density, 0, 10, 120);

export const book: PackLessonBook = {
  definition: {
    keyword: 'Improper integral',
    examples: ['∫₁^∞ dx/x² = 1', '∫₁^∞ dx/x diverges', '∫₀^∞ 0.5e^(−0.5x) dx = 1'],
  },
  comic: {
    title: 'Does a shrinking curve trap a finite area?',
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: 'round(math.log(1000), 2)',
        output: '6.91',
        bubble: '1/x shrinks to 0, so the area under it from 1 to ∞ must settle near 7!',
      },
      {
        speaker: 'b',
        mood: 'happy',
        code: 'round(math.log(10**100), 2)',
        output: '230.26',
        bubble: 'Push b further: ln b never levels off. Shrinking is not enough; 1/x² shrinks fast enough.',
      },
    ],
  },
  quiz: [
    {
      prompt: 'What is the value of ∫₁^∞ 1/x³ dx?',
      choices: ['1/2', '1/3', '1', 'It diverges'],
      answerIndex: 0,
      explanation:
        'An antiderivative of x⁻³ is −1/(2x²), so F(b) − F(1) = 1/2 − 1/(2b²), which tends to 1/2 as b → ∞. The p-test agrees: 1/(p − 1) = 1/2.',
    },
    {
      prompt: 'For which p does ∫₁^∞ x⁻ᵖ dx converge?',
      choices: ['p > 1', 'p ≥ 1', 'p > 0', 'Every p'],
      answerIndex: 0,
      explanation:
        'For p > 1 the area is 1/(p − 1). At p = 1 the antiderivative ln b grows without bound, and smaller p only makes the curve larger.',
    },
    {
      prompt: 'A probability density has f(0) = 2. What can you conclude?',
      choices: [
        'It is invalid: probabilities cannot exceed 1',
        'P(X = 0) = 2',
        'The total area under f must be 2',
        'Nothing is wrong: heights may exceed 1, only areas are probabilities',
      ],
      answerIndex: 3,
      explanation:
        'A density’s height is not a probability. The exponential density 2e^(−2x) starts at height 2 and still has total area 1.',
    },
    {
      prompt: 'Waits follow the exponential density with λ = 0.5 per second. What is P(wait > 4 s)?',
      choices: ['0.5', 'e⁻⁴ ≈ 0.018', 'e⁻² ≈ 0.135', '1 − e⁻² ≈ 0.865'],
      answerIndex: 2,
      explanation: 'P(X > t) = ∫ₜ^∞ λe^(−λx) dx = e^(−λt), and λt = 0.5 × 4 = 2.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Push b to infinity',
    title: 'Two shrinking curves, two different fates',
    tone: 'blue',
    body: [
      'Shade the area under a curve from 1 to b and push b to the right. Under [[blue|1/x²]] the area is 1 − 1/b; under [[orange|1/x]] it is ln b.',
      'Both curves shrink toward 0, but only the first area **settles**: at 1. The second keeps growing, slowly but forever.',
    ],
    scene: {
      kind: 'plot',
      headline: 'Area from 1 to b under 1/x² and 1/x',
      x: { min: 0, max: 10, label: 'x' },
      y: { min: 0, max: 1.1, label: 'y' },
      curves: [
        { points: inverseSquare, tone: 'blue', label: 'y = 1/x²' },
        { points: inverse, tone: 'orange', label: 'y = 1/x' },
      ],
      frames: [
        both('square', 2, 'Under 1/x² from 1 to 2: area 1 − 1/2 = 0.5.'),
        both('square', 4, 'b = 4: area 0.75. The strip is getting very thin.'),
        both('square', 10, 'b = 10: area 0.9. Each extra stretch adds less and less.'),
        {
          ...both('square', 10, 'b → ∞: 1/b → 0, so the endless strip has area exactly 1.'),
          board: [
            { label: 'b', value: '→ ∞' },
            { label: 'area', value: '→ 1', tone: 'green' },
          ],
          say: { text: 'converges: ∫₁^∞ dx/x² = 1', tone: 'green' },
        },
        both('inverse', 2, 'Now 1/x from 1 to 2: area ln 2 ≈ 0.693.'),
        both('inverse', 4, 'b = 4: area ln 4 ≈ 1.386, already past the whole 1/x² area.'),
        both('inverse', 10, 'b = 10: area ln 10 ≈ 2.303, and still climbing.'),
        {
          hint: 'b → ∞: ln b grows without bound. At b = 100,000,000 it is 18.42 and rising.',
          show: [1],
          shade: { curve: 1, from: 1, to: 10, tone: 'orange' },
          board: [
            { label: 'b', value: '100000000' },
            { label: 'ln b', value: '18.42', tone: 'orange' },
            { label: 'limit', value: 'none: diverges', tone: 'red' },
          ],
          say: { text: 'diverges: 1/x shrinks too slowly', tone: 'red' },
        },
      ],
    },
  },
  doodles: {
    title: 'Infinite strips, finite areas',
    kicker: 'Two shrinking curves, a waiting server, and the limit that decides each area',
    steps: [
      {
        id: 'story',
        label: 'Endless paint job',
        title: 'Painting a strip that never ends',
        tone: 'teal',
        body: [
          'You paint the region under y = 1/x² from x = 1 onward. The strip is infinitely long. Will you need infinitely much paint?',
          'No: exactly **1 unit of paint** covers it all. Paint the region under y = 1/x instead and the job [[red|never finishes]].',
        ],
        scene: {
          kind: 'story',
          headline: 'An infinitely long strip of paint',
          props: [
            { icon: 'bottle', label: 'Paint can', sub: 'holds 1 unit', tone: 'blue' },
            { icon: 'map', label: 'Endless strip', sub: 'x from 1 to ∞', tone: 'teal' },
            { icon: 'flag', label: 'No finish line', sub: 'b keeps moving', tone: 'orange' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'covers', tone: 'faint' },
            { from: 1, to: 2, label: 'runs to', tone: 'faint', dashed: true },
          ],
          footer: 'Infinite length does not force infinite area.',
        },
      },
      {
        id: 'two-ways',
        label: 'Height or area',
        title: 'Shrinking height is not enough',
        tone: 'pink',
        body: [
          'Both 1/x and 1/x² shrink to 0, so it is tempting to call both areas finite.',
          'The honest test computes the area up to b and takes the [[green|limit as b → ∞]]: 1 − 1/b settles at 1, while ln b grows forever.',
        ],
        scene: {
          kind: 'cards',
          headline: 'How do we decide if the area is finite?',
          cards: [
            {
              title: 'Height → 0',
              lines: ['1/x → 0 and 1/x² → 0', 'so both areas are finite?', 'wrong for 1/x'],
              value: 'not enough',
              tone: 'red',
              icon: 'magnifier',
            },
            {
              title: 'Area → limit',
              lines: ['1/x²: 1 − 1/b → 1', '1/x: ln b → ∞', 'take the limit in b'],
              value: 'decides',
              tone: 'green',
              icon: 'scale',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'converge',
        label: 'A finite tail',
        title: 'Under 1/x² the area stops at 1',
        tone: 'blue',
        body: [
          'An antiderivative of x⁻² is −1/x, so the area from 1 to b is **1 − 1/b**.',
          'Push b out: 0.5, 0.75, 0.9, 0.9999. The tail beyond b holds only [[blue|1/b]], which shrinks to nothing.',
        ],
        scene: tailPlot('square', 'Area under 1/x² from 1 to b', [
          strip('square', 2, 'b = 2: area 0.5.'),
          strip('square', 5, 'b = 5: area 0.8. Only 1/5 of the paint is left for the rest.'),
          { ...strip('square', 10, 'b = 10: area 0.9, and the total can never pass 1.'), say: { text: 'area → 1', tone: 'green' } },
        ]),
      },
      {
        id: 'diverge',
        label: 'An endless tail',
        title: 'Under 1/x the area never stops',
        tone: 'orange',
        body: [
          'An antiderivative of 1/x is ln x, so the area from 1 to b is **ln b**.',
          'ln b grows slowly, but [[red|without bound]]: every time b is multiplied by 10, about 2.3 more units of area appear.',
        ],
        scene: tailPlot('inverse', 'Area under 1/x from 1 to b', [
          strip('inverse', 2, 'b = 2: area ln 2 ≈ 0.693.'),
          strip('inverse', 5, 'b = 5: area ln 5 ≈ 1.609.'),
          {
            ...strip('inverse', 10, 'b = 10: area ln 10 ≈ 2.303. Multiply b by 10 and it adds 2.303 again.'),
            say: { text: 'ln b → ∞: the integral diverges', tone: 'red' },
          },
        ]),
      },
      {
        id: 'p-test',
        label: 'The p-test',
        title: 'How fast is fast enough?',
        tone: 'purple',
        body: [
          'For y = 1/xᵖ the area from 1 to ∞ is **1/(p − 1)** when p > 1 and infinite when p ≤ 1.',
          'p = 1 is the [[purple|boundary]]: 1/x is the fastest-shrinking power that still fails.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Area under 1/xᵖ from 1 to ∞',
          rows: [
            { left: 'p = 3', right: 'area 1/2' },
            { left: 'p = 2', right: 'area 1' },
            { left: 'p = 1.5', right: 'area 2' },
            { left: 'p = 1', right: 'diverges' },
            { left: 'p = 0.5', right: 'diverges' },
          ],
          footer: 'Closer to p = 1 means a fatter tail.',
        },
      },
      {
        id: 'density',
        label: 'Waiting for requests',
        title: 'A density: probability as area',
        tone: 'green',
        body: [
          'Requests reach a server at 0.5 per second on average. The wait X has density **0.5e^(−0.5x)**: total area 1 over [0, ∞).',
          'Probabilities are areas: P(X ≤ 2) = 1 − e⁻¹ ≈ 0.632 and P(X > 4) = e⁻² ≈ 0.135. The mean wait is [[green|1/λ = 2 s]].',
        ],
        note: 'A density’s height is not a probability: with λ = 2 the curve starts at height 2.',
        scene: {
          kind: 'plot',
          headline: 'Waiting-time density 0.5e^(−0.5x)',
          x: { min: 0, max: 10, label: 'sec' },
          y: { min: 0, max: 0.6, label: 'f(x)' },
          curves: [{ points: densityCurve, tone: 'green', label: 'λ = 0.5' }],
          frames: [
            {
              hint: 'From 0 to 10 s the area is 0.993; the tail past 10 s holds the last 0.007.',
              shade: { curve: 0, from: 0, to: 10, tone: 'green' },
              points: [{ x: 2, y: density(2), tone: 'purple', label: 'mean 2 s' }],
              board: [
                { label: 'shaded', value: num(1 - Math.exp(-5), 3), tone: 'green' },
                { label: 'total', value: '1' },
              ],
            },
            {
              hint: 'P(X ≤ 2) is the area from 0 to 2: 1 − e⁻¹ ≈ 0.632.',
              shade: { curve: 0, from: 0, to: 2, tone: 'blue' },
              board: [{ label: 'P(X ≤ 2)', value: num(1 - Math.exp(-1), 3), tone: 'blue' }],
            },
            {
              hint: 'P(X > 4) = e⁻² ≈ 0.135. The page shows 0.129 of it; the rest lies past 10 s.',
              shade: { curve: 0, from: 4, to: 10, tone: 'orange' },
              board: [
                { label: 'shaded', value: num(Math.exp(-2) - Math.exp(-5), 3), tone: 'orange' },
                { label: 'P(X > 4)', value: num(Math.exp(-2), 3), tone: 'orange' },
              ],
              say: { text: 'P(X > t) = e^(−λt)', tone: 'orange' },
            },
          ],
        },
      },
      {
        id: 'code',
        label: 'Doodles → code',
        title: 'From doodles to Python',
        tone: 'blue',
        body: [
          'The loop prints F(b) − F(1) for both curves as b grows. The midpoint sums check that the density has total area 1 and mean 1/λ.',
        ],
        note: 'The sums stop at 60 s: the tail beyond holds e⁻³⁰, far below the printed digits.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'for b in (10, 100, 10_000, 10**8)',
              note: 'push the upper limit b outward',
              tone: 'purple',
              role: 'loop',
              why: 'An improper integral is the limit of these ordinary integrals as b → ∞.',
            },
            {
              match: 'print(f"b = {b:>9}',
              note: '1 − 1/b settles; ln b climbs',
              tone: 'orange',
              role: 'result',
              why: 'Exact antiderivative values: [[blue|0.9, 0.99, …]] stops at 1 while [[orange|2.30, 4.61, …]] never stops.',
            },
            {
              match: 'lam = 0.5',
              note: 'average rate: 0.5 requests/s',
              tone: 'teal',
              role: 'setup',
              why: 'λ sets both the height at 0 and the mean wait 1/λ.',
            },
            {
              match: 'return lam * math.exp(-lam * x)',
              note: 'the exponential density',
              tone: 'green',
              role: 'setup',
              why: 'Nonnegative everywhere with total area 1: a valid probability density.',
            },
            {
              match: 'mids = [',
              note: 'midpoints of 60,000 thin slices',
              tone: 'blue',
              role: 'setup',
              why: 'A midpoint Riemann sum, like the Riemann lesson’s challenge, on a range wide enough to hold almost all the area.',
            },
            {
              match: 'total = sum(',
              note: 'total area ≈ 1',
              tone: 'green',
              role: 'update',
              why: '∫₀^∞ λe^(−λx) dx = 1: every wait has some length.',
            },
            {
              match: 'mean = sum(',
              note: 'mean wait ≈ 1/λ = 2',
              tone: 'purple',
              role: 'update',
              why: 'E[X] = ∫ x f(x) dx: each wait weighted by its density.',
            },
            {
              match: 'print(f"P(wait',
              note: 'tail probability e^(−λt)',
              tone: 'orange',
              role: 'result',
              why: 'The exact tail area from 4 to ∞ is e^(−0.5 × 4) = e⁻².',
            },
          ],
          cost: { time: 'four areas plus two sums of 60,000 slices → O(n)', space: 'the list of n midpoints → O(n)' },
        },
      },
    ],
  },
  game: 'sweep-line',
  similar: ['ext-math-integrals-fundamental-theorem', 'ext-math-series-convergence', 'ext-math-discrete-probability-expectation'],
};
