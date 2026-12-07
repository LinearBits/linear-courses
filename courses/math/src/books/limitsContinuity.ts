import type { DoodlePlotFrame, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, num, sample } from './helpers.js';

export const lab = practice({
  code: `import math

def check(name, f, c, h=1e-6):
    left, right = f(c - h), f(c + h)
    try:
        value = f(c)
    except ZeroDivisionError:
        value = None
    limit_exists = abs(left - right) < 1e-3
    continuous = limit_exists and value is not None and abs(value - left) < 1e-3
    shown = "undefined" if value is None else value
    print(f"{name}: left {left:.3f}, right {right:.3f}, f(c) {shown}, continuous {continuous}")

check("x^2 at 2", lambda x: x * x, 2)
check("hole at 2", lambda x: (x * x - 4) / (x - 2), 2)
check("floor at 1", math.floor, 1)

for h in (1, 0.1, 0.01):
    print(f"average rate of x^2 on [2, {2 + h}]: {((2 + h) ** 2 - 4) / h:.2f}")
`,
  caption: 'Three continuity checks, then average rates of x² on shrinking intervals',
  expectedStdout:
    'x^2 at 2: left 4.000, right 4.000, f(c) 4, continuous True\n' +
    'hole at 2: left 4.000, right 4.000, f(c) undefined, continuous False\n' +
    'floor at 1: left 0.000, right 1.000, f(c) 1, continuous False\n' +
    'average rate of x^2 on [2, 3]: 5.00\n' +
    'average rate of x^2 on [2, 2.1]: 4.10\n' +
    'average rate of x^2 on [2, 2.01]: 4.01\n',
  challenge:
    'Add check("ceil at 1", math.ceil, 1) and predict which of the three conditions fails before you run it.',
});

const line = sample((x) => x + 2, 0, 4, 40);
const hole = { x: 2, y: 4, tone: 'red' as const, open: true };

const approach = (
  [
    [0.5, 'Check 2, the limit: x = 1.5 and x = 2.5 give heights 3.5 and 4.5.'],
    [0.1, 'Closer: x = 1.9 and x = 2.1 give 3.9 and 4.1.'],
    [0.01, 'x = 1.99 and 2.01 give 3.99 and 4.01: both sides close in on 4. The limit exists.'],
  ] as const
).map(([gap, hint]): DoodlePlotFrame => {
  const left = 2 - gap;
  const right = 2 + gap;
  return {
    hint,
    points: [hole, { x: left, y: left + 2, tone: 'blue' }, { x: right, y: right + 2, tone: 'orange' }],
    board: [
      { label: 'from left', value: `f(${num(left)}) = ${num(left + 2)}`, tone: 'blue' },
      { label: 'from right', value: `f(${num(right)}) = ${num(right + 2)}`, tone: 'orange' },
    ],
  };
});

export const book: PackLessonBook = {
  definition: {
    keyword: 'Continuous',
    examples: ['x² at x = 2: no break', '(x² − 4)/(x − 2): hole at 2', 'floor(x): jump at 1'],
  },
  comic: {
    title: "Limit exists, so it's continuous?",
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: "f(0.999), f(1.001)",
        output: "(1.999, 2.001)",
        bubble: "Both sides approach 2, so f is continuous at x = 1!",
      },
      {
        speaker: 'b',
        mood: 'worried',
        code: "f(1)",
        output: "5",
        bubble: "But f(1) is 5, not 2. The limit exists, yet the graph breaks there.",
      },
    ],
  },
  quiz: [
    {
      prompt: 'Which continuity condition fails for f(x) = (x² − 4)/(x − 2) at x = 2?',
      choices: [
        'The limit does not exist',
        'The left and right limits disagree',
        'f(2) is not defined',
        'The function grows without bound',
      ],
      answerIndex: 2,
      explanation:
        'Plugging in 2 gives 0/0, so f(2) is undefined even though the limit is 4: a removable hole.',
    },
    {
      prompt: 'What kind of discontinuity does the floor function have at x = 1?',
      choices: ['Jump', 'Removable (a hole)', 'Infinite', 'None: it is continuous there'],
      answerIndex: 0,
      explanation: 'Just left of 1 the floor is 0 and from 1 on it is 1, so the one-sided limits differ.',
    },
    {
      prompt: 'What is the average rate of change of f(x) = x² on the interval [2, 3]?',
      choices: ['4', '6', '9', '5'],
      answerIndex: 3,
      explanation: 'The difference quotient is (f(3) − f(2)) / (3 − 2) = (9 − 4) / 1 = 5.',
    },
    {
      prompt: 'Which statement is true whenever f is continuous at x = c?',
      choices: [
        'f(c) exists but the limit at c may differ from it',
        'The limit of f(x) as x → c equals f(c)',
        'The limit at c exists but f(c) may be missing',
        'f must be a polynomial',
      ],
      answerIndex: 1,
      explanation:
        'Continuity at c means f(c) is defined, the limit exists, and the two are equal; many non-polynomials are continuous.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Three checks at 2',
    title: 'Is (x² − 4)/(x − 2) continuous at 2?',
    tone: 'blue',
    body: [
      'Run the three continuity checks on a graph with a hole: [[orange|does the limit exist]], [[blue|is f(2) defined]], and do they match?',
      'Then patch the hole and watch every check pass.',
    ],
    scene: {
      kind: 'plot',
      headline: 'f(x) = (x² − 4)/(x − 2) near x = 2',
      x: { min: 0, max: 4, label: 'x' },
      y: { min: 0, max: 7, label: 'y' },
      curves: [{ points: line, tone: 'purple', label: 'y = x + 2' }],
      frames: [
        {
          hint: 'f(x) = (x² − 4)/(x − 2) is the line x + 2 with a hole at x = 2.',
          points: [{ ...hole, label: 'hole' }],
          board: [{ label: 'question', value: 'continuous at 2?', tone: 'purple' }],
        },
        ...approach,
        {
          hint: 'Check 1: is f(2) defined? (4 − 4)/(2 − 2) = 0/0, so no. The hole fails it.',
          points: [{ ...hole, label: 'f(2) = 0/0' }],
          board: [
            { label: '1. defined', value: 'no: 0/0', tone: 'red' },
            { label: '2. limit', value: 'yes: 4', tone: 'green' },
            { label: '3. match', value: 'no', tone: 'red' },
          ],
          say: { text: 'one failed check: not continuous at 2', tone: 'red' },
        },
        {
          hint: 'Patch the hole: define f(2) = 4. Now f(2) exists, the limit is 4, and they match.',
          points: [{ x: 2, y: 4, tone: 'green', label: 'f(2) = 4' }],
          board: [
            { label: '1. defined', value: 'yes: 4', tone: 'green' },
            { label: '2. limit', value: 'yes: 4', tone: 'green' },
            { label: '3. match', value: 'yes', tone: 'green' },
          ],
          say: { text: 'continuous: no pencil lift at x = 2', tone: 'green' },
        },
      ],
    },
  },
  doodles: {
    title: 'Continuity: draw it without lifting',
    kicker: 'One pencil, three checks, and the rate a line climbs between two points',
    steps: [
      {
        id: 'story',
        label: 'The pencil test',
        title: 'Draw it without lifting your pencil',
        tone: 'teal',
        body: [
          'Informally, a graph is **continuous** where you can trace it without lifting your pencil. A hole, a jump, or a cliff to infinity forces a lift.',
          'Calculus turns that pencil test into [[orange|three checks]] at a single point x = c.',
        ],
        scene: {
          kind: 'story',
          headline: 'Does the pencil leave the paper at c?',
          props: [
            { icon: 'person', label: 'You', sub: 'pencil on paper', tone: 'blue' },
            { icon: 'map', label: 'The graph', sub: 'one smooth stroke', tone: 'green' },
            { icon: 'flag', label: 'Point x = c', sub: 'any lift here?', tone: 'orange' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'trace', tone: 'faint' },
            { from: 1, to: 2, label: 'reach c', tone: 'faint' },
          ],
          footer: 'No lift at c means continuous at c.',
        },
      },
      {
        id: 'two-ways',
        label: 'Eyeball or check',
        title: 'Looks connected is not enough',
        tone: 'pink',
        body: [
          'A hole is a single missing point: on a screen it can be too small to see, so **eyeballing** misses it.',
          'The three checks never do: [[blue|f(c) is defined]], [[orange|the limit exists]], and [[green|the limit equals f(c)]].',
        ],
        scene: {
          kind: 'cards',
          headline: 'Two ways to test x = c',
          cards: [
            {
              title: 'Eyeball it',
              lines: ['looks unbroken?', 'a one-point hole hides', 'easy to miss'],
              value: 'risky',
              tone: 'red',
              icon: 'magnifier',
            },
            {
              title: 'Three checks',
              lines: ['1. f(c) is defined', '2. the limit exists', '3. the limit = f(c)'],
              value: 'certain',
              tone: 'green',
              icon: 'scale',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'hole',
        label: 'A hole',
        title: 'A hole: the limit exists, f(c) does not',
        tone: 'blue',
        body: [
          'f(x) = (x² − 4)/(x − 2) is the line x + 2 with a hole at 2. Both sides head to height **4**, so check 2 passes, but f(2) = 0/0 fails check 1.',
          'Defining f(2) = 4 fills the hole. That is why it is called a [[blue|removable]] discontinuity.',
        ],
        scene: {
          kind: 'plot',
          headline: 'A removable hole at x = 2',
          x: { min: 0, max: 4, label: 'x' },
          y: { min: 0, max: 7, label: 'y' },
          curves: [{ points: line, tone: 'purple', label: 'y = x + 2' }],
          frames: [
            {
              hint: 'Both sides head to 4, but f(2) = 0/0: check 1 fails.',
              points: [{ ...hole, label: 'hole' }],
            },
            {
              hint: 'Define f(2) = 4 and the hole is filled: a removable break.',
              points: [{ x: 2, y: 4, tone: 'green', label: 'f(2) = 4' }],
              say: { text: 'patched: continuous at 2', tone: 'green' },
            },
          ],
        },
      },
      {
        id: 'jump',
        label: 'A jump',
        title: 'A jump: floor(x) at x = 1',
        tone: 'orange',
        body: [
          'The floor function rounds down: floor(0.999) = 0 but floor(1) = 1. Just left of 1 the graph sits at 0; from 1 on it sits at 1.',
          'Left limit 0, right limit 1: they [[red|disagree]], so check 2 fails. No choice of f(1) can glue the two steps together.',
        ],
        scene: {
          kind: 'plot',
          headline: 'y = floor(x), a staircase',
          x: { min: 0, max: 3, label: 'x' },
          y: { min: 0, max: 3, label: 'y' },
          curves: [
            { points: [[0, 0], [1, 0]], tone: 'blue' },
            { points: [[1, 1], [2, 1]], tone: 'orange' },
            { points: [[2, 2], [3, 2]], tone: 'purple' },
          ],
          frames: [
            {
              hint: 'Left of 1 the floor is 0; at 1 and just right of it, it is 1.',
              points: [
                { x: 1, y: 0, tone: 'blue', open: true },
                { x: 1, y: 1, tone: 'orange' },
              ],
              board: [
                { label: 'left limit', value: '0', tone: 'blue' },
                { label: 'right limit', value: '1', tone: 'orange' },
              ],
            },
            {
              hint: 'The pencil must jump from height 0 to height 1: a jump discontinuity.',
              points: [
                { x: 1, y: 0, tone: 'blue', open: true },
                { x: 1, y: 1, tone: 'orange' },
              ],
              segments: [{ from: [1, 0], to: [1, 1], tone: 'red', dashed: true, label: 'lift!' }],
              say: { text: 'left ≠ right: check 2 fails', tone: 'red' },
            },
          ],
        },
      },
      {
        id: 'blow-up',
        label: 'A blow-up',
        title: 'An infinite break: 1/x² at 0',
        tone: 'purple',
        body: [
          'Near 0, 1/x² explodes: x = 0.5 gives 4, x = 0.1 gives 100, x = 0.01 gives 10,000.',
          'There is no finite height to approach, so check 2 fails and the graph has a vertical asymptote: an [[purple|infinite]] discontinuity.',
        ],
        scene: {
          kind: 'plot',
          headline: 'y = 1/x² near x = 0',
          x: { min: -2, max: 2, label: 'x' },
          y: { min: 0, max: 10, label: 'y' },
          curves: [
            { points: sample((x) => 1 / (x * x), -2, -0.3, 80), tone: 'purple' },
            { points: sample((x) => 1 / (x * x), 0.3, 2, 80), tone: 'purple', label: 'y = 1/x²' },
          ],
          frames: [
            {
              hint: 'At x = 0.5 and x = −0.5 the height is already 4.',
              points: [
                { x: -0.5, y: 4, tone: 'purple' },
                { x: 0.5, y: 4, tone: 'purple' },
              ],
              board: [
                { label: 'x', value: '±0.5' },
                { label: '1/x²', value: '4', tone: 'purple' },
              ],
            },
            {
              hint: 'At x = ±0.1 it is 100, far off the top of the page. No finite limit.',
              segments: [{ from: [0, 0], to: [0, 10], tone: 'red', dashed: true, label: 'asymptote' }],
              board: [
                { label: 'x', value: '±0.1' },
                { label: '1/x²', value: '100', tone: 'purple' },
              ],
              say: { text: 'no finite limit: check 2 fails', tone: 'red' },
            },
          ],
        },
      },
      {
        id: 'rates',
        label: 'Average rate',
        title: 'Average rate: rise over run',
        tone: 'green',
        body: [
          'The **average rate of change** of f on [x, x + h] is the slope of the secant line: (f(x + h) − f(x)) ÷ h.',
          'For f(x) = x² starting at x = 2, shrink h and watch the rate settle: [[green|5, 4.1, 4.01]]. The next lesson asks what happens as h → 0.',
        ],
        scene: {
          kind: 'array',
          headline: 'Average rate of x² on [2, 2 + h]',
          rows: [
            { label: 'h', values: [1, 0.1, 0.01], showIndex: false },
            { label: 'rate', values: [5, 4.1, 4.01], showIndex: false },
          ],
          frames: [
            {
              hint: 'h = 1: (3² − 2²) ÷ 1 = (9 − 4) ÷ 1 = 5.',
              pointers: [{ at: 0, label: 'h', tone: 'green' }],
              marks: [{ row: 1, from: 0, tone: 'green', style: 'ring' }],
              board: [
                { label: 'Δy', value: '9 − 4 = 5' },
                { label: 'Δx', value: '1' },
                { label: 'rate', value: '5', tone: 'green' },
              ],
            },
            {
              hint: 'h = 0.1: (2.1² − 4) ÷ 0.1 = 0.41 ÷ 0.1 = 4.1.',
              pointers: [{ at: 1, label: 'h', tone: 'green' }],
              marks: [{ row: 1, from: 1, tone: 'green', style: 'ring' }],
              board: [
                { label: 'Δy', value: '4.41 − 4 = 0.41' },
                { label: 'Δx', value: '0.1' },
                { label: 'rate', value: '4.1', tone: 'green' },
              ],
            },
            {
              hint: 'h = 0.01: (2.01² − 4) ÷ 0.01 = 0.0401 ÷ 0.01 = 4.01.',
              pointers: [{ at: 2, label: 'h', tone: 'green' }],
              marks: [{ row: 1, from: 2, tone: 'green', style: 'ring' }],
              board: [
                { label: 'Δy', value: '4.0401 − 4 = 0.0401' },
                { label: 'Δx', value: '0.01' },
                { label: 'rate', value: '4.01', tone: 'green' },
              ],
              say: { text: 'the rates settle toward 4', tone: 'green' },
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
          'check() runs the three checks on any function: peek just left and right of c, try to compute f(c), then compare. The last loop prints the shrinking average rates.',
        ],
        note: 'h = 0.000001 is a tiny step that stands in for a limit: a peek, not a proof.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'import math',
              note: 'floor lives in math',
              tone: 'yellow',
              role: 'setup',
              why: 'math.floor is the jump example: it rounds down, so it snaps from 0 to 1 at x = 1.',
            },
            {
              match: 'left, right = f(c - h), f(c + h)',
              note: 'peek just left and right of c',
              tone: 'orange',
              role: 'lookup',
              why: 'A step of h = 0.000001 to each side stands in for the left-hand and right-hand limits.',
            },
            {
              match: 'value = f(c)',
              note: 'check 1: is f(c) defined?',
              tone: 'blue',
              role: 'lookup',
              why: 'For the hole, f(2) divides 0 by 0, so Python raises [[red|ZeroDivisionError]].',
            },
            {
              match: 'value = None',
              note: 'no value: a hole',
              tone: 'red',
              role: 'guard',
              why: 'None records that check 1 failed instead of crashing the program.',
            },
            {
              match: 'limit_exists =',
              note: 'check 2: do the two sides agree?',
              tone: 'orange',
              role: 'compare',
              why: 'If the left and right heights differ by more than 0.001 there is a jump, as with floor at 1.',
            },
            {
              match: 'continuous = limit_exists',
              note: 'check 3: does the limit equal f(c)?',
              tone: 'green',
              role: 'compare',
              why: 'All three must pass at once: [[green|defined, limit exists, and they match]].',
            },
            {
              match: 'for h in (1, 0.1, 0.01)',
              note: 'shrink the interval',
              tone: 'purple',
              role: 'loop',
              why: 'A smaller h means a shorter secant: the average rates 5, 4.1, 4.01 settle toward 4.',
            },
            {
              match: '((2 + h) ** 2 - 4) / h',
              note: 'rise over run on [2, 2 + h]',
              tone: 'green',
              role: 'result',
              why: 'The difference quotient (f(x + h) − f(x)) ÷ h with f(x) = x² and x = 2.',
            },
          ],
          cost: {
            time: 'three function calls per check → O(1)',
            space: 'a handful of numbers → O(1)',
          },
        },
      },
    ],
  },
  game: 'boundary-search',
  similar: ['ext-math-limits-intuition', 'ext-math-derivatives-tangents'],
};
