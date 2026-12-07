import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, line, num, sample, type Box, type Point } from './helpers.js';

export const lab = practice({
  code: `def f(x):
    return x * x

a = 3
for h in (1, 0.1, 0.01, 0.001):
    slope = (f(a + h) - f(a)) / h
    print(f"h = {h:<5}  secant slope = {slope:.4f}")

m = 2 * a                 # f'(x) = 2x, from the limit
b = f(a) - m * a          # b = -a^2, so print it as a minus
print(f"tangent at x = {a}: y = {m}x - {-b}")
`,
  caption: 'Secant slopes of x² at 3 close in on the tangent slope 6',
  expectedStdout:
    'h = 1      secant slope = 7.0000\n' +
    'h = 0.1    secant slope = 6.1000\n' +
    'h = 0.01   secant slope = 6.0100\n' +
    'h = 0.001  secant slope = 6.0010\n' +
    'tangent at x = 3: y = 6x - 9\n',
  challenge: 'Change a to 1.5 and predict the four slopes and the tangent line before you run it.',
});

const box: Box = { x: { min: 0, max: 5 }, y: { min: -5, max: 25 } };
const parabola = sample((x) => x * x, 0, 5, 100);
const P: Point = [3, 9];
const pointP = { x: 3, y: 9, tone: 'purple' as const, label: 'P (3, 9)' };

/** One frame of Q sliding toward P: the secant through both, its slope on the board. */
function secant(h: number, hint: string): DoodlePlotFrame {
  const qx = 3 + h;
  const qy = qx * qx;
  const slope = (qy - 9) / h;
  return {
    hint,
    points: [pointP, { x: qx, y: qy, tone: 'orange', label: 'Q' }],
    segments: [{ ...line(slope, P, box), tone: 'orange' }],
    board: [
      { label: 'h', value: num(h) },
      { label: 'Q', value: `(${num(qx)}, ${num(qy)})`, tone: 'orange' },
      { label: 'secant slope', value: num(slope), tone: 'orange' },
    ],
  };
}

const tangent = { ...line(6, P, box), tone: 'green' as const, label: 'y = 6x − 9' };

const plot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { ...box.x, label: 'x' },
  y: { ...box.y, label: 'y' },
  curves: [{ points: parabola, tone: 'blue', label: 'y = x²' }],
  frames,
});

export const book: PackLessonBook = {
  definition: {
    keyword: 'Derivative',
    examples: ['(x²)′ = 2x', 'slope of x² at x = 3 is 6', 'tangent at 3: y = 6x − 9'],
  },
  comic: {
    title: "Is the secant the slope?",
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: "((3 + 1)**2 - 3**2) / 1",
        output: "7.0",
        bubble: "Rise over run from 3 to 4: the slope of x² at 3 is 7!",
      },
      {
        speaker: 'b',
        mood: 'happy',
        code: "round(((3 + 0.001)**2 - 3**2) / 0.001, 4)",
        output: "6.001",
        bubble: "Shrink h and the slope settles at 6. A wide secant only averages.",
      },
    ],
  },
  quiz: [
    {
      prompt: 'Using the limit definition, what is the derivative of f(x) = x²?',
      choices: ['x', '2x', 'x² + h', '2x + h'],
      answerIndex: 1,
      explanation: 'The difference quotient simplifies to 2x + h, and as h → 0 that becomes 2x.',
    },
    {
      prompt: 'What happens to the secant slope of x² at x = 3 as h shrinks from 1 to 0.001?',
      choices: ['It grows without bound', 'It stays at 7', 'It drops toward 0', 'It closes in on 6'],
      answerIndex: 3,
      explanation: 'The slopes run 7, 6.1, 6.01, 6.001: each is 6 + h, so they approach the tangent slope 6.',
    },
    {
      prompt: 'What is the tangent line to y = x² at x = 3?',
      choices: ['y = 6x − 9', 'y = 6x + 9', 'y = 3x', 'y = 2x + 3'],
      answerIndex: 0,
      explanation: 'The point is (3, 9) and the slope is 6, so y − 9 = 6(x − 3), which gives y = 6x − 9.',
    },
    {
      prompt: 'Where is f(x) = |x| not differentiable?',
      choices: ['Everywhere', 'At every x > 0', 'At x = 0, the sharp corner', 'Nowhere'],
      answerIndex: 2,
      explanation: 'The slope is −1 on the left of 0 and +1 on the right, so no single tangent line fits the corner.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Secant to tangent',
    title: 'The secant tilts into the tangent',
    tone: 'orange',
    body: [
      'P = (3, 9) sits on y = x². Q starts h to the right, and the [[orange|secant]] through P and Q has slope (f(3 + h) − 9) ÷ h.',
      'Shrink h and Q slides into P. The secant tilts until it becomes the [[green|tangent]], slope exactly 6.',
    ],
    scene: plot('Secants of y = x² through P = (3, 9)', [
      secant(2, 'h = 2: Q sits at (5, 25). The secant has slope (25 − 9) ÷ 2 = 8.'),
      secant(1, 'h = 1: Q slides to (4, 16). Slope (16 − 9) ÷ 1 = 7.'),
      secant(0.5, 'h = 0.5: Q is (3.5, 12.25). Slope 3.25 ÷ 0.5 = 6.5.'),
      secant(0.1, 'h = 0.1: Q is (3.1, 9.61). Slope 0.61 ÷ 0.1 = 6.1.'),
      secant(0.01, 'h = 0.01: Q almost touches P. Slope 6.01, and the line barely moves now.'),
      {
        hint: 'h → 0: the secant becomes the tangent, slope exactly 6, the line y = 6x − 9.',
        points: [pointP],
        segments: [tangent],
        board: [
          { label: 'h', value: '→ 0' },
          { label: 'slope', value: '6', tone: 'green' },
          { label: 'tangent', value: 'y = 6x − 9', tone: 'green' },
        ],
        say: { text: "f'(3) = 6", tone: 'green' },
      },
    ]),
  },
  doodles: {
    title: 'From secant to tangent',
    kicker: 'A speedometer, a shrinking gap, and the exact slope of x² at x = 3',
    steps: [
      {
        id: 'story',
        label: 'Speed right now',
        title: 'What does a speedometer measure?',
        tone: 'teal',
        body: [
          'A trip of 120 km in 2 hours has an **average** speed of 60 km/h. But the speedometer shows your speed at **this instant**, with no time interval at all.',
          'Speed over zero time would be 0 ÷ 0. Limits get around that: shrink the interval and watch where the average heads.',
        ],
        scene: {
          kind: 'story',
          headline: 'Average speed vs speed right now',
          props: [
            { icon: 'car', label: 'Car', sub: 'moving now', tone: 'blue' },
            { icon: 'clock', label: 'One instant', sub: 'no interval at all', tone: 'orange' },
            { icon: 'chart', label: 'Speedometer', sub: 'speed right now', tone: 'green' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'at', tone: 'faint' },
            { from: 1, to: 2, label: 'shows', tone: 'faint' },
          ],
          footer: 'An instant has no length, so we need a limit.',
        },
      },
      {
        id: 'two-ways',
        label: 'Average or instant',
        title: 'Average rate vs instant rate',
        tone: 'pink',
        body: [
          'The **secant slope** (f(x + h) − f(x)) ÷ h is an average over a gap of size h. It can only describe a stretch of the curve.',
          'The [[green|derivative]] lets the gap shrink to nothing: f′(x) is the limit of that slope as h → 0.',
        ],
        scene: {
          kind: 'cards',
          headline: 'A stretch of curve or a single point?',
          cards: [
            {
              title: 'Average rate',
              lines: ['two points h apart', '(f(x + h) − f(x)) ÷ h', 'a stretch, not a point'],
              value: 'secant',
              tone: 'orange',
              icon: 'stairs',
            },
            {
              title: 'Instant rate',
              lines: ['shrink h toward 0', 'take the limit', "one point: f'(x)"],
              value: 'tangent',
              tone: 'green',
              icon: 'magnifier',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'secants',
        label: 'Slide Q toward P',
        title: 'Slide Q down the curve toward P',
        tone: 'blue',
        body: [
          'Fix P = (3, 9) on y = x². Put Q a distance h to the right and draw the line through both.',
          'As h shrinks, Q slides toward P and the secant [[blue|tilts]]: slope 7, then 6.5, then 6.1.',
        ],
        scene: plot('Q slides toward P = (3, 9)', [
          secant(1, 'h = 1: Q = (4, 16), slope 7.'),
          secant(0.5, 'h = 0.5: Q = (3.5, 12.25), slope 6.5.'),
          secant(0.1, 'h = 0.1: Q = (3.1, 9.61), slope 6.1.'),
        ]),
      },
      {
        id: 'algebra',
        label: 'Let h cancel',
        title: 'Let the algebra cancel h',
        tone: 'purple',
        body: [
          'For f(x) = x², expand (x + h)² − x² = 2xh + h². Every term has an h, so dividing by h is safe: **2x + h**.',
          'Now let h → 0. What is left is [[purple|2x]], the slope at any x. At x = 3 that is 6.',
        ],
        scene: {
          kind: 'growth',
          headline: 'The difference quotient of x²',
          rows: [
            { left: '(x + h)² − x²', right: '2xh + h²' },
            { left: '÷ h', right: '2x + h' },
            { left: 'h → 0', right: '2x' },
            { left: 'x = 3', right: 'slope 6' },
          ],
          footer: 'Dividing by h is fine while h ≠ 0; the limit does the rest.',
        },
      },
      {
        id: 'slopes',
        label: 'The slopes close in',
        title: 'The secant slopes close in on 6',
        tone: 'orange',
        body: [
          'Run the numbers from the lab: each slope is 6 + h, so it never quite equals 6 while h ≠ 0.',
          'But it gets [[orange|as close as you like]]. That is exactly what "the limit is 6" means.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Secant slope of x² at x = 3',
          icon: 'magnifier',
          mood: 'happy',
          rows: [
            { left: 'h = 1', right: 'slope 7' },
            { left: 'h = 0.1', right: 'slope 6.1' },
            { left: 'h = 0.01', right: 'slope 6.01' },
            { left: 'h = 0.001', right: 'slope 6.001' },
          ],
          footer: 'Each slope is 6 + h: the extra h fades away.',
        },
      },
      {
        id: 'tangent',
        label: 'The tangent line',
        title: 'The tangent line y = 6x − 9',
        tone: 'green',
        body: [
          'Point-slope form: through (3, 9) with slope 6 gives y − 9 = 6(x − 3), so **y = 6x − 9**.',
          'Near P the tangent hugs the curve: it is the straight line that best matches x² at x = 3. A sharp corner, like |x| at 0, has [[red|no]] such line.',
        ],
        scene: plot('The tangent to y = x² at x = 3', [
          {
            hint: 'Through P = (3, 9) with slope 6: y = 6x − 9.',
            points: [pointP],
            segments: [tangent],
            board: [
              { label: 'slope', value: '6', tone: 'green' },
              { label: 'line', value: 'y = 6x − 9', tone: 'green' },
            ],
          },
          {
            hint: 'Check x = 4: the line gives 6·4 − 9 = 15, the curve gives 16. Close, not equal.',
            points: [
              pointP,
              { x: 4, y: 15, tone: 'green' },
              { x: 4, y: 16, tone: 'blue' },
            ],
            segments: [tangent],
            board: [
              { label: 'line at 4', value: '15', tone: 'green' },
              { label: 'curve at 4', value: '16', tone: 'blue' },
            ],
            say: { text: 'the tangent touches at P and hugs nearby', tone: 'green' },
          },
        ]),
      },
      {
        id: 'code',
        label: 'Doodles → code',
        title: 'From doodles to Python',
        tone: 'blue',
        body: [
          'The loop is Q sliding toward P: one secant slope per h. The last three lines turn the limit 2x into the tangent line at x = 3.',
        ],
        note: 'f(a + h) - f(a) loses digits when h is tiny; that is why the lab stops at h = 0.001.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'def f(x)',
              note: 'the curve y = x²',
              tone: 'blue',
              role: 'setup',
              why: 'Every height on the parabola comes from this one function.',
            },
            {
              match: 'a = 3',
              note: 'P sits at x = 3',
              tone: 'purple',
              role: 'setup',
              why: 'P = (3, 9) is the point where we want the instant slope.',
            },
            {
              match: 'for h in (1, 0.1, 0.01, 0.001)',
              note: 'slide Q closer each time',
              tone: 'orange',
              role: 'loop',
              why: 'Each h is a smaller gap between P and Q, like the frames of the secant doodle.',
            },
            {
              match: 'slope = (f(a + h) - f(a)) / h',
              note: 'secant slope: rise over run',
              tone: 'orange',
              role: 'update',
              why: 'The difference quotient: [[orange|7, 6.1, 6.01, 6.001]] as h shrinks.',
            },
            {
              match: 'm = 2 * a',
              note: 'the limit 2x at x = 3: slope 6',
              tone: 'green',
              role: 'result',
              why: 'The algebra step showed the quotient is 2x + h, so the limit is [[green|2x]].',
            },
            {
              match: 'b = f(a) - m * a',
              note: 'where the tangent meets x = 0',
              tone: 'teal',
              role: 'update',
              why: 'From y − f(a) = m(x − a): the intercept is f(a) − m·a = 9 − 18 = −9.',
            },
            {
              match: 'print(f"tangent',
              note: 'y = 6x − 9',
              tone: 'green',
              role: 'result',
              why: 'The same tangent line the doodle drew through P.',
            },
          ],
          cost: { time: 'four slopes and one line → O(1)', space: 'a few numbers → O(1)' },
        },
      },
    ],
  },
  game: 'running-scan',
  similar: ['ext-math-limits-continuity', 'ext-math-derivatives-rules'],
};
