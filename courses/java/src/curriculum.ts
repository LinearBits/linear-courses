import { buildLanguageCurriculum } from '@linearbits/sdk/plugin';
import { chapterCheckpoints } from './chapterCheckpoints.js';
import { courseSource } from './courseSource.js';
import { lessonStudy } from './lessonStudy.js';
import { adoptBuiltInCourse } from './migrations/adopt-built-in.js';
import { practice } from './practice.js';
import { practiceReferences } from './practiceReferences.js';
import { PACK_ID, PACK_VERSION } from './version.js';

export default buildLanguageCurriculum({
  packId: PACK_ID,
  version: PACK_VERSION,
  source: courseSource,
  language: 'java',
  migrations: [adoptBuiltInCourse],
  chapterCheckpoints,
  chapterOptions: { language: 'java', useQuestionCountAsMinutes: true },
  practice,
  practiceReferences,
  lessonStudy,
});
