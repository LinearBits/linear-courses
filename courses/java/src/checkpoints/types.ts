import type { CheckpointDef } from '../types.js';

type CheckpointQuestion = CheckpointDef['questions'][number];

/** A graded checkpoint that closes one lesson chapter. */
export interface ChapterCheckpoint {
  topicId: string;
  id: string;
  title: string;
  summary: string;
  contentVersion: string;
  learningObjectives: string[];
  questions: CheckpointQuestion[];
}
