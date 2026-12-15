import { fileURLToPath } from 'node:url';
import { loadJsonTrackSuite } from '@linearbits/sdk/course-track-review';

export const root = fileURLToPath(new URL('..', import.meta.url));

export function loadTrackReview() {
  return loadJsonTrackSuite(root);
}
