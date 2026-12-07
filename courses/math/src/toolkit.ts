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
  courseId: 'ext-math-calculus',
  title: 'Calculus & Numerical Analysis Workbench',
  subtitle:
    'Interactive secant-to-tangent & Riemann canvas plotter, symbolic-to-numerical translator, convergence wizard, and theorem deck.',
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
