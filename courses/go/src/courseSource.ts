import { goLangTinyCourse } from './course.js';
import { goMicroCheckpoint } from './checkpoint.js';
import { goLangTinyLessons, goLangTinyAdvancedLessons } from './lessons.js';
import { lessonNotebooks } from './notebooks.js';

export const courseSource = {
  course: goLangTinyCourse,
  lessons: [...goLangTinyLessons, ...goLangTinyAdvancedLessons],
  checkpoint: goMicroCheckpoint,
  notebooks: lessonNotebooks,
};
