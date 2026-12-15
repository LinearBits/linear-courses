import type { AuthoredCourseNavigation } from '@linearbits/sdk/course-authoring';

export const presentation = {
  summary: 'Build intuition for limits, slopes, accumulated change, and infinite series with graphs and runnable examples, then count, reason about chance, and compute with remainders.',
  accent: { c1: '#bd7141', c2: '#915230' },
  chapters: {
    'ext-math-limits': {
      description: 'Follow a graph from both sides of a point, test continuity, rank asymptotic growth rates at infinity, and trap oscillating functions with the Squeeze Theorem.',
      icon: 'MoveHorizontal',
    },
    'ext-math-derivatives': {
      description: 'Shrink a secant into a tangent, compute derivatives with rules, find extrema with critical points, and differentiate implicit curves and coupled related rates.',
      icon: 'TrendingUp',
    },
    'ext-math-integrals': {
      description: 'Add signed rectangles to approximate accumulated change, evaluate exact areas with antiderivatives and u-substitution, and extend integrals to probability densities.',
      icon: 'Sigma',
    },
    'ext-math-series': {
      description: 'Add infinitely many terms, approximate functions with Taylor polynomials, solve equations with Newton\'s method, and bound alternating series remainders.',
      icon: 'Infinity',
    },
    'ext-math-discrete-probability': {
      description: 'Combine sets and implications, count arrangements and selections, compute exact probabilities and expected values, and work modulo m with gcd, inverses and fast powers.',
      icon: 'Dices',
    },
  },
} satisfies AuthoredCourseNavigation;
