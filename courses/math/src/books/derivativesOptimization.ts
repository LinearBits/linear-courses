import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, line, num, sample, type Box } from './helpers.js';

export const lab = practice({
  code: `# 20 m of fence makes a pen: width x, length 10 - x.
def area(x):
    return x * (10 - x)

def slope(x):
    return 10 - 2 * x            # area'(x), by the power rule

for x in (2, 4, 5, 6, 8):
    s = slope(x)
    trend = "rising" if s > 0 else "falling" if s < 0 else "flat"
    print(f"width {x}: area {area(x)}, slope {s}, {trend}")

best = 10 / 2                    # solve 10 - 2x = 0
print(f"slope goes + to -, so width {best} gives the max area {area(best)}")
`,
  caption: 'The slope of the pen’s area flips from + to − at width 5',
  expectedStdout:
    'width 2: area 16, slope 6, rising\n' +
    'width 4: area 24, slope 2, rising\n' +
    'width 5: area 25, slope 0, flat\n' +
    'width 6: area 24, slope -2, falling\n' +
    'width 8: area 16, slope -6, falling\n' +
    'slope goes + to -, so width 5.0 gives the max area 25.0\n',
  challenge:
    'Change the fence to 24 m (length 12 - x, slope 12 - 2x) and predict the best width and area before you run it.',
});

const hillBox: Box = { x: { min: 0, max: 10 }, y: { min: 0, max: 30 } };
const area = (x: number) => x * (10 - x);
const hill = sample(area, 0, 10, 120);
const signed = (value: number) =>
  value > 0 ? `+${num(value)} rising` : value < 0 ? `−${num(-value)} falling` : '0 flat';

/** The point riding the area hill, its tangent, and the slope's sign. */
function climb(x: number, hint: string): DoodlePlotFrame {
  const s = 10 - 2 * x;
  const tone = s > 0 ? 'green' : s < 0 ? 'red' : 'orange';
  return {
    hint,
    points: [{ x, y: area(x), tone }],
    segments: [{ ...line(s, [x, area(x)], hillBox, x - 1.5, x + 1.5), tone }],
    board: [
      { label: 'width x', value: num(x) },
      { label: 'area', value: num(area(x)), tone: 'blue' },
      { label: 'slope', value: signed(s), tone },
    ],
  };
}

const hillPlot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { ...hillBox.x, label: 'width' },
  y: { ...hillBox.y, label: 'area' },
  curves: [{ points: hill, tone: 'blue', label: 'x(10 − x)' }],
  frames,
});

const pointAt = (index: number, tone: 'green' | 'orange' | 'red') => [
  { row: 2, from: index, tone, style: 'ring' as const },
];

export const book: PackLessonBook = {
  definition: {
    keyword: 'Critical point',
    examples: ['x² at x = 0 (f′ = 0)', 'x(10 − x) at x = 5', '|x| at x = 0 (no f′)'],
  },
  comic: {
    title: "Does f′ = 0 mean a peak?",
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: "3 * 0**2",
        output: "0",
        bubble: "The slope of x³ is 0 at x = 0, so that must be a max or a min!",
      },
      {
        speaker: 'b',
        mood: 'worried',
        code: "(-0.5)**3, 0.5**3",
        output: "(-0.125, 0.125)",
        bubble: "Lower on the left, higher on the right: x³ just keeps rising through 0.",
      },
    ],
  },
  quiz: [
    {
      prompt: 'At a critical point c of f, which must be true?',
      choices: ['f(c) = 0', 'f″(c) = 0', 'f(c) is the largest value of f', 'f′(c) = 0 or f′(c) does not exist'],
      answerIndex: 3,
      explanation: 'Critical points are where the tangent is flat (f′ = 0) or where f′ fails to exist, such as a sharp corner.',
    },
    {
      prompt: 'f′ changes from positive to negative at x = c. What does f have at c?',
      choices: ['A local minimum', 'A local maximum', 'An inflection point', 'Nothing special'],
      answerIndex: 1,
      explanation: 'Rising then falling means c is the top of a hill: the first derivative test gives a local maximum.',
    },
    {
      prompt: 'If f′(c) = 0 and f″(c) > 0, what does the second derivative test conclude?',
      choices: [
        'A local maximum: the curve is concave up there',
        'An inflection point',
        'A local minimum: the curve is concave up there',
        'Nothing: the test always fails when f′(c) = 0',
      ],
      answerIndex: 2,
      explanation: 'f″ > 0 means slopes are increasing, so the curve holds water and the flat point is a valley floor.',
    },
    {
      prompt: '20 m of fence makes a rectangle of width x and length 10 − x. Which width gives the most area?',
      choices: ['5 m', '2 m', '4 m', '10 m'],
      answerIndex: 0,
      explanation: 'Area x(10 − x) has slope 10 − 2x, which is 0 at x = 5 and changes from + to −: the area is 25 m².',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Climb the hill',
    title: 'Ride the area curve to its top',
    tone: 'green',
    body: [
      'A pen built from 20 m of fence with width x has area x(10 − x). A dot rides that curve with its tangent line.',
      'Watch the slope on the board: [[green|positive]] while the area climbs, **0** at the top, [[red|negative]] on the way down.',
    ],
    scene: hillPlot('Pen area for width x', [
      climb(1, 'Width 1: area 9. The tangent climbs steeply, slope +8: wider is better.'),
      climb(2.5, 'Width 2.5: area 18.75, slope +5. Still rising, keep going.'),
      climb(4, 'Width 4: area 24, slope +2. Rising, but the hill is flattening.'),
      climb(5, 'Width 5: area 25 and the tangent is flat. Slope 0: a critical point.'),
      climb(6.5, 'Width 6.5: area 22.75, slope −3. Past the top, the area falls.'),
      climb(8, 'Width 8: area 16, slope −6. Going wider only shrinks the pen.'),
      {
        hint: 'Slope + before 5, − after: the first derivative test says width 5 is the max, area 25.',
        points: [{ x: 5, y: 25, tone: 'green', label: 'max (5, 25)' }],
        segments: [{ from: [5, 0], to: [5, 25], tone: 'faint', dashed: true }],
        board: [
          { label: 'best width', value: '5 m', tone: 'green' },
          { label: 'length', value: '10 − 5 = 5 m' },
          { label: 'max area', value: '25 m²', tone: 'green' },
        ],
        say: { text: 'the best pen is a 5 × 5 square', tone: 'green' },
      },
    ]),
  },
  doodles: {
    title: 'Climb to the top of the hill',
    kicker: '20 m of fence, one pen, and the slope that tells you when to stop',
    steps: [
      {
        id: 'story',
        label: 'The fence puzzle',
        title: 'Biggest pen from 20 m of fence',
        tone: 'teal',
        body: [
          'You have **20 m of fence** for a rectangular rabbit pen. The fence runs along two widths and two lengths, so width + length = 10.',
          'A skinny pen wastes fence. Which width gives the rabbit the [[green|most room]]?',
        ],
        scene: {
          kind: 'story',
          headline: 'Width + length = 10. Most area?',
          props: [
            { icon: 'chain', label: '20 m of fence', sub: 'around all 4 sides', tone: 'orange' },
            { icon: 'house', label: 'Rabbit pen', sub: 'width x, 10 − x', tone: 'blue' },
            { icon: 'trophy', label: 'Most room', sub: 'max area', tone: 'green' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'bend into', tone: 'faint' },
            { from: 1, to: 2, label: 'best shape?', tone: 'faint' },
          ],
          footer: 'Area = width × length = x(10 − x).',
        },
      },
      {
        id: 'two-ways',
        label: 'Guess or read slope',
        title: 'Guess widths or read the slope?',
        tone: 'pink',
        body: [
          'You could try widths one by one: 1 gives 9, 2 gives 16, 3 gives 21. But a bigger pen could hide between your guesses.',
          'The derivative tells you **which way is uphill** at every width, and exactly [[green|where it is flat]]: the top.',
        ],
        scene: {
          kind: 'cards',
          headline: 'Two ways to find the biggest pen',
          cards: [
            {
              title: 'Try widths',
              lines: ['1 → 9, 2 → 16, 3 → 21', 'is 5 the best? 4.9?', 'never sure'],
              value: 'guessing',
              tone: 'red',
              icon: 'dice',
            },
            {
              title: 'Read the slope',
              lines: ['slope = 10 − 2x', 'zero at x = 5', '+ before, − after'],
              value: 'proof',
              tone: 'green',
              icon: 'magnifier',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'table',
        label: 'Width, area, slope',
        title: 'The slope changes sign at the top',
        tone: 'blue',
        body: [
          'The lab’s table: the area rises while the slope is positive, peaks where the slope is **0**, then falls while the slope is negative.',
          'A sign change from [[green|+]] to [[red|−]] is the first derivative test for a maximum.',
        ],
        scene: {
          kind: 'array',
          headline: 'Width x, area x(10 − x), slope 10 − 2x',
          rows: [
            { label: 'width', values: [2, 4, 5, 6, 8], showIndex: false },
            { label: 'area', values: [16, 24, 25, 24, 16], showIndex: false },
            { label: 'slope', values: [6, 2, 0, -2, -6], showIndex: false },
          ],
          frames: [
            {
              hint: 'Width 2: area 16, slope +6, rising.',
              pointers: [{ at: 0, label: 'x', tone: 'blue' }],
              marks: pointAt(0, 'green'),
              board: [{ label: 'trend', value: 'rising', tone: 'green' }],
            },
            {
              hint: 'Width 4: area 24, slope +2, still rising.',
              pointers: [{ at: 1, label: 'x', tone: 'blue' }],
              marks: pointAt(1, 'green'),
              board: [{ label: 'trend', value: 'rising', tone: 'green' }],
            },
            {
              hint: 'Width 5: area 25, slope 0. Flat: the top of the hill.',
              pointers: [{ at: 2, label: 'x', tone: 'blue' }],
              marks: [...pointAt(2, 'orange'), { row: 1, from: 2, tone: 'green', style: 'fill' }],
              board: [{ label: 'trend', value: 'flat', tone: 'orange' }],
            },
            {
              hint: 'Width 6: area 24, slope −2. Past the top, falling.',
              pointers: [{ at: 3, label: 'x', tone: 'blue' }],
              marks: pointAt(3, 'red'),
              board: [{ label: 'trend', value: 'falling', tone: 'red' }],
            },
            {
              hint: 'Width 8: area 16, slope −6. The sign went + → 0 → −, so width 5 is the maximum.',
              pointers: [{ at: 4, label: 'x', tone: 'blue' }],
              marks: [...pointAt(4, 'red'), { row: 1, from: 2, tone: 'green', style: 'fill' }],
              board: [
                { label: 'trend', value: 'falling', tone: 'red' },
                { label: 'max area', value: '25 at width 5', tone: 'green' },
              ],
              say: { text: '+ then − : the top of the hill is at width 5', tone: 'green' },
            },
          ],
        },
      },
      {
        id: 'hill',
        label: 'The area hill',
        title: 'Climb the area hill',
        tone: 'green',
        body: [
          'Plot area = x(10 − x). The tangent tilts up on the left side, lies flat at the top, and tilts down on the right.',
          'Where the tangent is flat, f′ = 0: that is a [[green|critical point]].',
        ],
        scene: hillPlot('The tangent tilts up, flat, then down', [
          climb(3, 'Width 3: area 21, slope +4. Uphill.'),
          climb(5, 'Width 5: area 25, slope 0. Flat on top.'),
          climb(7, 'Width 7: area 21, slope −4. Downhill.'),
        ]),
      },
      {
        id: 'peaks-and-valleys',
        label: 'Peaks and valleys',
        title: 'A peak and a valley: x³ − 3x',
        tone: 'purple',
        body: [
          'Some curves have both. f(x) = x³ − 3x has f′(x) = 3x² − 3, which is 0 at x = −1 and at x = 1.',
          'At −1 the slope goes + to −: a **local max**, height 2. At 1 it goes − to +: a **local min**, height −2. f″ = 6x agrees: [[red|−6]] is concave down, [[green|+6]] concave up.',
        ],
        scene: {
          kind: 'plot',
          headline: 'f(x) = x³ − 3x',
          x: { min: -2.5, max: 2.5, label: 'x' },
          y: { min: -5, max: 5, label: 'y' },
          curves: [{ points: sample((x) => x ** 3 - 3 * x, -2.5, 2.5, 120), tone: 'purple', label: 'x³ − 3x' }],
          frames: [
            {
              hint: 'At x = −1, f′ goes from + to −, so (−1, 2) is a local maximum.',
              points: [{ x: -1, y: 2, tone: 'red', label: 'max (−1, 2)' }],
              segments: [{ from: [-1.6, 2], to: [-0.4, 2], tone: 'red' }],
              board: [
                { label: 'f′(−1.5)', value: '+3.75', tone: 'green' },
                { label: 'f′(−0.5)', value: '−2.25', tone: 'red' },
                { label: 'f″(−1)', value: '−6: down', tone: 'red' },
              ],
            },
            {
              hint: 'At x = 1, f′ goes from − to +, so (1, −2) is a local minimum.',
              points: [{ x: 1, y: -2, tone: 'green', label: 'min (1, −2)' }],
              segments: [{ from: [0.4, -2], to: [1.6, -2], tone: 'green' }],
              board: [
                { label: 'f′(0.5)', value: '−2.25', tone: 'red' },
                { label: 'f′(1.5)', value: '+3.75', tone: 'green' },
                { label: 'f″(1)', value: '+6: up', tone: 'green' },
              ],
            },
            {
              hint: 'Both critical points at once: a hilltop at x = −1 and a valley floor at x = 1.',
              points: [
                { x: -1, y: 2, tone: 'red', label: 'max' },
                { x: 1, y: -2, tone: 'green', label: 'min' },
              ],
              say: { text: "f' = 0 at both; the signs tell which is which", tone: 'purple' },
            },
          ],
        },
      },
      {
        id: 'recipe',
        label: 'The recipe',
        title: 'The four-step optimization recipe',
        tone: 'orange',
        body: [
          'Every optimization problem follows the same four steps. Here they are for the pen.',
          'Step 4 matters: A″ = −2 is negative, so the curve is concave down and x = 5 is a [[green|maximum]], not a minimum. On a closed interval, check the endpoints too.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Model, constrain, differentiate, test',
          rows: [
            { left: '1. Model', right: 'area = x · y' },
            { left: '2. Constrain', right: 'y = 10 − x' },
            { left: '3. Derive', right: 'A′ = 10 − 2x = 0' },
            { left: '4. Test', right: 'x = 5, A″ = −2 < 0' },
          ],
        },
      },
      {
        id: 'code',
        label: 'Doodles → code',
        title: 'From doodles to Python',
        tone: 'blue',
        body: [
          'area() is the model, slope() its derivative. The loop reads the slope’s sign across the hill, and the last two lines solve slope = 0.',
        ],
        note: 'The endpoints 0 and 10 give area 0, so the flat point at 5 really is the best on the whole range.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: '# 20 m of fence',
              note: 'the constraint: width + length = 10',
              tone: 'orange',
              role: 'setup',
              why: 'Half the fence makes one width and one length, so length = 10 − x.',
            },
            {
              match: 'return x * (10 - x)',
              note: 'the objective: area to maximize',
              tone: 'blue',
              role: 'result',
              why: 'Model step: area = width × length, now a function of x alone.',
            },
            {
              match: 'return 10 - 2 * x',
              note: 'area′(x) = 10 − 2x',
              tone: 'purple',
              role: 'result',
              why: 'Area = 10x − x², and the power rule turns that into 10 − 2x.',
            },
            {
              match: 'for x in (2, 4, 5, 6, 8)',
              note: 'walk across the hill',
              tone: 'teal',
              role: 'loop',
              why: 'A few widths on both sides of the top, like the table doodle.',
            },
            {
              match: 'trend = ',
              note: 'sign of the slope: up, flat or down',
              tone: 'orange',
              role: 'branch',
              why: 'Positive means [[green|rising]], negative means [[red|falling]], zero means flat.',
            },
            {
              match: 'best = 10 / 2',
              note: 'solve 10 − 2x = 0',
              tone: 'green',
              role: 'result',
              why: 'The critical point: the only width where the tangent is flat.',
            },
            {
              match: 'print(f"slope goes',
              note: '+ to −: a maximum, area 25',
              tone: 'green',
              role: 'result',
              why: 'First derivative test: rising then falling means the top of the hill.',
            },
          ],
          cost: { time: 'five widths, one formula each → O(1)', space: 'a few numbers → O(1)' },
        },
      },
    ],
  },
  game: 'search-answer',
  similar: ['ext-math-derivatives-rules', 'ext-math-derivatives-tangents'],
};
