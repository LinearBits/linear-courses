import {
  SUPPORTED_LANGUAGES,
  clip,
  starterCodeForLanguage,
} from './course-pack-templates.mjs';
import { renderIntroBook, renderPractice } from './course-pack-books.mjs';
import { PACK_LEGAL_FILES } from './courses.mjs';
import { renderCurriculum } from './course-pack-curriculum.mjs';

export const USAGE =
  'Usage: npm run new-course-pack -- <pack-id> ["Display Name"] [--section <section>] [--lang <go|java|python>] [--out <dir>] [--dry-run]';

const json = (value) => JSON.stringify(value);

export function planCoursePack(
  id,
  displayName,
  {
    section = 'Programming Languages',
    language = 'python',
    version = '0.1.0',
    sdkSpec = '^1.1.0',
    inMonorepo = false,
  } = {},
) {
  if (typeof id !== 'string' || id.length > 195 || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id)) throw new Error(USAGE);
  if (!SUPPORTED_LANGUAGES.has(language)) {
    throw new Error(`Unsupported --lang "${language}". Expected one of: go, java, python.`);
  }
  const name = displayName?.trim() ?? id;
  section = section.trim();
  if (!name || !section || /[\u0000-\u001f]/.test(name + section)) throw new Error(USAGE);
  const match = /^(\d+)\.(\d+)\.(\d+)(?:-([\da-zA-Z-]+(?:\.[\da-zA-Z-]+)*))?(?:\+[\da-zA-Z-]+(?:\.[\da-zA-Z-]+)*)?$/.exec(version);
  if (!match || [...match.slice(1, 4), ...(match[4]?.split('.') ?? [])].some((part) => /^0\d+$/.test(part))) {
    throw new Error('Expected a semantic package version');
  }
  const packageName = `@linearbits/course-${id}`;
  const courseId = `ext-${id}-foundations`;
  const topicId = `ext-${id}-topic-intro`;
  const lessonId = `ext-${id}-lesson-intro`;
  const checkpointId = `ext-${id}-checkpoint-intro`;
  const problemOneId = `ext-${id}-prob-banner`;
  const problemTwoId = `ext-${id}-prob-tokens`;
  const starter = starterCodeForLanguage(language, id);
  const keyword = clip(`${name.toUpperCase()} LAB`, 36);
  const bookTitle = clip(`${name}: First Verified Lab`, 40);

  return {
    'package.json': `${JSON.stringify(
      {
        name: packageName,
        version,
        description: `${name} course pack for LinearBits.`,
        license: 'AGPL-3.0-or-later AND CC-BY-NC-SA-4.0 AND CC-BY-NC-ND-4.0',
        private: false,
        repository: {
          type: 'git',
          url: 'git+https://github.com/LinearBits/linear-courses.git',
          directory: `courses/${id}`,
        },
        bugs: { url: 'https://github.com/LinearBits/linear-courses/issues' },
        type: 'module',
        linearbits: { kind: 'plugin', pack: true },
        linearPad: { pack: true },
        files: [...PACK_LEGAL_FILES, 'src', 'dist'],
        exports: {
          '.': { types: './dist/index.d.ts', import: './dist/index.js' },
          './curriculum': { types: './dist/curriculum.d.ts', import: './dist/curriculum.js' },
          './navigation': { types: './dist/navigation.d.ts', import: './dist/navigation.js' },
          './review': './dist/course-review.json',
        },
        scripts: {
          build: 'tsc -p tsconfig.json && node scripts/course-pages.mjs',
          typecheck: 'tsc -p tsconfig.json --noEmit',
          'docs:build': 'npm run build && node scripts/course-pages.mjs docs',
          'pages:build': 'npm run build && node scripts/course-pages.mjs site',
          preview: 'npm run build && node scripts/course-pages.mjs preview',
          precli: 'tsc -p tsconfig.json',
          cli: 'node scripts/cli.mjs',
          test: 'npm run build && node --test test/*.test.mjs && node scripts/course-pages.mjs check',
          prepack: 'npm run build',
        },
        peerDependencies: { '@linearbits/sdk': '>=1.1.0 <2' },
        peerDependenciesMeta: { '@linearbits/sdk': { optional: true } },
        ...(inMonorepo
          ? {}
          : {
              devDependencies: {
                '@linearbits/sdk': sdkSpec,
                typescript: '^5.6.3',
              },
            }),
      },
      null,
      2,
    )}\n`,
    'README.md': `# ${name}

Standalone course pack for LinearBits.

<!-- generated-syllabus:start -->
<!-- generated-syllabus:end -->
`,
    'tsconfig.json': `${JSON.stringify(
      inMonorepo
        ? {
            extends: '../../tsconfig.base.json',
            compilerOptions: { rootDir: 'src', outDir: 'dist' },
            include: ['src'],
          }
        : {
            compilerOptions: {
              target: 'ES2022',
              module: 'NodeNext',
              moduleResolution: 'NodeNext',
              declaration: true,
              strict: true,
              skipLibCheck: true,
              outDir: 'dist',
              rootDir: 'src',
            },
            include: ['src'],
          },
      null,
      2,
    )}\n`,
    'src/version.ts': `export const PACK_ID = ${json(id)};
export const PACK_VERSION = ${json(version)};
export const PACK_DISPLAY_NAME = ${json(name)};
export const PACK_TRACK_SECTION = ${json(section)};
`,
    'src/presentation.ts': `import type { AuthoredCourseNavigation } from '@linearbits/sdk/course-authoring';

export const presentation: AuthoredCourseNavigation = {
  summary: ${json(`Build ${name} fluency one small mental model and runnable lab at a time.`)},
  accent: { c1: '#0891b2', c2: '#0e7490' },
  chapters: {
    ${json(topicId)}: {
      description: 'Trace a single state transition, run the verified lab, and lock in the invariant with practice.',
      icon: 'Code2',
    },
  },
};
`,
    'src/books/intro.ts': renderIntroBook({
      keyword,
      bookTitle,
      problemOneId,
      problemTwoId,
      starter,
      clip,
    }),
    'src/practiceReferences.ts': `import type { PracticeReference } from '@linearbits/sdk/course-practice';

export const practiceReferences: Readonly<Record<string, PracticeReference>> = {
  ${json(problemOneId)}: {
    code: ${json(starter.echoSolution)},
    cases: [
      { stdin: 'alpha\\n', stdout: 'alpha ready\\n' },
      { stdin: 'beta\\n', stdout: 'beta ready\\n' },
    ],
  },
  ${json(problemTwoId)}: {
    code: ${json(starter.countSolution)},
    cases: [
      { stdin: 'one two three\\n', stdout: '3\\n' },
      { stdin: 'single\\n', stdout: '1\\n' },
    ],
  },
};
`,
    'src/practice.ts': renderPractice({
      id,
      name,
      topicId,
      lessonId,
      problemOneId,
      problemTwoId,
      starter,
    }),
    'src/curriculum.ts': renderCurriculum({
      name,
      id,
      courseId,
      topicId,
      lessonId,
      checkpointId,
      language,
      lessonStdout: starter.lessonStdout,
    }),
    'src/index.ts': `import { definePluginPack } from '@linearbits/sdk/plugin';
import { coursePracticeAnimations } from '@linearbits/sdk/course-practice';
import { practice } from './practice.js';
import { PACK_DISPLAY_NAME, PACK_ID, PACK_TRACK_SECTION, PACK_VERSION } from './version.js';

export default definePluginPack({
  id: PACK_ID,
  apiVersion: 1,
  version: PACK_VERSION,
  displayName: PACK_DISPLAY_NAME,
  trackSection: PACK_TRACK_SECTION,
  problems: coursePracticeAnimations(practice),
});
`,
    'scripts/cli.mjs': `import { runCoursePackCli } from '@linearbits/sdk/course-cli';
import pack from '../dist/index.js';
import curriculum from '../dist/curriculum.js';
import { presentation } from '../dist/presentation.js';
import { practice } from '../dist/practice.js';

process.exitCode = runCoursePackCli({
  pack,
  curriculum,
  presentation,
  practice,
  icon: 'Code2',
});
`,
    'scripts/course-pages.mjs': `import { fileURLToPath } from 'node:url';
import { buildCurriculumNavigation } from '@linearbits/sdk/course-authoring';
import { prepareCoursePages } from '@linearbits/sdk/course-pages';
import pack from '../dist/index.js';
import curriculum from '../dist/curriculum.js';
import { presentation } from '../dist/presentation.js';
import { practice } from '../dist/practice.js';
import { practiceReferences } from '../dist/practiceReferences.js';

const [course] = curriculum.courses;

prepareCoursePages({
  root: fileURLToPath(new URL('..', import.meta.url)),
  pack,
  curriculum,
  practice,
  references: practiceReferences,
  navigation: buildCurriculumNavigation(course, presentation, 'Code2'),
  mode: process.argv[2],
});
`,
    'test/course.test.mjs': `import { checkCoursePractice } from '@linearbits/sdk/course-practice-checks';
import pack from '../dist/index.js';
import curriculum from '../dist/curriculum.js';
import { practice } from '../dist/practice.js';
import { practiceReferences as references } from '../dist/practiceReferences.js';
import review from '../dist/course-review.json' with { type: 'json' };

checkCoursePractice({ pack, curriculum, practice, references, review });
`,
  };
}
