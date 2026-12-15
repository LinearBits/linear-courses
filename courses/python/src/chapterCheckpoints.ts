import type { ChapterCheckpoint } from './checkpoints/types.js';
import { foundationACheckpoints } from './checkpoints/foundationA.js';
import { foundationBCheckpoints } from './checkpoints/foundationB.js';
import { coreStructuresCheckpoints } from './checkpoints/coreStructures.js';
import { algorithmsCheckpoints } from './checkpoints/algorithms.js';
import { modernPythonCheckpoints } from './checkpoints/modernPython.js';

export type { ChapterCheckpoint };

export const chapterCheckpoints = [
  ...foundationACheckpoints,
  ...foundationBCheckpoints,
  ...coreStructuresCheckpoints,
  ...algorithmsCheckpoints,
  ...modernPythonCheckpoints,
] satisfies readonly ChapterCheckpoint[];
