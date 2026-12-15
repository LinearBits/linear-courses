import type { ChapterCheckpoint } from './checkpoints/types.js';
import { foundationACheckpoints } from './checkpoints/foundationA.js';
import { foundationBCheckpoints } from './checkpoints/foundationB.js';
import { coreStructuresCheckpoints } from './checkpoints/coreStructures.js';
import { algorithmsCheckpoints } from './checkpoints/algorithms.js';
import { streamsConcurrencyCheckpoints } from './checkpoints/streamsConcurrency.js';

export type { ChapterCheckpoint };

export const chapterCheckpoints = [
  ...foundationACheckpoints,
  ...foundationBCheckpoints,
  ...coreStructuresCheckpoints,
  ...algorithmsCheckpoints,
  ...streamsConcurrencyCheckpoints,
] satisfies readonly ChapterCheckpoint[];
