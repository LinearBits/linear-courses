import type { CoursePractice } from '@linearbits/plugin-sdk/course-practice';
import { foundationAPractice } from './practice/foundationA.js';
import { foundationBPractice } from './practice/foundationB.js';
import { coreStructuresPractice } from './practice/coreStructures.js';
import { algorithmsPractice } from './practice/algorithms.js';

export const practice = [
  ...foundationAPractice,
  ...foundationBPractice,
  ...coreStructuresPractice,
  ...algorithmsPractice,
] satisfies readonly CoursePractice[];
