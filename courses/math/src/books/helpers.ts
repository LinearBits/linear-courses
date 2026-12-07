import type { PackLessonBlock } from '@linearbits/plugin-sdk';

export type Point = [number, number];
export type CodeBlock = Extract<PackLessonBlock, { kind: 'code' }>;

/** Rounds to 3 decimals so sampled curves stay short and identical on every build. */
export const r3 = (value: number) => Math.round(value * 1000) / 1000;

/** A number as a board chip shows it: at most `digits` decimals, no trailing zeros, a real minus sign. */
export const num = (value: number, digits = 4) =>
  String(Number(value.toFixed(digits))).replace('-', '−');

/** n + 1 evenly spaced samples of f on [a, b]; a plot curve takes at most 240. */
export function sample(f: (x: number) => number, a: number, b: number, n = 120): Point[] {
  if (!Number.isInteger(n) || n < 1) {
    throw new RangeError('Curve samples require a positive integer interval count.');
  }
  const span = b - a;
  return Array.from({ length: n + 1 }, (_, i) => {
    const x = i === n ? b : a + span * (i / n);
    return [x, r3(f(x))];
  });
}

export interface Box {
  x: { min: number; max: number };
  y: { min: number; max: number };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/**
 * The piece of the line through `at` with slope `m` that stays inside the plot
 * box, optionally cut to x in [from, to]. Plot rules reject segment ends
 * outside the axes, so secants and tangents are clipped here.
 */
export function line(m: number, at: Point, box: Box, from = box.x.min, to = box.x.max) {
  const [x0, y0] = at;
  const xMin = Math.max(from, box.x.min);
  const xMax = Math.min(to, box.x.max);
  const { min: yMin, max: yMax } = box.y;
  let lo = xMin;
  let hi = xMax;
  if (m !== 0) {
    const a = x0 + (yMin - y0) / m;
    const b = x0 + (yMax - y0) / m;
    lo = Math.max(lo, Math.min(a, b));
    hi = Math.min(hi, Math.max(a, b));
  }
  if (lo > hi || (m === 0 && (y0 < yMin || y0 > yMax))) {
    throw new RangeError('The line does not intersect the requested plot area.');
  }
  const pointAt = (x: number): Point => [
    x,
    clamp(r3(y0 + m * (x - x0)), yMin, yMax),
  ];
  return { from: pointAt(lo), to: pointAt(hi) };
}

/** The lesson's Practice lab: one runnable Python block with its exact output. */
export function lab(spec: {
  code: string;
  caption: string;
  expectedStdout: string;
  challenge: string;
}): CodeBlock {
  return {
    kind: 'code',
    id: 'lab',
    lang: 'python',
    code: spec.code,
    caption: spec.caption,
    run: { stdin: '', expectedStdout: spec.expectedStdout, challenge: spec.challenge },
  };
}
