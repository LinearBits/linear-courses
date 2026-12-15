import type { CoursePractice } from '@linearbits/sdk/course-practice';
import { foundationAPractice } from './practice/foundationA.js';
import { foundationBPractice } from './practice/foundationB.js';
import { coreStructuresPractice } from './practice/coreStructures.js';
import { algorithmsPractice } from './practice/algorithms.js';
import { concurrencyTestingPractice } from './practice/concurrencyTesting.js';

export const practice = [
  ...foundationAPractice,
  ...foundationBPractice,
  ...coreStructuresPractice,
  ...algorithmsPractice,
  ...concurrencyTestingPractice,
] satisfies readonly CoursePractice[];
