import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';
import { foundationAPracticeReferences } from './practiceReferences/foundationA.js';
import { foundationBPracticeReferences } from './practiceReferences/foundationB.js';
import { coreStructuresPracticeReferences } from './practiceReferences/coreStructures.js';
import { algorithmsPracticeReferences } from './practiceReferences/algorithms.js';

export const practiceReferences: Readonly<Record<string, PracticeReference>> = {
  ...foundationAPracticeReferences,
  ...foundationBPracticeReferences,
  ...coreStructuresPracticeReferences,
  ...algorithmsPracticeReferences,
};
