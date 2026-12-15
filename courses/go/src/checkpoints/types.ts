import type { CheckpointDef } from '../types.js';

/**
 * One graded checkpoint closes each lesson chapter and requires its last lesson.
 * Questions and explanations are shown as plain text in Learn, so they carry Go
 * code inline without Markdown. Bump a checkpoint's contentVersion whenever its
 * questions or answers change. Chapter checkpoints carry no passPct: Linear Pad
 * passes every checkpoint at 100% on the server.
 */
export interface ChapterCheckpoint extends Omit<CheckpointDef, 'courseId' | 'passPct'> {
  topicId: string;
  learningObjectives: string[];
}
