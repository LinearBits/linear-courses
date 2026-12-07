import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, num, sample } from './helpers.js';

export const lab = practice({
  code: `import math

def exp_taylor(x, n):
    return sum(x**k / math.factorial(k) for k in range(n + 1))

for n in (1, 2, 4, 8):
    print(f"degree {n}: e^1 ~ {exp_taylor(1, n):.6f}   e^3 ~ {exp_taylor(3, n):.4f}")
print(f"true     : e^1 = {math.e:.6f}   e^3 = {math.exp(3):.4f}")

def geometric(x, n):
    return sum(x**k for k in range(n + 1))      # Maclaurin polynomial of 1/(1 - x)

for x in (0.5, 2):
    print(f"x = {x}: 1/(1 - x) = {1 / (1 - x)}, degree 10 gives {geometric(x, 10):.4f}")
`,
  caption: 'Taylor polynomials of eˣ close in fast at 1, slowly at 3, and 1 + x + x² + … fails at 2',
  expectedStdout:
    'degree 1: e^1 ~ 2.000000   e^3 ~ 4.0000\n' +
    'degree 2: e^1 ~ 2.500000   e^3 ~ 8.5000\n' +
    'degree 4: e^1 ~ 2.708333   e^3 ~ 16.3750\n' +
    'degree 8: e^1 ~ 2.718279   e^3 ~ 20.0092\n' +
    'true     : e^1 = 2.718282   e^3 = 20.0855\n' +
    'x = 0.5: 1/(1 - x) = 2.0, degree 10 gives 1.9990\n' +
    'x = 2: 1/(1 - x) = -1.0, degree 10 gives 2047.0000\n',
  challenge:
    'Write sin_taylor(x, n) from the terms (−1)ᵏ x²ᵏ⁺¹/(2k + 1)! for k = 0 to n, and compare it with math.sin(1) for n = 1, 2, 3.',
});

const factorial = (k: number): number => (k <= 1 ? 1 : k * factorial(k - 1));

/** The Maclaurin polynomial of sin x through the x^degree term (odd degrees). */
const sinTaylor = (degree: number) => (x: number) => {
  let total = 0;
  for (let k = 1; k <= degree; k += 2) total += ((k % 4 === 1 ? 1 : -1) * x ** k) / factorial(k);
  return total;
};
const expTaylor = (degree: number) => (x: number) => {
  let total = 0;
  for (let k = 0; k <= degree; k++) total += x ** k / factorial(k);
  return total;
};

const sinBox = { x: { min: -4, max: 4, label: 'x' }, y: { min: -2, max: 2, label: 'y' } };

/** Compare sin with its degree-d polynomial at one x; curve index d picks the polynomial. */
function sinFrame(degree: 1 | 3 | 5, x: number, hint: string): DoodlePlotFrame {
  const curve = { 1: 1, 3: 2, 5: 3 }[degree];
  const approx = sinTaylor(degree)(x);
  return {
    hint,
    show: [0, curve],
    points: [
      { x, y: Math.sin(x), tone: 'blue' },
      { x, y: approx, tone: 'orange' },
    ],
    board: [
      { label: 'x', value: num(x) },
      { label: 'sin x', value: num(Math.sin(x), 6), tone: 'blue' },
      { label: `degree ${degree}`, value: num(approx, 6), tone: 'orange' },
      { label: 'error', value: num(Math.abs(Math.sin(x) - approx), 4), tone: 'red' },
    ],
  };
}

const expBox = { x: { min: -2, max: 2, label: 'x' }, y: { min: -1, max: 8, label: 'y' } };

function expFrame(degree: 1 | 2 | 3, x: number, hint: string): DoodlePlotFrame {
  const approx = expTaylor(degree)(x);
  return {
    hint,
    show: [0, degree],
    points: [
      { x, y: Math.exp(x), tone: 'blue' },
      { x, y: approx, tone: 'purple' },
    ],
    board: [
      { label: 'eˣ', value: num(Math.exp(x), 4), tone: 'blue' },
      { label: `T${degree}(${num(x)})`, value: num(approx, 4), tone: 'purple' },
    ],
  };
}

const expPlot: DoodlePlotScene = {
  kind: 'plot',
  headline: 'eˣ and its Maclaurin polynomials',
  ...expBox,
  curves: [
    { points: sample(Math.exp, -2, 2, 80), tone: 'blue', label: 'eˣ' },
    { points: sample(expTaylor(1), -2, 2, 80), tone: 'orange', label: 'T₁' },
    { points: sample(expTaylor(2), -2, 2, 80), tone: 'green', label: 'T₂' },
    { points: sample(expTaylor(3), -2, 2, 80), tone: 'purple', label: 'T₃' },
  ],
  frames: [
    expFrame(1, 1, 'T₁ = 1 + x is the tangent line at 0. At x = 1 it gives 2, not 2.718.'),
    expFrame(2, 1, 'T₂ adds x²/2 and bends upward like eˣ: 2.5 at x = 1.'),
    expFrame(3, 1, 'T₃ adds x³/6: 2.667 at x = 1, within 0.052 of e.'),
    {
      ...expFrame(3, 2, 'Farther out at x = 2, T₃ gives 6.333 while e² = 7.389: the gap grows.'),
      say: { text: 'close to the center, a few terms do the job', tone: 'purple' },
    },
  ],
};

/** 1 + x + … + x¹⁰, summed directly so x = 1 stays finite. */
const geometricTaylor = (x: number) => Array.from({ length: 11 }, (_, k) => x ** k).reduce((a, b) => a + b, 0);

function radiusFrame(x: number, hint: string): DoodlePlotFrame {
  const f = 1 / (1 - x);
  const t = geometricTaylor(x);
  const inside = t >= -4 && t <= 4;
  return {
    hint,
    points: [{ x, y: f, tone: 'blue' }, ...(inside ? [{ x, y: t, tone: 'orange' as const }] : [])],
    board: [
      { label: 'x', value: num(x) },
      { label: '1/(1 − x)', value: num(f, 4), tone: 'blue' },
      { label: 'degree 10', value: num(t, 4), tone: inside ? 'orange' : 'red' },
    ],
  };
}

export const book: PackLessonBook = {
  definition: {
    keyword: 'Taylor polynomial',
    examples: ['eˣ ≈ 1 + x + x²/2 + x³/6', 'sin x ≈ x − x³/6', '1/(1 − x) = 1 + x + x² + …'],
  },
  comic: {
    title: 'Do more terms always help?',
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: 'sum(2**k for k in range(11))',
        output: '2047',
        bubble: '1/(1 − x) = 1 + x + x² + …, so at x = 2 more terms just add precision!',
      },
      {
        speaker: 'b',
        mood: 'happy',
        code: '1 / (1 - 2)',
        output: '-1.0',
        bubble: 'The series only holds for |x| < 1. At x = 2 the partial sums run away from −1.',
      },
    ],
  },
  quiz: [
    {
      prompt: 'What is the degree-2 Maclaurin polynomial of eˣ?',
      choices: ['1 + x + x²', '1 + x + x²/2', 'x + x²/2', '1 + x/2 + x²/6'],
      answerIndex: 1,
      explanation: 'Every derivative of eˣ is 1 at x = 0, so the coefficients are 1/0!, 1/1! and 1/2!: 1 + x + x²/2.',
    },
    {
      prompt: 'f(2) = 5, f′(2) = 3 and f″(2) = 4. What is the coefficient of (x − 2)² in the Taylor polynomial of f at 2?',
      choices: ['4', '8', '2', '4/3'],
      answerIndex: 2,
      explanation:
        'The coefficient of (x − a)ᵏ is f⁽ᵏ⁾(a)/k!, because differentiating (x − a)ᵏ k times leaves k!. Here it is f″(2)/2! = 4/2 = 2.',
    },
    {
      prompt: 'What is the degree-1 Taylor polynomial of ln x at x = 1?',
      choices: ['x', '1 + x', '1 − x', 'x − 1'],
      answerIndex: 3,
      explanation:
        'T₁(x) = f(1) + f′(1)(x − 1), with f(1) = ln 1 = 0 and f′(1) = 1/1 = 1. That gives x − 1: the tangent line to ln x at x = 1.',
    },
    {
      prompt: 'For which x does 1 + x + x² + x³ + … equal 1/(1 − x)?',
      choices: ['Every x', 'x > 0 only', '|x| < 1', '|x| ≤ 1'],
      answerIndex: 2,
      explanation:
        'It is a geometric series with ratio x. At x = 1 the terms stay 1 and at x = −1 the partial sums flip between 1 and 0, so neither endpoint works.',
    },
    {
      prompt: 'Using sin x ≈ x − x³/6, what is the estimate of sin(0.1)?',
      choices: ['0.1', '0.0998333', '0.1001667', '0.0995'],
      answerIndex: 1,
      explanation: '0.1 − 0.001/6 = 0.0998333. The true value is 0.0998334: the next term, x⁵/120, is below 10⁻⁷.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Grow the polynomial',
    title: 'Each term hugs sin x a little longer',
    tone: 'orange',
    body: [
      'The [[blue|blue curve]] is sin x. The orange curve is its Maclaurin polynomial: first x, then x − x³/6, then x − x³/6 + x⁵/120.',
      'Each new term matches one more derivative at 0, so the polynomial follows sin x over a wider stretch. Far from 0 it still peels away.',
    ],
    scene: {
      kind: 'plot',
      headline: 'sin x and its Maclaurin polynomials',
      ...sinBox,
      curves: [
        { points: sample(Math.sin, -4, 4, 160), tone: 'blue', label: 'sin x' },
        { points: sample(sinTaylor(1), -4, 4, 160), tone: 'orange', label: 'degree 1' },
        { points: sample(sinTaylor(3), -4, 4, 160), tone: 'orange', label: 'degree 3' },
        { points: sample(sinTaylor(5), -4, 4, 160), tone: 'orange', label: 'degree 5' },
      ],
      frames: [
        {
          hint: 'sin x near 0: height 0, slope 1, and it curves down for x > 0.',
          show: [0],
          points: [{ x: 0, y: 0, tone: 'purple', label: 'center 0' }],
          board: [
            { label: 'sin 0', value: '0' },
            { label: 'slope', value: '1', tone: 'purple' },
          ],
        },
        sinFrame(1, 1, 'Degree 1, y = x: the tangent line. At x = 1 it is off by 0.159.'),
        sinFrame(3, 1, 'Degree 3 adds −x³/6 and bends with the curve: off by 0.0081.'),
        sinFrame(5, 1, 'Degree 5 adds x⁵/120: off by only 0.0002 at x = 1.'),
        {
          ...sinFrame(5, 3, 'At x = 3, far from the center, degree 5 is off by 0.384.'),
          say: { text: 'accurate near the center, not far away', tone: 'red' },
        },
      ],
    },
  },
  doodles: {
    title: 'Polynomials that copy a curve',
    kicker: 'Match the height, the slope, the bend: one derivative per term',
    steps: [
      {
        id: 'story',
        label: 'A calculator’s trick',
        title: 'How does a calculator know sin(0.1)?',
        tone: 'teal',
        body: [
          'A chip can only add and multiply, yet it returns sin(0.1) = 0.0998334 at once. Where does the sine come from?',
          'From a [[purple|polynomial]] that imitates sin near 0: x − x³/6 + x⁵/120 already gives 0.0998334 at x = 0.1.',
        ],
        note: 'Real math libraries first shift x close to a center, then evaluate a short polynomial.',
        scene: {
          kind: 'story',
          headline: 'Only + and × inside the chip',
          props: [
            { icon: 'phone', label: 'Calculator', sub: 'adds, multiplies', tone: 'blue' },
            { icon: 'scroll', label: 'Polynomial', sub: 'x − x³/6 + x⁵/120', tone: 'purple' },
            { icon: 'chart', label: 'sin(0.1)', sub: '0.0998334', tone: 'green' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'evaluates', tone: 'faint' },
            { from: 1, to: 2, label: 'gives', tone: 'faint' },
          ],
          footer: 'No sine button inside: just a polynomial.',
        },
      },
      {
        id: 'two-ways',
        label: 'Copy more than height',
        title: 'Match one point or many derivatives?',
        tone: 'pink',
        body: [
          'Copying only the height f(a) gives a flat line: right at a, wrong everywhere else.',
          'A [[green|Taylor polynomial]] also copies the slope, the bend and higher derivatives at a, so it keeps imitating f nearby.',
        ],
        scene: {
          kind: 'cards',
          headline: 'What should the polynomial copy at a?',
          cards: [
            {
              title: 'Copy the height',
              lines: ['T₀(x) = f(a)', 'right at a only', 'flat everywhere else'],
              value: 'crude',
              tone: 'orange',
              icon: 'flag',
            },
            {
              title: 'Copy derivatives',
              lines: ['match f, f′, f″, … at a', 'one more per term', 'bends like f nearby'],
              value: 'Taylor',
              tone: 'green',
              icon: 'magnifier',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'build-up',
        label: 'Add a term at a time',
        title: 'eˣ, one term at a time',
        tone: 'purple',
        body: [
          'Every derivative of eˣ equals 1 at x = 0, so its Maclaurin polynomial is **1 + x + x²/2! + x³/3! + …**.',
          'Watch T₁, T₂ and T₃ wrap around eˣ: closer with each term near 0, and [[red|drifting off]] as x moves away.',
        ],
        scene: expPlot,
      },
      {
        id: 'factorials',
        label: 'Why k! appears',
        title: 'Differentiating xᵏ leaves k!',
        tone: 'orange',
        body: [
          'Differentiate x³ three times: 3x², then 6x, then **6 = 3!**. Lower powers vanish and higher ones still carry an x, which is 0 at the center.',
          'So to match f‴(0), the x³ coefficient must be [[orange|f‴(0)/3!]]. The same holds for every k.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Three derivatives of x³',
          rows: [
            { left: 'x³', right: '3x²' },
            { left: '3x²', right: '6x' },
            { left: '6x', right: '6 = 3!' },
            { left: 'so c₃', right: 'f‴(0) / 3!' },
          ],
          footer: 'Coefficient of xᵏ: f⁽ᵏ⁾(0) / k!',
        },
      },
      {
        id: 'accuracy',
        label: 'Each term buys digits',
        title: 'Each term buys accuracy near 0',
        tone: 'blue',
        body: [
          'At x = 1 the Maclaurin polynomials of eˣ land closer to e = 2.718282 with every degree.',
          'Degree 8 is off by only 0.000003. At x = 3 the same degree is still off by [[red|0.076]]: distance from the center costs accuracy.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Error of the degree-n polynomial at x = 1',
          icon: 'magnifier',
          mood: 'happy',
          rows: [
            { left: 'degree 1', right: 'off by 0.72' },
            { left: 'degree 2', right: 'off by 0.22' },
            { left: 'degree 4', right: 'off by 0.0099' },
            { left: 'degree 8', right: 'off by 0.000003' },
          ],
          footer: 'k! in the denominator wins quickly near 0.',
        },
      },
      {
        id: 'radius',
        label: 'Where the series holds',
        title: '1 + x + x² + … only works for |x| < 1',
        tone: 'red',
        body: [
          'The geometric series is the Maclaurin series of 1/(1 − x). Its partial sums match the curve for |x| < 1.',
          'Past x = 1 the function blows up and comes back negative, but the partial sums only grow: at x = 2, degree 10 gives 2047 instead of [[red|−1]].',
        ],
        note: 'The radius of convergence is the distance from the center to the trouble at x = 1.',
        scene: {
          kind: 'plot',
          headline: '1/(1 − x) and its degree-10 polynomial',
          x: { min: -1, max: 2, label: 'x' },
          y: { min: -4, max: 4, label: 'y' },
          curves: [
            { points: sample((x) => 1 / (1 - x), -1, 0.75, 60), tone: 'blue', label: '1/(1 − x)' },
            { points: sample((x) => 1 / (1 - x), 1.25, 2, 30), tone: 'blue' },
            { points: sample(geometricTaylor, -1, 2, 120), tone: 'orange', label: 'degree 10' },
          ],
          frames: [
            radiusFrame(0.5, 'x = 0.5: the function is 2 and degree 10 gives 1.999.'),
            radiusFrame(-0.5, 'x = −0.5: 0.6667 vs 0.667. Inside |x| < 1 they agree.'),
            {
              ...radiusFrame(2, 'x = 2: the function is −1, but degree 10 gives 2047, far off the page.'),
              say: { text: 'outside |x| < 1, more terms make it worse', tone: 'red' },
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
          'exp_taylor adds xᵏ/k! up to degree n and is checked at x = 1 and x = 3. geometric adds 1 + x + … + x¹⁰, inside and outside |x| < 1.',
        ],
        note: 'Degree 8 nails e to 5 decimals but is still 0.076 short of e³.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'def exp_taylor(x, n)',
              note: 'Maclaurin polynomial of eˣ',
              tone: 'purple',
              role: 'setup',
              why: 'Every derivative of eˣ is 1 at 0, so the terms are xᵏ/k!.',
            },
            {
              match: 'return sum(x**k / math.factorial(k)',
              note: 'add xᵏ/k! for k = 0 … n',
              tone: 'purple',
              role: 'result',
              why: 'The [[orange|k!]] from differentiating xᵏ k times sits in each denominator.',
            },
            {
              match: 'for n in (1, 2, 4, 8)',
              note: 'raise the degree',
              tone: 'blue',
              role: 'loop',
              why: 'More terms match more derivatives at 0.',
            },
            {
              match: 'print(f"degree {n}',
              note: 'near 0 fast, far away slowly',
              tone: 'orange',
              role: 'result',
              why: 'At x = 1 degree 8 is off by 0.000003; at x = 3 it is off by [[red|0.076]].',
            },
            {
              match: 'print(f"true',
              note: 'the targets e and e³',
              tone: 'green',
              role: 'compare',
              why: 'math.e and math.exp(3) are the values the polynomials chase.',
            },
            {
              match: 'return sum(x**k for k in range(n + 1))',
              note: '1 + x + … + xⁿ',
              tone: 'teal',
              role: 'result',
              why: 'The geometric series, read as the Maclaurin polynomial of 1/(1 − x).',
            },
            {
              match: 'for x in (0.5, 2)',
              note: 'inside, then outside |x| < 1',
              tone: 'red',
              role: 'loop',
              why: '1.9990 against 2.0 at x = 0.5, but [[red|2047 against −1.0]] at x = 2.',
            },
          ],
          cost: { time: 'n terms per polynomial → O(n) each', space: 'one running sum → O(1)' },
        },
      },
    ],
  },
  game: 'digit-math',
  similar: ['ext-math-derivatives-tangents', 'ext-math-series-convergence'],
};
