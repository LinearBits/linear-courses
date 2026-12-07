import { isMainModule, runCoursePackCli } from '@linearbits/plugin-sdk/course-cli';
import { withJsonOutputAliases } from '../../../scripts/lib/cli-helpers.mjs';
import { coursePackInput } from './course-pack-input.mjs';

if (isMainModule(import.meta.url)) {
  process.exitCode = runCoursePackCli(coursePackInput, withJsonOutputAliases(process.argv.slice(2)));
}
