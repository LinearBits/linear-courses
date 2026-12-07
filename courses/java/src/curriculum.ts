import {
  buildAuthoredCourseCurriculum,
  withChapterCheckpoints,
} from '@linearbits/plugin-sdk/course-authoring';
import { withCourseLessonStudy, withCoursePractice } from '@linearbits/plugin-sdk/course-practice';
import { chapterCheckpoints } from './chapterCheckpoints.js';
import { courseSource } from './courseSource.js';
import { lessonStudy } from './lessonStudy.js';
import { adoptBuiltInCourse } from './migrations/adopt-built-in.js';
import { practice } from './practice.js';
import { practiceReferences } from './practiceReferences.js';
import { PACK_ID, PACK_VERSION } from './version.js';

const curriculum = withChapterCheckpoints(
  buildAuthoredCourseCurriculum({
    packId: PACK_ID,
    version: PACK_VERSION,
    ...courseSource,
  }),
  chapterCheckpoints,
  { language: 'java', useQuestionCountAsMinutes: true },
);

export default withCourseLessonStudy(
  withCoursePractice(
    { ...curriculum, migrations: [adoptBuiltInCourse] },
    practice,
    practiceReferences,
    'java',
    courseSource.notebooks,
  ),
  lessonStudy,
);
