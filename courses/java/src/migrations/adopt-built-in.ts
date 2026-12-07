import type { PackCourseMigration } from '@linearbits/plugin-sdk';

export const adoptBuiltInCourse = {
  id: 'adopt-built-in-course',
  kind: 'adopt-course',
  courseId: 'java-micro-coding',
} satisfies PackCourseMigration;
