import {
  buildJsonTrackStudyExports,
  logJsonTrackStudySummary,
  runJsonTrackStudyExports,
} from '../../../scripts/lib/course-runners.mjs';
import { loadTrackReview, root } from './course-track-input.mjs';

export function buildStudyExports(input = loadTrackReview()) {
  return buildJsonTrackStudyExports(root, loadTrackReview, input);
}

export { logJsonTrackStudySummary as logStudyExportSummary };

runJsonTrackStudyExports(import.meta.url, root, loadTrackReview);
