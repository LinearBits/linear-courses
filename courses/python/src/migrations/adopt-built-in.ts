import type { PackCourseMigration } from '@linearbits/plugin-sdk';

export const adoptBuiltInCourse = {
  id: 'adopt-built-in-course',
  kind: 'adopt-course',
  courseId: 'python-micro-coding',
} satisfies PackCourseMigration;
