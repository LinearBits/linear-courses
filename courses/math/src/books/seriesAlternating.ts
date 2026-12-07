import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, num, r3, sample, type Point } from './helpers.js';

export const lab = practice({
  code: `import math

target = math.log(2)
for n in (1, 2, 5, 10, 50):
    partial = sum(((-1) ** (k - 1)) / k for k in range(1, n + 1))
    err = abs(target - partial)
    next_term = 1 / (n + 1)
    print(f"n = {n:>2}: S_n = {partial:.6f}   |ln 2 - S_n| = {err:.6f} <= b_{n+1} = {next_term:.6f}")

k = 0
while 1 / math.factorial(2 * (k + 1)) >= 1e-8:
    k += 1
approx = sum(((-1) ** j) / math.factorial(2 * j) for j in range(k + 1))
bound = 1 / math.factorial(2 * (k + 1))
print(f"cos(1) with {k + 1} terms: {approx:.10f}, error {abs(math.cos(1) - approx):.2e} <= {bound:.2e}")
`,
  caption: 'Every alternating partial sum traps the true value within the magnitude of the next omitted term',
  expectedStdout:
    'n =  1: S_n = 1.000000   |ln 2 - S_n| = 0.306853 <= b_2 = 0.500000\n' +
    'n =  2: S_n = 0.500000   |ln 2 - S_n| = 0.193147 <= b_3 = 0.333333\n' +
    'n =  5: S_n = 0.783333   |ln 2 - S_n| = 0.090186 <= b_6 = 0.166667\n' +
    'n = 10: S_n = 0.645635   |ln 2 - S_n| = 0.047512 <= b_11 = 0.090909\n' +
    'n = 50: S_n = 0.683247   |ln 2 - S_n| = 0.009900 <= b_51 = 0.019608\n' +
    'cos(1) with 6 terms: 0.5403023038, error 2.08e-09 <= 2.09e-09\n',
  challenge:
    'Switch the first series to (-1)**(k - 1) / k**2 (whose sum is pi**2 / 12) and check how much faster |S - S_n| shrinks.',
});

const partialPoints: Point[] = [];
let running = 0;
for (let n = 1; n <= 8; n++) {
  running += (-1) ** (n - 1) / n;
  partialPoints.push([n, r3(running)]);
}
const targetLine = sample(() => Math.LN2, 0.5, 8.5, 40);

function hopFrame(n: number, hint: string): DoodlePlotFrame {
  const sn = partialPoints[n - 1]![1];
  const nextB = 1 / (n + 1);
  const err = Math.abs(Math.LN2 - sn);
  const lo = r3(Math.min(sn, sn + (-1) ** n * nextB));
  const hi = r3(Math.max(sn, sn + (-1) ** n * nextB));
  return {
    hint,
    points: partialPoints.slice(0, n).map(([k, y], idx) => ({
      x: k,
      y,
      tone: idx + 1 === n ? 'orange' : 'blue',
      ...(idx + 1 === n ? { label: `S${k}` } : {}),
    })),
    segments: [{ from: [n, lo], to: [n, hi], tone: 'purple', dashed: true, label: 'next hop' }],
    board: [
      { label: `S_${n}`, value: num(sn, 4), tone: 'orange' },
      { label: '|ln 2 − Sₙ|', value: num(err, 4), tone: 'red' },
      { label: `b_${n + 1}`, value: num(nextB, 4), tone: 'purple' },
    ],
  };
}

const hopPlot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { min: 0.5, max: 8.5, label: 'n' },
  y: { min: 0.4, max: 1.1, label: 'Sₙ' },
  curves: [
    { points: targetLine, tone: 'green', dashed: true, label: 'ln 2 ≈ 0.693' },
    { points: partialPoints, tone: 'blue', label: 'partial Sₙ' },
  ],
  frames,
});

export const book: PackLessonBook = {
  definition: {
    keyword: 'Alternating series',
    examples: ['1 − 1/2 + 1/3 − 1/4 + … = ln 2', '|S − Sₙ| ≤ bₙ₊₁ (Leibniz bound)', 'bₖ₊₁ ≤ bₖ and bₖ → 0'],
  },
  comic: {
    title: 'Do alternating signs guarantee convergence?',
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: '[round(sum((-1)**(k-1)*k/(k+1) for k in range(1, n+1)), 3) for n in (10, 11)]',
        output: '[-0.31, 0.607]',
        bubble: 'My terms flip + and − every step, so the partial sums must settle down!',
      },
      {
        speaker: 'b',
        mood: 'worried',
        code: '100 / 101',
        output: '0.9900990099009901',
        bubble: 'bₖ = k/(k+1) approaches 1, not 0! Each flip jumps by nearly 1 forever.',
      },
    ],
  },
  quiz: [
    {
      prompt: 'Which two conditions on bₖ > 0 prove that Σ (−1)^(k−1) bₖ converges by the Alternating Series Test?',
      choices: [
        'bₖ < 1 and Σ bₖ converges',
        'bₖ₊₁ ≤ bₖ (decreasing) and lim(k → ∞) bₖ = 0',
        'lim(k → ∞) bₖ₊₁ / bₖ < 1',
        'bₖ is a rational function of k',
      ],
      answerIndex: 1,
      explanation:
        'Monotone shrinking magnitudes that tend to 0 force odd and even partial sums to bracket one shared limit.',
    },
    {
      prompt: 'For S = 1 − 1/2² + 1/3² − 1/4² + …, what does the Leibniz bound guarantee for |S − S₃|?',
      choices: ['At most 1/9', 'At most 1/16', 'At most 1/25', 'Exactly 1/16'],
      answerIndex: 1,
      explanation:
        'After n = 3 terms, the first omitted magnitude is b₄ = 1/4² = 1/16, so |S − S₃| ≤ 1/16.',
    },
    {
      prompt: 'How do we classify 1 − 1/2 + 1/3 − 1/4 + …?',
      choices: [
        'Divergent, because the harmonic series diverges',
        'Absolutely convergent, because its limit ln 2 is finite',
        'Conditionally convergent: it converges, while Σ |aₖ| = Σ 1/k diverges',
        'Geometric with ratio r = −1/2',
      ],
      answerIndex: 2,
      explanation:
        'Sign cancellation rescues convergence to ln 2, whereas taking absolute values recovers the divergent harmonic series.',
    },
    {
      prompt: 'Why is the Leibniz error bound often easier to apply than the Lagrange Taylor bound?',
      choices: [
        'It needs only the first omitted term bₙ₊₁, without bounding f⁽ⁿ⁺¹⁾(c) on an interval',
        'It applies even when terms do not alternate in sign',
        'It always gives zero error after four terms',
        'It works when lim bₖ ≠ 0',
      ],
      answerIndex: 0,
      explanation:
        'When a Taylor evaluation alternates with decreasing magnitudes tending to 0 (like cos(1) or sin(1)), the next term alone bounds the entire infinite tail.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Bracket the sum',
    title: 'Partial sums hop across ln 2',
    tone: 'orange',
    body: [
      'Each term of **1 − 1/2 + 1/3 − 1/4 + …** reverses direction and steps shorter than the previous jump, so it never overshoots its prior turn.',
      'True sum [[green|ln 2 ≈ 0.6931]] stays trapped inside every purple next-step bar, proving **|S − Sₙ| ≤ bₙ₊₁**.',
    ],
    scene: hopPlot('Alternating harmonic partial sums Sₙ vs ln 2', [
      hopFrame(1, 'S₁ = 1.000: above ln 2. Next step subtracts b₂ = 0.5 down to 0.500.'),
      hopFrame(2, 'S₂ = 0.500: below ln 2. Next step adds b₃ = 0.333 up to 0.833.'),
      hopFrame(3, 'S₃ = 0.8333: above ln 2 again, error 0.140 ≤ b₄ = 0.250.'),
      hopFrame(5, 'S₅ = 0.7833: bracket tightens; error 0.090 ≤ b₆ = 0.1667.'),
      {
        ...hopFrame(8, 'S₈ = 0.6345: odd sums step down, even sums step up, pinching ln 2.'),
        say: { text: 'true sum S always sits between Sₙ and Sₙ₊₁', tone: 'green' },
      },
    ]),
  },
  doodles: {
    title: 'Zigzagging sums with built-in error bars',
    kicker: 'Shrinking sign flips trap the limit between consecutive partial sums',
    steps: [
      {
        id: 'story',
        label: 'Pacing inward',
        title: 'Forward 1, back 1/2, forward 1/3…',
        tone: 'teal',
        body: [
          'Walk 1 meter forward, 1/2 meter back, 1/3 forward, 1/4 back. Because every turn reverses direction and **steps shorter than the last**, you never pass your previous turnaround point.',
          'Your odd steps form a descending ceiling and your even steps form a rising floor—trapping one exact destination [[green|S = ln 2]].',
        ],
        scene: {
          kind: 'story',
          headline: 'Shrinking reversals build a shrinking cage',
          props: [
            { icon: 'stairs', label: 'Even S₂, S₄…', sub: 'climb from below', tone: 'blue' },
            { icon: 'flag', label: 'True sum S', sub: 'trapped inside', tone: 'green' },
            { icon: 'stairs', label: 'Odd S₁, S₃…', sub: 'drop from above', tone: 'orange' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'floor ↑', tone: 'blue' },
            { from: 2, to: 1, label: 'ceiling ↓', tone: 'orange' },
          ],
          footer: 'Gap between floor and ceiling = next term bₙ₊₁.',
        },
      },
      {
        id: 'two-ways',
        label: 'Flip or pile up',
        title: 'Why flipping signs saves 1/k',
        tone: 'pink',
        body: [
          'All-positive **1 + 1/2 + 1/3 + …** piles every term in the same direction and diverges to ∞.',
          'Flipping signs in **1 − 1/2 + 1/3 − 1/4 + …** pairs adjacent terms into positive differences 1/(2k(2k−1)) ~ 1/k², converging to **ln 2**.',
        ],
        scene: {
          kind: 'cards',
          headline: 'Same magnitudes 1/k, opposite fates',
          cards: [
            {
              title: 'Positive Σ 1/k',
              lines: ['1 + 1/2 + 1/3 + …', 'partial sums ~ ln n', 'diverges to ∞'],
              value: 'unbounded',
              tone: 'red',
              icon: 'mountain',
            },
            {
              title: 'Signed Σ ±1/k',
              lines: ['1 − 1/2 + 1/3 − …', 'bₖ ↓ 0 traps limit', 'converges to ln 2'],
              value: 'conditional',
              tone: 'green',
              icon: 'scale',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'zigzag',
        label: 'Next-term bound',
        title: 'Read the error straight from bₙ₊₁',
        tone: 'orange',
        body: [
          'Because S lies strictly between Sₙ and Sₙ₊₁, the distance |S − Sₙ| cannot exceed the step |Sₙ₊₁ − Sₙ| = **bₙ₊₁**.',
          'No high derivatives needed: the very first term you threw away is your [[purple|guaranteed error bar]].',
        ],
        scene: hopPlot('Each purple bar bₙ₊₁ covers |ln 2 − Sₙ|', [
          hopFrame(2, 'After 2 terms: |ln 2 − 0.5| = 0.193 ≤ b₃ = 0.333.'),
          hopFrame(4, 'After 4 terms: |ln 2 − 0.5833| = 0.110 ≤ b₅ = 0.200.'),
          hopFrame(7, 'After 7 terms: |ln 2 − 0.7595| = 0.066 ≤ b₈ = 0.125.'),
        ]),
      },
      {
        id: 'speed',
        label: '1/k vs 1/(2k)!',
        title: 'Slow 1/n tails vs factorial rockets',
        tone: 'purple',
        body: [
          'The Leibniz bound also reveals **how many terms** an algorithm needs. For ln 2 via 1/k, reaching 10⁻⁸ takes a hundred million terms!',
          'For **cos(1) = 1 − 1/2! + 1/4! − …**, the 7th term is 1/12! ≈ **2.09 × 10⁻⁹**, so 6 terms already beat 10⁻⁸.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Terms needed for |S − Sₙ| < 10⁻⁸',
          icon: 'rocket',
          rows: [
            { left: '±1/k', right: '100,000,000 terms' },
            { left: '±1/k²', right: '10,000 terms' },
            { left: 'cos(1)', right: '6 terms (2.1e−9)' },
          ],
          footer: 'Leibniz gives the exact stopping test in math libraries.',
        },
      },
      {
        id: 'modes',
        label: 'Three outcomes',
        title: 'Absolute, conditional, or divergent',
        tone: 'green',
        body: [
          'Test Σ |aₖ| first: if absolute values converge, the series is rock-solid even if reordered. If only the alternating signs save it, convergence is **conditional**.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Classifying any signed series Σ aₖ',
          rows: [
            { left: 'Σ |aₖ| < ∞', right: 'absolute (±1/k²)' },
            { left: 'only Σ aₖ', right: 'conditional (±1/k)' },
            { left: 'aₖ ↛ 0', right: 'diverges at once' },
          ],
          footer: 'Never reorder a conditionally convergent series!',
        },
      },
      {
        id: 'code',
        label: 'Doodles → code',
        title: 'From doodles to Python',
        tone: 'blue',
        body: [
          'The first loop verifies |ln 2 − Sₙ| ≤ 1/(n + 1) at five cutoffs. The while-loop uses 1/(2(k+1))! < 10⁻⁸ to pick the exact number of Maclaurin terms for cos(1).',
        ],
        note: 'For cos(1), the true error 2.08e−9 is 99.5% of the next term 2.09e−9 because later terms tiny-cancel!',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'partial = sum(((-1) ** (k - 1)) / k',
              note: 'alternating harmonic partial sum Sₙ',
              tone: 'blue',
              role: 'update',
              why: 'k = 1 starts positive (+1), then −1/2, +1/3, … approaching ln 2.',
            },
            {
              match: 'next_term = 1 / (n + 1)',
              note: 'Leibniz remainder bound bₙ₊₁',
              tone: 'purple',
              role: 'setup',
              why: 'Magnitude of the first omitted term bounds |ln 2 − Sₙ|.',
            },
            {
              match: 'while 1 / math.factorial(2 * (k + 1)) >= 1e-8',
              note: 'raise degree until next term < 10⁻⁸',
              tone: 'orange',
              role: 'guard',
              why: 'Stops at k = 5 (6 terms: j = 0..5), where b₆ = 1/12! ≈ 2.09e−9.',
            },
            {
              match: 'approx = sum(((-1) ** j) / math.factorial(2 * j)',
              note: '6-term Maclaurin sum for cos(1)',
              tone: 'green',
              role: 'result',
              why: 'Delivers 0.5403023038 with proven accuracy below 2.09 × 10⁻⁹.',
            },
          ],
          cost: { time: 'short finite sums → O(n)', space: 'generator accumulators → O(1)' },
        },
      },
    ],
  },
  game: 'binary-search',
  similar: ['ext-math-series-convergence', 'ext-math-series-approximation'],
};
