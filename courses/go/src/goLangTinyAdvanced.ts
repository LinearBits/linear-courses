import type { LessonDef } from './types.js';
import {
  buildGoTinySection,
  type GoTinyLessonTopic,
} from './lessons/goLessonFactory.js';
import { stacksQueuesMeta, stacksQueuesSpecs } from './lessons/stacksQueues.js';
import { sortingSearchingMeta, sortingSearchingSpecs } from './lessons/sortingSearching.js';
import { heapsUnionFindMeta, heapsUnionFindSpecs } from './lessons/heapsUnionFind.js';
import { graphsTraversalMeta, graphsTraversalSpecs } from './lessons/graphsTraversal.js';
import { dpBacktrackingMeta, dpBacktrackingSpecs } from './lessons/dpBacktracking.js';
import { bitsMathStringsMeta, bitsMathStringsSpecs } from './lessons/bitsMathStrings.js';
import { concurrencyTestingMeta, concurrencyTestingSpecs } from './lessons/concurrencyTesting.js';

export type { GoTinyLessonTopic };

const section = buildGoTinySection([
  { topic: stacksQueuesMeta, lessons: stacksQueuesSpecs },
  { topic: sortingSearchingMeta, lessons: sortingSearchingSpecs },
  { topic: heapsUnionFindMeta, lessons: heapsUnionFindSpecs },
  { topic: graphsTraversalMeta, lessons: graphsTraversalSpecs },
  { topic: dpBacktrackingMeta, lessons: dpBacktrackingSpecs },
  { topic: bitsMathStringsMeta, lessons: bitsMathStringsSpecs },
  { topic: concurrencyTestingMeta, lessons: concurrencyTestingSpecs },
]);

export const goLangTinyAdvancedLessons: LessonDef[] = section.lessons;
export const GO_TINY_ADVANCED_TOPICS: GoTinyLessonTopic[] = section.topics;
