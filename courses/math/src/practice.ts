import type { CoursePractice } from '@linearbits/sdk/course-practice';
import { limitsDerivativesPractice } from './practice/limitsDerivatives.js';
import { integralsSeriesPractice } from './practice/integralsSeries.js';
import { calculusChallengesPractice } from './practice/calculusChallenges.js';
import { discreteProbabilityPractice } from './practice/discreteProbability.js';

export const practice = [
  ...limitsDerivativesPractice,
  ...integralsSeriesPractice,
  ...calculusChallengesPractice,
  ...discreteProbabilityPractice,
] satisfies readonly CoursePractice[];
