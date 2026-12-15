// Animate scenes and Dojo games for each lesson's study row. Keyed by lesson ID;
// lessons that teach the same idea in the Go, Java and Python courses share a scene.
import type { CourseLessonStudy } from '@linearbits/sdk/course-practice';
import { valuesTypesLessonStudy } from './lessonStudy/valuesTypes.js';
import { listsGridsLessonStudy } from './lessonStudy/listsGrids.js';
import { dictsSetsLessonStudy } from './lessonStudy/dictsSets.js';
import { controlFlowLessonStudy } from './lessonStudy/controlFlow.js';
import { functionsRecursionLessonStudy } from './lessonStudy/functionsRecursion.js';
import { classesReferencesLessonStudy } from './lessonStudy/classesReferences.js';
import { stacksQueuesLessonStudy } from './lessonStudy/stacksQueues.js';
import { sortingSearchingLessonStudy } from './lessonStudy/sortingSearching.js';
import { heapsUnionFindLessonStudy } from './lessonStudy/heapsUnionFind.js';
import { graphsTraversalLessonStudy } from './lessonStudy/graphsTraversal.js';
import { dpBacktrackingLessonStudy } from './lessonStudy/dpBacktracking.js';
import { bitsMathStringsLessonStudy } from './lessonStudy/bitsMathStrings.js';
import { modernPythonLessonStudy } from './lessonStudy/modernPython.js';

export const lessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  ...valuesTypesLessonStudy,
  ...listsGridsLessonStudy,
  ...dictsSetsLessonStudy,
  ...controlFlowLessonStudy,
  ...functionsRecursionLessonStudy,
  ...classesReferencesLessonStudy,
  ...stacksQueuesLessonStudy,
  ...sortingSearchingLessonStudy,
  ...heapsUnionFindLessonStudy,
  ...graphsTraversalLessonStudy,
  ...dpBacktrackingLessonStudy,
  ...bitsMathStringsLessonStudy,
  ...modernPythonLessonStudy,
};
