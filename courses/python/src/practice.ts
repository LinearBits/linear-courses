import type { CoursePractice } from '@linearbits/plugin-sdk/course-practice';
import { coreFoundationsPractice } from './practice/coreFoundations.js';
import { coreAlgorithmsPractice } from './practice/coreAlgorithms.js';
import { extendedPart1Practice } from './practice/extendedPart1.js';
import { extendedPart2Practice } from './practice/extendedPart2.js';

export const practice = [
  ...coreFoundationsPractice,
  ...coreAlgorithmsPractice,
  ...extendedPart1Practice,
  ...extendedPart2Practice,
] satisfies readonly CoursePractice[];
