import { runJsonTrackPages } from '../../../scripts/lib/course-runners.mjs';
import { buildStudyExports, logStudyExportSummary } from './build-study-exports.mjs';
import { loadTrackReview, root } from './course-track-input.mjs';

export { loadTrackReview };

runJsonTrackPages(import.meta.url, {
  root,
  loadTrackReview,
  buildStudyExports,
  logStudyExportSummary,
});
