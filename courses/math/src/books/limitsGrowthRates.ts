import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, num, sample } from './helpers.js';

export const lab = practice({
  code: `import math

def ratios(f, g):
    return "  ".join(f"{f(n) / g(n):.4g}" for n in (10, 100, 1000))

print("(3n^2 + 5n) / n^2 :", ratios(lambda n: 3 * n**2 + 5 * n, lambda n: n**2))
print("log2(n) / n       :", ratios(math.log2, lambda n: n))
print("n^3 / 2^n         :", ratios(lambda n: n**3, lambda n: 2**n))

last = max(n for n in range(2, 1000) if n**10 >= 2**n)
print(f"n^10 >= 2^n up to n = {last}; from n = {last + 1} on, 2^n stays ahead")
`,
  caption: 'One ratio settles at 3, two collapse to 0, and 2ⁿ passes n¹⁰ for good at 59',
  expectedStdout:
    '(3n^2 + 5n) / n^2 : 3.5  3.05  3.005\n' +
    'log2(n) / n       : 0.3322  0.06644  0.009966\n' +
    'n^3 / 2^n         : 0.9766  7.889e-25  9.333e-293\n' +
    'n^10 >= 2^n up to n = 58; from n = 59 on, 2^n stays ahead\n',
  challenge:
    'Add a row for n * log2(n) / n**2 and predict whether it heads to 0, a constant or infinity before you run it.',
});

const cube = (n: number) => n ** 3;
const ratio = (n: number) => n ** 3 / 2 ** n;
const ratioCurve = sample(ratio, 0, 20, 120);

/** One frame of the n³ vs 2ⁿ race: the ratio's dot and both costs on the board. */
function race(n: number, hint: string): DoodlePlotFrame {
  const r = ratio(n);
  const tone = r > 1 ? 'orange' : 'purple';
  return {
    hint,
    points: [{ x: n, y: r, tone }],
    segments: [{ from: [0, 1], to: [20, 1], tone: 'faint', dashed: true, label: 'ratio 1' }],
    board: [
      { label: 'n', value: String(n) },
      { label: 'n³', value: String(cube(n)), tone: 'orange' },
      { label: '2ⁿ', value: String(2 ** n), tone: 'purple' },
      { label: 'n³ ÷ 2ⁿ', value: num(r, 4), tone },
    ],
  };
}

const ratioPlot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { min: 0, max: 20, label: 'n' },
  y: { min: 0, max: 4.5, label: 'ratio' },
  curves: [{ points: ratioCurve, tone: 'blue', label: 'n³ ÷ 2ⁿ' }],
  frames,
});

const dominant = (n: number) => 3 + 5 / n;
const dominantCurve = sample(dominant, 1, 50, 120);

function settle(n: number, hint: string): DoodlePlotFrame {
  return {
    hint,
    points: [{ x: n, y: dominant(n), tone: 'blue' }],
    segments: [{ from: [0, 3], to: [50, 3], tone: 'green', dashed: true, label: 'limit 3' }],
    board: [
      { label: 'n', value: String(n) },
      { label: '5/n', value: num(5 / n, 3), tone: 'orange' },
      { label: 'ratio', value: num(dominant(n), 3), tone: 'blue' },
    ],
  };
}

const linear = sample((n) => 100 * n, 0, 200, 100);
const square = sample((n) => n * n, 0, 200, 100);

function crossing(n: number, hint: string): DoodlePlotFrame {
  const a = 100 * n;
  const b = n * n;
  return {
    hint,
    points: [
      { x: n, y: a, tone: 'blue' },
      { x: n, y: b, tone: 'orange' },
    ],
    board: [
      { label: 'n', value: String(n) },
      { label: 'A: 100n', value: String(a), tone: 'blue' },
      { label: 'B: n²', value: String(b), tone: 'orange' },
      { label: 'B ÷ A', value: num(b / a, 2), tone: b > a ? 'red' : 'green' },
    ],
  };
}

export const book: PackLessonBook = {
  definition: {
    keyword: 'Growth rate',
    examples: ['(3n² + 5n)/n² → 3: same class', 'log₂ n / n → 0: log is slower', 'n³/2ⁿ → 0: 2ⁿ wins'],
  },
  comic: {
    title: 'Does a spot check settle it?',
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: '30**10 > 2**30',
        output: 'True',
        bubble: 'n¹⁰ beats 2ⁿ at n = 30, so n¹⁰ is the faster grower!',
      },
      {
        speaker: 'b',
        mood: 'happy',
        code: '100**10 > 2**100',
        output: 'False',
        bubble: 'Keep going: from n = 59 on, 2ⁿ stays ahead, and n¹⁰/2ⁿ → 0.',
      },
    ],
  },
  quiz: [
    {
      prompt: 'What is the limit of (5n² + 3)/(10n² − n) as n → ∞?',
      choices: ['0', '∞', '−3', '1/2'],
      answerIndex: 3,
      explanation: 'Divide top and bottom by n²: (5 + 3/n²)/(10 − 1/n). The small fractions vanish, leaving 5/10 = 1/2.',
    },
    {
      prompt: 'The limit of 100n / n² as n → ∞ is 0. What does that tell you about 100n compared with n²?',
      choices: [
        '100n grows faster than n²',
        '100n grows strictly slower: 100n = o(n²)',
        'They grow at the same rate: 100n = Θ(n²)',
        '100n < n² for every n ≥ 1',
      ],
      answerIndex: 1,
      explanation:
        '100n / n² = 100/n → 0, so 100n is eventually a vanishing fraction of n². The limit says nothing about small n: at n = 50, 100n = 5000 is still larger than n² = 2500.',
    },
    {
      prompt: 'Which list runs from slowest to fastest growth?',
      choices: ['log n, n log n, n², 2ⁿ', 'log n, n², n log n, 2ⁿ', 'n log n, log n, n², 2ⁿ', 'n², n log n, 2ⁿ, log n'],
      answerIndex: 0,
      explanation:
        'Each ratio of a left function to a right one tends to 0: log n/(n log n) = 1/n, n log n/n² = log n/n, and n²/2ⁿ all vanish.',
    },
    {
      prompt: 'n¹⁰ is larger than 2ⁿ at n = 30. What happens as n → ∞?',
      choices: [
        'n¹⁰ stays ahead forever',
        'They grow at the same rate',
        'n¹⁰/2ⁿ approaches 1',
        '2ⁿ overtakes for good and n¹⁰/2ⁿ → 0',
      ],
      answerIndex: 3,
      explanation: 'Exponentials outgrow every polynomial. 2ⁿ passes n¹⁰ at n = 59 and stays ahead, so the ratio tends to 0.',
    },
    {
      prompt: 'Why does Big-O ignore the 3 and the 5n in 3n² + 5n?',
      choices: [
        'Constants are always small in practice',
        'They change a finite limit like 3, never whether the limit is 0, finite or infinite',
        'Lower-order terms are rounded away by the computer',
        'Big-O only applies to single terms',
      ],
      answerIndex: 1,
      explanation:
        '(3n² + 5n)/n² → 3: a finite, nonzero limit, so 3n² + 5n = Θ(n²). Constants and lower-order terms can move that 3 but cannot make it 0 or ∞.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Race to infinity',
    title: 'The ratio n³ ÷ 2ⁿ decides the race',
    tone: 'blue',
    body: [
      'The blue curve is the ratio [[orange|n³]] ÷ [[purple|2ⁿ]]. Above the dashed line the polynomial leads; below it the exponential leads.',
      'Early on n³ is ahead, but from n = 4 every step multiplies the ratio by less than 1. It sinks below 1 near n = 10 and heads to **0**.',
    ],
    scene: ratioPlot('n³ ÷ 2ⁿ as n grows', [
      race(2, 'n = 2: n³ = 8 and 2ⁿ = 4. The ratio is 2, so n³ looks like the faster grower.'),
      race(4, 'n = 4: 64 vs 16, ratio 4. The polynomial’s lead is near its widest.'),
      race(8, 'n = 8: 512 vs 256. The ratio is back to 2: each step now shrinks it.'),
      race(10, 'n = 10: 1000 vs 1024. The ratio dips below 1, so 2ⁿ takes the lead.'),
      race(15, 'n = 15: 3375 vs 32768. The exponential is now almost ten times bigger.'),
      {
        ...race(20, 'n = 20: the ratio is 0.0076 and keeps roughly halving per step.'),
        say: { text: 'n³ ÷ 2ⁿ → 0, so n³ grows slower than 2ⁿ', tone: 'purple' },
      },
    ]),
  },
  doodles: {
    title: 'Which cost wins when n gets big?',
    kicker: 'Two programs, one race to infinity, and the ratio that decides it',
    steps: [
      {
        id: 'story',
        label: 'The algorithm race',
        title: 'Two programs, one growing input',
        tone: 'teal',
        body: [
          'Program A takes **100n** steps on an input of size n. Program B takes **n²**. On a 10-item test, B finishes in 100 steps while A needs 1,000.',
          'Ship B? First ask what happens when n is a million. A [[purple|growth rate]] is about the long run, not one test.',
        ],
        note: 'Big inputs are where slow algorithms hurt, so the long run is the run that matters.',
        scene: {
          kind: 'story',
          headline: 'Same job, two step counts',
          props: [
            { icon: 'robot', label: 'Program A', sub: '100n steps', tone: 'blue' },
            { icon: 'stairs', label: 'Input size n', sub: 'grows forever', tone: 'teal' },
            { icon: 'robot', label: 'Program B', sub: 'n² steps', tone: 'orange' },
          ],
          arrows: [
            { from: 1, to: 0, label: 'feeds', tone: 'faint' },
            { from: 1, to: 2, label: 'feeds', tone: 'faint' },
          ],
          footer: 'One test at n = 10 cannot settle a race to ∞.',
        },
      },
      {
        id: 'two-ways',
        label: 'Test or take a limit',
        title: 'Spot checks vs the ratio limit',
        tone: 'pink',
        body: [
          'Spot checks at n = 10 and n = 50 both say B is faster. That only describes small inputs.',
          'The [[green|ratio limit]] looks at the long run: n² ÷ 100n = n/100, which grows without bound. B is the slower program for every n > 100.',
        ],
        scene: {
          kind: 'cards',
          headline: 'How should we compare A and B?',
          cards: [
            {
              title: 'Spot check',
              lines: ['n = 10: B is faster', 'n = 50: B is faster', 'so B always wins?'],
              value: 'misleading',
              tone: 'red',
              icon: 'magnifier',
            },
            {
              title: 'Ratio limit',
              lines: ['n² ÷ 100n = n/100', 'n/100 → ∞ as n → ∞', 'B is slower past 100'],
              value: 'decides',
              tone: 'green',
              icon: 'scale',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'crossing',
        label: 'Watch them cross',
        title: 'A and B cross at n = 100',
        tone: 'blue',
        body: [
          'Plot both step counts. The straight line is A, the parabola is B.',
          'B starts lower, ties at n = 100 and then [[red|pulls away]]: at n = 200 it takes twice as many steps as A.',
        ],
        scene: {
          kind: 'plot',
          headline: '100n vs n² steps',
          x: { min: 0, max: 200, label: 'n' },
          y: { min: 0, max: 40000, label: 'steps' },
          curves: [
            { points: linear, tone: 'blue', label: 'A: 100n' },
            { points: square, tone: 'orange', label: 'B: n²' },
          ],
          frames: [
            crossing(50, 'n = 50: B takes 2,500 steps, A takes 5,000. B looks better.'),
            crossing(100, 'n = 100: a tie at 10,000 steps each.'),
            {
              ...crossing(200, 'n = 200: B needs 40,000 steps, double A’s 20,000.'),
              say: { text: 'B ÷ A = n/100 → ∞: B grows faster', tone: 'red' },
            },
          ],
        },
      },
      {
        id: 'dominant-term',
        label: 'Keep the top power',
        title: 'Only the leading term survives',
        tone: 'purple',
        body: [
          'Divide by n²: (3n² + 5n) ÷ n² = 3 + 5/n. As n grows, the 5/n part fades and the ratio settles at **3**.',
          'A finite, nonzero limit means the [[green|same growth class]]: 3n² + 5n is Θ(n²). The 3 and the 5n never change the class.',
        ],
        scene: {
          kind: 'plot',
          headline: '(3n² + 5n) ÷ n² = 3 + 5/n',
          x: { min: 0, max: 50, label: 'n' },
          y: { min: 0, max: 9, label: 'ratio' },
          curves: [{ points: dominantCurve, tone: 'blue', label: '3 + 5/n' }],
          frames: [
            settle(1, 'n = 1: the ratio is 8, mostly from the 5n term.'),
            settle(5, 'n = 5: 5/n is down to 1, ratio 4.'),
            {
              ...settle(50, 'n = 50: 5/n is 0.1. The ratio hugs 3.'),
              say: { text: 'limit 3: same class as n²', tone: 'green' },
            },
          ],
        },
      },
      {
        id: 'log-loses',
        label: 'Why log n loses',
        title: 'log₂ n ÷ n shrinks to 0',
        tone: 'orange',
        body: [
          'Put n = 2ᵐ. Then log₂ n = m, so log₂ n ÷ n becomes m ÷ 2ᵐ.',
          'Squaring n only [[orange|doubles]] its logarithm, so the ratio collapses toward 0. That is why binary search, at log₂ n steps, crushes a linear scan.',
        ],
        scene: {
          kind: 'growth',
          headline: 'log₂ n ÷ n as n squares',
          rows: [
            { left: 'n = 4', right: '2 ÷ 4 = 0.5' },
            { left: 'n = 16', right: '4 ÷ 16 = 0.25' },
            { left: 'n = 256', right: '8 ÷ 256 ≈ 0.031' },
            { left: 'n = 2¹⁶', right: '16 ÷ 65536 ≈ 0.00024' },
          ],
          footer: 'The top doubles while the bottom squares.',
        },
      },
      {
        id: 'ladder',
        label: 'The growth ladder',
        title: 'Each rung loses to the next',
        tone: 'green',
        body: [
          'Order the common running times from slowest to fastest. Each one divided by any function listed after it tends to **0**, whatever the constants.',
          'So a better [[green|growth class]] always wins for large enough n, even against a much smaller constant factor.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Slowest to fastest',
          icon: 'stairs',
          rows: [
            { left: 'log n', right: 'binary search' },
            { left: 'n log n', right: 'merge sort' },
            { left: 'n²', right: 'compare all pairs' },
            { left: '2ⁿ', right: 'try all subsets' },
            { left: 'n!', right: 'try all orderings' },
          ],
          footer: 'Slower ÷ faster → 0 as n → ∞.',
        },
      },
      {
        id: 'code',
        label: 'Doodles → code',
        title: 'From doodles to Python',
        tone: 'blue',
        body: [
          'ratios() is the limit test in miniature: f(n) ÷ g(n) at n = 10, 100 and 1000. The last two lines find where 2ⁿ passes n¹⁰ for good.',
        ],
        note: 'Python’s integers never overflow, so 2ⁿ stays exact even at n = 999 and every comparison is honest.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'def ratios(f, g)',
              note: 'f(n) ÷ g(n) at three sizes',
              tone: 'purple',
              role: 'setup',
              why: 'The trend of the ratio as n grows tells which function wins the long run.',
            },
            {
              match: '"(3n^2 + 5n) / n^2',
              note: 'settles at 3: same class',
              tone: 'green',
              role: 'result',
              why: '3.5, 3.05, 3.005: the 5/n part fades and only the [[green|leading 3]] is left.',
            },
            {
              match: '"log2(n) / n',
              note: 'falls to 0: log n is slower',
              tone: 'orange',
              role: 'result',
              why: '0.33, 0.066, 0.010: the logarithm loses to n.',
            },
            {
              match: '"n^3 / 2^n',
              note: 'collapses to 0: 2ⁿ wins',
              tone: 'purple',
              role: 'result',
              why: 'By n = 1000 the ratio is about 10⁻²⁹²: the exponential is in another league.',
            },
            {
              match: 'last = max(',
              note: 'last n where n¹⁰ still leads',
              tone: 'red',
              role: 'compare',
              why: 'Scan every n below 1000 and keep the largest one where n¹⁰ ≥ 2ⁿ: that is 58.',
            },
            {
              match: 'print(f"n^10',
              note: 'from n = 59 on, 2ⁿ stays ahead',
              tone: 'green',
              role: 'result',
              why: 'Past 59 the gap only widens, which the [[purple|limit n¹⁰/2ⁿ → 0]] guarantees.',
            },
          ],
          cost: { time: 'nine ratios and one scan of n < 1000 → O(1)', space: 'one row of ratios → O(1)' },
        },
      },
    ],
  },
  game: 'merge-sort',
  similar: ['ext-math-limits-intuition', 'ext-math-series-convergence'],
};
