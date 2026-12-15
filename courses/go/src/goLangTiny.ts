import type { LessonDef } from './types.js';
import { GO_TINY_FOUNDATION_A_TOPICS, goLangTinyFoundationALessons } from './goLangTinyFoundationA.js';
import { GO_TINY_FOUNDATION_B_TOPICS, goLangTinyFoundationBLessons } from './goLangTinyFoundationB.js';

export const goLangTinyLessons: LessonDef[] = [
  ...goLangTinyFoundationALessons,
  ...goLangTinyFoundationBLessons,
];

export const GO_TINY_FOUNDATION_TOPICS = [
  ...GO_TINY_FOUNDATION_A_TOPICS,
  ...GO_TINY_FOUNDATION_B_TOPICS,
];
