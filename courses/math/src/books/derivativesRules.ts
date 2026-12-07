import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, line, num, sample, type Box } from './helpers.js';

export const lab = practice({
  code: `import math

def numeric(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)

x = 1
checks = [
    ("power   x^3", lambda t: t ** 3, 3 * x ** 2),
    ("product x^2 e^x", lambda t: t * t * math.exp(t), (x * x + 2 * x) * math.exp(x)),
    ("chain   (3x^2+5)^4", lambda t: (3 * t * t + 5) ** 4, 24 * x * (3 * x * x + 5) ** 3),
]
for name, f, rule in checks:
    print(f"{name:<19} rule {rule:10.4f}   numeric {numeric(f, x):10.4f}")

wrong = (2 * x) * math.exp(x)       # the fallacy: (fg)' = f'g'
print(f"f'g' for x^2 e^x gives {wrong:.4f}, not {(x * x + 2 * x) * math.exp(x):.4f}")
`,
  caption: "Each rule matches a numeric slope at x = 1; the f'g' shortcut does not",
  expectedStdout:
    'power   x^3         rule     3.0000   numeric     3.0000\n' +
    'product x^2 e^x     rule     8.1548   numeric     8.1548\n' +
    'chain   (3x^2+5)^4  rule 12288.0000   numeric 12288.0000\n' +
    "f'g' for x^2 e^x gives 5.4366, not 8.1548\n",
  challenge:
    'Add a quotient-rule check for t / (t + 1), whose derivative is 1 / (x + 1)², and confirm both columns agree.',
});

const box: Box = { x: { min: -2, max: 2 }, y: { min: -8, max: 8 } };
const cube = sample((x) => x ** 3, -2, 2, 120);
const slopes = sample((x) => 3 * x * x, -2, 2, 120);

/** The point riding y = x³, its tangent, and the matching height on y = 3x². */
function ride(x: number, hint: string): DoodlePlotFrame {
  const y = x ** 3;
  const rule = 3 * x * x;
  const h = 1e-5;
  const numeric = ((x + h) ** 3 - (x - h) ** 3) / (2 * h);
  const guide: NonNullable<DoodlePlotFrame['segments']> =
    rule === y ? [] : [{ from: [x, y], to: [x, rule], tone: 'faint', dashed: true }];
  return {
    hint,
    points: [
      { x, y, tone: 'blue' },
      { x, y: rule, tone: 'orange' },
    ],
    segments: [
      { ...line(rule, [x, y], box, x - 0.5, x + 0.5), tone: 'blue' },
      ...guide,
    ],
    board: [
      { label: 'x', value: num(x) },
      { label: 'slope of x³', value: num(numeric), tone: 'blue' },
      { label: '3x²', value: num(rule), tone: 'orange' },
    ],
  };
}

const plot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { ...box.x, label: 'x' },
  y: { ...box.y, label: 'y' },
  curves: [
    { points: cube, tone: 'blue', label: 'y = x³' },
    { points: slopes, tone: 'orange', label: 'y = 3x²', dashed: true },
  ],
  frames,
});

const tile = '';
const tiles = Array.from({ length: 4 }, () => Array.from({ length: 5 }, () => tile));
const start = { r: 1, c: 0, r2: 3, c2: 3, tone: 'blue' as const, style: 'fill' as const };
const column = { r: 1, c: 4, r2: 3, c2: 4, tone: 'orange' as const, style: 'fill' as const };
const row = { r: 0, c: 0, r2: 0, c2: 3, tone: 'green' as const, style: 'fill' as const };

export const book: PackLessonBook = {
  definition: {
    keyword: 'Differentiation rules',
    examples: ['(x³)′ = 3x²', '(x² eˣ)′ = (x² + 2x)eˣ', '((3x² + 5)⁴)′ = 24x(3x² + 5)³', '(7)′ = 0'],
  },
  comic: {
    title: 'Is (fg)′ just f′ · g′?',
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: '(2*2) * (3*2**2)',
        output: '48',
        bubble: 'Slope of x² times slope of x³ at 2: so (x⁵)′ is 48!',
      },
      {
        speaker: 'b',
        mood: 'happy',
        code: '(2*2)*2**3 + 2**2*(3*2**2)',
        output: '80',
        bubble: "Product rule u′v + uv′ gives 80, the same as 5·2⁴ from the power rule.",
      },
    ],
  },
  quiz: [
    {
      prompt: 'What is the derivative of x⁵?',
      choices: ['5x⁴', 'x⁴', '5x⁵', '4x⁵'],
      answerIndex: 0,
      explanation: 'The power rule brings the exponent down and lowers the power by one: 5x⁴.',
    },
    {
      prompt: 'Which formula is the product rule for (uv)′?',
      choices: ['u′ · v′', 'u′v − uv′', 'u′v + uv′', '(u′v − uv′) / v²'],
      answerIndex: 2,
      explanation: 'Differentiate one factor at a time and add: u′v + uv′. The product u′v′ is the classic mistake.',
    },
    {
      prompt: 'What is the derivative of (2x³ + 1)⁵?',
      choices: ['5(2x³ + 1)⁴', '30x²(2x³ + 1)⁵', '(6x²)⁵', '30x²(2x³ + 1)⁴'],
      answerIndex: 3,
      explanation: 'Chain rule: the outer rate 5(2x³ + 1)⁴ times the inner rate 6x² gives 30x²(2x³ + 1)⁴.',
    },
    {
      prompt: 'Using the quotient rule, what is the derivative of x / (x + 1)?',
      choices: ['1 / (x + 1)', 'x / (x + 1)²', '−1 / (x + 1)²', '1 / (x + 1)²'],
      answerIndex: 3,
      explanation: 'With u = x and v = x + 1: (1·(x + 1) − x·1) / (x + 1)² = 1 / (x + 1)².',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Ride the power rule',
    title: 'The slope of x³ is the height of 3x²',
    tone: 'blue',
    body: [
      'A dot rides y = x³ with its tangent line. Below it, a second dot sits on [[orange|y = 3x²]], the power rule’s answer.',
      'At every stop the board shows the same number twice: the measured slope of x³ and the height of 3x².',
    ],
    scene: plot('y = x³ and its derivative 3x²', [
      ride(-1.5, 'At x = −1.5 the tangent is steep: slope 6.75, and 3x² = 6.75 too.'),
      ride(-1, 'At x = −1: slope 3, and the orange curve sits at height 3.'),
      ride(-0.5, 'At x = −0.5: a gentle slope of 0.75, matching 3 · 0.25 = 0.75.'),
      ride(0, 'At x = 0 the tangent is flat: slope 0, and 3x² touches 0.'),
      ride(1, 'At x = 1: slope 3 again. x³ only climbs, so its slope is never negative.'),
      ride(1.5, 'At x = 1.5: slope 6.75. The orange height always equals the blue slope.'),
    ]),
  },
  doodles: {
    title: 'Shortcuts for slopes',
    kicker: 'Grow a rectangle, nest two machines, and check every rule at x = 1',
    steps: [
      {
        id: 'story',
        label: 'Too many limits',
        title: 'A page of algebra for every slope?',
        tone: 'teal',
        body: [
          'Finding the slope of x² from the limit took a page of algebra. Doing that for x³, x² eˣ and (3x² + 5)⁴ would take all week.',
          '**Rules** are shortcuts proved once from the limit definition. After that, each derivative takes a line.',
        ],
        scene: {
          kind: 'story',
          headline: 'Prove once, reuse forever',
          props: [
            { icon: 'scroll', label: 'Limit algebra', sub: 'a page each', tone: 'orange' },
            { icon: 'key', label: 'Rules', sub: 'proved once', tone: 'green' },
            { icon: 'bulb', label: 'Quick slopes', sub: 'x³ → 3x²', tone: 'blue' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'prove once', tone: 'faint' },
            { from: 1, to: 2, label: 'reuse', tone: 'faint' },
          ],
          footer: 'Every rule here comes from the limit definition.',
        },
      },
      {
        id: 'power-rule',
        label: 'Power rule',
        title: 'Power rule: bring the power down',
        tone: 'blue',
        body: [
          'For xⁿ, the exponent comes down in front and the power drops by one: **(xⁿ)′ = n·xⁿ⁻¹**.',
          'Constants vanish, (7)′ = 0, and sums split: (x³ + x²)′ = 3x² + 2x. A [[blue|constant multiple]] rides along: (5x³)′ = 15x².',
        ],
        scene: {
          kind: 'growth',
          headline: 'Bring the power down, lower it by one',
          icon: 'stairs',
          mood: 'happy',
          rows: [
            { left: 'x²', right: '2x' },
            { left: 'x³', right: '3x²' },
            { left: 'x⁴', right: '4x³' },
            { left: 'x¹⁰', right: '10x⁹' },
          ],
        },
      },
      {
        id: 'fallacy',
        label: 'Not f′ times g′',
        title: 'A product’s slope is not f′ · g′',
        tone: 'red',
        body: [
          'Tempting shortcut: differentiate each factor and multiply. For x² · eˣ at x = 1 that gives 2e ≈ **5.4366**, but the true slope is **8.1548**.',
          'The [[green|product rule]] u′v + uv′ gets it right: 2x·eˣ + x²·eˣ = (x² + 2x)eˣ, which is 3e ≈ 8.1548 at x = 1.',
        ],
        scene: {
          kind: 'cards',
          headline: 'Slope of x² · eˣ at x = 1',
          cards: [
            {
              title: 'Naive f′ · g′',
              lines: ['(x²)′ · (eˣ)′ = 2x · eˣ', 'at x = 1: 5.4366'],
              value: 'wrong',
              tone: 'red',
              icon: 'bomb',
            },
            {
              title: 'Product rule',
              lines: ['u′v + uv′', '= (x² + 2x) · eˣ', 'at x = 1: 8.1548'],
              value: 'right',
              tone: 'green',
              icon: 'scale',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'rectangle',
        label: 'A growing rectangle',
        title: 'Why u′v + uv′: grow a rectangle',
        tone: 'orange',
        body: [
          'A rectangle is u = 4 tiles wide and v = 3 tiles tall: area 12. Grow each side by one tile and the new area is 5 × 4 = 20.',
          'The 8 new tiles are a [[orange|column of 3]] (v·du), a [[green|row of 4]] (u·dv) and [[red|one corner]] (du·dv). For tiny growth the corner is negligible, leaving u·dv + v·du.',
        ],
        scene: {
          kind: 'grid',
          headline: 'Area u · v grows by u·dv + v·du + du·dv',
          cells: tiles,
          frames: [
            {
              hint: 'Start: u = 4 wide, v = 3 tall, area 4 × 3 = 12.',
              marks: [start],
              board: [
                { label: 'u', value: '4' },
                { label: 'v', value: '3' },
                { label: 'area', value: '12', tone: 'blue' },
              ],
            },
            {
              hint: 'Widen by du = 1: a new column of v = 3 tiles. That is v·du.',
              marks: [start, column],
              board: [
                { label: 'area', value: '12', tone: 'blue' },
                { label: 'v·du', value: '3', tone: 'orange' },
              ],
            },
            {
              hint: 'Raise by dv = 1: a new row of u = 4 tiles. That is u·dv.',
              marks: [start, column, row],
              board: [
                { label: 'area', value: '12', tone: 'blue' },
                { label: 'v·du', value: '3', tone: 'orange' },
                { label: 'u·dv', value: '4', tone: 'green' },
              ],
            },
            {
              hint: 'One corner tile is left: du·dv = 1. Growth 3 + 4 + 1 = 8, and 12 + 8 = 20.',
              marks: [start, column, row, { r: 0, c: 4, tone: 'red', style: 'fill' }],
              board: [
                { label: 'v·du', value: '3', tone: 'orange' },
                { label: 'u·dv', value: '4', tone: 'green' },
                { label: 'du·dv', value: '1', tone: 'red' },
                { label: 'new area', value: '20', tone: 'blue' },
              ],
              say: { text: 'shrink the steps and the corner vanishes', tone: 'red' },
            },
          ],
        },
      },
      {
        id: 'chain',
        label: 'Machines in machines',
        title: 'Chain rule: multiply the rates',
        tone: 'purple',
        body: [
          '(3x² + 5)⁴ is a machine inside a machine: the inner one makes u = 3x² + 5, the outer one makes u⁴.',
          'The rates multiply: [[purple|outer rate 4u³]] times [[blue|inner rate 6x]]. At x = 1, u = 8, so 4·8³ · 6 = 2048 · 6 = **12288**, the number the lab checks.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Slope of (3x² + 5)⁴ at x = 1',
          rows: [
            { left: 'x = 1', right: 'u = 3 + 5 = 8' },
            { left: 'outer 4u³', right: '4 · 8³ = 2048' },
            { left: 'inner 6x', right: '6 · 1 = 6' },
            { left: 'multiply', right: '2048 · 6 = 12288' },
          ],
          footer: 'Outer rate at the inside value, times the inner rate.',
        },
      },
      {
        id: 'power-picture',
        label: 'Slope as a curve',
        title: 'Picture the power rule: x³ and 3x²',
        tone: 'blue',
        body: [
          'Draw y = x³ and the heights 3x² on the same axes. At every x, the orange height equals the [[blue|slope]] of the blue curve.',
          'That is what a derivative is: a new function that reports the old one’s slope everywhere.',
        ],
        scene: plot('y = x³ and its slope curve', [
          ride(-1, 'x = −1: slope 3, orange height 3.'),
          ride(0, 'x = 0: flat tangent, slope 0, orange height 0.'),
          ride(1.5, 'x = 1.5: slope 6.75, orange height 6.75.'),
        ]),
      },
      {
        id: 'code',
        label: 'Doodles → code',
        title: 'From doodles to Python',
        tone: 'blue',
        body: [
          'numeric() measures a slope with no rules at all, from two points 0.00001 either side of x. Each rule’s answer must match it, and the f′g′ shortcut visibly does not.',
        ],
        note: 'Rules give exact formulas; the numeric slope is only a check, good to about 4 decimals here.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'def numeric',
              note: 'slope from two nearby points',
              tone: 'orange',
              role: 'setup',
              why: 'A central difference: rise over run across a tiny gap of 2h around x, with no rules used.',
            },
            {
              match: 'x = 1',
              note: 'test every rule at x = 1',
              tone: 'purple',
              role: 'setup',
              why: 'One small concrete point keeps the numbers easy to check by hand.',
            },
            {
              match: '("power',
              note: 'power: (x³)′ = 3x²',
              tone: 'blue',
              role: 'store',
              why: 'Bring the 3 down, lower the power: 3 · 1² = 3.',
            },
            {
              match: '("product',
              note: 'product: (x² + 2x)eˣ',
              tone: 'green',
              role: 'store',
              why: 'u′v + uv′ with u = x², v = eˣ: 3e ≈ [[green|8.1548]] at x = 1.',
            },
            {
              match: '("chain',
              note: 'chain: 24x(3x² + 5)³',
              tone: 'purple',
              role: 'store',
              why: 'Outer 4u³ at u = 8, times inner 6x: [[purple|12288]].',
            },
            {
              match: 'for name, f, rule in checks',
              note: 'rule vs numeric, side by side',
              tone: 'teal',
              role: 'compare',
              why: 'If a rule were wrong, its column would disagree with the measured slope.',
            },
            {
              match: 'wrong = (2 * x)',
              note: 'the fallacy f′ · g′ = 2x · eˣ',
              tone: 'red',
              role: 'compare',
              why: '2e ≈ [[red|5.4366]], far from the true 8.1548: a product’s slope is not f′ · g′.',
            },
          ],
          cost: { time: 'two function calls per check → O(1)', space: 'a list of three checks → O(1)' },
        },
      },
    ],
  },
  game: 'digit-math',
  similar: ['ext-math-derivatives-tangents', 'ext-math-derivatives-optimization'],
};
