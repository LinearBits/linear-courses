import type { NotebookLessonContent } from './notebookTypes.js';
import { JAVA_MICRO_ALGORITHMS_1 } from './notebooks/javaMicroAlgorithms1.js';
import { JAVA_MICRO_ALGORITHMS_2 } from './notebooks/javaMicroAlgorithms2.js';
import { JAVA_MICRO_CONCURRENCY_1 } from './notebooks/javaMicroConcurrency1.js';
import { JAVA_MICRO_CORE_1 } from './notebooks/javaMicroCore1.js';
import { JAVA_MICRO_CORE_2 } from './notebooks/javaMicroCore2.js';
import { JAVA_MICRO_FLOW_1 } from './notebooks/javaMicroFlow1.js';
import { JAVA_MICRO_FLOW_2 } from './notebooks/javaMicroFlow2.js';
import { JAVA_MICRO_STRUCTURES_1 } from './notebooks/javaMicroStructures1.js';
import { JAVA_MICRO_STRUCTURES_2 } from './notebooks/javaMicroStructures2.js';

export const lessonNotebooks: Record<string, NotebookLessonContent> = {
  ...JAVA_MICRO_ALGORITHMS_1,
  ...JAVA_MICRO_ALGORITHMS_2,
  ...JAVA_MICRO_CORE_1,
  ...JAVA_MICRO_CORE_2,
  ...JAVA_MICRO_FLOW_1,
  ...JAVA_MICRO_FLOW_2,
  ...JAVA_MICRO_STRUCTURES_1,
  ...JAVA_MICRO_STRUCTURES_2,
  ...JAVA_MICRO_CONCURRENCY_1,
};
