import {
  appendCourseCheckpoint,
  applyCourseItemOverrides,
} from '@linearbits/sdk/course-authoring';
import type { CourseDef, ItemDef } from './types.js';
import { checkpointMetadata as goMicroCheckpoint } from './checkpointMeta.js';
import { GO_TINY_FOUNDATION_TOPICS, goLangTinyLessons } from './goLangTiny.js';
import { GO_TINY_ADVANCED_TOPICS, goLangTinyAdvancedLessons } from './goLangTinyAdvanced.js';

const topicSpecs = [...GO_TINY_FOUNDATION_TOPICS, ...GO_TINY_ADVANCED_TOPICS];

// Patch-bump a lesson when its published text or answers are corrected.
const lessonContentVersions: Readonly<Record<string, string>> = {
  'go-tiny-program-shape-output': '1.2.1',
  'go-tiny-variables-zero-values': '1.2.1',
  'go-tiny-constants-defined-types': '1.2.1',
  'go-tiny-arrays-grids': '1.2.1',
  'go-tiny-slice-make-append-copy': '1.2.2',
  'go-tiny-full-slice-capacity': '1.0.0',
  'go-tiny-prefix-accumulation': '1.2.1',
  'go-tiny-map-crud-comma-ok': '1.2.2',
  'go-tiny-deterministic-map-keys': '1.0.0',
  'go-tiny-sets-frequency-nested-maps': '1.2.1',
  'go-tiny-if-switch-scope': '1.2.1',
  'go-tiny-two-pointers-window': '1.2.1',
  'go-tiny-waitgroup-fan-in': '1.0.0',
  'go-tiny-recursion-memo-base-cases': '1.2.1',
  'go-tiny-struct-node-pointers': '1.2.2',
  'go-tiny-bare-binary-tree': '1.2.1',
  'go-tiny-linked-list-surgery': '1.2.1',
  'go-tiny-trie-map-children': '1.2.1',
  'go-tiny-method-sets-interfaces': '1.2.1',
  'go-tiny-conditional-queue': '1.2.1',
  'go-tiny-head-index-queue': '1.2.1',
  'go-tiny-monotonic-deque': '1.2.1',
  'go-tiny-sort-apis': '1.2.1',
  'go-tiny-binary-search-bounds': '1.2.1',
  'go-tiny-max-heap': '1.2.1',
  'go-tiny-disjoint-set': '1.2.1',
  'go-tiny-multi-source-bfs': '1.2.1',
  'go-tiny-grid-directions-flood-fill': '1.2.1',
  'go-tiny-rolling-dp': '1.2.1',
  'go-tiny-grid-dp-memo': '1.2.1',
  'go-tiny-backtracking-undo': '1.2.1',
  'go-tiny-bits-and-wide-numbers': '1.2.2',
  'go-tiny-strings-builder': '1.0.0',
  'go-tiny-io-errors-tests': '1.2.1',
  'go-tiny-channels-select': '1.0.0',
  'go-tiny-mutex-shared-state': '1.0.0',
  'go-tiny-context-cancellation': '1.0.0',
  'go-tiny-table-driven-tests': '1.0.0',
};

const allLessons = [...goLangTinyLessons, ...goLangTinyAdvancedLessons];
const authoredLessons = new Map(allLessons.map((lesson) => [lesson.id, lesson]));

function learningObjectivesFor(lessonId: string): string[] {
  const lesson = authoredLessons.get(lessonId);
  const keyPoints = (lesson?.blocks ?? []).flatMap((block) =>
    block.kind === 'keyPoints' ? block.points : [],
  );
  return [
    `Predict, then verify, the output of the runnable example in “${lesson?.title ?? lessonId}”.`,
    ...keyPoints.slice(0, 2).map((point) => `Apply this Go rule: ${point}`),
  ];
}

const goLangTinyCourseBase: CourseDef = applyCourseItemOverrides(
  {
    id: 'golang-tiny',
    title: 'Go (Micro)',
    summary:
      'Master the tiny Go code shapes that combine into full algorithms and data-structure solutions.',
    icon: 'Braces',
    topics: topicSpecs.map((topic) => ({
      id: topic.id,
      title: topic.title,
      summary: topic.summary,
      items: topic.lessonIds.map(
        (lessonId, lessonIndex): ItemDef => ({
          id: lessonId,
          kind: 'reading',
          prereqs: lessonIndex > 0 ? [topic.lessonIds[lessonIndex - 1]!] : [],
          curriculumRole: 'core',
          requiredForCompletion: true,
          skillIds: [topic.id, 'golang-tiny', ...(authoredLessons.get(lessonId)?.tags ?? [])],
          learningObjectives: learningObjectivesFor(lessonId),
          contentVersion: '1.2.0',
        }),
      ),
    })),
  },
  allLessons,
  { lessonContentVersions },
);

export const goLangTinyCourse = appendCourseCheckpoint(goLangTinyCourseBase, goMicroCheckpoint, [
  'Trace complete Go code using values, collections, control flow, functions, and pointers.',
  'Choose the Go stack, queue, search, heap, graph, DP, and string shapes that preserve an invariant.',
]);
