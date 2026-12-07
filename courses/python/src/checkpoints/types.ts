import type { CheckpointDef } from '../types.js';

/** A graded checkpoint that closes one lesson chapter. */
export interface ChapterCheckpoint {
  topicId: string;
  id: string;
  title: string;
  summary: string;
  passPct: number;
  contentVersion: string;
  estimatedMinutes: number;
  learningObjectives: string[];
  questions: CheckpointDef['questions'];
}
