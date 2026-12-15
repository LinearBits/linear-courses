import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/sdk/plugin';
import { lab as practice, type Point } from './helpers.js';

export const lab = practice({
  code: `U = set(range(1, 31))
A = {n for n in U if n % 2 == 0}           # multiples of 2
B = {n for n in U if n % 3 == 0}           # multiples of 3

print("|A| =", len(A), " |B| =", len(B), " |A & B| =", len(A & B))
print("|A | B| =", len(A | B), "=", len(A) + len(B) - len(A & B))
print("De Morgan holds:", U - (A | B) == (U - A) & (U - B))

def implies(p, q):
    return (not p) or q

print("p     q     p=>q  not q=>not p  q=>p")
for p in (True, False):
    for q in (True, False):
        print(f"{p!s:<5} {q!s:<5} {implies(p, q)!s:<5} {implies(not q, not p)!s:<13} {implies(q, p)!s}")

items = ["a", "b", "c"]
subsets = [[items[i] for i in range(3) if mask >> i & 1] for mask in range(2 ** 3)]
print(len(subsets), "subsets:", subsets)
`,
  caption: 'Inclusion–exclusion counts 20, De Morgan checks out, and only the converse column breaks',
  expectedStdout:
    '|A| = 15  |B| = 10  |A & B| = 5\n' +
    '|A | B| = 20 = 20\n' +
    'De Morgan holds: True\n' +
    'p     q     p=>q  not q=>not p  q=>p\n' +
    'True  True  True  True          True\n' +
    'True  False False False         True\n' +
    'False True  True  True          False\n' +
    'False False True  True          True\n' +
    "8 subsets: [[], ['a'], ['b'], ['a', 'b'], ['c'], ['a', 'c'], ['b', 'c'], ['a', 'b', 'c']]\n",
  challenge:
    'Add C, the multiples of 5, and predict |A | B | C| from the three-set inclusion–exclusion formula before you print it.',
});

/** Numbers in 1..n divisible by 2 or 3, by inclusion–exclusion. */
const union = (n: number) => Math.floor(n / 2) + Math.floor(n / 3) - Math.floor(n / 6);

/** The count as a staircase: it only changes at whole numbers. */
const staircase: Point[] = [];
for (let n = 0; n < 30; n++) staircase.push([n, union(n)], [n + 1, union(n)]);
staircase.push([30, union(30)]);

function upTo(n: number, hint: string): DoodlePlotFrame {
  return {
    hint,
    show: [0],
    points: [{ x: n, y: union(n), tone: 'purple', label: `n = ${n}` }],
    board: [
      { label: '|A| evens', value: String(Math.floor(n / 2)), tone: 'blue' },
      { label: '|B| 3k', value: String(Math.floor(n / 3)), tone: 'orange' },
      { label: '|A ∩ B| 6k', value: String(Math.floor(n / 6)), tone: 'red' },
      { label: '|A ∪ B|', value: String(union(n)), tone: 'purple' },
    ],
  };
}

const unionPlot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { min: 0, max: 30, label: 'n' },
  y: { min: 0, max: 21, label: 'count' },
  curves: [
    { points: staircase, tone: 'purple', label: '2 or 3 divides' },
    { points: [[0, 0], [30, 20]], tone: 'green', label: '2n/3', dashed: true },
  ],
  frames,
});

export const book: PackLessonBook = {
  definition: {
    keyword: 'Set',
    examples: ['{2, 3, 5} = {5, 3, 2}', '|A ∪ B| = |A| + |B| − |A ∩ B|', 'p ⇒ q equals ¬q ⇒ ¬p'],
  },
  comic: {
    title: 'Who got counted twice?',
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: 'len(A) + len(B)',
        output: '25',
        bubble: '15 evens plus 10 multiples of 3: 25 numbers up to 30 are even or divisible by 3!',
      },
      {
        speaker: 'b',
        mood: 'worried',
        code: 'len(A | B)',
        output: '20',
        bubble: '6, 12, 18, 24 and 30 sit in both sets. Subtract the overlap once: 25 − 5 = 20.',
      },
    ],
  },
  quiz: [
    {
      prompt: 'Among 1 to 100, 50 numbers are even and 33 are multiples of 3. How many are even or a multiple of 3?',
      choices: ['83', '67', '16', '50'],
      answerIndex: 1,
      explanation: 'The 16 multiples of 6 were counted in both groups, so subtract them once: 50 + 33 − 16 = 67.',
    },
    {
      prompt: 'Which statement always has the same truth value as "if p then q"?',
      choices: ['If q then p', 'If not p then not q', 'If not q then not p', 'p and q'],
      answerIndex: 2,
      explanation:
        'The contrapositive ¬q ⇒ ¬p is false in exactly the same row as p ⇒ q (p true, q false). The converse and the inverse can disagree with it.',
    },
    {
      prompt: 'By De Morgan’s law, "not (late or failed)" means…',
      choices: ['not late and not failed', 'not late or not failed', 'late and not failed', 'not (late and failed)'],
      answerIndex: 0,
      explanation: 'Negating an "or" turns it into an "and" of the negations: ¬(p ∨ q) ≡ ¬p ∧ ¬q.',
    },
    {
      prompt: 'How many subsets does a set with 5 elements have?',
      choices: ['5', '10', '25', '32'],
      answerIndex: 3,
      explanation: 'Each element is independently in or out of a subset, so there are 2⁵ = 32 subsets, counting ∅ and the whole set.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Count the union',
    title: 'Numbers divisible by 2 or 3',
    tone: 'purple',
    body: [
      'For each n, count the numbers from 1 to n divisible by [[blue|2]] or by [[orange|3]]. Adding both counts double-counts the [[red|multiples of 6]].',
      'Inclusion–exclusion fixes it: ⌊n/2⌋ + ⌊n/3⌋ − ⌊n/6⌋. Every block of six numbers contributes exactly four, so the count tracks **2n/3**.',
    ],
    scene: unionPlot('|A ∪ B| for A = evens, B = multiples of 3', [
      upTo(6, 'Up to 6: evens 2, 4, 6 and multiples of 3: 3, 6. The 6 is in both, so 3 + 2 − 1 = 4.'),
      upTo(12, 'Up to 12: 6 + 4 − 2 = 8. Without the subtraction, 6 and 12 would count twice.'),
      { ...upTo(30, 'Up to 30: 15 + 10 − 5 = 20, the number the lab prints.'), say: { text: '|A ∪ B| = |A| + |B| − |A ∩ B|', tone: 'purple' } },
      {
        hint: 'At n = 6, 12, 18, 24, 30 the count equals 2n/3 exactly: four of every six numbers are hit.',
        show: [0, 1],
        points: [6, 12, 18, 24, 30].map((n) => ({ x: n, y: union(n), tone: 'green' as const })),
        board: [
          { label: 'per block', value: '4 of 6', tone: 'green' },
          { label: 'share', value: '2/3', tone: 'green' },
        ],
      },
    ]),
  },
  doodles: {
    title: 'Sets, overlaps and implications',
    kicker: 'Two mailing lists, one overlap, and the one row where an implication fails',
    steps: [
      {
        id: 'story',
        label: 'Two mailing lists',
        title: 'One email per person',
        tone: 'teal',
        body: [
          'The newsletter list has 15 people and the beta list has 10. Each person should get **one** launch email. How many emails go out?',
          'Not 25: five people are on both lists. A set keeps each person once, and the [[purple|union]] is exactly who gets an email.',
        ],
        scene: {
          kind: 'story',
          headline: 'Two lists, one overlap',
          props: [
            { icon: 'envelope', label: 'Newsletter', sub: '15 people', tone: 'blue' },
            { icon: 'person', label: 'On both', sub: '5 people', tone: 'red' },
            { icon: 'envelope', label: 'Beta list', sub: '10 people', tone: 'orange' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'shares', tone: 'faint' },
            { from: 2, to: 1, label: 'shares', tone: 'faint' },
          ],
          footer: 'The union holds 15 + 10 − 5 = 20 people.',
        },
      },
      {
        id: 'two-ways',
        label: 'Add or include-exclude',
        title: 'Adding sizes double-counts',
        tone: 'pink',
        body: [
          'Adding |A| + |B| counts everyone in A ∩ B twice. Subtract the overlap once: **|A ∪ B| = |A| + |B| − |A ∩ B|**.',
          'With three sets, add the singles, subtract the pairs, add back the triple: odd-sized groups add, even-sized groups subtract.',
        ],
        scene: {
          kind: 'cards',
          headline: 'How many numbers up to 30 are even or 3k?',
          cards: [
            { title: 'Just add', lines: ['15 evens + 10 of 3k', '6, 12, … counted twice', '= 25'], value: 'too big', tone: 'red', icon: 'magnifier' },
            { title: 'Include-exclude', lines: ['15 + 10 − 5', 'overlap counted once', '= 20'], value: 'exact', tone: 'green', icon: 'scale', wins: true },
          ],
        },
      },
      {
        id: 'count-plot',
        label: 'Watch the count grow',
        title: 'Four of every six numbers',
        tone: 'purple',
        body: [
          'The staircase counts numbers up to n divisible by 2 or 3. It climbs by exactly 4 across every block of 6, so it hugs the line [[green|2n/3]].',
        ],
        scene: unionPlot('Count of n′ ≤ n divisible by 2 or 3', [
          upTo(12, 'Up to 12: 6 evens + 4 multiples of 3 − 2 multiples of 6 = 8.'),
          { ...upTo(30, 'Up to 30: 15 + 10 − 5 = 20.'), show: [0, 1] },
        ]),
      },
      {
        id: 'implication',
        label: 'When p ⇒ q fails',
        title: 'An implication fails in one row',
        tone: 'blue',
        body: [
          '"If p then q" only promises something when p is true. It is false in exactly one case: **p true and q false**.',
          'When p is false the promise is not broken, so p ⇒ q counts as true. That is why `(not p) or q` computes it.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Truth table of p ⇒ q',
          rows: [
            { left: 'p T, q T', right: 'true' },
            { left: 'p T, q F', right: 'false: promise broken' },
            { left: 'p F, q T', right: 'true' },
            { left: 'p F, q F', right: 'true' },
          ],
          footer: 'Only a true p with a false q breaks the promise.',
        },
      },
      {
        id: 'contrapositive',
        label: 'Same or different?',
        title: 'Contrapositive yes, converse no',
        tone: 'orange',
        body: [
          'The contrapositive ¬q ⇒ ¬p fails in the same single row, so it says the same thing. The converse q ⇒ p fails in a different row.',
          '"Divisible by 4 ⇒ even" is true; its converse "even ⇒ divisible by 4" fails at [[red|6]].',
        ],
        scene: {
          kind: 'cards',
          headline: 'If n is divisible by 4, then n is even',
          cards: [
            { title: 'Contrapositive', lines: ['n odd ⇒ not 4k', 'same truth value', 'always safe'], value: 'equivalent', tone: 'green', wins: true },
            { title: 'Converse', lines: ['n even ⇒ 4k', 'fails at n = 6', 'a new claim'], value: 'not implied', tone: 'red' },
          ],
        },
      },
      {
        id: 'code',
        label: 'Doodles → code',
        title: 'From doodles to Python',
        tone: 'blue',
        body: ['Python sets compute the union, intersection and complement directly. The truth table prints each implication column, and bitmasks list all 2³ subsets.'],
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            { match: 'U = set(range(1, 31))', note: 'the universe: 1 to 30', tone: 'teal', role: 'setup', why: 'Complements need a universe: U − A is everything in U that is not in A.' },
            { match: 'A = {n for n in U if n % 2 == 0}', note: 'A: the evens', tone: 'blue', role: 'setup', why: 'A set comprehension keeps each element once.' },
            { match: 'print("|A | B| =",', note: 'union two ways: 20 = 20', tone: 'purple', role: 'result', why: 'The [[purple|union]] has 20 elements, matching 15 + 10 − 5: inclusion–exclusion.' },
            { match: 'print("De Morgan holds:",', note: 'not (A or B) = not A and not B', tone: 'green', role: 'compare', why: 'U − (A ∪ B) equals (U − A) ∩ (U − B).' },
            { match: 'return (not p) or q', note: 'false only when p and not q', tone: 'orange', role: 'branch', why: 'The single failing row of an implication.' },
            { match: 'subsets = [', note: 'bit i says: is item i in?', tone: 'pink', role: 'loop', why: 'Each of the 2³ masks picks one subset, so a 3-element set has 8 subsets.' },
          ],
          cost: { time: 'set operations on n elements → O(n)', space: 'the sets themselves → O(n)' },
        },
      },
    ],
  },
  game: 'bitwise',
  similar: ['ext-math-discrete-counting', 'ext-math-limits-growth-rates'],
};
