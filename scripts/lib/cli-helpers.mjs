import { isMainModule as isPackMain, runCoursePackCli } from '@linearbits/sdk/course-cli';
import {
  isMainModule as isTrackMain,
  runJsonTrackCli,
} from '@linearbits/sdk/course-track-review';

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

const OUTPUT_FORMATS = {
  stats: ['json'],
  search: ['json'],
  quiz: ['json'],
  flashcards: ['tsv', 'json'],
  anki: ['tsv'],
  cheatsheet: ['md', 'json'],
  glossary: ['md', 'json'],
};

/** Names an option value the SDK would otherwise replace with its default, or returns null. */
export function courseCliArgError(argv) {
  const [command, ...args] = argv;
  const formatIndex = args.indexOf('--format');
  const formats = OUTPUT_FORMATS[command];
  if (formats && formatIndex >= 0 && !formats.includes(args[formatIndex + 1])) {
    return `--format for ${command} must be ${formats.join(' or ')}.`;
  }
  const countIndex = args.indexOf('--count');
  if (command === 'quiz' && countIndex >= 0) {
    const count = args[countIndex + 1] ?? '';
    if (!/^\d+$/.test(count) || Number(count) < 1 || Number(count) > 50) {
      return '--count must be a whole number from 1 to 50.';
    }
  }
  return null;
}

function runCourseCli(run, input, argv) {
  const error = courseCliArgError(argv);
  if (error) {
    console.error(error);
    return 1;
  }
  // A closed pipe, as in `cheatsheet | head`, is not a failure.
  process.stdout.on('error', (cause) => {
    if (cause.code !== 'EPIPE') throw cause;
    process.exit(0);
  });
  return run(input, withJsonOutputAliases(argv));
}

export function runJsonTrackCourseCli(metaUrl, loadTrackReview, argv = process.argv.slice(2)) {
  if (isTrackMain(metaUrl)) {
    process.exitCode = runCourseCli(runJsonTrackCli, loadTrackReview, argv);
  }
}

export function runPluginCourseCli(metaUrl, coursePackInput, argv = process.argv.slice(2)) {
  if (isPackMain(metaUrl)) {
    process.exitCode = runCourseCli(runCoursePackCli, coursePackInput, argv);
  }
}
