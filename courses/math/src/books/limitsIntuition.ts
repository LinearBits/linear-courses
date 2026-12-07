import type { DoodlePlotFrame, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, num, sample } from './helpers.js';

export const lab = practice({
  code: `def simplified_limit(x: float) -> float:
    """(x^2 - 1) / (x - 1) cancels to x + 1 for every x other than 1."""
    return x + 1

print(simplified_limit(1.001))
print(simplified_limit(0.999))
`,
  caption: 'Both sides of the canceled limit approach 2',
  expectedStdout: '2.001\n1.999\n',
  challenge:
    'Evaluate the simplified form one step closer to 1 on each side and confirm both results still approach 2.',
});

const line = sample((x) => x + 1, 0, 2, 40);
const hole = { x: 1, y: 2, tone: 'red' as const, open: true };

const squeeze = (
  [
    [0.5, 'Start half a step away: x = 0.5 on the left, x = 1.5 on the right.'],
    [0.1, 'Step closer: x = 0.9 and x = 1.1 give heights 1.9 and 2.1.'],
    [0.01, 'Closer still: 0.99 and 1.01 give 1.99 and 2.01. The gap to 2 keeps shrinking.'],
    [0.001, '0.999 and 1.001 give 1.999 and 2.001, the two numbers the lab prints.'],
  ] as const
).map(([gap, hint]): DoodlePlotFrame => {
  const left = 1 - gap;
  const right = 1 + gap;
  return {
    hint,
    points: [
      hole,
      { x: left, y: left + 1, tone: 'blue' },
      { x: right, y: right + 1, tone: 'orange' },
    ],
    board: [
      { label: 'from left', value: `f(${num(left)}) = ${num(left + 1)}`, tone: 'blue' },
      { label: 'from right', value: `f(${num(right)}) = ${num(right + 1)}`, tone: 'orange' },
    ],
  };
});

export const book: PackLessonBook = {
  definition: {
    keyword: 'Limit',
    examples: ['(x² − 1)/(x − 1) → 2 as x → 1', 'x + 1 → 2 as x → 1', '1/x → 0 as x → ∞'],
  },
  comic: {
    title: "Is 0/0 the answer?",
    panels: [
      {
        speaker: 'a',
        mood: 'worried',
        code: "(1**2 - 1) / (1 - 1)",
        output: "ZeroDivisionError",
        bubble: "Division by zero at x = 1, so the limit must be undefined!",
      },
      {
        speaker: 'b',
        mood: 'happy',
        code: "round((1.001**2 - 1) / (1.001 - 1), 4)",
        output: "2.001",
        bubble: "Step close instead of landing on it: the values head to 2, so the limit is 2.",
      },
    ],
  },
  quiz: [
    {
      prompt: 'What is the limit of (x² − 1)/(x − 1) as x approaches 1?',
      choices: ['0', 'Undefined', '2', '1'],
      answerIndex: 2,
      explanation:
        'Factoring gives (x − 1)(x + 1)/(x − 1) = x + 1 for x ≠ 1, and x + 1 approaches 2 as x approaches 1.',
    },
    {
      prompt: 'Plugging x = 1 into (x² − 1)/(x − 1) gives 0/0. What does that tell you?',
      choices: [
        'The limit is 0',
        'The form is indeterminate: simplify or look closer',
        'The limit does not exist',
        'The function equals 1 there',
      ],
      answerIndex: 1,
      explanation:
        '0/0 is a signal that the expression needs cancelling or closer inspection, not an answer in itself.',
    },
    {
      prompt: 'Approaching c from the left gives 3 and from the right gives 5. What is the two-sided limit at c?',
      choices: ['4, the average of the two', '3', '5', 'It does not exist'],
      answerIndex: 3,
      explanation: 'A two-sided limit exists only when the left-hand and right-hand limits agree, and 3 ≠ 5.',
    },
    {
      prompt: 'What is the limit of 1/x as x grows without bound?',
      choices: ['0', '1', '∞', 'It does not exist'],
      answerIndex: 0,
      explanation: 'As x grows into millions and billions, 1/x shrinks ever closer to 0, so the limit is 0.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Squeeze the hole',
    title: 'Walk up to the hole from both sides',
    tone: 'blue',
    body: [
      'The graph of (x² − 1)/(x − 1) is the line [[purple|y = x + 1]] with a hole at x = 1, where the formula gives 0/0.',
      'Two dots walk toward the hole, one from each side. Watch their heights on the board: both close in on **2**.',
    ],
    scene: {
      kind: 'plot',
      headline: 'y = (x² − 1)/(x − 1) near x = 1',
      x: { min: 0, max: 2, label: 'x' },
      y: { min: 0, max: 3, label: 'y' },
      curves: [{ points: line, tone: 'purple', label: 'y = x + 1' }],
      frames: [
        {
          hint: 'The graph is the line y = x + 1 with one hole: x = 1 gives 0/0.',
          points: [{ ...hole, label: 'f(1) = 0/0' }],
          board: [{ label: 'f(1)', value: '0/0, undefined', tone: 'red' }],
          say: { text: 'Can we still predict the height at the hole?', tone: 'purple' },
        },
        ...squeeze,
        {
          hint: 'Both sides squeeze toward height 2, so the limit is 2, even though f(1) stays a hole.',
          points: [{ ...hole, tone: 'green', label: 'limit 2' }],
          segments: [
            { from: [0, 2], to: [1, 2], tone: 'green', dashed: true },
            { from: [1, 0], to: [1, 2], tone: 'faint', dashed: true },
          ],
          board: [
            { label: 'left side', value: '→ 2', tone: 'blue' },
            { label: 'right side', value: '→ 2', tone: 'orange' },
            { label: 'limit', value: '2', tone: 'green' },
            { label: 'f(1)', value: 'undefined', tone: 'red' },
          ],
        },
      ],
    },
  },
  doodles: {
    title: 'How a limit sneaks up on a hole',
    kicker: 'Two walkers, one missing stone, and the height they both reach',
    steps: [
      {
        id: 'story',
        label: 'The missing stone',
        title: 'A path with one stone missing',
        tone: 'teal',
        body: [
          'A garden path climbs gently: at spot **x** the stepping stone sits at height **x + 1**. But the stone at [[red|x = 1]] is missing, because the recipe (x² − 1) ÷ (x − 1) gives 0 ÷ 0 there.',
          'Two friends walk toward the gap from opposite sides. What height are they both heading for?',
        ],
        note: 'A limit asks where the path is heading, not whether the stone is there.',
        scene: {
          kind: 'story',
          headline: 'Two walkers, one gap',
          props: [
            { icon: 'person', label: 'Left walker', sub: '0.9, 0.99, 0.999', tone: 'blue' },
            { icon: 'flag', label: 'Missing stone', sub: 'x = 1 gives 0 ÷ 0', tone: 'red' },
            { icon: 'person', label: 'Right walker', sub: '1.1, 1.01, 1.001', tone: 'orange' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'closer', tone: 'blue', dashed: true },
            { from: 2, to: 1, label: 'closer', tone: 'orange', dashed: true },
          ],
          footer: 'No stone at x = 1, yet both paths aim at one height.',
        },
      },
      {
        id: 'two-ways',
        label: 'Plug in or walk up',
        title: 'Plugging in gets stuck',
        tone: 'pink',
        body: [
          'Plugging in x = 1 gives (1 − 1) ÷ (1 − 1) = **0 ÷ 0**: no number at all. That is a signal, not an answer.',
          'Instead, [[green|walk closer]] from both sides and watch the heights: 1.999 on the left, 2.001 on the right.',
        ],
        note: '0 ÷ 0 is called indeterminate: the true limit could be any number, so we have to look closer.',
        scene: {
          kind: 'cards',
          headline: 'Two ways to find the height at x = 1',
          cards: [
            {
              title: 'Plug in x = 1',
              lines: ['(1 − 1) ÷ (1 − 1)', '= 0 ÷ 0', 'no number'],
              value: 'stuck',
              tone: 'red',
              icon: 'lock',
            },
            {
              title: 'Walk closer',
              lines: ['f(0.999) = 1.999', 'f(1.001) = 2.001', 'both aim at 2'],
              value: 'limit 2',
              tone: 'green',
              icon: 'magnifier',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'cancel',
        label: 'Cancel the bad factor',
        title: 'Factor, cancel, and see the line',
        tone: 'purple',
        body: [
          'x² − 1 factors into **(x − 1)(x + 1)**. For every x except 1, the (x − 1) on top and bottom cancel, leaving the plain line [[purple|x + 1]].',
          'So the graph is a straight line with one hole punched in it.',
        ],
        scene: {
          kind: 'plot',
          headline: '(x² − 1)/(x − 1) is x + 1 with a hole',
          x: { min: 0, max: 2, label: 'x' },
          y: { min: 0, max: 3, label: 'y' },
          curves: [{ points: line, tone: 'purple', label: 'y = x + 1' }],
          frames: [
            {
              hint: 'Away from x = 1 the graph is just the line y = x + 1.',
              points: [{ ...hole, label: 'hole' }],
            },
            {
              hint: 'Follow the line into the hole: it points straight at height 2.',
              points: [{ ...hole, label: 'hole' }],
              segments: [
                { from: [1, 0], to: [1, 2], tone: 'faint', dashed: true },
                { from: [1, 2], to: [0, 2], tone: 'green', dashed: true, label: 'height 2' },
              ],
              say: { text: 'the line says 2, the hole says nothing', tone: 'purple' },
            },
          ],
        },
      },
      {
        id: 'table',
        label: 'Table of heights',
        title: 'Close in from both ends',
        tone: 'blue',
        body: [
          'Make a table: the top row is x, the bottom row is f(x) = x + 1. The middle box is x = 1, where f has [[red|no value]].',
          'Two fingers start at the far ends and step inward.',
        ],
        scene: {
          kind: 'array',
          headline: 'x creeps toward 1 from both sides',
          rows: [
            { label: 'x', values: [0.9, 0.99, 1, 1.01, 1.1], showIndex: false },
            { label: 'f(x)', values: [1.9, 1.99, '?', 2.01, 2.1], showIndex: false },
          ],
          frames: [
            {
              hint: 'Far ends: f(0.9) = 1.9 and f(1.1) = 2.1.',
              pointers: [
                { at: 0, label: 'L', tone: 'blue' },
                { at: 4, label: 'R', tone: 'orange' },
              ],
              marks: [
                { row: 1, from: 0, tone: 'blue', style: 'ring' },
                { row: 1, from: 4, tone: 'orange', style: 'ring' },
              ],
              board: [
                { label: 'left', value: '1.9', tone: 'blue' },
                { label: 'right', value: '2.1', tone: 'orange' },
              ],
            },
            {
              hint: 'One step in: f(0.99) = 1.99 and f(1.01) = 2.01.',
              pointers: [
                { at: 1, label: 'L', tone: 'blue' },
                { at: 3, label: 'R', tone: 'orange' },
              ],
              marks: [
                { row: 1, from: 1, tone: 'blue', style: 'ring' },
                { row: 1, from: 3, tone: 'orange', style: 'ring' },
              ],
              board: [
                { label: 'left', value: '1.99', tone: 'blue' },
                { label: 'right', value: '2.01', tone: 'orange' },
              ],
            },
            {
              hint: 'Both fingers reach the middle box. The heights on either side agree on 2.',
              pointers: [
                { at: 2, label: 'L', tone: 'blue' },
                { at: 2, label: 'R', tone: 'orange' },
              ],
              marks: [{ row: 1, from: 2, tone: 'green', style: 'ring' }],
              board: [
                { label: 'left', value: '→ 2', tone: 'blue' },
                { label: 'right', value: '→ 2', tone: 'orange' },
                { label: 'f(1)', value: '?', tone: 'red' },
              ],
              say: { text: 'one height from both sides: the limit is 2', tone: 'green' },
            },
          ],
        },
      },
      {
        id: 'one-sided',
        label: 'When sides disagree',
        title: 'A parking price that jumps',
        tone: 'orange',
        body: [
          'A garage charges **1 coin** for any stay under 1 hour and **3 coins** from 1 hour on. Walk toward 1 hour from the left: the price stays 1. From the right: it stays 3.',
          'Left limit 1, right limit 3. They [[red|disagree]], so the two-sided limit at 1 hour **does not exist**.',
        ],
        scene: {
          kind: 'plot',
          headline: 'Price for a stay of x hours',
          x: { min: 0, max: 2, label: 'hours' },
          y: { min: 0, max: 4, label: 'coins' },
          curves: [
            { points: [[0, 1], [1, 1]], tone: 'blue' },
            { points: [[1, 3], [2, 3]], tone: 'orange' },
          ],
          frames: [
            {
              hint: 'From the left (0.9 h, 0.99 h, …) the price stays at 1 coin.',
              points: [
                { x: 0.9, y: 1, tone: 'blue' },
                { x: 1, y: 1, tone: 'blue', open: true },
              ],
              board: [{ label: 'left limit', value: '1', tone: 'blue' }],
            },
            {
              hint: 'From the right (1.1 h, 1.01 h, …) the price stays at 3 coins.',
              points: [
                { x: 1.1, y: 3, tone: 'orange' },
                { x: 1, y: 3, tone: 'orange' },
              ],
              board: [{ label: 'right limit', value: '3', tone: 'orange' }],
            },
            {
              hint: '1 ≠ 3: the two sides never meet, so the limit at 1 hour does not exist.',
              points: [
                { x: 1, y: 1, tone: 'blue', open: true },
                { x: 1, y: 3, tone: 'orange' },
              ],
              segments: [{ from: [1, 1], to: [1, 3], tone: 'red', dashed: true, label: 'jump' }],
              board: [
                { label: 'left', value: '1', tone: 'blue' },
                { label: 'right', value: '3', tone: 'orange' },
                { label: 'limit', value: 'does not exist', tone: 'red' },
              ],
              say: { text: 'left ≠ right, so no two-sided limit', tone: 'red' },
            },
          ],
        },
      },
      {
        id: 'infinity',
        label: 'Far, far away',
        title: 'Limits at infinity: 1/x fades to 0',
        tone: 'green',
        body: [
          'Now let x run away instead: 10, 100, a million. The height **1/x** keeps shrinking: 0.1, 0.01, 0.000001.',
          'It never reaches 0, but it gets as close as you like, so [[green|the limit of 1/x as x → ∞ is 0]]: the x-axis is a horizontal asymptote.',
        ],
        scene: {
          kind: 'plot',
          headline: 'y = 1/x as x grows',
          x: { min: 0, max: 10, label: 'x' },
          y: { min: 0, max: 4, label: 'y' },
          curves: [{ points: sample((x) => 1 / x, 0.25, 10, 120), tone: 'green', label: 'y = 1/x' }],
          frames: [
            {
              hint: 'At x = 1 the height is 1.',
              points: [{ x: 1, y: 1, tone: 'green', label: '(1, 1)' }],
              board: [
                { label: 'x', value: '1' },
                { label: '1/x', value: '1', tone: 'green' },
              ],
            },
            {
              hint: 'At x = 2 it halves to 0.5.',
              points: [{ x: 2, y: 0.5, tone: 'green', label: '(2, 0.5)' }],
              board: [
                { label: 'x', value: '2' },
                { label: '1/x', value: '0.5', tone: 'green' },
              ],
            },
            {
              hint: 'At x = 5 it is 0.2, and at x = 10 only 0.1.',
              points: [
                { x: 5, y: 0.2, tone: 'green' },
                { x: 10, y: 0.1, tone: 'green' },
              ],
              board: [
                { label: 'x', value: '10' },
                { label: '1/x', value: '0.1', tone: 'green' },
              ],
            },
            {
              hint: 'Far beyond the page, x = 1,000,000 gives 0.000001: heading to 0.',
              board: [
                { label: 'x', value: '1000000' },
                { label: '1/x', value: '0.000001', tone: 'green' },
              ],
              say: { text: 'as x → ∞, 1/x → 0', tone: 'green' },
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
          'Cancel first, then evaluate: the function is the simplified recipe **x + 1**, and the two calls are the two walkers standing 0.001 from the hole.',
        ],
        note: 'Try 0.9999 and 1.0001: the heights still squeeze toward 2.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'def simplified_limit',
              note: 'the path after canceling',
              tone: 'purple',
              role: 'setup',
              why: 'The (x − 1) factors cancel, so for every x except 1 the height is simply x + 1.',
            },
            {
              match: '"""(x^2 - 1)',
              note: 'only valid away from x = 1',
              tone: 'red',
              role: 'guard',
              why: 'At x = 1 the original recipe is 0 ÷ 0. The canceled form describes the path around the hole, which is all a limit needs.',
            },
            {
              match: 'return x + 1',
              note: 'height of the path at x',
              tone: 'blue',
              role: 'result',
              why: 'This is the [[purple|line x + 1]] from the cancel step.',
            },
            {
              match: 'simplified_limit(1.001)',
              note: 'right walker: 2.001',
              tone: 'orange',
              role: 'result',
              why: '0.001 to the right of the hole, the height is 0.001 above 2.',
            },
            {
              match: 'simplified_limit(0.999)',
              note: 'left walker: 1.999',
              tone: 'blue',
              role: 'result',
              why: '0.001 to the left, the height is 0.001 below 2: both sides squeeze toward [[green|2]].',
            },
          ],
          cost: { time: 'one addition per call → O(1)', space: 'a single number → O(1)' },
        },
      },
    ],
  },
  game: 'binary-search',
  similar: ['ext-math-limits-continuity', 'ext-math-derivatives-tangents'],
};
