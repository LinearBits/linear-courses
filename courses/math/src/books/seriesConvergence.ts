import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, num, r3, sample, type Point } from './helpers.js';

export const lab = practice({
  code: `import math

geometric = harmonic = 0.0
for k in range(1, 10_001):
    geometric += 0.5**k                    # 1/2 + 1/4 + 1/8 + ...
    harmonic += 1 / k                      # 1 + 1/2 + 1/3 + ...
    if k in (10, 100, 1000, 10_000):
        print(f"n = {k:>5}: geometric {geometric:.6f}   harmonic {harmonic:.4f}   ln n {math.log(k):.4f}")

def term(k):
    return k / 2**k                        # 1/2 + 2/4 + 3/8 + 4/16 + ...

print("ratio test on k/2^k:", "  ".join(f"{term(k + 1) / term(k):.4f}" for k in (1, 10, 100, 1000)))

n = 2**20
copies = sum(2**k for k in range(20))      # doubling from 1 slot up to n slots
print(f"doubling to {n} slots copies {copies} elements, {copies / n:.6f} per slot")
`,
  caption: 'Geometric partial sums settle at 1 while harmonic sums climb with ln n',
  expectedStdout:
    'n =    10: geometric 0.999023   harmonic 2.9290   ln n 2.3026\n' +
    'n =   100: geometric 1.000000   harmonic 5.1874   ln n 4.6052\n' +
    'n =  1000: geometric 1.000000   harmonic 7.4855   ln n 6.9078\n' +
    'n = 10000: geometric 1.000000   harmonic 9.7876   ln n 9.2103\n' +
    'ratio test on k/2^k: 1.0000  0.5500  0.5050  0.5005\n' +
    'doubling to 1048576 slots copies 1048575 elements, 0.999999 per slot\n',
  challenge:
    'Change the geometric ratio from 0.5 to 0.9 and predict its limit 0.9/(1 − 0.9) = 9 before you run it.',
});

/** Partial sums S_1 … S_n of a term function, as plot points (n, S_n). */
function partialSums(term: (k: number) => number, n: number): Point[] {
  const points: Point[] = [];
  let sum = 0;
  for (let k = 1; k <= n; k++) {
    sum += term(k);
    points.push([k, r3(sum)]);
  }
  return points;
}

const geometric = partialSums((k) => 0.5 ** k, 20);
const harmonic = partialSums((k) => 1 / k, 20);
const logCurve = sample((x) => Math.log(x) + 0.5772, 1, 20, 76);
const exact = (term: (k: number) => number, n: number) =>
  Array.from({ length: n }, (_, i) => term(i + 1)).reduce((sum, value) => sum + value, 0);

/** Both partial sums at n: dots on their polylines, unrounded values on the board. */
function sums(n: number, hint: string): DoodlePlotFrame {
  return {
    hint,
    points: [
      { x: n, y: geometric[n - 1]![1], tone: 'blue' },
      { x: n, y: harmonic[n - 1]![1], tone: 'orange' },
    ],
    board: [
      { label: 'n', value: String(n) },
      { label: 'geometric', value: num(exact((k) => 0.5 ** k, n), 4), tone: 'blue' },
      { label: 'harmonic', value: num(exact((k) => 1 / k, n), 4), tone: 'orange' },
    ],
  };
}

const sumsPlot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { min: 0, max: 20, label: 'n' },
  y: { min: 0, max: 4, label: 'Sₙ' },
  curves: [
    { points: geometric, tone: 'blue', label: 'Σ 1/2ᵏ' },
    { points: harmonic, tone: 'orange', label: 'Σ 1/k' },
    { points: logCurve, tone: 'teal', label: 'ln n + 0.577', dashed: true },
  ],
  frames,
});

const ratioTerms = [1, 2, 3, 4, 5, 6].map((k) => r3(k / 2 ** k));

export const book: PackLessonBook = {
  definition: {
    keyword: 'Series',
    examples: ['1/2 + 1/4 + 1/8 + … = 1', '1 + 1/2 + 1/3 + … diverges', 'Σ k/2ᵏ: ratio → 1/2, converges'],
  },
  comic: {
    title: 'Do tiny terms mean a finite sum?',
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: 'round(sum(1 / k for k in range(1, 1001)), 2)',
        output: '7.49',
        bubble: 'The terms are already down to 0.001, so the harmonic series must be about 7.49!',
      },
      {
        speaker: 'b',
        mood: 'happy',
        code: 'round(sum(1 / k for k in range(1, 10**6 + 1)), 2)',
        output: '14.39',
        bubble: 'A million terms in, it is 14.39 and still climbing like ln n. It never settles.',
      },
    ],
  },
  quiz: [
    {
      prompt: 'What is 1 + 1/3 + 1/9 + 1/27 + …?',
      choices: ['3/2', '3', '4/3', 'It diverges'],
      answerIndex: 0,
      explanation: 'A geometric series with a = 1 and r = 1/3: the sum is a/(1 − r) = 1/(2/3) = 3/2.',
    },
    {
      prompt: 'The terms of a series tend to 0. What can you conclude?',
      choices: ['It converges', 'It converges to 0', 'Nothing yet: it may converge or diverge', 'It diverges'],
      answerIndex: 2,
      explanation:
        'Terms tending to 0 is necessary for convergence, not sufficient: 1/k → 0 but Σ 1/k diverges, while 1/k² → 0 and Σ 1/k² converges.',
    },
    {
      prompt: 'The ratio test gives L = 1 for Σ 1/k². What does that mean?',
      choices: [
        'The series diverges',
        'The test is inconclusive, so another test is needed',
        'The series converges to 1',
        'The series converges because L ≤ 1',
      ],
      answerIndex: 1,
      explanation:
        'L = 1 decides nothing: Σ 1/k also has L = 1 and diverges. The integral test with p = 2 > 1 shows Σ 1/k² converges (to π²/6).',
    },
    {
      prompt: 'Why does a doubling dynamic array give O(1) amortized appends?',
      choices: [
        'Each element is copied at most once',
        'Copying memory is free on modern hardware',
        'Doubling means no element is ever copied',
        'The copy counts 1 + 2 + 4 + … sum to fewer than the number of items',
      ],
      answerIndex: 3,
      explanation:
        'Growing to n = 2ᵏ slots copies 1 + 2 + … + 2ᵏ⁻¹ = 2ᵏ − 1 < n elements in total. Early elements are copied many times, but the geometric sum still stays below n.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Settle or run away',
    title: 'One partial sum settles, the other climbs',
    tone: 'blue',
    body: [
      'Plot the partial sums Sₙ of [[blue|1/2 + 1/4 + 1/8 + …]] and of [[orange|1 + 1/2 + 1/3 + …]] as n grows.',
      'The geometric sums flatten against **1**. The harmonic sums keep climbing, hugging the dashed curve ln n + 0.577.',
    ],
    scene: sumsPlot('Partial sums Sₙ for n = 1 to 20', [
      sums(1, 'n = 1: the first terms alone, 1/2 and 1.'),
      sums(2, 'n = 2: 0.75 and 1.5. Both sums grow.'),
      sums(4, 'n = 4: 0.9375 and 2.083. The geometric sum is closing in on 1.'),
      sums(8, 'n = 8: 0.9961 and 2.718. The harmonic sum still climbs steadily.'),
      sums(16, 'n = 16: the geometric sum is 1 to four decimals; the harmonic is 3.381.'),
      {
        ...sums(20, 'n = 20: H₂₀ = 3.598, close to ln 20 + 0.577 = 3.573. It never levels off.'),
        segments: [{ from: [0, 1], to: [20, 1], tone: 'green', dashed: true, label: 'limit 1' }],
        say: { text: 'geometric settles at 1; harmonic runs away', tone: 'orange' },
      },
    ]),
  },
  doodles: {
    title: 'When infinite sums stop growing',
    kicker: 'Halving steps, the harmonic staircase, and a ratio that settles the question',
    steps: [
      {
        id: 'story',
        label: 'Halfway, forever',
        title: 'Walk half the remaining way, forever',
        tone: 'teal',
        body: [
          'Walk half the way to a wall, then half of what is left, then half again. You take **infinitely many** steps: 1/2, 1/4, 1/8, …',
          'Yet you never pass the wall: the distances add up to exactly [[green|1]]. An infinite sum can be a finite number.',
        ],
        scene: {
          kind: 'story',
          headline: 'Infinitely many steps toward a wall',
          props: [
            { icon: 'person', label: 'Walker', sub: 'step k: 1/2ᵏ', tone: 'blue' },
            { icon: 'stairs', label: 'Steps', sub: '1/2 + 1/4 + 1/8 …', tone: 'purple' },
            { icon: 'house', label: 'Wall', sub: 'total distance 1', tone: 'green' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'takes', tone: 'faint' },
            { from: 1, to: 2, label: 'add up to', tone: 'faint', dashed: true },
          ],
          footer: 'Infinitely many steps, finite total.',
        },
      },
      {
        id: 'two-ways',
        label: 'Terms or totals',
        title: 'Watch the terms or the totals?',
        tone: 'pink',
        body: [
          'The terms 1/k shrink to 0, so it is tempting to call the harmonic series finite.',
          'Convergence is about the [[green|partial sums]] Sₙ = a₁ + … + aₙ. If they settle, the series converges; the terms alone cannot tell you.',
        ],
        scene: {
          kind: 'cards',
          headline: 'What decides convergence?',
          cards: [
            {
              title: 'Terms shrink',
              lines: ['1/k → 0', 'so the sum is finite?', 'not for 1/k'],
              value: 'wrong test',
              tone: 'red',
              icon: 'magnifier',
            },
            {
              title: 'Partial sums',
              lines: ['Sₙ = a₁ + … + aₙ', 'does Sₙ settle?', 'that is the definition'],
              value: 'decides',
              tone: 'green',
              icon: 'scale',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'partial-sums',
        label: 'Plot the totals',
        title: 'Geometric settles, harmonic climbs',
        tone: 'blue',
        body: [
          'The geometric partial sums are 1 − 1/2ⁿ: the gap to 1 halves each step.',
          'The harmonic partial sums Hₙ follow [[teal|ln n + 0.577]]: they grow slowly but never stop.',
        ],
        scene: sumsPlot('Partial sums of Σ 1/2ᵏ and Σ 1/k', [
          sums(2, 'n = 2: 0.75 and 1.5.'),
          sums(8, 'n = 8: 0.996 and 2.718.'),
          {
            ...sums(20, 'n = 20: about 1 and 3.598, still rising.'),
            say: { text: 'Hₙ ≈ ln n + 0.577 → ∞', tone: 'orange' },
          },
        ]),
      },
      {
        id: 'harmonic-blocks',
        label: 'Blocks of one half',
        title: 'Why the harmonic sum never stops',
        tone: 'orange',
        body: [
          'Group the terms in blocks that end at powers of two. Every term in a block is at least the block’s last term.',
          'So every block adds [[orange|more than 1/2]], and there are infinitely many blocks: the sum passes every bound.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Each block adds more than 1/2',
          rows: [
            { left: '1/3 + 1/4', right: '> 2 × 1/4 = 1/2' },
            { left: '1/5 … 1/8', right: '> 4 × 1/8 = 1/2' },
            { left: '1/9 … 1/16', right: '> 8 × 1/16 = 1/2' },
            { left: '1/17 … 1/32', right: '> 16 × 1/32 = 1/2' },
          ],
          footer: 'Endless blocks, each over 1/2: no finite total.',
        },
      },
      {
        id: 'ratio-test',
        label: 'The ratio test',
        title: 'Does each term shrink by enough?',
        tone: 'purple',
        body: [
          'For Σ k/2ᵏ, divide each term by the one before: (k + 1)/(2k). The ratios run 1, 0.75, 0.667, 0.625, 0.6 and approach **1/2**.',
          'L = 1/2 < 1, so the tail behaves like a geometric series with ratio near 1/2: the series [[green|converges]] (to 2).',
        ],
        note: 'L > 1 means divergence; L = 1 is inconclusive, as for both Σ 1/k and Σ 1/k².',
        scene: {
          kind: 'array',
          headline: 'Terms of k/2ᵏ for k = 1 to 6',
          rows: [
            { label: 'k', values: [1, 2, 3, 4, 5, 6], showIndex: false },
            { label: 'k/2ᵏ', values: ratioTerms, showIndex: false },
          ],
          frames: [
            {
              hint: 'The terms start at 0.5, repeat 0.5, then fall: 0.375, 0.25, 0.156, 0.094.',
              marks: [{ row: 1, from: 0, to: 5, tone: 'blue', style: 'ring' }],
            },
            {
              hint: 'Each term divided by the one before: 1, 0.75, 0.667, 0.625, 0.6.',
              hops: [
                { row: 1, from: 1, to: 2, tone: 'purple', label: '× 0.75' },
                { row: 1, from: 3, to: 4, tone: 'purple', label: '× 0.625' },
              ],
              board: [{ label: 'ratio', value: '(k + 1)/(2k)', tone: 'purple' }],
            },
            {
              hint: 'The ratios approach 1/2 < 1, so the series converges.',
              marks: [{ row: 1, from: 3, to: 5, tone: 'green', style: 'fill' }],
              board: [
                { label: 'L', value: '1/2', tone: 'purple' },
                { label: 'verdict', value: 'converges', tone: 'green' },
              ],
              say: { text: 'L < 1: converges', tone: 'green' },
            },
          ],
        },
      },
      {
        id: 'doubling',
        label: 'Doubling an array',
        title: 'Doubling an array: a geometric bill',
        tone: 'green',
        body: [
          'A dynamic array that doubles when full copies 1, then 2, then 4 elements, and so on.',
          'To reach n = 2ᵏ slots it copies 1 + 2 + … + 2ᵏ⁻¹ = 2ᵏ − 1 elements: [[green|fewer than n]] in total, so each append is O(1) amortized.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Copies made while the array doubles',
          icon: 'box',
          rows: [
            { left: 'grow to 2', right: 'copy 1' },
            { left: 'grow to 4', right: 'copy 2' },
            { left: 'grow to 8', right: 'copy 4' },
            { left: 'grow to 2ᵏ', right: 'copy 2ᵏ⁻¹' },
            { left: 'total', right: '2ᵏ − 1 < n' },
          ],
          footer: 'A geometric sum: under one copy per slot.',
        },
      },
      {
        id: 'code',
        label: 'Doodles → code',
        title: 'From doodles to Python',
        tone: 'blue',
        body: [
          'One loop builds both partial sums and prints them beside ln n. Then the ratio test runs on k/2ᵏ, and the last lines total the copies a doubling array makes.',
        ],
        note: 'From n = 100 on, the geometric sum prints 1.000000: its gap to 1 is below the printed digits.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'geometric = harmonic = 0.0',
              note: 'two running partial sums',
              tone: 'purple',
              role: 'setup',
              why: 'Sₙ is built one term at a time, like the dots in the partial-sum plot.',
            },
            {
              match: 'geometric += 0.5**k',
              note: 'add the next halving step',
              tone: 'blue',
              role: 'update',
              why: 'The walker’s steps: the sum is 1 − 1/2ⁿ, settling at [[blue|1]].',
            },
            {
              match: 'harmonic += 1 / k',
              note: 'add 1/k',
              tone: 'orange',
              role: 'update',
              why: 'Tiny terms, yet the total tracks [[orange|ln n + 0.577]] upward forever.',
            },
            {
              match: 'if k in (10, 100, 1000, 10_000)',
              note: 'report at four checkpoints',
              tone: 'teal',
              role: 'branch',
              why: 'Printing every n would be noise; four sizes show the trend.',
            },
            {
              match: 'return k / 2**k',
              note: 'the term k/2ᵏ',
              tone: 'purple',
              role: 'setup',
              why: 'The series from the ratio-test doodle: 1/2 + 2/4 + 3/8 + ….',
            },
            {
              match: 'print("ratio test',
              note: 'ratios → 1/2 < 1: converges',
              tone: 'green',
              role: 'result',
              why: 'term(k + 1) ÷ term(k) = (k + 1)/(2k), which tends to [[green|1/2]].',
            },
            {
              match: 'copies = sum(',
              note: 'copies 1 + 2 + … + 2¹⁹',
              tone: 'green',
              role: 'update',
              why: 'Each resize copies the whole old array: a geometric sum.',
            },
            {
              match: 'print(f"doubling',
              note: 'under one copy per slot',
              tone: 'green',
              role: 'result',
              why: '2²⁰ − 1 copies for 2²⁰ slots: O(1) amortized work per append.',
            },
          ],
          cost: { time: 'one pass over 10,000 terms → O(n)', space: 'two running sums → O(1)' },
        },
      },
    ],
  },
  game: 'running-scan',
  similar: ['ext-math-limits-growth-rates', 'ext-math-integrals-improper'],
};
