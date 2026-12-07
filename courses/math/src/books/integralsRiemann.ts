import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, num, r3, sample } from './helpers.js';

export const lab = practice({
  code: `def f(x):
    return x * x

def riemann(a, b, n, side):
    dx = (b - a) / n
    start = a if side == "left" else a + dx
    return sum(f(start + i * dx) for i in range(n)) * dx

for n in (2, 4, 8, 16, 1000):
    left = riemann(0, 2, n, "left")
    right = riemann(0, 2, n, "right")
    print(f"n = {n:>4}: left {left:.4f}   right {right:.4f}")

print(f"exact area 8/3 = {8 / 3:.4f}")
`,
  caption: 'Left and right Riemann sums for x² on [0, 2] squeeze 8/3',
  expectedStdout:
    'n =    2: left 1.0000   right 5.0000\n' +
    'n =    4: left 1.7500   right 3.7500\n' +
    'n =    8: left 2.1875   right 3.1875\n' +
    'n =   16: left 2.4219   right 2.9219\n' +
    'n = 1000: left 2.6627   right 2.6707\n' +
    'exact area 8/3 = 2.6667\n',
  challenge: 'Add a midpoint sum (start at a + dx / 2) and compare how fast it reaches 2.6667.',
});

const f = (x: number) => x * x;
const ramp = sample(f, 0, 2, 120);

/** The n Riemann boxes for x² on [0, 2], standing on their left or right edge, and their total. */
function boxes(n: number, side: 'left' | 'right', tone: 'blue' | 'orange') {
  const dx = 2 / n;
  const bars = Array.from({ length: n }, (_, i) => {
    const x = i * dx;
    return { x, width: dx, height: f(side === 'left' ? x : x + dx), tone };
  });
  const total = bars.reduce((sum, bar) => sum + bar.height, 0) * dx;
  return { dx, bars, total };
}

function riemannFrame(n: number, side: 'left' | 'right', hint: string): DoodlePlotFrame {
  const tone = side === 'left' ? 'blue' : 'orange';
  const { dx, bars, total } = boxes(n, side, tone);
  return {
    hint,
    bars,
    board: [
      { label: 'n', value: String(n) },
      { label: 'Δx', value: num(dx) },
      { label: `${side} sum`, value: num(total), tone },
      { label: 'exact', value: '2.6667', tone: 'green' },
    ],
  };
}

const rampPlot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { min: 0, max: 2, label: 'x' },
  y: { min: 0, max: 4, label: 'y' },
  curves: [{ points: ramp, tone: 'purple', label: 'y = x²' }],
  frames,
});

const table: [n: number, left: string, right: string, gap: string][] = [
  [2, '1.0000', '5.0000', '4'],
  [4, '1.7500', '3.7500', '2'],
  [8, '2.1875', '3.1875', '1'],
  [16, '2.4219', '2.9219', '0.5'],
  [1000, '2.6627', '2.6707', '0.008'],
];

const pi = r3(Math.PI);

export const book: PackLessonBook = {
  definition: {
    keyword: 'Definite integral',
    examples: ['∫₀² x² dx = 8/3', '∫₀³ x² dx = 9', '∫ sin x over [−π, π] = 0'],
  },
  comic: {
    title: "Zero integral, zero area?",
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: "sum(x * 0.5 for x in (-0.75, -0.25, 0.25, 0.75))",
        output: "0.0",
        bubble: "The sum for y = x on [−1, 1] is 0, so there is no area at all!",
      },
      {
        speaker: 'b',
        mood: 'happy',
        code: "sum(abs(x) * 0.5 for x in (-0.75, -0.25, 0.25, 0.75))",
        output: "1.0",
        bubble: "The negative half cancels the positive half. The shaded area is still 1.",
      },
    ],
  },
  quiz: [
    {
      prompt: 'Slicing [0, 2] into n = 4 equal pieces, what is the width Δx of each piece?',
      choices: ['4', '2', '0.25', '0.5'],
      answerIndex: 3,
      explanation: 'Δx = (b − a) / n = (2 − 0) / 4 = 0.5.',
    },
    {
      prompt: 'For f(x) = x² on [0, 2] with n = 4, how does the left Riemann sum compare with the exact area?',
      choices: [
        'It is 1.75, below the exact 8/3, because x² rises',
        'It equals the exact area',
        'It is above the exact area',
        'It is 4, the height at x = 2',
      ],
      answerIndex: 0,
      explanation: 'On a rising curve each left box is as tall as its lowest point, so every box sits under the curve.',
    },
    {
      prompt: 'What is the definite integral of sin(x) from −π to π?',
      choices: ['2', '−2', '0', 'π'],
      answerIndex: 2,
      explanation: 'The bump on [0, π] adds +2 and the trough on [−π, 0] adds −2, so the net signed area is 0.',
    },
    {
      prompt: 'What turns a Riemann sum into the exact definite integral?',
      choices: [
        'Using taller rectangles',
        'Letting n → ∞ so that Δx → 0',
        'Using only right endpoints',
        'Rounding f(x) to whole numbers',
      ],
      answerIndex: 1,
      explanation: 'The definite integral is the limit of the Riemann sums as the number of slices grows without bound.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Fill with boxes',
    title: 'Thinner boxes fill the area under x²',
    tone: 'blue',
    body: [
      'Cover the area under y = x² from 0 to 2 with n boxes, each as tall as the curve at its [[blue|left edge]].',
      'Double n each frame. The boxes hug the curve tighter and their total climbs toward the exact area **8/3 ≈ 2.6667**.',
    ],
    scene: rampPlot('Left Riemann sums for x² on [0, 2]', [
      riemannFrame(2, 'left', 'n = 2: boxes of width 1, heights f(0) = 0 and f(1) = 1. Total 1, far below.'),
      riemannFrame(4, 'left', 'n = 4: width 0.5, heights 0, 0.25, 1, 2.25. Their sum × 0.5 = 1.75.'),
      riemannFrame(8, 'left', 'n = 8: width 0.25. The gaps under the curve shrink: 2.1875.'),
      riemannFrame(16, 'left', 'n = 16: width 0.125. Now 2.4219, closing in on 2.6667.'),
      {
        hint: 'n → ∞: the boxes fill the area exactly. That limit is the integral, 8/3 ≈ 2.6667.',
        shade: { curve: 0, from: 0, to: 2, tone: 'green' },
        board: [
          { label: 'n', value: '→ ∞' },
          { label: 'Δx', value: '→ 0' },
          { label: 'area', value: '8/3 ≈ 2.6667', tone: 'green' },
        ],
        say: { text: 'the limit of the sums is the integral', tone: 'green' },
      },
    ]),
  },
  doodles: {
    title: 'Area from thin rectangles',
    kicker: 'Paint the side of a curved ramp, one strip at a time, until the gaps vanish',
    steps: [
      {
        id: 'story',
        label: 'Paint under a curve',
        title: 'How much paint for a curved ramp?',
        tone: 'teal',
        body: [
          'A skate ramp’s side is shaped like **y = x²** for x from 0 to 2 metres. You need its area to buy the right amount of paint.',
          'Rectangles are easy: width × height. But the ramp’s top [[orange|keeps bending]], so no single height works.',
        ],
        scene: {
          kind: 'story',
          headline: 'Area under y = x² from 0 to 2',
          props: [
            { icon: 'roller', label: 'Paint roller', sub: 'paints rectangles', tone: 'blue' },
            { icon: 'mountain', label: 'Curved ramp', sub: 'y = x², 0 to 2', tone: 'orange' },
            { icon: 'magnifier', label: 'Exact area?', sub: 'no formula yet', tone: 'purple' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'paint', tone: 'faint' },
            { from: 1, to: 2, label: 'how much?', tone: 'faint' },
          ],
          footer: 'Slice the ramp into thin strips and add them up.',
        },
      },
      {
        id: 'two-ways',
        label: 'One box or many',
        title: 'One big box or many thin ones?',
        tone: 'pink',
        body: [
          'One box as tall as the ramp’s end, f(2) = 4, gives 2 × 4 = **8**: three times too much.',
          'Many thin boxes hug the curve. Add up f(xᵢ) · Δx and let the boxes get thinner: the total heads to [[green|8/3 ≈ 2.6667]].',
        ],
        scene: {
          kind: 'cards',
          headline: 'Two ways to measure the ramp',
          cards: [
            {
              title: 'One big box',
              lines: ['height f(2) = 4', 'area 2 × 4 = 8', 'way too much'],
              value: '8',
              tone: 'red',
              icon: 'box',
            },
            {
              title: 'Many thin boxes',
              lines: ['n strips of width Δx', 'add up f(xᵢ) · Δx', 'n → ∞: exact'],
              value: '8/3',
              tone: 'green',
              icon: 'chart',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'slices',
        label: 'Thinner slices',
        title: 'More slices, thinner boxes',
        tone: 'blue',
        body: [
          'Cut [0, 2] into n equal slices: each has width **Δx = (2 − 0) ÷ n**.',
          'Double n and every box gets half as wide. As [[blue|n → ∞]], Δx → 0.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Slice width Δx = 2 ÷ n',
          icon: 'roller',
          rows: [
            { left: 'n = 2', right: 'Δx = 1' },
            { left: 'n = 4', right: 'Δx = 0.5' },
            { left: 'n = 16', right: 'Δx = 0.125' },
            { left: 'n = 1000', right: 'Δx = 0.002' },
          ],
        },
      },
      {
        id: 'left-and-right',
        label: 'Squeeze both sides',
        title: 'Left boxes under, right boxes over',
        tone: 'orange',
        body: [
          'Left sums take each slice’s height at its **left** edge; on a rising curve every box sits under it. Right sums use the **right** edge and poke above.',
          'The true area is trapped [[orange|between them]], and the gap shrinks as n grows.',
        ],
        scene: rampPlot('Left and right boxes under y = x²', [
          riemannFrame(4, 'left', 'n = 4, left edges: every box is under the curve. Total 1.75.'),
          riemannFrame(4, 'right', 'n = 4, right edges: every box pokes above. Total 3.75.'),
          riemannFrame(16, 'left', 'n = 16, left: 2.4219, still under.'),
          riemannFrame(16, 'right', 'n = 16, right: 2.9219, still over. The gap fell from 2 to 0.5.'),
        ]),
      },
      {
        id: 'table',
        label: 'The squeeze in numbers',
        title: 'Left and right close in on 8/3',
        tone: 'purple',
        body: [
          'The lab prints both sums for n = 2, 4, 8, 16 and 1000 (the boxes show them rounded to 2 decimals).',
          'Left climbs, right falls, and the gap between them is exactly 8 ÷ n. Both close in on [[purple|8/3 ≈ 2.67]].',
        ],
        scene: {
          kind: 'array',
          headline: 'Riemann sums for x² on [0, 2]',
          rows: [
            { label: 'n', values: [2, 4, 8, 16, 1000], showIndex: false },
            { label: 'left', values: [1, 1.75, 2.19, 2.42, 2.66], showIndex: false },
            { label: 'right', values: [5, 3.75, 3.19, 2.92, 2.67], showIndex: false },
          ],
          frames: table.map(([n, left, right, gap], at) => ({
            hint:
              at === table.length - 1
                ? 'n = 1000: left 2.6627 and right 2.6707 are only 0.008 apart, around 2.6667.'
                : `n = ${n}: left ${left}, right ${right}. Gap ${gap}.`,
            pointers: [{ at, label: 'n', tone: 'purple' as const }],
            marks: [{ from: at, to: at, row: 1, tone: 'blue' as const, style: 'ring' as const }],
            board: [
              { label: 'left', value: left, tone: 'blue' as const },
              { label: 'right', value: right, tone: 'orange' as const },
              { label: 'gap', value: gap, tone: 'purple' as const },
            ],
          })),
        },
      },
      {
        id: 'signed',
        label: 'Below counts negative',
        title: 'Net signed area: sin x on [−π, π]',
        tone: 'red',
        body: [
          'The integral counts area **above** the axis as positive and area **below** it as negative.',
          'For sin x from −π to π, the bump on [0, π] has area [[green|+2]] and the trough on [−π, 0] has [[red|−2]]. Net: 0.',
        ],
        scene: {
          kind: 'plot',
          headline: 'y = sin x from −π to π',
          x: { min: -3.2, max: 3.2, label: 'x' },
          y: { min: -1.5, max: 1.5, label: 'y' },
          curves: [{ points: sample(Math.sin, -Math.PI, Math.PI, 120), tone: 'purple', label: 'sin x' }],
          frames: [
            {
              hint: 'From 0 to π, sin x is above the axis: area +2.',
              shade: { curve: 0, from: 0, to: pi, tone: 'green' },
              board: [{ label: '0 to π', value: '+2', tone: 'green' }],
            },
            {
              hint: 'From −π to 0, sin x is below the axis: it counts as −2.',
              shade: { curve: 0, from: -pi, to: 0, tone: 'red' },
              board: [{ label: '−π to 0', value: '−2', tone: 'red' }],
            },
            {
              hint: 'Together: +2 + (−2) = 0. The integral measures net signed area.',
              board: [
                { label: '0 to π', value: '+2', tone: 'green' },
                { label: '−π to 0', value: '−2', tone: 'red' },
                { label: 'net', value: '0', tone: 'purple' },
              ],
              say: { text: 'above counts +, below counts −', tone: 'purple' },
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
          'riemann() is the paint roller: it slices [a, b], takes each box’s height from its left or right edge, and adds height × width.',
        ],
        note: 'The sums in Python carry tiny rounding errors; the 4-decimal prints hide them.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'def f(x)',
              note: 'the ramp’s edge: y = x²',
              tone: 'orange',
              role: 'setup',
              why: 'The curve whose area we want, from x = 0 to x = 2.',
            },
            {
              match: 'dx = (b - a) / n',
              note: 'slice width Δx = (b − a) ÷ n',
              tone: 'blue',
              role: 'setup',
              why: 'n equal slices of [a, b]: here Δx = 2 ÷ n.',
            },
            {
              match: 'start = a if side',
              note: 'left edge or right edge',
              tone: 'purple',
              role: 'branch',
              why: 'Right sums start one slice in, so each box is as tall as its [[purple|right]] edge.',
            },
            {
              match: 'return sum(',
              note: 'add up f(xᵢ) · Δx',
              tone: 'green',
              role: 'result',
              why: 'The Riemann sum: every box’s height times the shared width.',
            },
            {
              match: 'for n in (2, 4, 8, 16, 1000)',
              note: 'thinner and thinner boxes',
              tone: 'teal',
              role: 'loop',
              why: 'The same n as the doodles, plus 1000 to show how tight the squeeze gets.',
            },
            {
              match: 'print(f"exact',
              note: 'the limit: 8/3 ≈ 2.6667',
              tone: 'green',
              role: 'result',
              why: 'What both sums approach as n → ∞. The next lesson gets it in one line.',
            },
          ],
          cost: { time: 'n heights per sum → O(n)', space: 'one running total → O(1)' },
        },
      },
    ],
  },
  game: 'prefix-sum',
  similar: ['ext-math-integrals-fundamental-theorem', 'ext-math-limits-intuition'],
};
