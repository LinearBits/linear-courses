import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, num, sample } from './helpers.js';

export const lab = practice({
  code: `def f(x):
    return x * x

def F(x):
    return x ** 3 / 3            # antiderivative: F'(x) = x^2

def area(a, b, n):
    dx = (b - a) / n
    return sum(f(a + i * dx) for i in range(n)) * dx   # left Riemann sum

for n in (10, 100, 10000):
    print(f"Riemann sum, n = {n:>5}: {area(0, 3, n):.3f}")
print(f"F(3) - F(0)           : {F(3) - F(0):.3f}")

h = 0.001                        # Part 1: new area per unit of x is f(x)
print(f"area(2, 2 + h) / h = {area(2, 2 + h, 100) / h:.3f}, f(2) = {f(2)}")
`,
  caption: 'Riemann sums crawl toward 9; F(3) − F(0) lands on it at once',
  expectedStdout:
    'Riemann sum, n =    10: 7.695\n' +
    'Riemann sum, n =   100: 8.865\n' +
    'Riemann sum, n = 10000: 8.999\n' +
    'F(3) - F(0)           : 9.000\n' +
    'area(2, 2 + h) / h = 4.002, f(2) = 4\n',
  challenge:
    'Swap in f(x) = 3x² with F(x) = x³ on the interval [0, 2], and check that both routes give 8.',
});

const f = (x: number) => x * x;
const F = (x: number) => x ** 3 / 3;
const flow = sample(f, 0, 3, 120);
const total = sample(F, 0, 3, 120);

/** Area under t² from 0 to x, shaded, with the running total A(x) = x³/3 beside it. */
function pile(x: number, hint: string): DoodlePlotFrame {
  return {
    hint,
    shade: { curve: 0, from: 0, to: x, tone: 'blue' },
    points: [
      { x, y: f(x), tone: 'blue' },
      { x, y: F(x), tone: 'green' },
    ],
    board: [
      { label: 'x', value: num(x) },
      { label: 'area A(x)', value: num(F(x), 3), tone: 'green' },
      { label: 'growth rate', value: `f(x) = ${num(f(x))}`, tone: 'blue' },
    ],
  };
}

const pilePlot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { min: 0, max: 3, label: 'x' },
  y: { min: 0, max: 10, label: 'y' },
  curves: [
    { points: flow, tone: 'blue', label: 'f(t) = t²' },
    { points: total, tone: 'green', label: 'A(x) = x³/3', dashed: true },
  ],
  frames,
});

/** One antiderivative x³/3 + C: its two ends and their difference. */
function shifted(c: number, hint: string, tone: 'green' | 'blue' | 'orange'): DoodlePlotFrame {
  return {
    hint,
    points: [
      { x: 0, y: c, tone, label: `F(0) = ${num(c)}` },
      { x: 3, y: 9 + c, tone },
    ],
    segments: [{ from: [3, c], to: [3, 9 + c], tone, dashed: true }],
    board: [
      { label: 'C', value: num(c) },
      { label: 'F(3) − F(0)', value: `${num(9 + c)} − ${c < 0 ? `(${num(c)})` : num(c)} = 9`, tone },
    ],
  };
}

export const book: PackLessonBook = {
  definition: {
    keyword: 'Fundamental Theorem of Calculus',
    examples: ['∫₀³ x² dx = F(3) − F(0) = 9', 'd/dx ∫₀ˣ t² dt = x²', 'F(x) = x³/3 has F′ = x²'],
  },
  comic: {
    title: "Is F(b) the whole answer?",
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: "3**3 / 3",
        output: "9.0",
        bubble: "F(x) = x³/3 and F(3) = 9, so the area under x² from 1 to 3 is 9!",
      },
      {
        speaker: 'b',
        mood: 'happy',
        code: "round(3**3 / 3 - 1**3 / 3, 4)",
        output: "8.6667",
        bubble: "Subtract F(1) too: the area is 26/3, about 8.67.",
      },
    ],
  },
  quiz: [
    {
      prompt: 'What is the definite integral of x² from 0 to 3?',
      choices: ['3', '27', '9', '6'],
      answerIndex: 2,
      explanation: 'An antiderivative is F(x) = x³/3, so F(3) − F(0) = 27/3 − 0 = 9.',
    },
    {
      prompt: 'If g(x) is the integral of f(t) from a to x, and f is continuous, what is g′(x)?',
      choices: ['f(x)', 'f′(x)', 'F(x) − F(a)', '0'],
      answerIndex: 0,
      explanation: 'FTC Part 1: area accumulates at a rate equal to the current height of the curve, so g′(x) = f(x).',
    },
    {
      prompt: 'Which function is an antiderivative of cos(x)?',
      choices: ['−sin(x)', 'cos(x)', '−cos(x)', 'sin(x)'],
      answerIndex: 3,
      explanation: 'The derivative of sin(x) is cos(x), so sin(x) (plus any constant) is an antiderivative of cos(x).',
    },
    {
      prompt: 'Why may you use any antiderivative F when computing F(b) − F(a)?',
      choices: [
        'Antiderivatives are unique',
        'The constant C cancels in the subtraction',
        'C is always 0',
        'Only F(b) matters',
      ],
      answerIndex: 1,
      explanation: '(F(b) + C) − (F(a) + C) = F(b) − F(a): the constant appears twice and cancels.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Pile up the area',
    title: 'Area piles up as fast as f is tall',
    tone: 'blue',
    body: [
      'Shade the area under f(t) = t² from 0 to x and slide x to the right. The [[green|green curve]] A(x) records the running total.',
      'Watch the board: the area grows fastest where the curve is tallest. Its growth rate is **f(x)** itself, and at x = 3 the total is 9.',
    ],
    scene: pilePlot('Area under t² from 0 to x', [
      pile(0.5, 'x = 0.5: a thin sliver of area, 0.042. The curve is low, so area grows slowly.'),
      pile(1, 'x = 1: area 1/3 ≈ 0.333. The green curve A(x) records the running total.'),
      pile(1.5, 'x = 1.5: area 1.125. Each step adds more, because f is taller here.'),
      pile(2, 'x = 2: area 2.667, growing at rate f(2) = 4: as fast as the curve is tall.'),
      pile(2.5, 'x = 2.5: area 5.208. The green curve steepens exactly as the blue one rises.'),
      {
        ...pile(3, 'x = 3: total area 9, which is F(3) − F(0) = 27/3 − 0.'),
        say: { text: "A'(x) = f(x): area grows at the height of f", tone: 'green' },
      },
    ]),
  },
  doodles: {
    title: 'Area and slope undo each other',
    kicker: 'A filling tank, a running total, and the shortcut F(b) − F(a)',
    steps: [
      {
        id: 'story',
        label: 'The filling tank',
        title: 'Water piling up in a tank',
        tone: 'teal',
        body: [
          'A tap fills a tank, opening wider and wider: after t minutes, water flows in at **t² litres per minute**.',
          'How much water is in the tank after 3 minutes, and how fast is the total growing **right now**? An integral and a derivative: the [[purple|same story told forwards and backwards]].',
        ],
        scene: {
          kind: 'story',
          headline: 'Flow rate in, total water out',
          props: [
            { icon: 'water', label: 'Tap', sub: 'flow t² L/min', tone: 'blue' },
            { icon: 'bottle', label: 'Tank', sub: 'total so far', tone: 'teal' },
            { icon: 'clock', label: 'After 3 min', sub: '9 litres', tone: 'orange' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'fills', tone: 'faint' },
            { from: 1, to: 2, label: 'adds up to', tone: 'faint' },
          ],
          footer: 'Total water = area under the flow curve.',
        },
      },
      {
        id: 'two-ways',
        label: 'Strips or shortcut',
        title: 'Add up strips, or use F?',
        tone: 'pink',
        body: [
          'The Riemann way adds thousands of strips and still lands near the answer, not on it: 7.695, 8.865, 8.999.',
          'The [[green|Evaluation Theorem]] finds an antiderivative F(x) = x³/3 and subtracts: F(3) − F(0) = 9 − 0 = **9**, exactly.',
        ],
        scene: {
          kind: 'cards',
          headline: 'Two routes to the area under t² on [0, 3]',
          cards: [
            {
              title: 'Riemann sum',
              lines: ['n = 10: 7.695', 'n = 10000: 8.999', 'close, not exact'],
              value: 'slow',
              tone: 'orange',
              icon: 'stairs',
            },
            {
              title: 'F(3) − F(0)',
              lines: ['F(x) = x³/3', '27/3 − 0', '= 9 exactly'],
              value: 'instant',
              tone: 'green',
              icon: 'key',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'accumulate',
        label: 'Area piles up',
        title: 'Area piles up under t²',
        tone: 'blue',
        body: [
          'Shade the area under f(t) = t² from 0 to x, and plot that running total as a second curve, [[green|A(x)]].',
          'A(1) = 1/3, A(2) = 8/3, A(3) = 9: exactly x³/3, an antiderivative of x².',
        ],
        scene: pilePlot('The running total A(x)', [
          pile(1, 'x = 1: A(1) = 1/3.'),
          pile(2, 'x = 2: A(2) = 8/3 ≈ 2.667.'),
          pile(3, 'x = 3: A(3) = 9, the tank after 3 minutes.'),
        ]),
      },
      {
        id: 'growth-rate',
        label: 'New area per step',
        title: 'New area per step is f(x)',
        tone: 'orange',
        body: [
          'FTC Part 1: nudge x from 2 to 2 + h. The new sliver is about f(2) tall and h wide, so new area ÷ h is about **f(2) = 4**.',
          'The smaller h, the closer: about 4.2033, 4.0200, 4.0020. In the limit, [[orange|A′(x) = f(x)]].',
        ],
        scene: {
          kind: 'growth',
          headline: 'New area ÷ h, just past x = 2',
          rows: [
            { left: 'h = 0.1', right: 'sliver ÷ h ≈ 4.2033' },
            { left: 'h = 0.01', right: 'sliver ÷ h ≈ 4.02' },
            { left: 'h = 0.001', right: 'sliver ÷ h ≈ 4.002' },
            { left: 'h → 0', right: 'f(2) = 4' },
          ],
          footer: 'The rate the area grows is the height of the curve.',
        },
      },
      {
        id: 'antiderivatives',
        label: 'Rules in reverse',
        title: 'Run the derivative rules backwards',
        tone: 'purple',
        body: [
          'To use F(b) − F(a) you need an F whose derivative is f. Read the derivative rules **backwards**.',
          'Check each one by differentiating: (x³/3)′ = x². Any [[purple|+ C]] also works, because a constant has slope 0.',
        ],
        scene: {
          kind: 'growth',
          headline: 'f(x) → an antiderivative F(x)',
          icon: 'key',
          rows: [
            { left: 'x²', right: 'x³/3 + C' },
            { left: 'x', right: 'x²/2 + C' },
            { left: 'cos x', right: 'sin x + C' },
            { left: 'eˣ', right: 'eˣ + C' },
          ],
        },
      },
      {
        id: 'plus-c',
        label: 'Any + C works',
        title: 'Every + C gives the same F(3) − F(0)',
        tone: 'green',
        body: [
          'x³/3, x³/3 + 2 and x³/3 − 1 are all antiderivatives of x²: the same curve shifted up or down.',
          'Shifting both ends by C leaves the [[green|difference]] alone: F(3) − F(0) = 9 every time.',
        ],
        scene: {
          kind: 'plot',
          headline: 'x³/3 + C for C = 0, 2, −1',
          x: { min: 0, max: 3, label: 'x' },
          y: { min: -2, max: 12, label: 'y' },
          curves: [
            { points: total, tone: 'green', label: 'C = 0' },
            { points: sample((x) => F(x) + 2, 0, 3, 120), tone: 'blue', label: 'C = 2' },
            { points: sample((x) => F(x) - 1, 0, 3, 120), tone: 'orange', label: 'C = −1' },
          ],
          frames: [
            shifted(0, 'C = 0: F(3) − F(0) = 9 − 0 = 9.', 'green'),
            shifted(2, 'C = 2: 11 − 2 = 9. Same answer.', 'blue'),
            {
              ...shifted(-1, 'C = −1: 8 − (−1) = 9. The C always cancels.', 'orange'),
              say: { text: 'the + C cancels in F(b) − F(a)', tone: 'green' },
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
          'area() is the slow Riemann route; F(3) − F(0) is the shortcut. The last line checks Part 1: the new area just past x = 2, divided by h, is f(2).',
        ],
        note: 'The Riemann sums never print 9.000, but the antiderivative does at once.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'def f(x)',
              note: 'the curve f(x) = x²',
              tone: 'blue',
              role: 'setup',
              why: 'The height we are accumulating, like the flow rate filling the tank.',
            },
            {
              match: 'return x ** 3 / 3',
              note: 'antiderivative F(x) = x³/3',
              tone: 'green',
              role: 'setup',
              why: 'Its derivative is x², so F(b) − F(a) gives the area under x².',
            },
            {
              match: 'def area(a, b, n)',
              note: 'the slow way: a left Riemann sum',
              tone: 'orange',
              role: 'setup',
              why: 'The previous lesson’s boxes, kept to compare against the shortcut.',
            },
            {
              match: 'for n in (10, 100, 10000)',
              note: 'more boxes, closer to 9',
              tone: 'orange',
              role: 'loop',
              why: '[[orange|7.695, 8.865, 8.999]]: close, but never exactly 9.',
            },
            {
              match: 'F(3) - F(0)',
              note: 'the shortcut: exactly 9',
              tone: 'green',
              role: 'result',
              why: 'FTC Part 2: evaluate the antiderivative at the two ends and subtract.',
            },
            {
              match: 'h = 0.001',
              note: 'a tiny nudge past x = 2',
              tone: 'purple',
              role: 'setup',
              why: 'Part 1 asks how fast the area grows as x moves.',
            },
            {
              match: 'area(2, 2 + h, 100) / h',
              note: 'new area ÷ h ≈ f(2) = 4',
              tone: 'purple',
              role: 'result',
              why: 'The sliver is about f(2) tall and h wide, so dividing by h leaves [[purple|f(2)]].',
            },
          ],
          cost: {
            time: 'n heights per Riemann sum; F(b) − F(a) is O(1)',
            space: 'one running total → O(1)',
          },
        },
      },
    ],
  },
  game: 'prefix-sum',
  similar: ['ext-math-integrals-riemann', 'ext-math-derivatives-rules'],
};
