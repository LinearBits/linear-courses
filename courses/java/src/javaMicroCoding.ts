import {
  buildMicroCodingLessons,
  buildMicroCodingTopics,
  type MicroCodingLessonSpec,
  type MicroCodingTopicSpec,
} from '@linearbits/sdk/micro-coding-authoring';
import { valuesTypesLessons, valuesTypesTopic } from './lessons/valuesTypes.js';
import { arraysListsLessons, arraysListsTopic } from './lessons/arraysLists.js';
import { mapsSetsLessons, mapsSetsTopic } from './lessons/mapsSets.js';
import { controlFlowLessons, controlFlowTopic } from './lessons/controlFlow.js';
import { methodsRecursionLessons, methodsRecursionTopic } from './lessons/methodsRecursion.js';
import { classesReferencesLessons, classesReferencesTopic } from './lessons/classesReferences.js';
import { stacksQueuesLessons, stacksQueuesTopic } from './lessons/stacksQueues.js';
import { sortingSearchingLessons, sortingSearchingTopic } from './lessons/sortingSearching.js';
import { heapsUnionFindLessons, heapsUnionFindTopic } from './lessons/heapsUnionFind.js';
import { graphsTraversalLessons, graphsTraversalTopic } from './lessons/graphsTraversal.js';
import { dpBacktrackingLessons, dpBacktrackingTopic } from './lessons/dpBacktracking.js';
import { bitsMathStringsLessons, bitsMathStringsTopic } from './lessons/bitsMathStrings.js';
import {
  streamsGenericsConcurrencyLessons,
  streamsGenericsConcurrencyTopic,
} from './lessons/streamsGenericsConcurrency.js';

const chapters = [
  { topic: valuesTypesTopic, lessons: valuesTypesLessons },
  { topic: arraysListsTopic, lessons: arraysListsLessons },
  { topic: mapsSetsTopic, lessons: mapsSetsLessons },
  { topic: controlFlowTopic, lessons: controlFlowLessons },
  { topic: methodsRecursionTopic, lessons: methodsRecursionLessons },
  { topic: classesReferencesTopic, lessons: classesReferencesLessons },
  { topic: stacksQueuesTopic, lessons: stacksQueuesLessons },
  { topic: sortingSearchingTopic, lessons: sortingSearchingLessons },
  { topic: heapsUnionFindTopic, lessons: heapsUnionFindLessons },
  { topic: graphsTraversalTopic, lessons: graphsTraversalLessons },
  { topic: dpBacktrackingTopic, lessons: dpBacktrackingLessons },
  { topic: bitsMathStringsTopic, lessons: bitsMathStringsLessons },
  { topic: streamsGenericsConcurrencyTopic, lessons: streamsGenericsConcurrencyLessons },
] satisfies readonly {
  topic: MicroCodingTopicSpec;
  lessons: readonly MicroCodingLessonSpec[];
}[];

export const javaMicroCodingLessonSpecs: MicroCodingLessonSpec[] = chapters.flatMap(
  ({ lessons }) => lessons,
);

export const javaMicroCodingLessons = buildMicroCodingLessons(
  'java',
  'Java',
  javaMicroCodingLessonSpecs,
  {},
);

export const JAVA_MICRO_CODING_TOPICS = buildMicroCodingTopics(
  chapters.map(({ topic }) => topic),
  javaMicroCodingLessonSpecs,
);
