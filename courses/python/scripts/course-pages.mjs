import { runPluginCoursePages } from '../../../scripts/lib/course-runners.mjs';
import { practiceReferences } from '../dist/practiceReferences.js';
import { coursePackInput } from './course-pack-input.mjs';

runPluginCoursePages(import.meta.url, { coursePackInput, practiceReferences });
