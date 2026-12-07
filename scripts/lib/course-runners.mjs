import { fileURLToPath } from 'node:url';
import { isMainModule as isPackMain } from '@linearbits/plugin-sdk/course-cli';
import { prepareCoursePackPages } from '@linearbits/plugin-sdk/course-pages';
import {
  isMainModule as isTrackMain,
  prepareCourseTrackPages,
  prepareJsonTrackExports,
} from '@linearbits/plugin-sdk/course-track-review';

export function buildJsonTrackStudyExports(root, loadTrackReview, input = loadTrackReview()) {
  return prepareJsonTrackExports({ root, loadTrack: () => input });
}

export function logJsonTrackStudySummary(studyData) {
  console.log(
    `Built study exports: ${studyData.flashcards.length} flashcards, ${studyData.glossary.length} glossary terms, ${studyData.cheatsheet.sections.length} cheat-sheet sections.`,
  );
}

export function runJsonTrackStudyExports(metaUrl, root, loadTrackReview) {
  if (isTrackMain(metaUrl)) {
    logJsonTrackStudySummary(buildJsonTrackStudyExports(root, loadTrackReview));
  }
}

export function runJsonTrackPages(
  metaUrl,
  { root, loadTrackReview, buildStudyExports, logStudyExportSummary = logJsonTrackStudySummary },
  mode = process.argv[2],
) {
  if (!isTrackMain(metaUrl)) return;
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

export function runPluginCoursePages(
  metaUrl,
  { coursePackInput, practiceReferences, extra = {} },
  mode = process.argv[2],
) {
  if (!isPackMain(metaUrl)) return;
  prepareCoursePackPages({
    ...coursePackInput,
    root: fileURLToPath(new URL('..', metaUrl)),
    references: practiceReferences,
    ...extra,
    mode,
  });
}
