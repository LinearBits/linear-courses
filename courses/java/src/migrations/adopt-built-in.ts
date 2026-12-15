import type { PackCourseMigration } from '@linearbits/sdk/plugin';

export const adoptBuiltInCourse = {
  id: 'adopt-built-in-course',
  kind: 'adopt-course',
  courseId: 'java-micro-coding',
} satisfies PackCourseMigration;
