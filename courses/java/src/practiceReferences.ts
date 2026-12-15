import type { PracticeReference } from '@linearbits/sdk/course-practice';
import { coreFoundationsPracticeReferences } from './practiceReferences/coreFoundations.js';
import { coreAlgorithmsPracticeReferences } from './practiceReferences/coreAlgorithms.js';
import { extendedPart1PracticeReferences } from './practiceReferences/extendedPart1.js';
import { extendedPart2PracticeReferences } from './practiceReferences/extendedPart2.js';
import { streamsConcurrencyPracticeReferences } from './practiceReferences/streamsConcurrency.js';

export const practiceReferences: Readonly<Record<string, PracticeReference>> = {
  ...coreFoundationsPracticeReferences,
  ...coreAlgorithmsPracticeReferences,
  ...extendedPart1PracticeReferences,
  ...extendedPart2PracticeReferences,
  ...streamsConcurrencyPracticeReferences,
};
