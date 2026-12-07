import type { LessonDef } from './types.js';
import {
  buildGoTinySection,
  type GoTinyFoundationATopic,
} from './lessons/goLessonFactory.js';
import { valuesTypesMeta, valuesTypesSpecs } from './lessons/valuesTypes.js';
import { arraysSlicesMeta, arraysSlicesSpecs } from './lessons/arraysSlices.js';
import { mapsSetsMeta, mapsSetsSpecs } from './lessons/mapsSets.js';

export type { GoTinyFoundationATopic };

const section = buildGoTinySection([
  { topic: valuesTypesMeta, lessons: valuesTypesSpecs },
  { topic: arraysSlicesMeta, lessons: arraysSlicesSpecs },
  { topic: mapsSetsMeta, lessons: mapsSetsSpecs },
]);

export const goLangTinyFoundationALessons: LessonDef[] = section.lessons;
export const GO_TINY_FOUNDATION_A_TOPICS: GoTinyFoundationATopic[] = section.topics;
