import {
  isMainModule,
  prepareCourseTrackPages,
} from '@linearbits/plugin-sdk/course-track-review';
import { buildStudyExports, logStudyExportSummary } from './build-study-exports.mjs';
import { loadTrackReview, root } from './course-track-input.mjs';

export { loadTrackReview };

if (isMainModule(import.meta.url)) {
  const mode = process.argv[2];
  const input = loadTrackReview();
  if (mode === 'build') {
    logStudyExportSummary(buildStudyExports(input));
  }
  prepareCourseTrackPages({
    ...input,
    root,
    mode: mode === 'build' ? 'site' : mode,
  });
}
