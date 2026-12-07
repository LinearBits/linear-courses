import type { PackCourseMigration } from '@linearbits/plugin-sdk';

export const transferCalculusProgress = {
  id: 'transfer-built-in-calculus-progress',
  kind: 'move-course-progress',
  sourceCourseId: 'mathematics',
  courseId: 'ext-math-calculus',
  topics: [
    { from: 'math-limits', to: 'ext-math-limits' },
    { from: 'math-derivatives', to: 'ext-math-derivatives' },
    { from: 'math-integrals', to: 'ext-math-integrals' },
  ],
  drafts: [{ from: 'lesson-math-limits-intuition-lab', to: 'lesson-ext-math-limits-intuition-lab' }],
  items: [
    { from: 'math-limits-intuition', to: 'ext-math-limits-intuition' },
    { from: 'math-limits-continuity', to: 'ext-math-limits-continuity' },
    { from: 'math-limits-checkpoint', to: 'ext-math-limits-checkpoint' },
    { from: 'math-derivatives-tangents', to: 'ext-math-derivatives-tangents' },
    { from: 'math-derivatives-rules', to: 'ext-math-derivatives-rules' },
    { from: 'math-derivatives-optimization', to: 'ext-math-derivatives-optimization' },
    { from: 'math-derivatives-checkpoint', to: 'ext-math-derivatives-checkpoint' },
    { from: 'math-integrals-riemann', to: 'ext-math-integrals-riemann' },
    { from: 'math-integrals-fundamental-theorem', to: 'ext-math-integrals-fundamental-theorem' },
    { from: 'math-integrals-checkpoint', to: 'ext-math-integrals-checkpoint' },
    { from: 'mathematics-checkpoint', to: 'ext-math-capstone-checkpoint' },
  ],
} satisfies PackCourseMigration;
