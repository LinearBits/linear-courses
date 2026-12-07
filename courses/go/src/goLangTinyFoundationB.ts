import type { LessonDef } from './types.js';
import {
  buildGoTinySection,
  type GoTinyFoundationBTopic,
} from './lessons/goLessonFactory.js';
import { controlFlowMeta, controlFlowSpecs } from './lessons/controlFlow.js';
import { functionsRecursionMeta, functionsRecursionSpecs } from './lessons/functionsRecursion.js';
import { structsPointersMeta, structsPointersSpecs } from './lessons/structsPointers.js';

export type { GoTinyFoundationBTopic };

const section = buildGoTinySection([
  { topic: controlFlowMeta, lessons: controlFlowSpecs },
  { topic: functionsRecursionMeta, lessons: functionsRecursionSpecs },
  { topic: structsPointersMeta, lessons: structsPointersSpecs },
]);

export const goLangTinyFoundationBLessons: LessonDef[] = section.lessons;
export const GO_TINY_FOUNDATION_B_TOPICS: GoTinyFoundationBTopic[] = section.topics;
