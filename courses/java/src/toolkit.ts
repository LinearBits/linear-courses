import { defineCourseToolkit, type CourseToolkit } from '@linearbits/plugin-sdk/course-toolkit';
import { decisionTree } from './toolkit/decisionTree.js';
import { calculators } from './toolkit/calculators.js';
import { comparisonMatrices } from './toolkit/matrices.js';
import { idiomTranslators } from './toolkit/idioms.js';
import { memoryInspectors } from './toolkit/memoryInspectors.js';
import { refactorClinics } from './toolkit/refactorClinics.js';
import { referenceDecks } from './toolkit/referenceDecks.js';
import { realWorldScenarios } from './toolkit/scenarios.js';

export const toolkit: CourseToolkit = defineCourseToolkit({
  schema: 1,
  courseId: 'java-micro-coding',
  title: 'Java & JVM Collections Workbench',
  subtitle:
    'Choose zero-overhead primitives and JDK collections, inspect HotSpot heap headers and ring buffers, and drill Java 15 idioms.',
  decisionTree,
  calculators,
  comparisonMatrices,
  idiomTranslators,
  memoryInspectors,
  refactorClinics,
  referenceDecks,
  realWorldScenarios,
});

export default toolkit;
