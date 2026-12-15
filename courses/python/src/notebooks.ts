import type { NotebookLessonContent } from './notebookTypes.js';
import { PYTHON_MICRO_ALGORITHMS_1 } from './notebooks/pythonMicroAlgorithms1.js';
import { PYTHON_MICRO_ALGORITHMS_2 } from './notebooks/pythonMicroAlgorithms2.js';
import { PYTHON_MICRO_CORE_1 } from './notebooks/pythonMicroCore1.js';
import { PYTHON_MICRO_CORE_2 } from './notebooks/pythonMicroCore2.js';
import { PYTHON_MICRO_FLOW_1 } from './notebooks/pythonMicroFlow1.js';
import { PYTHON_MICRO_FLOW_2 } from './notebooks/pythonMicroFlow2.js';
import { PYTHON_MICRO_MODERN } from './notebooks/pythonMicroModern.js';
import { PYTHON_MICRO_STRUCTURES_1 } from './notebooks/pythonMicroStructures1.js';
import { PYTHON_MICRO_STRUCTURES_2 } from './notebooks/pythonMicroStructures2.js';

export const lessonNotebooks: Record<string, NotebookLessonContent> = {
  ...PYTHON_MICRO_ALGORITHMS_1,
  ...PYTHON_MICRO_ALGORITHMS_2,
  ...PYTHON_MICRO_CORE_1,
  ...PYTHON_MICRO_CORE_2,
  ...PYTHON_MICRO_FLOW_1,
  ...PYTHON_MICRO_FLOW_2,
  ...PYTHON_MICRO_MODERN,
  ...PYTHON_MICRO_STRUCTURES_1,
  ...PYTHON_MICRO_STRUCTURES_2,
};
