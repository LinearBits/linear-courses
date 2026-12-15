// The Calculus course: chapters, lessons, and checkpoints with their answer keys (topic definitions live in ./topics/ and lesson book extras in ./books/).
import type { PackCurriculum } from '@linearbits/sdk/plugin';
import { withCoursePractice } from '@linearbits/sdk/course-practice';
import { transferCalculusProgress } from './migrations/transfer-calculus-progress.js';
import { practice } from './practice.js';
import { practiceReferences } from './practiceReferences.js';
import { limitsTopic } from './topics/limits.js';
import { derivativesTopic } from './topics/derivatives.js';
import { integralsTopic } from './topics/integrals.js';
import { seriesTopic } from './topics/series.js';
import { discreteTopic } from './topics/discrete.js';
import { capstoneTopic } from './topics/capstone.js';
import type { MathTopic } from './topics/types.js';
import { PACK_ID, PACK_VERSION } from './version.js';

const COURSE_ID = 'ext-math-calculus';

/** Derives skill IDs and checkpoint minutes the same way the language packs do. */
function withCatalogMetadata(topic: MathTopic): MathTopic {
  const assessment = topic.lessons?.length ? 'chapter-checkpoint' : 'course-checkpoint';
  return {
    ...topic,
    ...(topic.lessons
      ? {
          lessons: topic.lessons.map((lesson) => ({
            ...lesson,
            skillIds: [...new Set([topic.id, COURSE_ID, ...lesson.tags])],
          })),
        }
      : {}),
    ...(topic.checkpoints
      ? {
          checkpoints: topic.checkpoints.map((checkpoint) => ({
            ...checkpoint,
            estimatedMinutes: checkpoint.questions.length,
            skillIds: assessment === 'chapter-checkpoint' ? [topic.id, COURSE_ID, assessment] : [COURSE_ID, assessment],
          })),
        }
      : {}),
  };
}

const curriculum: PackCurriculum = {
  packId: PACK_ID,
  version: PACK_VERSION,
  migrations: [transferCalculusProgress],
  courses: [
    {
      id: COURSE_ID,
      title: 'Calculus',
      summary:
        "Single-variable calculus for CS and ML: limits, derivatives, optimization, integrals, series, Taylor polynomials, Newton's method, plus the discrete math and probability behind algorithms.",
      topics: [limitsTopic, derivativesTopic, integralsTopic, seriesTopic, discreteTopic, capstoneTopic].map(withCatalogMetadata),
    },
  ],
};

export default withCoursePractice(curriculum, practice, practiceReferences, 'python');
