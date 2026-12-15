import type { DoodlePlotFrame, DoodlePlotScene, DoodleTone, PackLessonBook } from '@linearbits/sdk/plugin';
import { lab as practice, type Point } from './helpers.js';

export const lab = practice({
  code: `from math import comb, factorial, perm

print("5! =", factorial(5), " P(5, 2) =", perm(5, 2), " C(5, 2) =", comb(5, 2))

row = [1]
for n in range(1, 7):                              # Pascal's rule builds each row
    row = [1] + [row[k - 1] + row[k] for k in range(1, n)] + [1]
print("row 6:", row, " sum =", sum(row), "= 2**6")
print("Pascal matches comb:", row == [comb(6, k) for k in range(7)])

print("routes across a 3 x 3 grid:", comb(6, 3))   # pick which 3 of 6 moves go east
print("10 cookies for 4 kids:", comb(10 + 4 - 1, 4 - 1))   # stars and bars
print("4-digit PINs with no repeated digit:", perm(10, 4))
`,
  caption: 'Ordered and unordered counts, a Pascal row that sums to 2⁶, and three counting models',
  expectedStdout:
    '5! = 120  P(5, 2) = 20  C(5, 2) = 10\n' +
    'row 6: [1, 6, 15, 20, 15, 6, 1]  sum = 64 = 2**6\n' +
    'Pascal matches comb: True\n' +
    'routes across a 3 x 3 grid: 20\n' +
    '10 cookies for 4 kids: 286\n' +
    '4-digit PINs with no repeated digit: 5040\n',
  challenge:
    'Predict comb(10, 4) from row 10 of Pascal’s triangle (C(9, 3) + C(9, 4)), then extend the loop to range(1, 11) and check.',
});

/** Row 10 of Pascal's triangle. */
const ROW = [1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1];
const rowCurve: Point[] = ROW.map((value, k) => [k, value]);

const bars = (tones: Partial<Record<number, DoodleTone>> = {}) =>
  ROW.map((height, k) => ({ x: k - 0.4, width: 0.8, height, tone: tones[k] ?? ('blue' as DoodleTone) }));

const pascalPlot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { min: -1, max: 11, label: 'k' },
  y: { min: 0, max: 270, label: 'ways' },
  curves: [{ points: rowCurve, tone: 'teal', label: 'C(10, k)' }],
  frames,
});

export const book: PackLessonBook = {
  definition: {
    keyword: 'Combination',
    examples: ['C(5, 2) = 10 unordered pairs', 'P(5, 2) = 20 ordered pairs', 'C(n, k) = C(n, n − k)'],
  },
  comic: {
    title: 'Does order matter here?',
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: 'perm(8, 3)',
        output: '336',
        bubble: 'Eight people, a team of three: 8 × 7 × 6 = 336 possible teams!',
      },
      {
        speaker: 'b',
        mood: 'worried',
        code: 'comb(8, 3)',
        output: '56',
        bubble: 'A team has no first or third member. Each team was counted 3! = 6 times: 336 / 6 = 56.',
      },
    ],
  },
  quiz: [
    {
      prompt: 'In how many ways can 3 of 8 runners finish first, second and third?',
      choices: ['56', '336', '512', '24'],
      answerIndex: 1,
      explanation: 'Order matters: 8 choices for first, 7 for second, 6 for third, so P(8, 3) = 8 × 7 × 6 = 336.',
    },
    {
      prompt: 'How many 3-person teams can be chosen from 8 people?',
      choices: ['56', '336', '24', '512'],
      answerIndex: 0,
      explanation: 'Order does not matter, so divide the 336 ordered picks by the 3! = 6 orders of each team: C(8, 3) = 56.',
    },
    {
      prompt: 'What is C(n, 0) + C(n, 1) + … + C(n, n), the sum of row n of Pascal’s triangle?',
      choices: ['n²', 'n!', '2ⁿ', 'n(n + 1)/2'],
      answerIndex: 2,
      explanation: 'Row n counts the subsets of an n-element set by size, and there are 2ⁿ subsets in all. The binomial theorem with x = y = 1 says the same.',
    },
    {
      prompt: 'You draw 11 socks from a drawer that holds socks in 10 colors. What is guaranteed?',
      choices: ['Every color appears', 'Two socks share a color', 'Exactly one pair matches', 'Three socks share a color'],
      answerIndex: 1,
      explanation: 'Pigeonhole principle: 11 socks in 10 color boxes force some box to hold at least 2. Nothing forces every color or a triple.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Row 10 of Pascal',
    title: 'Choosing k of 10',
    tone: 'blue',
    body: [
      'Bar k is C(10, k), the number of ways to choose k items out of 10. The row is [[orange|symmetric]] and peaks in the middle.',
      'Each entry is the sum of the two above it, and the whole row adds to **2¹⁰ = 1024**, one count per subset.',
    ],
    scene: pascalPlot('Row 10 of Pascal’s triangle', [
      {
        hint: 'C(10, k) for k = 0…10: 1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1.',
        show: [],
        bars: bars(),
        board: [
          { label: 'C(10, 5)', value: '252', tone: 'blue' },
          { label: 'C(10, 1)', value: '10' },
        ],
      },
      {
        hint: 'C(10, 3) = C(10, 7) = 120: choosing 3 to keep is choosing 7 to leave behind.',
        show: [],
        bars: bars({ 3: 'orange', 7: 'orange' }),
        board: [
          { label: 'C(10, 3)', value: '120', tone: 'orange' },
          { label: 'C(10, 7)', value: '120', tone: 'orange' },
        ],
        say: { text: 'C(n, k) = C(n, n − k)', tone: 'orange' },
      },
      {
        hint: 'Pascal’s rule: C(10, 4) = C(9, 3) + C(9, 4) = 84 + 126 = 210.',
        show: [],
        bars: bars({ 4: 'green' }),
        board: [
          { label: 'C(9, 3)', value: '84', tone: 'green' },
          { label: 'C(9, 4)', value: '126', tone: 'green' },
          { label: 'C(10, 4)', value: '210', tone: 'green' },
        ],
        say: { text: 'item 10 is either in the team or out', tone: 'green' },
      },
      {
        hint: 'Add the row: 1 + 10 + 45 + … + 10 + 1 = 1024 = 2¹⁰, every subset counted once.',
        bars: bars({ 0: 'purple', 1: 'purple', 2: 'purple', 3: 'purple', 4: 'purple', 5: 'purple', 6: 'purple', 7: 'purple', 8: 'purple', 9: 'purple', 10: 'purple' }),
        board: [{ label: 'row sum', value: '1024 = 2¹⁰', tone: 'purple' }],
        say: { text: '(1 + 1)¹⁰ = Σ C(10, k)', tone: 'purple' },
      },
    ]),
  },
  doodles: {
    title: 'Counting without listing',
    kicker: 'Order or no order, Pascal’s rule, and three models that turn stories into C(n,k)',
    steps: [
      {
        id: 'story',
        label: 'Podium or team',
        title: 'Same people, two questions',
        tone: 'teal',
        body: [
          'Eight runners race. "Who gets gold, silver and bronze?" and "Which three go to the final?" pick the same three people.',
          'The first answer is an ordered list, the second an unordered team. They differ by the [[orange|3! = 6]] ways to order a team.',
        ],
        scene: {
          kind: 'story',
          headline: 'Ordered podium vs unordered team',
          props: [
            { icon: 'trophy', label: 'Podium', sub: 'P(8, 3) = 336', tone: 'orange' },
            { icon: 'person', label: 'Three runners', sub: '6 orders each', tone: 'teal' },
            { icon: 'ticket', label: 'Final team', sub: 'C(8, 3) = 56', tone: 'blue' },
          ],
          arrows: [
            { from: 0, to: 1, label: '÷ 3!', tone: 'faint' },
            { from: 1, to: 2, label: 'one team', tone: 'faint' },
          ],
          footer: 'C(n, k) = P(n, k) / k!',
        },
      },
      {
        id: 'two-ways',
        label: 'Ordered or not',
        title: 'Decide whether order matters',
        tone: 'pink',
        body: [
          'Product rule: k ordered picks from n without repeats give **n(n − 1)…(n − k + 1) = n!/(n − k)!** lists.',
          'If order does not matter, each group appears k! times in that list. Divide: **C(n, k) = n!/(k!(n − k)!)**.',
        ],
        scene: {
          kind: 'cards',
          headline: 'Pick 2 of {a, b, c, d, e}',
          cards: [
            { title: 'Ordered', lines: ['ab and ba differ', '5 × 4 lists', 'P(5, 2) = 20'], value: '20', tone: 'orange', icon: 'cards' },
            { title: 'Unordered', lines: ['ab equals ba', '20 / 2!', 'C(5, 2) = 10'], value: '10', tone: 'blue', icon: 'puzzle', wins: true },
          ],
        },
      },
      {
        id: 'pascal',
        label: 'Pascal’s rule',
        title: 'Each entry adds the two above',
        tone: 'green',
        body: [
          'Fix one item. A k-team either includes it (choose k − 1 more from n − 1) or skips it (choose all k from n − 1).',
          'So **C(n, k) = C(n − 1, k − 1) + C(n − 1, k)**: the rule that builds each row from the one before.',
        ],
        scene: pascalPlot('Row 10 from row 9', [
          {
            hint: 'C(10, 4) = C(9, 3) + C(9, 4) = 84 + 126 = 210.',
            show: [],
            bars: bars({ 4: 'green' }),
            board: [
              { label: 'with item', value: '84', tone: 'green' },
              { label: 'without', value: '126', tone: 'green' },
            ],
          },
          {
            hint: 'The row is symmetric and sums to 2¹⁰ = 1024.',
            bars: bars({ 5: 'purple' }),
            board: [{ label: 'row sum', value: '1024', tone: 'purple' }],
          },
        ]),
      },
      {
        id: 'models',
        label: 'Three models',
        title: 'Stories that become C(n, k)',
        tone: 'blue',
        body: [
          'Many counting stories reduce to choosing positions. A grid route of r east and c north moves picks which r of r + c moves go east.',
          'Stars and bars: n identical cookies for k kids is n stars and k − 1 bars in a row, so C(n + k − 1, k − 1).',
        ],
        scene: {
          kind: 'growth',
          headline: 'Story → count',
          rows: [
            { left: 'grid route 3x3', right: 'C(6, 3) = 20' },
            { left: 'share cookies', right: 'C(13, 3) = 286' },
            { left: 'PIN, distinct', right: 'P(10, 4) = 5040' },
            { left: 'subsets of 6', right: '2⁶ = 64' },
          ],
          footer: 'Choose positions, then count the choices.',
        },
      },
      {
        id: 'pigeonhole',
        label: 'Pigeonhole',
        title: 'More items than boxes',
        tone: 'orange',
        body: [
          'Put n + 1 items into n boxes and some box holds two. No formula, but a guarantee.',
          'It is why a hash table with more keys than buckets [[orange|must]] have a collision, and why 13 people always include two born in the same month.',
        ],
        scene: {
          kind: 'cards',
          headline: '13 people, 12 months',
          cards: [
            { title: 'Boxes', lines: ['12 months'], value: '12', tone: 'blue', icon: 'calendar' },
            { title: 'Items', lines: ['13 birthdays', 'one month gets 2'], value: '13', tone: 'orange', icon: 'person', wins: true },
          ],
        },
      },
      {
        id: 'code',
        label: 'Doodles → code',
        title: 'From doodles to Python',
        tone: 'blue',
        body: ['math.perm and math.comb compute ordered and unordered counts. Pascal’s rule rebuilds row 6, and three stories turn into one call each.'],
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            { match: 'print("5! =",', note: 'ordered 20 vs unordered 10', tone: 'orange', role: 'result', why: 'P(5, 2) counts lists, C(5, 2) counts groups: they differ by 2!.' },
            { match: 'row = [1] + [row[k - 1] + row[k]', note: 'Pascal: add the two above', tone: 'green', role: 'update', why: 'C(n, k) = C(n − 1, k − 1) + C(n − 1, k).' },
            { match: 'print("row 6:",', note: 'the row sums to 2⁶', tone: 'purple', role: 'result', why: 'Every subset of 6 items is counted once, by its size.' },
            { match: 'print("routes across', note: 'choose which moves go east', tone: 'blue', role: 'result', why: 'A route is 6 moves; picking the 3 east ones fixes it.' },
            { match: 'print("10 cookies', note: 'stars and bars', tone: 'teal', role: 'result', why: '10 stars and 3 bars: choose where the 3 bars go among 13 spots.' },
          ],
          cost: { time: 'row n of Pascal’s triangle → O(n²) additions', space: 'one row at a time → O(n)' },
        },
      },
    ],
  },
  game: 'grid-dp',
  similar: ['ext-math-discrete-sets-logic', 'ext-math-discrete-probability-expectation'],
};
