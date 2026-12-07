import type { CourseCalculatorSpec } from '@linearbits/plugin-sdk/course-toolkit';

export const calculators: readonly CourseCalculatorSpec[] = [
    {
      id: 'calculus-secant-riemann-plotter',
      title: 'Live Secant-to-Tangent & Midpoint Riemann Plotter',
      summary:
        'Drag x₀, step size h, and slice count N on an interactive HTML5 canvas to watch the dashed pink secant tilt into f′(x₀) while green midpoint Riemann bars fill ∫₀² f(x) dx.',
      preset: 'math-calculus-plotter',
      inputs: [
        {
          id: 'fn',
          label: 'Target function f(x)',
          kind: 'select',
          defaultValue: 'x2',
          options: [
            { value: 'x2', label: 'f(x) = x²' },
            { value: 'sin', label: 'f(x) = 2 sin(x)' },
            { value: 'cubic', label: 'f(x) = 0.25x³ - x' },
          ],
        },
        {
          id: 'x0',
          label: 'Anchor point x₀',
          kind: 'range',
          min: -2,
          max: 2,
          step: 0.25,
          defaultValue: 1,
        },
        {
          id: 'h',
          label: 'Secant step h',
          kind: 'range',
          min: 0.05,
          max: 1.5,
          step: 0.05,
          defaultValue: 0.5,
        },
        {
          id: 'riemannN',
          label: 'Midpoint Riemann bars N on [0, 2]',
          kind: 'range',
          min: 2,
          max: 32,
          step: 2,
          defaultValue: 8,
        },
      ],
      notes: [
        'Shrink h from 1.50 down to 0.05 on f(x) = x² at x₀ = 1: the forward secant slope 2x₀ + h drops linearly from 3.5000 toward f′(1) = 2.0000.',
        'Switch to f(x) = 0.25x³ - x and slide x₀ across ±1.15 to watch the tangent flatten near the critical points where 0.75x² - 1 = 0.',
        'Double N from 8 to 16 on [0, 2]: midpoint Riemann error shrinks by 4× (second-order O(Δx²) accuracy), approaching 8/3 ≈ 2.6667 for x².',
      ],
    },
  ];
