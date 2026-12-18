import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isMainModule as isPackMain } from '@linearbits/sdk/course-cli';
import { prepareCoursePackPages } from '@linearbits/sdk/course-pages';
import {
  isMainModule as isTrackMain,
  prepareCourseTrackPages,
  prepareJsonTrackExports,
} from '@linearbits/sdk/course-track-review';

export function buildJsonTrackStudyExports(root, loadTrackReview, input = loadTrackReview()) {
  return prepareJsonTrackExports({ root, loadTrack: () => input });
}

export function writeJsonTrackStudyExports(root, studyData) {
  const writeJson = (relPath, data) =>
    writeFileSync(join(root, relPath), `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  writeJson('src/cheatsheet.json', studyData.cheatsheet);
  writeJson('src/flashcards.json', studyData.flashcards);
  writeJson('src/glossary.json', studyData.glossary);
  return studyData;
}

export function readCompiledTrackStudyDataFromPreview(root) {
  const assetPath = join(root, 'preview', 'assets', 'course-data.js');
  if (!existsSync(assetPath)) return null;
  const raw = readFileSync(assetPath, 'utf8');
  const prefix = 'window.__LINEAR_COURSE_DATA__ = ';
  if (!raw.startsWith(prefix)) return null;
  const jsonText = raw
    .slice(prefix.length)
    .replace(/;\s*$/, '')
    .replaceAll('<\\!--', '<!--');
  return JSON.parse(jsonText);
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
  {
    root,
    loadTrackReview,
    buildStudyExports,
    logStudyExportSummary = logJsonTrackStudySummary,
    prepareTrackPages = prepareCourseTrackPages,
  },
  mode = process.argv[2],
) {
  if (!isTrackMain(metaUrl)) return;
  const input = loadTrackReview();
  prepareTrackPages({
    ...input,
    root,
    mode: mode === 'build' ? 'site' : mode,
  });
  if (mode === 'build') {
    const compiled = readCompiledTrackStudyDataFromPreview(root);
    const studyData = compiled
      ? writeJsonTrackStudyExports(root, compiled)
      : buildStudyExports(input);
    logStudyExportSummary(studyData);
  }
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
