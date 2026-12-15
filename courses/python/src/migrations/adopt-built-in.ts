import type { PackCourseMigration } from '@linearbits/sdk/plugin';

export const adoptBuiltInCourse = {
  id: 'adopt-built-in-course',
  kind: 'adopt-course',
  courseId: 'python-micro-coding',
} satisfies PackCourseMigration;
