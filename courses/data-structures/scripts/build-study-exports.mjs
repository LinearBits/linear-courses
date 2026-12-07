import {
  isMainModule,
  prepareJsonTrackExports,
} from '@linearbits/plugin-sdk/course-track-review';
import { loadTrackReview, root } from './course-track-input.mjs';

export function buildStudyExports(input = loadTrackReview()) {
  return prepareJsonTrackExports({ root, loadTrack: () => input });
}

export function logStudyExportSummary(studyData) {
  console.log(
    `Built study exports: ${studyData.flashcards.length} flashcards, ${studyData.glossary.length} glossary terms, ${studyData.cheatsheet.sections.length} cheat-sheet sections.`,
  );
}

if (isMainModule(import.meta.url)) {
  logStudyExportSummary(buildStudyExports());
}
