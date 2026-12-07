import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, num, r3, sample } from './helpers.js';

export const lab = practice({
  code: `import math

for x in (0.5, 0.1, 0.02, 0.005):
    val = x * x * math.sin(1 / x)
    bound = x * x
    print(f"x = {x:<5}: -x^2 = {-bound:>9.6f} <= x^2 sin(1/x) = {val:>9.6f} <= +x^2 = {bound:.6f}")

for t in (0.5, 0.1, 0.01, 0.001):
    print(f"theta = {t:<5}: cos = {math.cos(t):.6f} <= sin(t)/t = {math.sin(t) / t:.6f} <= 1")
`,
  caption: 'Parabolic walls pinch x² sin(1/x) to 0, and cos θ ≤ sin(θ)/θ ≤ 1 pinches to 1',
  expectedStdout:
    'x = 0.5  : -x^2 = -0.250000 <= x^2 sin(1/x) =  0.227324 <= +x^2 = 0.250000\n' +
    'x = 0.1  : -x^2 = -0.010000 <= x^2 sin(1/x) = -0.005440 <= +x^2 = 0.010000\n' +
    'x = 0.02 : -x^2 = -0.000400 <= x^2 sin(1/x) = -0.000105 <= +x^2 = 0.000400\n' +
    'x = 0.005: -x^2 = -0.000025 <= x^2 sin(1/x) = -0.000022 <= +x^2 = 0.000025\n' +
    'theta = 0.5  : cos = 0.877583 <= sin(t)/t = 0.958851 <= 1\n' +
    'theta = 0.1  : cos = 0.995004 <= sin(t)/t = 0.998334 <= 1\n' +
    'theta = 0.01 : cos = 0.999950 <= sin(t)/t = 0.999983 <= 1\n' +
    'theta = 0.001: cos = 1.000000 <= sin(t)/t = 1.000000 <= 1\n',
  challenge:
    'Replace x * x with abs(x) so the funnel becomes -|x| <= |x| sin(1/x) <= |x|, and predict whether the limit at 0 is still 0.',
});

const upperCurve = sample((x) => x * x, -0.6, 0.6, 120);
const lowerCurve = sample((x) => -x * x, -0.6, 0.6, 120);
const squeezed = (x: number) => (Math.abs(x) < 0.002 ? 0 : x * x * Math.sin(1 / x));
const waveCurve = sample(squeezed, -0.6, 0.6, 220);

function pinchFrame(x: number, hint: string): DoodlePlotFrame {
  const b = r3(x * x);
  const y = r3(squeezed(x));
  return {
    hint,
    points: [
      { x: r3(x), y: b, tone: 'green' },
      { x: r3(x), y: -b, tone: 'green' },
      { x: r3(x), y, tone: 'blue', label: `x = ${num(x, 3)}` },
    ],
    segments: [{ from: [r3(x), -b], to: [r3(x), b], tone: 'orange', dashed: true }],
    board: [
      { label: '−x²', value: num(-x * x, 5), tone: 'green' },
      { label: 'x² sin(1/x)', value: num(squeezed(x), 5), tone: 'blue' },
      { label: '+x²', value: num(x * x, 5), tone: 'green' },
    ],
  };
}

const funnelPlot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { min: -0.6, max: 0.6, label: 'x' },
  y: { min: -0.4, max: 0.4, label: 'y' },
  curves: [
    { points: upperCurve, tone: 'green', dashed: true, label: '+x²' },
    { points: lowerCurve, tone: 'green', dashed: true, label: '−x²' },
    { points: waveCurve, tone: 'blue', label: 'x² sin(1/x)' },
  ],
  frames,
});

const cosCurve = sample((t) => Math.cos(t), -1.2, 1.2, 120);
const sincCurve = sample((t) => (Math.abs(t) < 0.001 ? 1 : Math.sin(t) / t), -1.2, 1.2, 120);
const oneCurve = sample(() => 1, -1.2, 1.2, 40);

export const book: PackLessonBook = {
  definition: {
    keyword: 'Squeeze theorem',
    examples: ['−x² ≤ x² sin(1/x) ≤ x² → 0', 'cos θ ≤ sin(θ)/θ ≤ 1 → 1', 'g(x) ≤ f(x) ≤ h(x) near c'],
  },
  comic: {
    title: 'Is any bounded wave squeezed?',
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: '-1 <= math.sin(1 / 0.001) <= 1',
        output: 'True',
        bubble: 'sin(1/x) stays between −1 and 1 forever, so its limit at 0 is squeezed!',
      },
      {
        speaker: 'b',
        mood: 'happy',
        code: 'round(0.001**2 * math.sin(1000), 7)',
        output: '8e-07',
        bubble: '−1 and 1 never meet! Multiply by x² so both walls pinch to the same 0.',
      },
    ],
  },
  quiz: [
    {
      prompt: 'Suppose g(x) ≤ f(x) ≤ h(x) for all x ≠ c near c. What else is needed for the Squeeze Theorem to prove lim(x → c) f(x) = L?',
      choices: [
        'f(c) must be defined and equal L',
        'Both lim(x → c) g(x) = L and lim(x → c) h(x) = L',
        'f(x) must stop oscillating near c',
        'g(x) and h(x) must be polynomials',
      ],
      answerIndex: 1,
      explanation:
        'When the lower ceiling and upper floor approach the exact same limit L as x → c, f(x) is trapped between them and must also approach L, even if f(c) is undefined.',
    },
    {
      prompt: 'Why does lim(x → 0) x² sin(1/x) equal 0 even though sin(1/x) has no limit at 0?',
      choices: [
        'Because sin(1/0) evaluates to 0',
        'Because −1 ≤ sin(1/x) ≤ 1 implies −x² ≤ x² sin(1/x) ≤ x², and both ±x² → 0',
        'Because product limits always split into lim(x²) · lim(sin(1/x))',
        'Because x² grows faster than 1/x as x → 0',
      ],
      answerIndex: 1,
      explanation:
        'You cannot split the product because lim sin(1/x) does not exist, but multiplying −1 ≤ sin(1/x) ≤ 1 by x² ≥ 0 traps the product inside [−x², x²], whose gap shrinks to 0.',
    },
    {
      prompt: 'What geometric inequality squeezes sin(θ)/θ as θ → 0?',
      choices: [
        '0 ≤ sin(θ)/θ ≤ θ',
        '−θ ≤ sin(θ)/θ ≤ θ',
        'cos θ ≤ sin(θ)/θ ≤ 1',
        '1 − θ ≤ sin(θ)/θ ≤ 1 + θ',
      ],
      answerIndex: 2,
      explanation:
        'Comparing an inscribed triangle, circular sector, and tangent triangle on the unit circle yields cos θ ≤ sin(θ)/θ ≤ 1; since cos 0 = 1, both bounds meet at 1.',
    },
    {
      prompt: 'If 4 − x² ≤ f(x) ≤ 4 + x² for all x ≠ 0, what is lim(x → 0) f(x)?',
      choices: ['4', '0', '2', 'Cannot tell without knowing f(0)'],
      answerIndex: 0,
      explanation:
        'Both 4 − x² and 4 + x² approach 4 as x → 0, trapping f(x) at 4 regardless of whether f(0) is defined.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Pinch the funnel',
    title: 'Parabolic walls crush the oscillation',
    tone: 'blue',
    body: [
      'Near x = 0, sin(1/x) swings faster and faster between −1 and +1, yet [[blue|x² sin(1/x)]] can never step outside the dashed funnel [[green|±x²]].',
      'Slide x toward 0: the vertical gap between −x² and +x² collapses to **0**, forcing the trapped wave to 0.',
    ],
    scene: funnelPlot('−x² ≤ x² sin(1/x) ≤ +x² near x = 0', [
      pinchFrame(0.5, 'x = 0.5: the corridor spans [−0.25, +0.25], and the curve sits at 0.2273.'),
      pinchFrame(0.3, 'x = 0.3: corridor narrows to [−0.09, +0.09]. The wave has less room to swing.'),
      pinchFrame(0.15, 'x = 0.15: corridor is [−0.0225, +0.0225]. More swings, tiny height.'),
      pinchFrame(0.05, 'x = 0.05: corridor is [−0.0025, +0.0025]. Both walls nearly touch.'),
      {
        hint: 'At x → 0 both −x² and +x² hit 0, leaving zero room: lim x² sin(1/x) = 0.',
        points: [{ x: 0, y: 0, tone: 'purple', open: true, label: 'limit 0' }],
        board: [
          { label: 'lower −x²', value: '→ 0', tone: 'green' },
          { label: 'upper +x²', value: '→ 0', tone: 'green' },
          { label: 'trapped f', value: '→ 0', tone: 'purple' },
        ],
        say: { text: 'both bounds meet at 0, so the limit is 0', tone: 'green' },
      },
    ]),
  },
  doodles: {
    title: 'Pinching wild oscillations to one point',
    kicker: 'Trap an unruly function between two simpler curves that meet at one limit',
    steps: [
      {
        id: 'story',
        label: 'Two closing walls',
        title: 'Walk a hallway that narrows to a door',
        tone: 'teal',
        body: [
          'Imagine zigzagging wildly down a hallway whose left and right walls curve inward until they meet at a single doorway.',
          'No matter how fast you weave left and right, if you stay **between the walls**, you must pass through [[green|that exact doorway]].',
        ],
        scene: {
          kind: 'story',
          headline: 'Upper and lower bounds that meet at L',
          props: [
            { icon: 'mountain', label: 'Lower g(x)', sub: 'approaches L', tone: 'green' },
            { icon: 'person', label: 'Wild f(x)', sub: 'g ≤ f ≤ h', tone: 'blue' },
            { icon: 'door', label: 'Target L', sub: 'upper h(x) → L', tone: 'purple' },
          ],
          arrows: [
            { from: 0, to: 2, label: 'pinches', tone: 'green' },
            { from: 1, to: 2, label: 'forced to L', tone: 'blue' },
          ],
          footer: 'You never need to simplify f(x) if simpler bounds meet.',
        },
      },
      {
        id: 'two-ways',
        label: 'Split or squeeze',
        title: 'Why the product limit law fails here',
        tone: 'pink',
        body: [
          'For x² sin(1/x), the product rule lim(A·B) = lim(A)·lim(B) is illegal because **lim sin(1/x) does not exist**.',
          'Instead, start from the universal sine bound [[green|−1 ≤ sin(1/x) ≤ 1]] and multiply all three parts by the nonnegative factor x².',
        ],
        scene: {
          kind: 'cards',
          headline: 'How to handle x² sin(1/x) as x → 0',
          cards: [
            {
              title: 'Split product',
              lines: ['lim x² · lim sin(1/x)', '0 × (does not exist)', 'illegal step!'],
              value: 'invalid',
              tone: 'red',
              icon: 'bomb',
            },
            {
              title: 'Build a funnel',
              lines: ['−1 ≤ sin(1/x) ≤ 1', '−x² ≤ f(x) ≤ +x²', 'both ±x² → 0'],
              value: 'proves 0',
              tone: 'green',
              icon: 'scale',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'funnel',
        label: 'Watch the corridor',
        title: '−x² and +x² meet at the origin',
        tone: 'blue',
        body: [
          'Because x² ≥ 0 for every real x, multiplying −1 ≤ sin(1/x) ≤ 1 by x² preserves both inequality signs.',
          'At x = 0.4 the gap is 0.32; at x = 0.1 it is 0.02; as x → 0 the corridor [[green|pinches shut]] at height 0.',
        ],
        scene: funnelPlot('The parabolic corridor ±x²', [
          pinchFrame(0.4, 'x = 0.4: corridor [−0.16, +0.16].'),
          pinchFrame(0.15, 'x = 0.15: corridor [−0.0225, +0.0225].'),
          {
            hint: 'At 0 there is a hole in x² sin(1/x), yet both walls meet at (0, 0).',
            points: [{ x: 0, y: 0, tone: 'green', open: true, label: 'limit 0' }],
            say: { text: 'lim x² sin(1/x) = 0 by Squeeze Theorem', tone: 'green' },
          },
        ]),
      },
      {
        id: 'sinc',
        label: 'sin(θ) ÷ θ → 1',
        title: 'The trig limit behind every sine slope',
        tone: 'purple',
        body: [
          'Direct substitution in sin(θ)/θ at θ = 0 gives 0/0, and polynomials cannot factor sin θ.',
          'Unit-circle geometry traps [[blue|sin(θ)/θ]] between [[orange|cos θ]] below and **1** above. As θ → 0, cos θ → 1, squeezing sin(θ)/θ to **1**.',
        ],
        scene: {
          kind: 'plot',
          headline: 'cos θ ≤ sin(θ)/θ ≤ 1 near θ = 0',
          x: { min: -1.2, max: 1.2, label: 'θ' },
          y: { min: 0.3, max: 1.1, label: 'y' },
          curves: [
            { points: oneCurve, tone: 'green', dashed: true, label: 'y = 1' },
            { points: cosCurve, tone: 'orange', dashed: true, label: 'cos θ' },
            { points: sincCurve, tone: 'blue', label: 'sin(θ)/θ' },
          ],
          frames: [
            {
              hint: 'θ = 0.8: cos(0.8) = 0.697, sin(0.8)/0.8 = 0.897, ceiling = 1.',
              points: [
                { x: 0.8, y: r3(Math.cos(0.8)), tone: 'orange' },
                { x: 0.8, y: r3(Math.sin(0.8) / 0.8), tone: 'blue' },
                { x: 0.8, y: 1, tone: 'green' },
              ],
              board: [
                { label: 'cos 0.8', value: '0.6967', tone: 'orange' },
                { label: 'sin/θ', value: '0.8967', tone: 'blue' },
              ],
            },
            {
              hint: 'θ = 0.2: cos(0.2) = 0.9801, sin(0.2)/0.2 = 0.9933, ceiling = 1.',
              points: [
                { x: 0.2, y: r3(Math.cos(0.2)), tone: 'orange' },
                { x: 0.2, y: r3(Math.sin(0.2) / 0.2), tone: 'blue' },
                { x: 0.2, y: 1, tone: 'green' },
              ],
              board: [
                { label: 'cos 0.2', value: '0.9801', tone: 'orange' },
                { label: 'sin/θ', value: '0.9933', tone: 'blue' },
              ],
            },
            {
              hint: 'θ → 0: cos θ climbs to 1 and meets the ceiling y = 1, pinching sin(θ)/θ to 1.',
              points: [{ x: 0, y: 1, tone: 'purple', open: true, label: 'limit 1' }],
              say: { text: 'cos θ → 1 and 1 → 1 force sin(θ)/θ → 1', tone: 'purple' },
            },
          ],
        },
      },
      {
        id: 'checklist',
        label: 'Three checks',
        title: 'What makes a valid squeeze proof',
        tone: 'orange',
        body: [
          'Every Squeeze Theorem argument checks three things. Miss either inequality or have bounds approach different numbers, and the trap stays open.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Squeeze proof checklist',
          rows: [
            { left: '1. Order', right: 'g ≤ f ≤ h (x ≠ c)' },
            { left: '2. Floor', right: 'lim g(x) = L' },
            { left: '3. Ceiling', right: 'lim h(x) = L' },
            { left: '4. Result', right: 'lim f(x) = L' },
          ],
          footer: 'f(c) itself never needs to exist.',
        },
      },
      {
        id: 'code',
        label: 'Doodles → code',
        title: 'From doodles to Python',
        tone: 'blue',
        body: [
          'The first loop samples x² sin(1/x) beside its ±x² walls as x shrinks hundredfold. The second loop watches cos θ rise toward 1 underneath sin(θ)/θ.',
        ],
        note: 'By θ = 0.001, cos θ and sin(θ)/θ both round to 1.000000 to six decimal places.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'for x in (0.5, 0.1, 0.02, 0.005)',
              note: 'step x closer to the hole at 0',
              tone: 'purple',
              role: 'loop',
              why: 'We cannot evaluate 1/0, so we inspect points approaching 0.',
            },
            {
              match: 'val = x * x * math.sin(1 / x)',
              note: 'wildly oscillating middle function',
              tone: 'blue',
              role: 'update',
              why: 'sin(1/x) flips sign rapidly, but x² scales its amplitude down.',
            },
            {
              match: 'bound = x * x',
              note: 'the envelope |f(x)| ≤ x²',
              tone: 'green',
              role: 'setup',
              why: 'Since |sin(1/x)| ≤ 1, the value always lies in [[green|[−x², +x²]]].',
            },
            {
              match: 'for t in (0.5, 0.1, 0.01, 0.001)',
              note: 'shrink angle θ in radians toward 0',
              tone: 'orange',
              role: 'loop',
              why: 'Calculus trig limits always measure θ in radians so arc length equals θ.',
            },
            {
              match: 'print(f"theta = {t:<5}',
              note: 'cos(t) ≤ sin(t)/t ≤ 1 pinches to 1',
              tone: 'green',
              role: 'result',
              why: 'As cos θ → 1, sin(θ)/θ has nowhere left to go except **1**.',
            },
          ],
          cost: { time: 'eight evaluations → O(1)', space: 'scalars only → O(1)' },
        },
      },
    ],
  },
  game: 'boundary-search',
  similar: ['ext-math-limits-intuition', 'ext-math-limits-continuity'],
};
