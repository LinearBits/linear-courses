import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, num, r3, sample, type Point } from './helpers.js';

export const lab = practice({
  code: `import math

x = 1.0                                    # Newton's method on f(x) = x^2 - 2
for step in range(1, 6):
    x = x - (x * x - 2) / (2 * x)          # x - f(x) / f'(x)
    print(f"step {step}: x = {x:.15f}   error {abs(x - math.sqrt(2)):.1e}")

n = 0                                      # smallest n with Lagrange bound 3/(n+1)! < 1e-6
while 3 / math.factorial(n + 1) >= 1e-6:
    n += 1
estimate = sum(1 / math.factorial(k) for k in range(n + 1))
print(f"degree {n}: e ~ {estimate:.7f}, error {math.e - estimate:.1e} <= bound {3 / math.factorial(n + 1):.1e}")
`,
  caption: 'Newton’s errors square at every step, and the Lagrange bound picks degree 9 for e',
  expectedStdout:
    'step 1: x = 1.500000000000000   error 8.6e-02\n' +
    'step 2: x = 1.416666666666667   error 2.5e-03\n' +
    'step 3: x = 1.414215686274510   error 2.1e-06\n' +
    'step 4: x = 1.414213562374690   error 1.6e-12\n' +
    'step 5: x = 1.414213562373095   error 0.0e+00\n' +
    'degree 9: e ~ 2.7182815, error 3.0e-07 <= bound 8.3e-07\n',
  challenge:
    'Solve x³ = 10 instead: use f(x) = x³ − 10 with f′(x) = 3x², start at x = 2, and compare with 10 ** (1 / 3).',
});

/** A small positive error as a board shows it: two significant digits, a real minus sign. */
const sci = (value: number) => value.toExponential(1).replace('e-', 'e−');

const square = (x: number) => x * x - 2;
const ROOT2 = Math.SQRT2;
const newtonPath = [3];
for (let k = 0; k < 4; k++) {
  const x = newtonPath[k]!;
  newtonPath.push(x - square(x) / (2 * x));
}

/** Newton step k on x² − 2 from x₀ = 3: up to the curve, then down the tangent to the axis. */
function tangentStep(k: number, hint: string): DoodlePlotFrame {
  const x = newtonPath[k]!;
  const next = newtonPath[k + 1]!;
  const onCurve: Point = [r3(x), r3(square(x))];
  const segments: NonNullable<DoodlePlotFrame['segments']> = [
    { from: onCurve, to: [r3(next), 0], tone: 'orange' },
  ];
  if (k > 0) segments.unshift({ from: [r3(x), 0], to: onCurve, tone: 'faint', dashed: true });
  return {
    hint,
    points: [
      { x: onCurve[0], y: onCurve[1], tone: 'orange' },
      { x: r3(next), y: 0, tone: 'green', label: `x${'₀₁₂₃₄'[k + 1]}` },
    ],
    segments,
    board: [
      { label: `x${'₀₁₂₃₄'[k]}`, value: num(x, 4) },
      { label: `f(x${'₀₁₂₃₄'[k]})`, value: num(square(x), 4), tone: 'orange' },
      { label: `x${'₀₁₂₃₄'[k + 1]}`, value: num(next, 6), tone: 'green' },
      { label: 'error', value: sci(Math.abs(next - ROOT2)), tone: 'red' },
    ],
  };
}

const newtonPlot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { min: 0, max: 3.2, label: 'x' },
  y: { min: -2.5, max: 8, label: 'y' },
  curves: [{ points: sample(square, 0, 3.2, 120), tone: 'blue', label: 'x² − 2' }],
  frames,
});

const cubic = (x: number) => x ** 3 - 2 * x + 2;

export const book: PackLessonBook = {
  definition: {
    keyword: 'Error bound',
    examples: ['|Rₙ(x)| ≤ M|x − a|ⁿ⁺¹/(n+1)!', 'e within 10⁻⁶: degree 9', 'Newton: 1, 1.5, 1.41667, …'],
  },
  comic: {
    title: 'Does Newton work from any start?',
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: 'x = 0; x - (x*x - 2) / (2*x)',
        output: 'ZeroDivisionError',
        bubble: 'Newton always finds the root, so any start will do. I’ll start at 0!',
      },
      {
        speaker: 'b',
        mood: 'happy',
        code: 'x = 1; x - (x*x - 2) / (2*x)',
        output: '1.5',
        bubble: 'At 0 the tangent is flat and never meets the axis. From 1 it homes in on √2.',
      },
    ],
  },
  quiz: [
    {
      prompt: 'What does one Newton step for f(x) = x² − 10 from x₀ = 3 give?',
      choices: ['3.5', '2.8333', '3.1667', '3.1623'],
      answerIndex: 2,
      explanation: 'x₁ = x₀ − f(x₀)/f′(x₀) = 3 − (9 − 10)/6 = 3 + 1/6 ≈ 3.1667. The true root is √10 ≈ 3.1623.',
    },
    {
      prompt: 'From x₀ = 3, Newton’s errors on x² − 2 run 4.2e−1, 4.8e−2, 7.8e−4. Roughly what comes next?',
      choices: ['8e−5', '2e−7', '4e−4', '1e−12'],
      answerIndex: 1,
      explanation:
        'Near a simple root each error is about a constant times the square of the last: (7.8e−4)² × 0.35 ≈ 2.2e−7. The digits double.',
    },
    {
      prompt: 'Suppose |f⁽⁴⁾| ≤ 1 everywhere. Centered at 0, what does Taylor’s theorem bound |R₃(0.5)| by?',
      choices: ['0.5³/3! ≈ 0.021', '0.5⁴ ≈ 0.063', '1/4! ≈ 0.042', '0.5⁴/4! ≈ 0.0026'],
      answerIndex: 3,
      explanation: 'The Lagrange bound is M|x − a|ⁿ⁺¹/(n + 1)! with M = 1, n = 3 and |x − a| = 0.5: 0.0625/24 ≈ 0.0026.',
    },
    {
      prompt: 'When can Newton’s method fail?',
      choices: [
        'Never, as long as f is differentiable',
        'When f′(xₖ) = 0 or the start is poor, so it may cycle or run away',
        'Only for polynomials',
        'Only when the root is irrational',
      ],
      answerIndex: 1,
      explanation:
        'A flat tangent breaks the step, and x³ − 2x + 2 from 0 cycles between 0 and 1. Fast convergence needs a start near a simple root.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Slide down tangents',
    title: 'Newton’s method rides tangents to √2',
    tone: 'orange',
    body: [
      'Start at x₀ = 3 on the curve y = x² − 2. Replace the curve by its [[orange|tangent line]] and slide down it to where it crosses zero: that is x₁.',
      'Repeat from x₁. Each landing point is far closer to √2 than the last: the error roughly **squares** every step.',
    ],
    scene: newtonPlot('Newton steps on y = x² − 2 from x₀ = 3', [
      {
        hint: 'x₀ = 3: f(3) = 7 and the tangent slope is f′(3) = 6.',
        points: [{ x: 3, y: 7, tone: 'orange', label: 'x₀ = 3' }],
        board: [
          { label: 'x₀', value: '3' },
          { label: 'f(x₀)', value: '7', tone: 'orange' },
          { label: 'slope', value: '6' },
        ],
      },
      tangentStep(0, 'Slide down the tangent to the axis: x₁ = 3 − 7/6 ≈ 1.8333.'),
      tangentStep(1, 'Climb to the curve at x₁, take its tangent: x₂ ≈ 1.4621.'),
      tangentStep(2, 'Again: x₃ ≈ 1.4150. The error drops from 0.048 to 0.0008.'),
      {
        ...tangentStep(3, 'x₄ ≈ 1.4142138, off by just 2.2e−7. The error squared again.'),
        say: { text: 'correct digits about double each step', tone: 'green' },
      },
    ]),
  },
  doodles: {
    title: 'Newton’s method and honest error bars',
    kicker: 'Ask how wrong you could be, then follow tangents down to a root',
    steps: [
      {
        id: 'story',
        label: 'The square-root chip',
        title: 'A chip that must return √2 fast',
        tone: 'teal',
        body: [
          'Hardware has no √ button. It must produce √2 to 15 digits with additions, multiplications and divisions, and it must **know** the answer is good enough.',
          'Two tools do the job: an [[purple|error bound]] that guarantees accuracy, and [[green|Newton’s method]], which doubles the correct digits each step.',
        ],
        scene: {
          kind: 'story',
          headline: 'From + − × ÷ to a guaranteed √2',
          props: [
            { icon: 'server', label: 'Chip', sub: '+, −, ×, ÷ only', tone: 'blue' },
            { icon: 'key', label: 'Newton step', sub: 'x − f(x)/f′(x)', tone: 'green' },
            { icon: 'trophy', label: '√2', sub: '1.414213562373095', tone: 'purple' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'repeats', tone: 'faint' },
            { from: 1, to: 2, label: 'lands on', tone: 'faint' },
          ],
          footer: 'Five steps from x = 1 reach every printed digit.',
        },
      },
      {
        id: 'two-ways',
        label: 'Halve or follow slope',
        title: 'Bisection or Newton?',
        tone: 'pink',
        body: [
          '**Bisection** keeps a bracket around the root and halves it: always safe, but only one binary digit per step.',
          '[[green|Newton]] uses the slope to jump straight toward the root. Near a simple root its correct digits double per step, but it needs a good start.',
        ],
        scene: {
          kind: 'cards',
          headline: 'Two ways to solve f(x) = 0',
          cards: [
            {
              title: 'Bisection',
              lines: ['halve the bracket', 'one binary digit a step', 'always converges'],
              value: 'safe, slow',
              tone: 'orange',
              icon: 'scale',
            },
            {
              title: 'Newton',
              lines: ['follow the tangent', 'digits double a step', 'needs a good start'],
              value: 'fast',
              tone: 'green',
              icon: 'rocket',
              wins: true,
            },
          ],
          footer: 'Robust solvers start with bisection and finish with Newton.',
        },
      },
      {
        id: 'tangent-steps',
        label: 'Ride the tangents',
        title: 'Where the tangent hits zero',
        tone: 'orange',
        body: [
          'Near xₖ, the curve looks like its tangent f(xₖ) + f′(xₖ)(x − xₖ), the degree-1 Taylor polynomial. Set it to 0 and solve.',
          'That gives the update [[orange|xₖ₊₁ = xₖ − f(xₖ)/f′(xₖ)]]. For x² − 2 it is the average of x and 2/x.',
        ],
        scene: newtonPlot('Two Newton steps from x₀ = 3', [
          tangentStep(0, 'The tangent at x₀ = 3 crosses zero at 1.8333.'),
          {
            ...tangentStep(1, 'The tangent at 1.8333 crosses zero at 1.4621.'),
            say: { text: 'x − f(x)/f′(x): the zero of the tangent', tone: 'orange' },
          },
        ]),
      },
      {
        id: 'digits',
        label: 'Digits double',
        title: 'From x = 1, the error squares',
        tone: 'green',
        body: [
          'Start at x₀ = 1 instead. The errors are 8.6e−2, 2.5e−3, 2.1e−6, 1.6e−12: each is about **0.35 times the square** of the last.',
          'That is [[green|quadratic convergence]]: 0, 2, 5, then 11 correct decimals.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Newton on x² − 2 from x₀ = 1',
          icon: 'rocket',
          mood: 'happy',
          rows: [
            { left: 'step 1', right: 'error 8.6e−2' },
            { left: 'step 2', right: 'error 2.5e−3' },
            { left: 'step 3', right: 'error 2.1e−6' },
            { left: 'step 4', right: 'error 1.6e−12' },
          ],
          footer: 'Bisection would need about 40 steps for 1e−12.',
        },
      },
      {
        id: 'bound',
        label: 'Terms you can trust',
        title: 'How many terms for e within 10⁻⁶?',
        tone: 'purple',
        body: [
          'On [0, 1] every derivative of eˣ is at most e < 3, so the Lagrange bound for degree n at x = 1 is **3/(n + 1)!**.',
          'Raise n until that bound drops below 10⁻⁶. Degree 9 is the first that is [[purple|guaranteed]]: the true error, 3.0e−7, sits under the bound.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Lagrange bound 3/(n + 1)! at x = 1',
          rows: [
            { left: 'n = 6', right: '3/7! ≈ 6.0e−4' },
            { left: 'n = 8', right: '3/9! ≈ 8.3e−6' },
            { left: 'n = 9', right: '3/10! ≈ 8.3e−7 ✓' },
          ],
          footer: 'A bound you can prove beats an error you hope for.',
        },
      },
      {
        id: 'cycle',
        label: 'When Newton fails',
        title: 'A start that cycles forever',
        tone: 'red',
        body: [
          'On f(x) = x³ − 2x + 2, start at 0: the tangent sends you to 1, and the tangent at 1 sends you [[red|straight back to 0]].',
          'Start at −2 instead and the steps settle on the real root −1.7693 within a few steps. Newton is fast, not foolproof.',
        ],
        scene: {
          kind: 'plot',
          headline: 'Newton on y = x³ − 2x + 2',
          x: { min: -2.5, max: 2, label: 'x' },
          y: { min: -6, max: 6, label: 'y' },
          curves: [{ points: sample(cubic, -2.5, 2, 120), tone: 'blue', label: 'x³ − 2x + 2' }],
          frames: [
            {
              hint: 'x₀ = 0: f(0) = 2 and the slope is −2. The tangent hits zero at x = 1.',
              points: [
                { x: 0, y: 2, tone: 'orange', label: 'x₀ = 0' },
                { x: 1, y: 0, tone: 'orange' },
              ],
              segments: [{ from: [0, 2], to: [1, 0], tone: 'orange' }],
              board: [
                { label: 'x₀', value: '0' },
                { label: 'x₁', value: '1', tone: 'orange' },
              ],
            },
            {
              hint: 'x₁ = 1: f(1) = 1 and the slope is 1. The tangent hits zero back at 0.',
              points: [
                { x: 1, y: 1, tone: 'red', label: 'x₁ = 1' },
                { x: 0, y: 0, tone: 'red' },
              ],
              segments: [
                { from: [1, 0], to: [1, 1], tone: 'faint', dashed: true },
                { from: [1, 1], to: [0, 0], tone: 'red' },
              ],
              board: [
                { label: 'x₁', value: '1' },
                { label: 'x₂', value: '0', tone: 'red' },
              ],
              say: { text: '0 → 1 → 0 → 1 …: a cycle, no root', tone: 'red' },
            },
            {
              hint: 'x₀ = −2: f = −2 and the slope is 10, so x₁ = −1.8. The root is −1.7693.',
              points: [
                { x: -2, y: -2, tone: 'green', label: 'x₀ = −2' },
                { x: -1.8, y: 0, tone: 'green' },
                { x: -1.769, y: 0, tone: 'purple', label: 'root' },
              ],
              segments: [{ from: [-2, -2], to: [-1.8, 0], tone: 'green' }],
              board: [
                { label: 'x₁', value: '−1.8', tone: 'green' },
                { label: 'x₂', value: '−1.7699', tone: 'green' },
                { label: 'root', value: '−1.7693', tone: 'purple' },
              ],
              say: { text: 'a good start converges fast', tone: 'green' },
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
          'The loop is five Newton steps on x² − 2 from x = 1, printing the error each time. The second part raises n until the Lagrange bound 3/(n + 1)! drops below 10⁻⁶.',
        ],
        note: 'Step 5 prints error 0.0e+00: x is the closest float to √2, so nothing is left to fix.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'x = 1.0',
              note: 'the starting guess x₀ = 1',
              tone: 'purple',
              role: 'setup',
              why: 'A start near the simple root √2, where Newton converges fast.',
            },
            {
              match: 'for step in range(1, 6)',
              note: 'five Newton steps',
              tone: 'orange',
              role: 'loop',
              why: 'Each pass slides down one tangent, like the frames of the animation.',
            },
            {
              match: 'x = x - (x * x - 2) / (2 * x)',
              note: 'x − f(x)/f′(x)',
              tone: 'orange',
              role: 'update',
              why: 'Where the tangent to x² − 2 at x crosses zero: the [[orange|Newton update]].',
            },
            {
              match: 'print(f"step',
              note: 'errors square: 8.6e−2 → 1.6e−12',
              tone: 'green',
              role: 'result',
              why: 'The correct digits double each step: [[green|quadratic convergence]].',
            },
            {
              match: 'n = 0',
              note: 'try degrees from 0 up',
              tone: 'purple',
              role: 'setup',
              why: 'We want the smallest degree whose error is guaranteed below 10⁻⁶.',
            },
            {
              match: 'while 3 / math.factorial(n + 1) >= 1e-6',
              note: 'until the bound is small enough',
              tone: 'purple',
              role: 'guard',
              why: 'The Lagrange bound with M = 3, since every derivative of eˣ is below 3 on [0, 1].',
            },
            {
              match: 'estimate = sum(',
              note: 'degree-9 Maclaurin sum for e',
              tone: 'blue',
              role: 'update',
              why: 'The sum of 1/k! for k = 0 to 9, the Taylor polynomial of eˣ at x = 1.',
            },
            {
              match: 'print(f"degree',
              note: 'true error 3.0e−7 ≤ bound 8.3e−7',
              tone: 'green',
              role: 'result',
              why: 'The guarantee holds: the actual error sits under the [[purple|proven bound]].',
            },
          ],
          cost: { time: 'five steps plus ten terms → O(1)', space: 'a few numbers → O(1)' },
        },
      },
    ],
  },
  game: 'binary-search',
  similar: ['ext-math-series-taylor', 'ext-math-derivatives-optimization'],
};
