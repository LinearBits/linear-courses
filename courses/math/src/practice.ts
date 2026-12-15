import type { CoursePractice } from '@linearbits/sdk/course-practice';
import { limitsDerivativesPractice } from './practice/limitsDerivatives.js';
import { integralsSeriesPractice } from './practice/integralsSeries.js';

export const practice = [
  ...limitsDerivativesPractice,
  ...integralsSeriesPractice,
] satisfies readonly CoursePractice[];
