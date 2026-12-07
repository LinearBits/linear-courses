import { isMainModule as isPackMain, runCoursePackCli } from '@linearbits/plugin-sdk/course-cli';
import {
  isMainModule as isTrackMain,
  runJsonTrackCli,
} from '@linearbits/plugin-sdk/course-track-review';

export { MONOREPO_ROOT, DISPLAY_TITLES, discoverCourses } from './courses.mjs';

const JSON_FLAG_COMMANDS = new Set(['stats', 'search', 'quiz']);
const JSON_FORMAT_COMMANDS = new Set(['flashcards', 'cheatsheet', 'glossary']);

/**
 * Normalizes `--format json` and `--json` aliases across course CLI subcommands.
 */
export function withJsonOutputAliases(argv) {
  const [command, ...rest] = argv;
  if (command === undefined) return [];

  const args = [...rest];
  const formatIndex = args.indexOf('--format');
  if (JSON_FLAG_COMMANDS.has(command) && formatIndex >= 0 && args[formatIndex + 1] === 'json') {
    args.splice(formatIndex, 2, '--json');
  } else if (JSON_FORMAT_COMMANDS.has(command) && formatIndex < 0 && args.includes('--json')) {
    args.push('--format', 'json');
  }
  return [command, ...args];
}

export function runJsonTrackCourseCli(metaUrl, loadTrackReview, argv = process.argv.slice(2)) {
  if (isTrackMain(metaUrl)) {
    process.exitCode = runJsonTrackCli(loadTrackReview, withJsonOutputAliases(argv));
  }
}

export function runPluginCourseCli(metaUrl, coursePackInput, argv = process.argv.slice(2)) {
  if (isPackMain(metaUrl)) {
    process.exitCode = runCoursePackCli(coursePackInput, withJsonOutputAliases(argv));
  }
}
