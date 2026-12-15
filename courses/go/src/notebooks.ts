import type { NotebookLessonContent } from './notebookTypes.js';
import { GO_TINY_ADVANCED_1 } from './notebooks/goTinyAdvanced1.js';
import { GO_TINY_ADVANCED_2 } from './notebooks/goTinyAdvanced2.js';
import { GO_TINY_ADVANCED_3 } from './notebooks/goTinyAdvanced3.js';
import { GO_TINY_CONCURRENCY } from './notebooks/goTinyConcurrency.js';
import { GO_TINY_FOUNDATION_A1 } from './notebooks/goTinyFoundationA1.js';
import { GO_TINY_FOUNDATION_A2 } from './notebooks/goTinyFoundationA2.js';
import { GO_TINY_FOUNDATION_B1 } from './notebooks/goTinyFoundationB1.js';
import { GO_TINY_FOUNDATION_B2 } from './notebooks/goTinyFoundationB2.js';

export const lessonNotebooks: Record<string, NotebookLessonContent> = {
  ...GO_TINY_ADVANCED_1,
  ...GO_TINY_ADVANCED_2,
  ...GO_TINY_ADVANCED_3,
  ...GO_TINY_CONCURRENCY,
  ...GO_TINY_FOUNDATION_A1,
  ...GO_TINY_FOUNDATION_A2,
  ...GO_TINY_FOUNDATION_B1,
  ...GO_TINY_FOUNDATION_B2,
};
