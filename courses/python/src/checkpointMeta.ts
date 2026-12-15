import type { CheckpointMetadata } from './types.js';

export const checkpointMetadata = {
  "id": "python-micro-checkpoint",
  "courseId": "python-micro-coding",
  "title": "Python Micro checkpoint",
  "summary": "Verify the compact Python forms used by algorithm and data-structure solutions.",
  // Linear Pad passes every checkpoint at 100% on the server; the SDK still types this field, so keep it equal.
  "passPct": 100,
  "contentVersion": "1.1.0"
} satisfies CheckpointMetadata;
