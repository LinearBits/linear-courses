import type { PackCurriculum } from '@linearbits/sdk/plugin';

type PackTopic = PackCurriculum['courses'][number]['topics'][number];
type PackLesson = NonNullable<PackTopic['lessons']>[number];
type PackCheckpoint = NonNullable<PackTopic['checkpoints']>[number];

/** A lesson with the catalog metadata the other packs ship: tags feed its skill IDs. */
export type MathLesson = PackLesson & { tags: readonly string[] };

/** A checkpoint with the catalog metadata the other packs ship. */
export type MathCheckpoint = PackCheckpoint & {
  summary: string;
  learningObjectives: readonly string[];
};

export type MathTopic = Omit<PackTopic, 'lessons' | 'checkpoints'> & {
  lessons?: readonly MathLesson[];
  checkpoints?: readonly MathCheckpoint[];
};
