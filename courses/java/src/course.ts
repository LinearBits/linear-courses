import {
  appendCourseCheckpoint,
  applyCourseItemOverrides,
} from '@linearbits/sdk/course-authoring';
import { buildMicroCodingCourse } from '@linearbits/sdk/micro-coding-authoring';
import { checkpointMetadata as javaMicroCheckpoint } from './checkpointMeta.js';
import { JAVA_MICRO_CODING_TOPICS, javaMicroCodingLessons } from './javaMicroCoding.js';

// Patch-bump a lesson when its published text or code is corrected. The 1.0.1
// review corrected the code layout of every lab, so all lessons moved together.
const LESSON_CONTENT_VERSION = '1.0.1';

// Lessons added after that review start at 1.0.0; list each one here.
const lessonContentVersions: Readonly<Record<string, string>> = {
  'java-micro-generic-classes-methods': '1.0.0',
  'java-micro-stream-pipelines-collectors': '1.0.0',
  'java-micro-executor-futures': '1.0.0',
  'java-micro-synchronized-concurrent-maps': '1.0.0',
};

const generatedCourse = buildMicroCodingCourse({
  id: 'java-micro-coding',
  title: 'Java (Micro)',
  summary:
    'Master the small Java code shapes that combine into full algorithms and data-structure solutions.',
  icon: 'Braces',
  language: 'java',
  contentVersion: LESSON_CONTENT_VERSION,
  topics: JAVA_MICRO_CODING_TOPICS,
  lessons: javaMicroCodingLessons,
});

const courseWithCheckpoint = appendCourseCheckpoint(generatedCourse, javaMicroCheckpoint, [
  'Trace compact Java code using collections, control flow, and method calls.',
  'Choose the Java syntax shape that preserves an algorithmic invariant.',
]);

// Quote sentence-style titles instead of splicing them into SDK default objectives,
// and allocate 15 minutes for the 15-question course checkpoint.
export const javaMicroCodingCourse = applyCourseItemOverrides(
  courseWithCheckpoint,
  javaMicroCodingLessons,
  {
    lessonContentVersions,
    formatReadingObjective: (_item, title) =>
      `Predict, then verify, the output of the runnable example in “${title}”.`,
    checkpointEstimatedMinutes: { [javaMicroCheckpoint.id]: 15 },
  },
);
