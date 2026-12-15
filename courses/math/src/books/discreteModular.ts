import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/sdk/plugin';
import { lab as practice, type Point } from './helpers.js';

export const lab = practice({
  code: `def gcd_steps(a, b):
    steps = []
    while b:
        steps.append((a, b))
        a, b = b, a % b
    return a, steps

g, steps = gcd_steps(252, 198)
print("gcd(252, 198) =", g, "via", steps)

def egcd(a, b):
    if b == 0:
        return a, 1, 0
    g, x, y = egcd(b, a % b)
    return g, y, x - (a // b) * y

g, x, y = egcd(17, 3120)
print(f"17*({x}) + 3120*{y} = {g}, so 17^-1 mod 3120 = {x % 3120}")

def power(base, exp, mod):
    result = 1
    base %= mod
    while exp:
        if exp & 1:                     # this bit of the exponent is set
            result = result * base % mod
        base = base * base % mod        # square for the next bit
        exp >>= 1
    return result

M = 10**9 + 7
print("3^(10^18) mod M =", power(3, 10**18, M), power(3, 10**18, M) == pow(3, 10**18, M))
print("2^-1 mod M =", power(2, M - 2, M), pow(2, -1, M))
print("-7 % 3 =", -7 % 3, " 3^k mod 7:", [pow(3, k, 7) for k in range(8)])
`,
  caption: 'Euclid in four steps, an inverse from Bézout, and 3 to the 10¹⁸ in about 120 multiplications',
  expectedStdout:
    'gcd(252, 198) = 18 via [(252, 198), (198, 54), (54, 36), (36, 18)]\n' +
    '17*(-367) + 3120*2 = 1, so 17^-1 mod 3120 = 2753\n' +
    '3^(10^18) mod M = 246336683 True\n' +
    '2^-1 mod M = 500000004 500000004\n' +
    '-7 % 3 = 2  3^k mod 7: [1, 3, 2, 6, 4, 5, 1, 3]\n',
  challenge:
    'Predict pow(3, 100, 7) from the cycle 1, 3, 2, 6, 4, 5 before you run it (hint: 100 = 16 × 6 + 4).',
});

const powers = (base: number, mod: number): Point[] =>
  Array.from({ length: 13 }, (_, k): Point => [k, Number(BigInt(base) ** BigInt(k) % BigInt(mod))]);
const threes = powers(3, 7);
const twos = powers(2, 7);

const cyclePlot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { min: 0, max: 12, label: 'k' },
  y: { min: 0, max: 7, label: 'mod 7' },
  curves: [
    { points: threes, tone: 'blue', label: '3ᵏ mod 7' },
    { points: twos, tone: 'orange', label: '2ᵏ mod 7', dashed: true },
  ],
  frames,
});

const dots = (points: Point[], from: number, to: number, tone: 'blue' | 'orange' | 'green') =>
  points.slice(from, to + 1).map(([x, y]) => ({ x, y, tone }));

export const book: PackLessonBook = {
  definition: {
    keyword: 'Congruence mod m',
    examples: ['17 ≡ 5 (mod 12)', 'gcd(252, 198) = 18', '3 · 5 ≡ 1 (mod 7)'],
  },
  comic: {
    title: 'Can you divide inside a mod?',
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: '6 % 10 == 16 % 10',
        output: 'True',
        bubble: '6 and 16 agree mod 10, so halving them must agree too: 3 and 8 are the same mod 10!',
      },
      {
        speaker: 'b',
        mood: 'worried',
        code: '3 % 10 == 8 % 10',
        output: 'False',
        bubble: 'Division does not survive mod. Multiply by an inverse, and 2 has none mod 10: gcd(2, 10) = 2.',
      },
    ],
  },
  quiz: [
    {
      prompt: 'In Python, what is -7 % 3?',
      choices: ['-1', '2', '1', '-2'],
      answerIndex: 1,
      explanation: 'Python’s % returns a remainder with the sign of the divisor: -7 = 3 × (-3) + 2, so the result is 2.',
    },
    {
      prompt: 'Which number has a multiplicative inverse modulo 10?',
      choices: ['4', '5', '6', '7'],
      answerIndex: 3,
      explanation: 'An inverse exists exactly when gcd(a, 10) = 1. Only 7 qualifies: 7 × 3 = 21 ≡ 1 (mod 10).',
    },
    {
      prompt: 'Roughly how many multiplications does square-and-multiply need for an exponent near 10¹⁸?',
      choices: ['About 18', 'About 120', 'About 10⁹', 'About 10¹⁸'],
      answerIndex: 1,
      explanation: '10¹⁸ has about 60 bits. Each bit costs one squaring plus at most one extra multiplication, so at most about 120.',
    },
    {
      prompt: 'For a prime p and an a not divisible by p, which expression equals a⁻¹ mod p?',
      choices: ['a^(p − 2) mod p', 'a^(p − 1) mod p', '(p − a) mod p', 'p mod a'],
      answerIndex: 0,
      explanation: 'Fermat’s little theorem gives a^(p − 1) ≡ 1, so a · a^(p − 2) ≡ 1. That makes a^(p − 2) the inverse; a^(p − 1) itself is 1.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Powers that cycle',
    title: 'Powers of 3 and 2 modulo 7',
    tone: 'blue',
    body: [
      'Remainders mod 7 live in 0…6, so the powers of any base must eventually repeat. [[blue|3ᵏ mod 7]] visits all six nonzero remainders before cycling.',
      'Fermat’s little theorem says 3⁶ ≡ 1 (mod 7). A huge power then reduces through **k mod 6**.',
    ],
    scene: cyclePlot('3ᵏ mod 7 and 2ᵏ mod 7', [
      {
        hint: '3ᵏ mod 7 for k = 0…5: 1, 3, 2, 6, 4, 5. Every nonzero remainder appears once.',
        show: [0],
        points: dots(threes, 0, 5, 'blue'),
        board: [{ label: 'cycle', value: '1 3 2 6 4 5', tone: 'blue' }],
      },
      {
        hint: '3⁶ = 729 = 104 · 7 + 1, so 3⁶ ≡ 1 and the cycle starts again at k = 6.',
        show: [0],
        points: [{ x: 6, y: 1, tone: 'green', label: '3⁶ ≡ 1' }],
        board: [
          { label: '3⁶', value: '729 = 104·7 + 1', tone: 'green' },
          { label: 'period', value: '6 = 7 − 1' },
        ],
        say: { text: 'Fermat: a^(p − 1) ≡ 1 (mod p)', tone: 'green' },
      },
      {
        hint: '2ᵏ mod 7 is 1, 2, 4, 1, 2, 4, …: period 3, which divides 6 as every period must.',
        show: [1],
        points: dots(twos, 0, 3, 'orange'),
        board: [{ label: 'period', value: '3 (divides 6)', tone: 'orange' }],
      },
      {
        hint: '3¹⁰⁰ mod 7: 100 = 16 · 6 + 4, so 3¹⁰⁰ ≡ 3⁴ = 81 ≡ 4.',
        show: [0],
        points: [{ x: 4, y: 4, tone: 'purple', label: '3⁴ ≡ 4' }],
        board: [
          { label: '100 mod 6', value: '4', tone: 'purple' },
          { label: '3¹⁰⁰ mod 7', value: '4', tone: 'purple' },
        ],
      },
    ]),
  },
  doodles: {
    title: 'Arithmetic on a clock',
    kicker: 'Remainders, Euclid’s algorithm, inverses and powers computed one bit at a time',
    steps: [
      {
        id: 'story',
        label: 'A circular buffer',
        title: 'Indexes that wrap around',
        tone: 'teal',
        body: [
          'A ring buffer with 8 slots writes item i to slot i mod 8: item 13 lands in slot 5. Clocks, hash tables and calendars all wrap the same way.',
          'Modular arithmetic keeps numbers small: reduce after every + and ×, and the remainder never changes.',
        ],
        scene: {
          kind: 'story',
          headline: 'Item i goes to slot i mod 8',
          props: [
            { icon: 'box', label: 'Item 13', sub: 'written next', tone: 'blue' },
            { icon: 'clock', label: '13 mod 8', sub: '= 5', tone: 'purple' },
            { icon: 'shelf', label: 'Slot 5', sub: 'wrapped once', tone: 'green' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'reduce', tone: 'faint' },
            { from: 1, to: 2, label: 'store', tone: 'faint' },
          ],
          footer: 'a ≡ b (mod m) means m divides a − b.',
        },
      },
      {
        id: 'euclid',
        label: 'Euclid’s algorithm',
        title: 'gcd by repeated remainders',
        tone: 'blue',
        body: [
          'gcd(a, b) = gcd(b, a mod b): anything dividing a and b also divides the remainder. Repeat until the remainder is 0.',
          'The numbers at least halve every two steps, so Euclid takes [[blue|O(log min(a, b))]] steps even for 600-digit inputs.',
        ],
        scene: {
          kind: 'growth',
          headline: 'gcd(252, 198)',
          rows: [
            { left: '252 mod 198', right: '54' },
            { left: '198 mod 54', right: '36' },
            { left: '54 mod 36', right: '18' },
            { left: '36 mod 18', right: '0, so gcd = 18' },
          ],
          footer: 'The last nonzero remainder is the gcd.',
        },
      },
      {
        id: 'inverse',
        label: 'Inverses',
        title: 'Divide by multiplying',
        tone: 'pink',
        body: [
          'b⁻¹ mod m is the x with b · x ≡ 1. It exists exactly when gcd(b, m) = 1, and extended Euclid finds it from **b·x + m·y = 1**.',
          'For a prime p, Fermat gives a shortcut: b⁻¹ ≡ b^(p − 2). With p = 10⁹ + 7, 2⁻¹ = [[green|500000004]].',
        ],
        scene: {
          kind: 'cards',
          headline: 'Which b have an inverse mod 10?',
          cards: [
            { title: 'gcd(b, 10) = 1', lines: ['1, 3, 7, 9', '3 · 7 = 21 ≡ 1'], value: 'invertible', tone: 'green', icon: 'key', wins: true },
            { title: 'gcd(b, 10) > 1', lines: ['2, 4, 5, 6, 8', '2x is always even'], value: 'no inverse', tone: 'red', icon: 'lock' },
          ],
        },
      },
      {
        id: 'fast-power',
        label: 'Square and multiply',
        title: 'Huge powers, one bit at a time',
        tone: 'purple',
        body: [
          'Write the exponent in binary. Square the base once per bit and multiply it into the result when the bit is 1.',
          '3¹³: 13 = 1101₂, so 3¹³ = 3⁸ · 3⁴ · 3¹. An exponent of 10¹⁸ has 60 bits, so the loop runs [[purple|60 times]], not 10¹⁸.',
        ],
        scene: {
          kind: 'growth',
          headline: '3¹³ mod 7 with 13 = 1101₂',
          rows: [
            { left: 'bit 1: 3¹', right: 'result 3' },
            { left: 'bit 0: 3² ≡ 2', right: 'skip' },
            { left: 'bit 1: 3⁴ ≡ 4', right: 'result 3 · 4 ≡ 5' },
            { left: 'bit 1: 3⁸ ≡ 2', right: 'result 5 · 2 ≡ 3' },
          ],
          footer: '3¹³ mod 7 = 3, matching 13 mod 6 = 1.',
        },
      },
      {
        id: 'cycle',
        label: 'Powers cycle',
        title: 'Fermat’s little theorem',
        tone: 'green',
        body: ['For a prime p and a not divisible by p, a^(p − 1) ≡ 1. The powers of 3 mod 7 repeat every 6 steps, so exponents reduce mod 6.'],
        scene: cyclePlot('Powers of 3 repeat every 6 steps', [
          {
            hint: '3⁰ … 3⁵ mod 7 are 1, 3, 2, 6, 4, 5.',
            show: [0],
            points: dots(threes, 0, 5, 'blue'),
            board: [{ label: 'period', value: '6' }],
          },
          {
            hint: 'From k = 6 the same six values repeat.',
            show: [0],
            points: dots(threes, 6, 12, 'green'),
            board: [{ label: '3⁶ mod 7', value: '1', tone: 'green' }],
          },
        ]),
      },
      {
        id: 'code',
        label: 'Doodles → code',
        title: 'From doodles to Python',
        tone: 'blue',
        body: ['The program traces Euclid, solves 17x ≡ 1 (mod 3120) with extended Euclid, and checks a hand-written square-and-multiply against Python’s pow.'],
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            { match: 'a, b = b, a % b', note: 'gcd(a, b) = gcd(b, a mod b)', tone: 'blue', role: 'update', why: 'A common divisor of a and b also divides a mod b.' },
            { match: 'return g, y, x - (a // b) * y', note: 'Bézout coefficients bubble up', tone: 'pink', role: 'recurse', why: 'From b·x + (a mod b)·y = g, rewrite a mod b = a − (a // b)·b.' },
            { match: 'if exp & 1:', note: 'this bit of the exponent is 1', tone: 'purple', role: 'branch', why: 'Multiply in the current square only for the 1 bits of the exponent.' },
            { match: 'base = base * base % mod', note: 'square, then reduce', tone: 'orange', role: 'update', why: 'Reducing after every multiplication keeps numbers below mod².' },
            { match: 'print("2^-1 mod M =",', note: 'Fermat inverse = pow(2, -1, M)', tone: 'green', role: 'result', why: 'For a prime M, 2^(M − 2) is the inverse of 2.' },
          ],
          cost: { time: 'Euclid O(log n) steps; power O(log e) multiplications', space: 'O(1) for the loop; O(log n) recursion' },
        },
      },
    ],
  },
  game: 'digit-math',
  similar: ['ext-math-discrete-counting', 'ext-math-discrete-sets-logic'],
};
