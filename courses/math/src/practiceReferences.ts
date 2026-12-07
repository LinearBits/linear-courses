import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';
import { limitsDerivativesPracticeReferences } from './practiceReferences/limitsDerivatives.js';
import { integralsSeriesPracticeReferences } from './practiceReferences/integralsSeries.js';

export const practiceReferences: Readonly<Record<string, PracticeReference>> = {
  ...limitsDerivativesPracticeReferences,
  ...integralsSeriesPracticeReferences,
};
