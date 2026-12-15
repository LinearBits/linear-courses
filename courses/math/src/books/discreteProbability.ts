import type { DoodlePlotFrame, DoodlePlotScene, DoodleTone, PackLessonBook } from '@linearbits/sdk/plugin';
import { lab as practice, num, type Point } from './helpers.js';

export const lab = practice({
  code: `from fractions import Fraction
from itertools import permutations, product

rolls = list(product(range(1, 7), repeat=2))       # 36 equally likely outcomes
sevens = [r for r in rolls if sum(r) == 7]
print("P(sum = 7) =", Fraction(len(sevens), len(rolls)))
print("P(at least one 6 in 4 rolls) =", 1 - Fraction(5, 6) ** 4)

mean = Fraction(sum(sum(r) for r in rolls), len(rolls))
print("E[sum of two dice] =", mean, "= 7/2 + 7/2")

sick, caught, false_alarm = Fraction(1, 100), Fraction(99, 100), Fraction(5, 100)
positive = sick * caught + (1 - sick) * false_alarm
print("P(positive) =", positive, " P(sick | positive) =", sick * caught / positive)

shuffles = list(permutations(range(5)))
fixed = sum(sum(s[i] == i for i in range(5)) for s in shuffles)
print("E[fixed points of a shuffle of 5] =", Fraction(fixed, len(shuffles)))
`,
  caption: 'Exact probabilities by counting, a complement, Bayes’ rule, and linearity of expectation',
  expectedStdout:
    'P(sum = 7) = 1/6\n' +
    'P(at least one 6 in 4 rolls) = 671/1296\n' +
    'E[sum of two dice] = 7 = 7/2 + 7/2\n' +
    'P(positive) = 297/5000  P(sick | positive) = 1/6\n' +
    'E[fixed points of a shuffle of 5] = 1\n',
  challenge:
    'Change sick to Fraction(1, 10) and predict P(sick | positive) before you run it: does a common condition make a positive test more or less trustworthy?',
});

/** Ways to roll each sum s = 2…12 with two dice. */
const WAYS = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];
const P = (s: number) => WAYS[s - 2]! / 36;
const pmf: Point[] = WAYS.map((_, i) => [i + 2, Number((P(i + 2)).toFixed(4))]);

const bars = (pick: (s: number) => DoodleTone) =>
  WAYS.map((_, i) => ({ x: i + 2 - 0.4, width: 0.8, height: P(i + 2), tone: pick(i + 2) }));

const dicePlot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { min: 1, max: 13, label: 'sum' },
  y: { min: 0, max: 0.2, label: 'P' },
  curves: [{ points: pmf, tone: 'teal', label: 'P(sum = s)' }],
  frames,
});

export const book: PackLessonBook = {
  definition: {
    keyword: 'Expected value',
    examples: ['P(sum of two dice = 7) = 1/6', 'E[X + Y] = E[X] + E[Y]', 'P(A | B) = P(A ∩ B) / P(B)'],
  },
  comic: {
    title: 'Is a 99% test 99% sure?',
    panels: [
      {
        speaker: 'a',
        mood: 'worried',
        code: 'caught = 0.99',
        output: 'positive!',
        bubble: 'The test catches 99% of cases and I tested positive, so I am 99% likely to be sick!',
      },
      {
        speaker: 'b',
        mood: 'happy',
        code: 'P(sick | positive)',
        output: '1/6',
        bubble: 'Only 1% are sick, and 5% of the healthy 99% also test positive. Most positives are false alarms.',
      },
    ],
  },
  quiz: [
    {
      prompt: 'Two fair dice are rolled. What is P(sum = 7)?',
      choices: ['1/12', '7/36', '1/6', '1/36'],
      answerIndex: 2,
      explanation: 'Six of the 36 equally likely pairs sum to 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). 6/36 = 1/6.',
    },
    {
      prompt: 'A test catches 99% of cases and false-alarms on 5% of healthy people; 1% of people are sick. Roughly how likely is someone who tests positive to be sick?',
      choices: ['99%', '95%', '1%', '17%'],
      answerIndex: 3,
      explanation: 'P(positive) = 0.01 × 0.99 + 0.99 × 0.05 = 0.0594, and the sick share of it is 0.0099 / 0.0594 = 1/6 ≈ 17%.',
    },
    {
      prompt: 'X and Y are two random quantities that may depend on each other. Which statement is always true?',
      choices: ['E[X + Y] = E[X] + E[Y]', 'E[XY] = E[X] · E[Y]', 'Var(X + Y) = Var(X) + Var(Y)', 'E[X] = E[Y]'],
      answerIndex: 0,
      explanation: 'Linearity of expectation needs no independence. The product rule E[XY] = E[X]E[Y] and the sum rule for variances both do.',
    },
    {
      prompt: 'A coin with P(heads) = 0.3 is flipped 20 times. What is the expected number of heads?',
      choices: ['3', '6', '10', '14'],
      answerIndex: 1,
      explanation: 'Each flip adds 0.3 heads on average, and linearity adds 20 of them: E = np = 20 × 0.3 = 6.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Two dice',
    title: 'The distribution of a sum',
    tone: 'teal',
    body: [
      'Bar s is P(sum = s) for two fair dice: the number of (die 1, die 2) pairs that sum to s, out of 36.',
      'Probabilities of [[orange|disjoint]] events add, a complement is 1 minus the event, and the mean is the balance point: **7**.',
    ],
    scene: dicePlot('Sum of two fair dice', [
      {
        hint: '36 equally likely pairs. Sum 7 has the most of them: 6, so P(sum = 7) = 1/6.',
        show: [],
        bars: bars((s) => (s === 7 ? 'orange' : 'blue')),
        board: [
          { label: 'outcomes', value: '36' },
          { label: 'P(sum = 7)', value: '6/36 = 1/6', tone: 'orange' },
        ],
      },
      {
        hint: 'Sums 10, 11 and 12 are disjoint events: P(sum ≥ 10) = (3 + 2 + 1)/36 = 1/6.',
        show: [],
        bars: bars((s) => (s >= 10 ? 'green' : 'blue')),
        board: [{ label: 'P(sum ≥ 10)', value: '6/36 = 1/6', tone: 'green' }],
      },
      {
        hint: 'Complement: P(sum < 12) = 1 − P(sum = 12) = 1 − 1/36 = 35/36.',
        show: [],
        bars: bars((s) => (s === 12 ? 'red' : 'purple')),
        board: [
          { label: 'P(sum = 12)', value: '1/36', tone: 'red' },
          { label: 'P(sum < 12)', value: '35/36', tone: 'purple' },
        ],
      },
      {
        hint: 'E[sum] = Σ s · P(s) = 252/36 = 7, the balance point. Linearity: 3.5 + 3.5.',
        bars: bars(() => 'blue'),
        segments: [{ from: [7, 0], to: [7, 0.19], tone: 'red', label: 'mean 7' }],
        board: [
          { label: 'E[die]', value: '3.5' },
          { label: 'E[sum]', value: '7', tone: 'red' },
        ],
        say: { text: 'E[X + Y] = E[X] + E[Y]', tone: 'red' },
      },
    ]),
  },
  doodles: {
    title: 'Chance by counting',
    kicker: 'Count outcomes, condition on evidence, and add expectations one piece at a time',
    steps: [
      {
        id: 'story',
        label: 'A board game',
        title: 'Which total should you bet on?',
        tone: 'teal',
        body: [
          'In a board game you roll two dice and land on the square that matches the total. Which total comes up most often?',
          'List the outcomes: 36 equally likely (die 1, die 2) pairs. [[orange|Seven]] can be made six ways, more than any other total.',
        ],
        scene: {
          kind: 'story',
          headline: 'Two dice, 36 equally likely pairs',
          props: [
            { icon: 'dice', label: 'Die 1', sub: '6 faces', tone: 'blue' },
            { icon: 'dice', label: 'Die 2', sub: '6 faces', tone: 'blue' },
            { icon: 'chart', label: 'Totals 2–12', sub: '7 is most likely', tone: 'orange' },
          ],
          arrows: [
            { from: 0, to: 2, label: '6 × 6', tone: 'faint' },
            { from: 1, to: 2, label: 'pairs', tone: 'faint' },
          ],
          footer: 'P(event) = favourable outcomes / all outcomes',
        },
      },
      {
        id: 'distribution',
        label: 'Count, then divide',
        title: 'Probability as a share of outcomes',
        tone: 'blue',
        body: [
          'With equally likely outcomes, P(E) = |E| / |Ω|. Disjoint events add, and **P(not E) = 1 − P(E)** often saves work.',
          'At least one 6 in four rolls: the complement "no 6 at all" has probability (5/6)⁴, so the answer is 1 − 625/1296 = [[green|671/1296]] ≈ 0.518.',
        ],
        scene: dicePlot('Count outcomes, then divide by 36', [
          {
            hint: 'P(sum = 7) = 6/36 = 1/6.',
            show: [],
            bars: bars((s) => (s === 7 ? 'orange' : 'blue')),
            board: [{ label: 'P(sum = 7)', value: '1/6', tone: 'orange' }],
          },
          {
            hint: 'P(sum ≥ 10) adds three disjoint bars: 3/36 + 2/36 + 1/36 = 1/6.',
            show: [],
            bars: bars((s) => (s >= 10 ? 'green' : 'blue')),
            board: [{ label: 'P(sum ≥ 10)', value: '1/6', tone: 'green' }],
          },
        ]),
      },
      {
        id: 'condition',
        label: 'Condition on evidence',
        title: 'Shrink the world to what you saw',
        tone: 'pink',
        body: [
          'P(A | B) = P(A ∩ B) / P(B): once B is known, only outcomes inside B remain, and A’s share of them is the new probability.',
          'Bayes’ rule flips the condition: P(sick | +) = P(+ | sick) P(sick) / P(+). The [[red|base rate]] P(sick) matters as much as the test.',
        ],
        scene: {
          kind: 'cards',
          headline: '10,000 people, 1% sick, test: 99% / 5%',
          cards: [
            { title: 'Sick', lines: ['100 people', '99 test positive'], value: '99 +', tone: 'red', icon: 'person' },
            { title: 'Healthy', lines: ['9,900 people', '495 false alarms'], value: '495 +', tone: 'orange', icon: 'person' },
            { title: 'Positive', lines: ['594 in all', '99 are sick'], value: '1/6', tone: 'green', icon: 'scale', wins: true },
          ],
        },
      },
      {
        id: 'linearity',
        label: 'Linearity',
        title: 'Expectations add, always',
        tone: 'purple',
        body: [
          'E[X] = Σ x · P(X = x) is the long-run average. The key fact: **E[X + Y] = E[X] + E[Y]** even when X and Y depend on each other.',
          'Shuffle n cards. Card i lands in place i with probability 1/n, so the expected number of cards in place is n · (1/n) = [[purple|1]], for every n.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Split a count into 0/1 indicators',
          rows: [
            { left: 'two dice', right: '3.5 + 3.5 = 7' },
            { left: '20 coin flips', right: '20 × 0.3 = 6 heads' },
            { left: 'shuffle of n', right: 'n × 1/n = 1 fixed' },
          ],
          footer: 'No independence needed: just add the pieces.',
        },
      },
      {
        id: 'mean',
        label: 'The balance point',
        title: 'The mean of two dice is 7',
        tone: 'green',
        body: [
          'Weight each total by its probability and add: (2·1 + 3·2 + … + 12·1)/36 = 252/36 = 7. Linearity gets there in one line: 3.5 + 3.5.',
        ],
        note: 'The Integrals chapter swaps the sum for an integral: E[X] = ∫ x f(x) dx for a density f.',
        scene: dicePlot('E[sum] = 7', [
          {
            hint: 'The distribution is symmetric about 7, so it balances there.',
            bars: bars(() => 'blue'),
            segments: [{ from: [7, 0], to: [7, 0.19], tone: 'red', label: 'mean 7' }],
            board: [{ label: 'E[sum]', value: num(252 / 36), tone: 'red' }],
          },
          {
            hint: 'Linearity: each die averages 3.5, so the sum averages 7.',
            show: [],
            bars: bars((s) => (s === 7 ? 'red' : 'blue')),
            board: [{ label: 'E[die]', value: '3.5' }, { label: 'E[sum]', value: '7', tone: 'red' }],
          },
        ]),
      },
      {
        id: 'code',
        label: 'Doodles → code',
        title: 'From doodles to Python',
        tone: 'blue',
        body: ['Fractions keep every probability exact. The program counts outcomes, takes a complement, applies Bayes’ rule, and averages fixed points over all 120 shuffles.'],
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            { match: 'rolls = list(product(range(1, 7), repeat=2))', note: 'the 36-outcome sample space', tone: 'teal', role: 'setup', why: 'Equally likely outcomes turn probability into counting.' },
            { match: 'print("P(sum = 7) =",', note: '6 of 36 outcomes', tone: 'orange', role: 'result', why: 'P(E) = favourable / all = 6/36 = 1/6.' },
            { match: 'print("P(at least one 6', note: 'complement: 1 − (5/6)⁴', tone: 'green', role: 'result', why: '"At least one" is easiest through its complement "none".' },
            { match: 'positive = sick * caught', note: 'total probability of a positive', tone: 'red', role: 'update', why: 'Add the true positives and the false alarms.' },
            { match: 'fixed = sum(', note: 'count fixed points over all shuffles', tone: 'purple', role: 'loop', why: 'The average is n · (1/n) = 1: linearity of expectation.' },
          ],
          cost: { time: 'enumerates all outcomes → O(36 + 5! · 5)', space: 'the outcome lists → O(5!)' },
        },
      },
    ],
  },
  game: 'frequency-count',
  similar: ['ext-math-integrals-improper', 'ext-math-discrete-counting'],
};
