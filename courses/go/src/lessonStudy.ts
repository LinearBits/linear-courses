// Animate scenes and Dojo games for each lesson's study row. Keyed by lesson ID;
// lessons that teach the same idea in the Go, Java and Python courses share a scene.
import type { CourseLessonStudy } from '@linearbits/sdk/course-practice';
import { valuesTypesLessonStudy } from './lessonStudy/valuesTypes.js';
import { arraysSlicesLessonStudy } from './lessonStudy/arraysSlices.js';
import { mapsSetsLessonStudy } from './lessonStudy/mapsSets.js';
import { controlFlowLessonStudy } from './lessonStudy/controlFlow.js';
import { functionsRecursionLessonStudy } from './lessonStudy/functionsRecursion.js';
import { structsPointersLessonStudy } from './lessonStudy/structsPointers.js';
import { stacksQueuesLessonStudy } from './lessonStudy/stacksQueues.js';
import { sortingSearchingLessonStudy } from './lessonStudy/sortingSearching.js';
import { heapsUnionFindLessonStudy } from './lessonStudy/heapsUnionFind.js';
import { graphsTraversalLessonStudy } from './lessonStudy/graphsTraversal.js';
import { dpBacktrackingLessonStudy } from './lessonStudy/dpBacktracking.js';
import { bitsMathStringsLessonStudy } from './lessonStudy/bitsMathStrings.js';
import { concurrencyTestingLessonStudy } from './lessonStudy/concurrencyTesting.js';

export const lessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  ...valuesTypesLessonStudy,
  ...arraysSlicesLessonStudy,
  ...mapsSetsLessonStudy,
  ...controlFlowLessonStudy,
  ...functionsRecursionLessonStudy,
  ...structsPointersLessonStudy,
  ...stacksQueuesLessonStudy,
  ...sortingSearchingLessonStudy,
  ...heapsUnionFindLessonStudy,
  ...graphsTraversalLessonStudy,
  ...dpBacktrackingLessonStudy,
  ...bitsMathStringsLessonStudy,
  ...concurrencyTestingLessonStudy,
};
