import type { CheckpointMetadata } from './types.js';

export const checkpointMetadata = {
  "id": "java-micro-checkpoint",
  "courseId": "java-micro-coding",
  "title": "Java Micro checkpoint",
  "summary": "Verify the compact Java syntax used by algorithm and data-structure solutions.",
  // Linear Pad passes every checkpoint at 100% on the server; the SDK still types this field, so keep it equal.
  "passPct": 100,
  "contentVersion": "1.1.0"
} satisfies CheckpointMetadata;
