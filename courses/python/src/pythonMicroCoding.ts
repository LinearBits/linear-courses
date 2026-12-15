import {
  buildMicroCodingLessons,
  buildMicroCodingTopics,
  type MicroCodingLessonSpec,
  type MicroCodingTopicSpec,
} from '@linearbits/sdk/micro-coding-authoring';
import { valuesTypesLessons, valuesTypesTopic } from './lessons/valuesTypes.js';
import { listsGridsLessons, listsGridsTopic } from './lessons/listsGrids.js';
import { dictsSetsLessons, dictsSetsTopic } from './lessons/dictsSets.js';
import { controlFlowLessons, controlFlowTopic } from './lessons/controlFlow.js';
import { functionsRecursionLessons, functionsRecursionTopic } from './lessons/functionsRecursion.js';
import { classesReferencesLessons, classesReferencesTopic } from './lessons/classesReferences.js';
import { stacksQueuesLessons, stacksQueuesTopic } from './lessons/stacksQueues.js';
import { sortingSearchingLessons, sortingSearchingTopic } from './lessons/sortingSearching.js';
import { heapsUnionFindLessons, heapsUnionFindTopic } from './lessons/heapsUnionFind.js';
import { graphsTraversalLessons, graphsTraversalTopic } from './lessons/graphsTraversal.js';
import { dpBacktrackingLessons, dpBacktrackingTopic } from './lessons/dpBacktracking.js';
import { bitsMathStringsLessons, bitsMathStringsTopic } from './lessons/bitsMathStrings.js';
import { iteratorsResourcesLessons, iteratorsResourcesTopic } from './lessons/iteratorsResources.js';
import { asyncTypingPackagingLessons, asyncTypingPackagingTopic } from './lessons/asyncTypingPackaging.js';

const chapters = [
  { topic: valuesTypesTopic, lessons: valuesTypesLessons },
  { topic: listsGridsTopic, lessons: listsGridsLessons },
  { topic: dictsSetsTopic, lessons: dictsSetsLessons },
  { topic: controlFlowTopic, lessons: controlFlowLessons },
  { topic: functionsRecursionTopic, lessons: functionsRecursionLessons },
  { topic: classesReferencesTopic, lessons: classesReferencesLessons },
  { topic: stacksQueuesTopic, lessons: stacksQueuesLessons },
  { topic: sortingSearchingTopic, lessons: sortingSearchingLessons },
  { topic: heapsUnionFindTopic, lessons: heapsUnionFindLessons },
  { topic: graphsTraversalTopic, lessons: graphsTraversalLessons },
  { topic: dpBacktrackingTopic, lessons: dpBacktrackingLessons },
  { topic: bitsMathStringsTopic, lessons: bitsMathStringsLessons },
  { topic: iteratorsResourcesTopic, lessons: iteratorsResourcesLessons },
  { topic: asyncTypingPackagingTopic, lessons: asyncTypingPackagingLessons },
] satisfies readonly {
  topic: MicroCodingTopicSpec;
  lessons: readonly MicroCodingLessonSpec[];
}[];

export const pythonMicroCodingLessonSpecs: readonly MicroCodingLessonSpec[] = chapters.flatMap(
  ({ lessons }) => lessons,
);

export const pythonMicroCodingLessons = buildMicroCodingLessons(
  'python',
  'Python',
  pythonMicroCodingLessonSpecs,
  {},
);

export const PYTHON_MICRO_CODING_TOPICS = buildMicroCodingTopics(
  chapters.map(({ topic }) => topic),
  pythonMicroCodingLessonSpecs,
);
