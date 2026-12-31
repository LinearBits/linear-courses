import { isMainModule as isPackMain, runCourseCli } from '@linearbits/sdk/course-cli';
import { compileCoursePackStudySuite } from '@linearbits/sdk/course-study-compiler';
import {
  compileTrackStudySuite,
  isMainModule as isTrackMain,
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

const COMMAND_OPTIONS = {
  stats: ['--json', '--format'],
  search: ['--json', '--format'],
  quiz: ['--json', '--format', '--count', '--topic'],
  flashcards: ['--json', '--format'],
  anki: ['--format'],
  cheatsheet: ['--json', '--format'],
  glossary: ['--json', '--format'],
  audit: [],
};

/** Splits `--count=5` into `--count 5`, the only form the SDK reads. */
export function splitOptionValues(argv) {
  return argv.flatMap((arg) => {
    const equals = arg.indexOf('=');
    return arg.startsWith('--') && equals > 0 ? [arg.slice(0, equals), arg.slice(equals + 1)] : [arg];
  });
}

function optionIndexes(args, flag) {
  const indexes = [];
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === flag) indexes.push(i);
  }
  return indexes;
}

/** Names an option or value the SDK would otherwise ignore or replace, or returns null. */
export function courseCliArgError(argv) {
  const [command, ...args] = argv;
  const known = COMMAND_OPTIONS[command];
  const unknown = known && args.find((arg) => arg.startsWith('--') && !known.includes(arg));
  if (unknown) {
    return `Unknown option ${unknown} for ${command}. ${known.length ? `Use ${known.join(', ')}.` : 'It takes no options.'}`;
  }
  const formatIndexes = optionIndexes(args, '--format');
  if (formatIndexes.length > 1) return `Duplicate --format for ${command}.`;
  const formatIndex = formatIndexes[0] ?? -1;
  const formats = OUTPUT_FORMATS[command];
  const formatValue = formatIndex >= 0 ? args[formatIndex + 1] : undefined;
  if (formats && formatIndex >= 0 && !formats.includes(formatValue)) {
    return `--format for ${command} must be ${formats.join(' or ')}.`;
  }
  const countIndexes = optionIndexes(args, '--count');
  if (countIndexes.length > 1) return `Duplicate --count for ${command}.`;
  const countIndex = countIndexes[0] ?? -1;
  if (command === 'quiz' && countIndex >= 0) {
    const count = args[countIndex + 1] ?? '';
    if (!/^\d+$/.test(count) || Number(count) < 1 || Number(count) > 50) {
      return '--count must be a whole number from 1 to 50.';
    }
  }
  const topicIndexes = optionIndexes(args, '--topic');
  if (topicIndexes.length > 1) return `Duplicate --topic for ${command}.`;
  const topicIndex = topicIndexes[0] ?? -1;
  if (topicIndex >= 0) {
    const topic = args[topicIndex + 1];
    if (!topic?.trim() || topic.startsWith('--')) {
      return '--topic needs a topic id.';
    }
  }
  return null;
}

/** Names a quiz topic the course does not have, or returns null. */
export function quizTopicError(studyData, argv) {
  if (argv[0] !== 'quiz') return null;
  const topicIndexes = optionIndexes(argv.slice(1), '--topic');
  if (topicIndexes.length === 0) return null;
  const topics = [...new Set(studyData.examBank.map((question) => question.topicId))];
  for (const idx of topicIndexes) {
    const topic = argv[idx + 2];
    if (!topics.includes(topic)) {
      return `No quiz questions for topic "${topic}". Topics: ${topics.join(', ')}.`;
    }
  }
  return null;
}

function runCli(compile, input, rawArgv) {
  const argv = splitOptionValues(rawArgv);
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
  const studyData = compile(input);
  const topicError = quizTopicError(studyData, argv);
  if (topicError) {
    console.error(topicError);
    return 1;
  }
  return runCourseCli(studyData, withJsonOutputAliases(argv));
}

export function runJsonTrackCourseCli(metaUrl, loadTrackReview, argv = process.argv.slice(2)) {
  if (isTrackMain(metaUrl)) {
    process.exitCode = runCli((load) => compileTrackStudySuite(load()), loadTrackReview, argv);
  }
}

export function runPluginCourseCli(metaUrl, coursePackInput, argv = process.argv.slice(2)) {
  if (isPackMain(metaUrl)) {
    process.exitCode = runCli(compileCoursePackStudySuite, coursePackInput, argv);
  }
}
