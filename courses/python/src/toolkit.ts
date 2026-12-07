import { defineCourseToolkit } from '@linearbits/plugin-sdk/course-toolkit';
import { decisionTree } from './toolkit/decisionTree.js';
import { calculators } from './toolkit/calculators.js';
import { comparisonMatrices } from './toolkit/matrices.js';
import { idiomTranslators } from './toolkit/idioms.js';
import { memoryInspectors } from './toolkit/memoryInspectors.js';
import { refactorClinics } from './toolkit/refactorClinics.js';
import { referenceDecks } from './toolkit/referenceDecks.js';
import { realWorldScenarios } from './toolkit/scenarios.js';

export const toolkit = defineCourseToolkit({
  schema: 1,
  courseId: 'python-micro-coding',
  title: 'Python Data-Model & Stdlib Workbench',
  subtitle:
    'Interactive CPython container cost simulators, stdlib decision wizards, PyObject reference tracers, and Pythonic refactoring clinics.',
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
