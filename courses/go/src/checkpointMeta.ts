import type { CheckpointMetadata } from './types.js';

export const checkpointMetadata = {
  "id": "go-micro-checkpoint",
  "courseId": "golang-tiny",
  "title": "Go Micro checkpoint",
  "summary": "Verify the small Go code shapes from every chapter that combine into complete algorithm implementations.",
  // Linear Pad passes every checkpoint at 100% on the server; the SDK still types this field, so keep it equal.
  "passPct": 100,
  "contentVersion": "1.1.0"
} satisfies CheckpointMetadata;
