import { fileURLToPath } from 'node:url';
import { isMainModule } from '@linearbits/plugin-sdk/course-cli';
import { prepareCoursePackPages } from '@linearbits/plugin-sdk/course-pages';
import { practiceReferences } from '../dist/practiceReferences.js';
import { coursePackInput } from './course-pack-input.mjs';

if (isMainModule(import.meta.url)) {
  prepareCoursePackPages({
    ...coursePackInput,
    root: fileURLToPath(new URL('..', import.meta.url)),
    references: practiceReferences,
    mode: process.argv[2],
  });
}
