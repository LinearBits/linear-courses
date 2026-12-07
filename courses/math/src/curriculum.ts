// The Calculus course: chapters, lessons, and checkpoints with their answer keys (topic definitions live in ./topics/ and lesson book extras in ./books/).
import type { PackCurriculum } from '@linearbits/plugin-sdk';
import { withCoursePractice } from '@linearbits/plugin-sdk/course-practice';
import { transferCalculusProgress } from './migrations/transfer-calculus-progress.js';
import { practice } from './practice.js';
import { practiceReferences } from './practiceReferences.js';
import { limitsTopic } from './topics/limits.js';
import { derivativesTopic } from './topics/derivatives.js';
import { integralsTopic } from './topics/integrals.js';
import { seriesTopic } from './topics/series.js';
import { capstoneTopic } from './topics/capstone.js';
import { PACK_ID, PACK_VERSION } from './version.js';

const curriculum: PackCurriculum = {
  packId: PACK_ID,
  version: PACK_VERSION,
  migrations: [transferCalculusProgress],
  courses: [
    {
      id: 'ext-math-calculus',
      title: 'Calculus',
      summary:
        "Single-variable calculus for CS and ML: limits, derivatives, optimization, integrals, series, Taylor polynomials, Newton's method.",
      topics: [limitsTopic, derivativesTopic, integralsTopic, seriesTopic, capstoneTopic],
    },
  ],
};

export default withCoursePractice(curriculum, practice, practiceReferences, 'python');
