import type { DoodlePlotFrame, DoodlePlotScene, PackLessonBook } from '@linearbits/plugin-sdk';
import { lab as practice, line, num, r3, sample, type Box } from './helpers.js';

export const lab = practice({
  code: `import math

L, dx_dt = 10.0, 1.5                       # 10 m ladder, base pulled out at 1.5 m/s
for x in (2.0, 6.0, 8.0, 9.6):
    y = math.sqrt(L * L - x * x)
    dy_dt = -(x / y) * dx_dt               # from 2x(dx/dt) + 2y(dy/dt) = 0
    print(f"base x = {x:>3.1f} m, top y = {y:>3.1f} m -> dy/dt = {dy_dt:>7.3f} m/s")

x0, y0 = 3.0, 4.0                          # point on circle x^2 + y^2 = 25
print(f"circle at ({x0:.0f}, {y0:.0f}): radius slope {y0 / x0:.2f}, tangent slope {-x0 / y0:.2f}")
`,
  caption: 'A constant horizontal pull makes the ladder’s top accelerate downward as y shrinks',
  expectedStdout:
    'base x = 2.0 m, top y = 9.8 m -> dy/dt =  -0.306 m/s\n' +
    'base x = 6.0 m, top y = 8.0 m -> dy/dt =  -1.125 m/s\n' +
    'base x = 8.0 m, top y = 6.0 m -> dy/dt =  -2.000 m/s\n' +
    'base x = 9.6 m, top y = 2.8 m -> dy/dt =  -5.143 m/s\n' +
    'circle at (3, 4): radius slope 1.33, tangent slope -0.75\n',
  challenge:
    'Double dx_dt to 3.0 m/s and predict how every vertical speed dy/dt changes before you run it.',
});

const circleBox: Box = { x: { min: -6, max: 6 }, y: { min: -6, max: 6 } };
const topHalf = sample((x) => Math.sqrt(Math.max(0, 25 - x * x)), -5, 5, 120);
const botHalf = sample((x) => -Math.sqrt(Math.max(0, 25 - x * x)), -5, 5, 120);

function circleTangent(x: number, y: number, hint: string): DoodlePlotFrame {
  const m = -x / y;
  return {
    hint,
    points: [{ x: r3(x), y: r3(y), tone: 'orange', label: `(${num(x, 1)}, ${num(y, 1)})` }],
    segments: [
      { from: [0, 0], to: [r3(x), r3(y)], tone: 'blue', dashed: true, label: 'radius' },
      { ...line(m, [x, y], circleBox, x - 2.4, x + 2.4), tone: 'green', label: 'tangent' },
    ],
    board: [
      { label: 'point', value: `(${num(x, 1)}, ${num(y, 1)})` },
      { label: 'radius y/x', value: x === 0 ? 'vertical' : num(y / x, 2), tone: 'blue' },
      { label: 'dy/dx = −x/y', value: num(m, 2), tone: 'green' },
    ],
  };
}

const quarterArc = sample((x) => Math.sqrt(Math.max(0, 100 - x * x)), 0, 10, 120);

function ladderFrame(x: number, hint: string): DoodlePlotFrame {
  const y = Math.sqrt(100 - x * x);
  const dyDt = -(x / y) * 1.5;
  return {
    hint,
    points: [
      { x: r3(x), y: 0, tone: 'blue', label: 'base x' },
      { x: 0, y: r3(y), tone: 'red', label: 'top y' },
    ],
    segments: [{ from: [0, r3(y)], to: [r3(x), 0], tone: 'orange', label: '10 m' }],
    board: [
      { label: 'x, y', value: `${num(x, 1)}, ${num(y, 1)}`, tone: 'blue' },
      { label: 'dx/dt', value: '+1.5 m/s', tone: 'orange' },
      { label: 'dy/dt', value: `${num(dyDt, 2)} m/s`, tone: 'red' },
    ],
  };
}

const ladderPlot = (headline: string, frames: DoodlePlotFrame[]): DoodlePlotScene => ({
  kind: 'plot',
  headline,
  x: { min: 0, max: 11, label: 'x (m)' },
  y: { min: 0, max: 11, label: 'y (m)' },
  curves: [{ points: quarterArc, tone: 'purple', dashed: true, label: 'x² + y² = 100' }],
  frames,
});

export const book: PackLessonBook = {
  definition: {
    keyword: 'Implicit differentiation',
    examples: ['d/dx[y²] = 2y · dy/dx', 'x² + y² = r² → dy/dx = −x/y', '2x dx/dt + 2y dy/dt = 0'],
  },
  comic: {
    title: 'Never freeze x too early!',
    panels: [
      {
        speaker: 'a',
        mood: 'smug',
        code: '# Plug x = 6 in first: 36 + y^2 = 100\n# Differentiate: 0 + 2y(dy/dt) = 0',
        output: 'dy/dt = 0',
        bubble: 'At x = 6 I substituted 6² = 36 first, so dy/dt came out to 0!',
      },
      {
        speaker: 'b',
        mood: 'worried',
        code: 'x, y, vx = 6, 8, 1.5\n-(x / y) * vx',
        output: '-1.125',
        bubble: 'x is moving! Differentiate x² + y² = 100 first, then plug in the snapshot.',
      },
    ],
  },
  quiz: [
    {
      prompt: 'When differentiating y³ with respect to x while treating y = y(x), what does the chain rule produce?',
      choices: ['3y²', '3y² · (dy/dx)', 'y³ · (dy/dx)', '3x² · (dy/dx)'],
      answerIndex: 1,
      explanation:
        'Outer cube gives 3y², multiplied by the inner derivative d/dx[y] = dy/dx via the chain rule.',
    },
    {
      prompt: 'What is the tangent slope dy/dx on the circle x² + y² = 25 at the point (3, −4)?',
      choices: ['−3/4', '3/4', '4/3', '−4/3'],
      answerIndex: 1,
      explanation:
        '2x + 2y(dy/dx) = 0 gives dy/dx = −x/y = −3/(−4) = +3/4. In the fourth quadrant the circle climbs left-to-right.',
    },
    {
      prompt: 'A 10 m ladder satisfies x² + y² = 100. When x = 6 m, y = 8 m, and dx/dt = 2 m/s, what is dy/dt?',
      choices: ['−2 m/s', '−8/3 m/s', '−3/2 m/s', '+3/2 m/s'],
      answerIndex: 2,
      explanation:
        '2x(dx/dt) + 2y(dy/dt) = 0 gives dy/dt = −(x/y)(dx/dt) = −(6/8)(2) = −12/8 = −3/2 m/s.',
    },
    {
      prompt: 'Why must snapshot numbers like x = 6 be substituted AFTER differentiating in a related-rates problem?',
      choices: [
        'Substituting early turns changing variables into constants whose derivatives vanish',
        'The chain rule only works on symbolic letters',
        'Square roots cannot be differentiated numerically',
        'Implicit equations have no solutions until differentiated',
      ],
      answerIndex: 0,
      explanation:
        'x(t) is only 6 at one instant; replacing x(t) with the constant 6 erases its rate dx/dt = 2 m/s.',
    },
  ],
  animation: {
    id: 'animate',
    label: 'Sliding ladder',
    title: 'Constant pull, accelerating drop',
    tone: 'orange',
    body: [
      'A 10 m ladder leans against a wall while its base slides right at a steady **dx/dt = 1.5 m/s**.',
      'Because [[red|dy/dt = −(x/y) dx/dt]], as x grows and y shrinks toward the floor, the ratio x/y explodes and the top drops faster and faster.',
    ],
    scene: ladderPlot('10 m ladder with dx/dt = +1.5 m/s', [
      ladderFrame(2, 'x = 2 m, y = 9.80 m: nearly upright, so the top barely drops (−0.306 m/s).'),
      ladderFrame(6, 'x = 6 m, y = 8.0 m: dy/dt = −(6/8)(1.5) = −1.125 m/s.'),
      ladderFrame(7.071, '45° angle (x ≈ 7.07 m, y ≈ 7.07 m): vertical speed matches −1.5 m/s.'),
      ladderFrame(8, 'x = 8 m, y = 6.0 m: top now falls faster than the base moves (−2.0 m/s).'),
      {
        ...ladderFrame(9.6, 'x = 9.6 m, y = 2.8 m: dy/dt reaches −5.143 m/s—more than 3× the pull speed!'),
        say: { text: 'dy/dt = −(x/y) dx/dt blows up as y → 0', tone: 'red' },
      },
    ]),
  },
  doodles: {
    title: 'Slopes of curves and coupled motion',
    kicker: 'Differentiate equations without solving for y first, then link rates in time',
    steps: [
      {
        id: 'story',
        label: 'Coupled variables',
        title: 'Two measurements locked by geometry',
        tone: 'teal',
        body: [
          'Pull the bottom of a 10 m ladder away from a wall. You control **dx/dt**, and the rigid beam forces the top height y to drop.',
          'Because x² + y² = 100 holds at every instant t, differentiating the constraint links [[blue|dx/dt]] directly to [[red|dy/dt]].',
        ],
        scene: {
          kind: 'story',
          headline: 'One constraint locks two rates together',
          props: [
            { icon: 'person', label: 'Pull base x', sub: 'dx/dt = +1.5 m/s', tone: 'blue' },
            { icon: 'chain', label: 'x² + y² = 100', sub: 'rigid 10 m beam', tone: 'orange' },
            { icon: 'stairs', label: 'Top height y', sub: 'y′ = −(x/y) x′', tone: 'red' },
          ],
          arrows: [
            { from: 0, to: 1, label: 'changes x(t)', tone: 'blue' },
            { from: 1, to: 2, label: 'forces y(t)', tone: 'red' },
          ],
          footer: 'Related rates = implicit d/dt along a constraint.',
        },
      },
      {
        id: 'two-ways',
        label: 'Solve y or keep both',
        title: 'Explicit branches vs implicit elegance',
        tone: 'pink',
        body: [
          'Solving x² + y² = 25 for y splits the circle into ±√(25 − x²) with messy square-root chain rules.',
          '[[green|Implicit differentiation]] differentiates x² + y² = 25 straight away: 2x + 2y(dy/dx) = 0, giving **dy/dx = −x/y** on both halves at once.',
        ],
        scene: {
          kind: 'cards',
          headline: 'Two ways to find the slope on x² + y² = 25',
          cards: [
            {
              title: 'Solve y first',
              lines: ['y = ±√(25 − x²)', 'two separate formulas', 'root in denominator'],
              value: 'clumsy',
              tone: 'orange',
              icon: 'puzzle',
            },
            {
              title: 'Implicit d/dx',
              lines: ['2x + 2y · dy/dx = 0', 'dy/dx = −x / y', 'works on full curve'],
              value: 'clean',
              tone: 'green',
              icon: 'key',
              wins: true,
            },
          ],
        },
      },
      {
        id: 'circle',
        label: 'Circle tangents',
        title: 'Tangent is perpendicular to radius',
        tone: 'green',
        body: [
          'From the origin to (x, y), the radius has slope **y/x**. Implicit differentiation gives tangent slope **−x/y**.',
          'Their product is (y/x)(−x/y) = **−1**: calculus proves every circle tangent meets its radius at a right angle.',
        ],
        scene: {
          kind: 'plot',
          headline: 'Circle x² + y² = 25 and its tangents',
          x: { ...circleBox.x, label: 'x' },
          y: { ...circleBox.y, label: 'y' },
          curves: [
            { points: topHalf, tone: 'purple', label: 'x² + y² = 25' },
            { points: botHalf, tone: 'purple' },
          ],
          frames: [
            circleTangent(3, 4, 'At (3, 4): radius slope 4/3, tangent slope −3/4.'),
            circleTangent(0, 5, 'At (0, 5): −0/5 = 0, a flat horizontal tangent at the top.'),
            {
              ...circleTangent(4, -3, 'At (4, −3) on the lower half: dy/dx = −4/(−3) = +4/3, same formula!'),
              say: { text: '(y/x) · (−x/y) = −1: perpendicular everywhere', tone: 'green' },
            },
          ],
        },
      },
      {
        id: 'ladder-walk',
        label: 'Why falling speeds up',
        title: 'Watch x/y amplify the downward speed',
        tone: 'orange',
        body: [
          'On the 10 m ladder, dy/dt = −(x/y) dx/dt. Even with constant dx/dt = 1.5 m/s, the multiplier x/y grows from 0.20 to 3.43.',
        ],
        scene: ladderPlot('Snapshots of the sliding 10 m ladder', [
          ladderFrame(2, 'x = 2, y = 9.8: x/y ≈ 0.20, gentle drop −0.306 m/s.'),
          ladderFrame(6, 'x = 6, y = 8.0: x/y = 0.75, drop −1.125 m/s.'),
          ladderFrame(9.6, 'x = 9.6, y = 2.8: x/y ≈ 3.43, fast drop −5.143 m/s.'),
        ]),
      },
      {
        id: 'recipe',
        label: 'Four-step workflow',
        title: 'The related-rates recipe',
        tone: 'purple',
        body: [
          'Keep every changing quantity symbolic until step 3 is finished. Only substitute snapshot measurements in step 4.',
        ],
        scene: {
          kind: 'growth',
          headline: 'Related rates without traps',
          rows: [
            { left: '1. Relate', right: 'x² + y² = L²' },
            { left: '2. d/dt', right: '2x x′ + 2y y′ = 0' },
            { left: '3. Solve', right: 'y′ = −(x/y) x′' },
            { left: '4. Plug in', right: 'insert x, y, x′' },
          ],
          footer: 'Never plug changing numbers into step 1!',
        },
      },
      {
        id: 'code',
        label: 'Doodles → code',
        title: 'From doodles to Python',
        tone: 'blue',
        body: [
          'The loop computes y from the Pythagorean constraint and evaluates dy/dt = −(x/y)·dx_dt across four positions, then verifies the perpendicular slopes on x² + y² = 25.',
        ],
        note: 'Notice y = 0 would divide by zero: at the floor the circle has a vertical tangent.',
        scene: {
          kind: 'code',
          code: lab.code,
          notes: [
            {
              match: 'L, dx_dt = 10.0, 1.5',
              note: 'fixed 10 m beam, steady 1.5 m/s pull',
              tone: 'blue',
              role: 'setup',
              why: 'L is genuinely constant (dL/dt = 0), while x(t) grows at 1.5 m/s.',
            },
            {
              match: 'y = math.sqrt(L * L - x * x)',
              note: 'instantaneous height from x² + y² = L²',
              tone: 'purple',
              role: 'update',
              why: 'At x = 6 we get the 6-8-10 right triangle; at x = 9.6 we get 9.6-2.8-10.',
            },
            {
              match: 'dy_dt = -(x / y) * dx_dt',
              note: 'related-rates law 2x x′ + 2y y′ = 0',
              tone: 'red',
              role: 'result',
              why: 'Negative sign confirms y decreases while x increases; [[red|x/y]] amplifies the speed.',
            },
            {
              match: 'x0, y0 = 3.0, 4.0',
              note: 'point (3, 4) on x² + y² = 25',
              tone: 'orange',
              role: 'setup',
              why: '3² + 4² = 25 sits on the upper semicircle.',
            },
            {
              match: 'print(f"circle at',
              note: 'slopes 4/3 and −3/4 multiply to −1',
              tone: 'green',
              role: 'result',
              why: 'Radius slope y₀/x₀ = 1.33 and tangent slope −x₀/y₀ = −0.75 are perpendicular.',
            },
          ],
          cost: { time: 'four snapshots + one circle check → O(1)', space: 'scalars only → O(1)' },
        },
      },
    ],
  },
  game: 'running-scan',
  similar: ['ext-math-derivatives-rules', 'ext-math-derivatives-tangents'],
};
