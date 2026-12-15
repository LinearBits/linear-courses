import {
  appendCourseCheckpoint,
  applyCourseItemOverrides,
} from '@linearbits/sdk/course-authoring';
import { buildMicroCodingCourse } from '@linearbits/sdk/micro-coding-authoring';
import { checkpointMetadata as pythonMicroCheckpoint } from './checkpointMeta.js';
import { PYTHON_MICRO_CODING_TOPICS, pythonMicroCodingLessons } from './pythonMicroCoding.js';
import type { CourseDef } from './types.js';

// Patch-bump a lesson when its published text or answers are corrected.
const lessonContentVersions: Readonly<Record<string, string>> = {
  'python-micro-complete-script-output': '1.0.1',
  'python-micro-variable-shelf': '1.0.1',
  'python-micro-numbers-conversions': '1.0.1',
  'python-micro-lists-and-grids': '1.0.1',
  'python-micro-enumerate-mutation': '1.0.1',
  'python-micro-prefix-accumulation': '1.0.1',
  'python-micro-dict-crud': '1.0.1',
  'python-micro-sets-counter-grouping': '1.0.1',
  'python-micro-two-pointers-window': '1.0.1',
  'python-micro-function-contracts': '1.0.1',
  'python-micro-recursion-cache': '1.0.1',
  'python-micro-bare-binary-tree': '1.0.1',
  'python-micro-linked-list-reversal': '1.0.1',
  'python-micro-trie-node': '1.0.1',
  'python-micro-dataclass-protocol': '1.0.1',
  'python-micro-conditional-deque': '1.0.1',
  'python-micro-monotonic-deque': '1.0.1',
  'python-micro-sorting-keys': '1.0.1',
  'python-micro-bisect-bounds': '1.0.1',
  'python-micro-disjoint-set': '1.0.1',
  'python-micro-grid-flood-fill': '1.0.1',
  'python-micro-topological-dfs': '1.0.1',
  'python-micro-rolling-dp': '1.0.1',
  'python-micro-grid-dp-memo': '1.0.1',
  'python-micro-bits-xor-carry': '1.0.1',
  'python-micro-strings-bytes-parsing': '1.0.1',
  'python-micro-io-exceptions-assertions': '1.0.1',
  'python-micro-generators-iterators': '1.0.0',
  'python-micro-context-managers': '1.0.0',
  'python-micro-decorators': '1.0.0',
  'python-micro-async-await': '1.0.0',
  'python-micro-typing-generics': '1.0.0',
  'python-micro-packaging-venv': '1.0.0',
};

const pythonMicroCodingCourseBase = buildMicroCodingCourse({
  id: 'python-micro-coding',
  title: 'Python (Micro)',
  summary:
    'Master the small Python code shapes that combine into full algorithms and data-structure solutions.',
  icon: 'Braces',
  language: 'python',
  contentVersion: '1.0.0',
  topics: PYTHON_MICRO_CODING_TOPICS,
  lessons: pythonMicroCodingLessons,
});

const releaseCourse = appendCourseCheckpoint(pythonMicroCodingCourseBase, pythonMicroCheckpoint, [
  'Trace compact Python code using collections, control flow, and function calls.',
  'Choose the Python syntax shape that preserves an algorithmic invariant.',
]);

// Quote sentence-style titles instead of splicing them into SDK default objectives,
// and allocate 12 minutes for the final checkpoint spanning all twelve chapters.
export const pythonMicroCodingCourse: CourseDef = applyCourseItemOverrides(
  releaseCourse,
  pythonMicroCodingLessons,
  {
    lessonContentVersions,
    formatReadingObjective: (_item, title) =>
      `Predict, then verify, the output of the runnable example in “${title}”.`,
    checkpointEstimatedMinutes: { [pythonMicroCheckpoint.id]: 12 },
  },
);
