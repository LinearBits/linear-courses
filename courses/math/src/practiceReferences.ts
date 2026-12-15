import type { PracticeReference } from '@linearbits/sdk/course-practice';
import { limitsDerivativesPracticeReferences } from './practiceReferences/limitsDerivatives.js';
import { integralsSeriesPracticeReferences } from './practiceReferences/integralsSeries.js';
import { calculusChallengesPracticeReferences } from './practiceReferences/calculusChallenges.js';
import { discreteProbabilityPracticeReferences } from './practiceReferences/discreteProbability.js';

export const practiceReferences: Readonly<Record<string, PracticeReference>> = {
  ...limitsDerivativesPracticeReferences,
  ...integralsSeriesPracticeReferences,
  ...calculusChallengesPracticeReferences,
  ...discreteProbabilityPracticeReferences,
};
