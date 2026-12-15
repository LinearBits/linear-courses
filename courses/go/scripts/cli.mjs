import { runPluginCourseCli } from '../../../scripts/lib/cli-helpers.mjs';
import { coursePackInput } from './course-pack-input.mjs';

runPluginCourseCli(import.meta.url, coursePackInput);
