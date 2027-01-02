import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { checkMonorepoArchitecture, findImportCycles } from '../scripts/lib/arch-checks.mjs';
import { courseCliArgError, quizTopicError, splitOptionValues, withJsonOutputAliases } from '../scripts/lib/cli-helpers.mjs';
import { MONOREPO_ROOT, discoverCourses } from '../scripts/lib/courses.mjs';
import { escapeHtml, renderHubHtml } from '../scripts/lib/preview-html.mjs';

test('discoverCourses finds all 7 course workspaces in deterministic sorted order', () => {
  const courses = discoverCourses(MONOREPO_ROOT);
  assert.deepEqual(
    courses.map((c) => c.slug),
    ['algorithms', 'data-structures', 'design', 'go', 'java', 'math', 'python'],
  );
  for (const c of courses) {
    assert.equal(c.packageName, `@linearbits/course-${c.slug}`);
    assert.match(c.version, /^\d+\.\d+\.\d+$/);
  }
});

test('withJsonOutputAliases normalizes --format json and --json without mutating input', () => {
  const statsArgs = ['stats', '--format', 'json'];
  assert.deepEqual(withJsonOutputAliases(statsArgs), ['stats', '--json']);
  assert.deepEqual(statsArgs, ['stats', '--format', 'json']);

  assert.deepEqual(withJsonOutputAliases(['search', 'heap', '--format', 'json']), [
    'search',
    'heap',
    '--json',
  ]);
  assert.deepEqual(withJsonOutputAliases(['flashcards', '--json']), [
    'flashcards',
    '--json',
    '--format',
    'json',
  ]);
  assert.deepEqual(withJsonOutputAliases(['audit']), ['audit']);
  assert.deepEqual(withJsonOutputAliases([]), []);
});

test('the course CLI names a bad option value instead of using its default', () => {
  for (const count of ['0', '-3', 'abc', '2.5', '51']) {
    assert.match(courseCliArgError(['quiz', '--count', count]), /--count must be/, count);
  }
  assert.match(courseCliArgError(['quiz', '--count']), /--count must be/);
  assert.match(courseCliArgError(['flashcards', '--format', 'xml']), /tsv or json/);
  assert.match(courseCliArgError(['cheatsheet', '--format']), /md or json/);
  for (const argv of [
    [], ['stats'], ['quiz', '--count', '1'], ['quiz', '--count', '50', '--json'], ['stats', '--format', 'json'],
    ['flashcards', '--format', 'tsv'], ['glossary', '--format', 'md'], ['quiz', '--topic', 'heaps'], ['nope', '--format', 'xml'],
  ]) assert.equal(courseCliArgError(argv), null, argv.join(' '));

  const cli = join(MONOREPO_ROOT, 'courses/algorithms/scripts/cli.mjs');
  const bad = spawnSync(process.execPath, [cli, 'quiz', '--count', '0'], { encoding: 'utf8' });
  assert.equal(bad.status, 1);
  assert.equal(bad.stdout, '');
  assert.equal(bad.stderr, '--count must be a whole number from 1 to 50.\n');
});

test('the course CLI refuses options and topics it would otherwise ignore', () => {
  assert.match(courseCliArgError(['search', 'heap', '--limit', '2']), /Unknown option --limit for search/);
  assert.match(courseCliArgError(['flashcards', '--topic', 'heaps']), /Unknown option --topic for flashcards/);
  assert.match(courseCliArgError(['audit', '--json']), /takes no options/);
  assert.match(courseCliArgError(['quiz', '--topic']), /--topic needs/);
  assert.match(courseCliArgError(['quiz', '--topic', '   ']), /--topic needs/);
  assert.match(courseCliArgError(['quiz', '--count', '5', '--count', '999']), /Duplicate --count/);
  assert.match(courseCliArgError(['flashcards', '--format', 'tsv', '--format', 'xml']), /Duplicate --format/);
  assert.match(courseCliArgError(['quiz', '--topic', 'heaps', '--topic', 'nope']), /Duplicate --topic/);
  assert.equal(courseCliArgError(['flashcards', '--json', '--format', 'tsv']), null);
  assert.deepEqual(splitOptionValues(['quiz', '--count=5', 'a=b']), ['quiz', '--count', '5', 'a=b']);

  const studyData = { examBank: [{ topicId: 'heaps' }, { topicId: 'heaps' }, { topicId: 'trees' }] };
  assert.equal(quizTopicError(studyData, ['quiz', '--topic', 'trees']), null);
  assert.equal(quizTopicError(studyData, ['stats']), null);
  assert.match(quizTopicError(studyData, ['quiz', '--topic', 'nope']), /Topics: heaps, trees\./);
  assert.match(quizTopicError(studyData, ['quiz', '--topic', 'heaps', '--topic', 'nope']), /Topics: heaps, trees\./);

  const cli = join(MONOREPO_ROOT, 'courses/algorithms/scripts/cli.mjs');
  const dupCount = spawnSync(process.execPath, [cli, 'quiz', '--count', '5', '--count', '999'], { encoding: 'utf8' });
  assert.equal(dupCount.status, 1);
  assert.match(dupCount.stderr, /Duplicate --count/);
  const count = spawnSync(process.execPath, [cli, 'quiz', '--count=3', '--format=json'], { encoding: 'utf8' });
  assert.equal(JSON.parse(count.stdout).length, 3);
});

test('renderHubHtml escapes untrusted characters and renders course cards', () => {
  assert.equal(escapeHtml('<script>"&"</script>'), '&lt;script&gt;&quot;&amp;&quot;&lt;/script&gt;');
  const html = renderHubHtml(
    [
      {
        slug: 'demo',
        title: 'Demo <Course>',
        version: '1.0.0',
        isTs: true,
        packageName: '@linearbits/course-demo',
        description: 'A & B',
        homepage: 'https://linearbits.com/learn/map/demo',
        dir: '/tmp/unused',
      },
    ],
    { hasPreviewPage: (_course, file) => file === 'index.html' || file === 'workbench.html' },
  );
  assert.match(html, /Demo &lt;Course&gt;/);
  assert.match(html, /name="color-scheme" content="light dark"/);
  assert.match(html, /--accent: light-dark\(#0e7e4e, #4acd8b\)/);
  assert.match(html, /--primary-solid: light-dark\(#0e7e4e, #006338\)/);
  assert.match(html, /\.primary:hover \{ background-color: var\(--primary-hover\)/);
  assert.match(html, /\.filters input, \.filters select \{ min-height: 44px; font-size: 1rem;/);
  assert.match(html, /:focus-visible \{ outline: 2px solid var\(--accent\)/);
  assert.match(html, /A &amp; B/);
  assert.match(html, /href="\.\/demo\/workbench\.html"/);
  assert.doesNotMatch(html, /href="\.\/demo\/bugs\.html"/);
  assert.match(html, /aria-label="Search courses"/);
  assert.match(html, /aria-label="Study tool"/);
  assert.match(html, /<output role="status">/);
  assert.match(html, /Clear filters/);
  assert.match(html, /params.get\('tool'\)/);
  assert.match(html, /first.querySelector\(link\).focus\(\)/);
});

test('findImportCycles detects directed cycles and ignores acyclic graphs', () => {
  const acyclic = new Map([
    ['a', ['b']],
    ['b', ['c']],
    ['c', []],
  ]);
  assert.deepEqual(findImportCycles(['a', 'b', 'c'], acyclic), []);

  const cyclic = new Map([
    ['a', ['b']],
    ['b', ['a']],
    ['c', []],
  ]);
  assert.equal(findImportCycles(['a', 'b', 'c'], cyclic).length, 1);
});

test('every pack ships byte-identical copies of the root legal files', () => {
  for (const course of discoverCourses(MONOREPO_ROOT)) {
    for (const name of ['NOTICE', 'LICENSE-CONTENT.md', 'LICENSE-MAP.md', 'CLA.md', 'COMMERCIAL-LICENSE.md', 'TRADEMARKS.md']) {
      assert.ok(course.pkg.files.includes(name), `${course.relDir} files must include ${name}`);
      assert.equal(
        readFileSync(join(course.dir, name), 'utf8'),
        readFileSync(join(MONOREPO_ROOT, name), 'utf8'),
        `${course.relDir}/${name}`,
      );
    }
    assert.equal(course.pkg.publishConfig, undefined, `${course.relDir} is distributed by sibling pin, not npm`);
    assert.ok(course.pkg.files.includes('src'), `${course.relDir} must include the source for its packaged code`);
    const sdkPeer = course.pkg.peerDependencies?.['@linearbits/sdk'];
    if (sdkPeer) assert.equal(sdkPeer, '>=1.1.0 <2', `${course.relDir} bounds the SDK peer to its major`);
  }
});

test('checkMonorepoArchitecture passes cleanly on linear-courses root', () => {
  const result = checkMonorepoArchitecture(MONOREPO_ROOT);
  assert.equal(result.courses.length, 7);
  assert.deepEqual(result.violations, []);
});

test('checkMonorepoArchitecture detects boundary, cycle, metadata, license, version, and doc violations', () => {
  const fixture = mkdtempSync(join(tmpdir(), 'linear-courses-arch-'));
  try {
    writeFileSync(join(fixture, 'LICENSE'), 'AGPL-3.0-or-later\n');
    const courseDir = join(fixture, 'courses', 'alpha');
    mkdirSync(join(courseDir, 'src'), { recursive: true });
    writeFileSync(
      join(courseDir, 'package.json'),
      JSON.stringify({
        name: '@linearbits/course-alpha',
        version: '1.0.0',
        linearbits: { kind: 'plugin', pack: true },
        repository: {
          type: 'git',
          url: 'git+https://github.com/LinearBits/linear-courses.git',
          directory: 'courses/alpha',
        },
        bugs: { url: 'https://github.com/LinearBits/linear-courses/issues' },
        devDependencies: { '@linearbits/plugin-sdk': 'file:dev-packs/sdk.tgz' },
      }),
    );
    writeFileSync(join(courseDir, 'README.md'), 'See [missing](NO_SUCH_FILE.md).\n');
    writeFileSync(join(courseDir, 'src', 'version.ts'), "export const PACK_VERSION = '0.9.0';\n");
    writeFileSync(
      join(courseDir, 'src', 'a.ts'),
      "import './b.js';\nimport '@linearbits/course-beta';\nimport '@/shell/bad';\nexport * from './b.js';\n",
    );
    writeFileSync(join(courseDir, 'src', 'b.ts'), "import './a.js';\n");
    writeFileSync(join(courseDir, 'src', 'huge.ts'), `${'export const x = 1;\n'.repeat(605)}`);
    mkdirSync(join(courseDir, 'src', 'lessonStudy'), { recursive: true });
    writeFileSync(
      join(courseDir, 'src', 'lessonStudy', 'data.ts'),
      `${'export const d = 1;\n'.repeat(650)}`,
    );

    const { violations } = checkMonorepoArchitecture(fixture);
    assert.ok(violations.some((v) => v.includes('[deps]')), 'expected local file dep violation');
    assert.ok(violations.some((v) => v.includes('[license]')), 'expected missing LICENSE violation');
    for (const name of ['NOTICE', 'LICENSE-CONTENT.md', 'LICENSE-MAP.md', 'CLA.md', 'COMMERCIAL-LICENSE.md', 'TRADEMARKS.md']) {
      assert.ok(violations.some((v) => v.includes(`alpha/${name} must match`)), `expected ${name} copy violation`);
      assert.ok(violations.some((v) => v.includes(`must ship ${name}`)), `expected ${name} files violation`);
    }
    assert.ok(violations.some((v) => v.includes('[version]')), 'expected version mismatch violation');
    assert.ok(violations.some((v) => v.includes('[docs]')), 'expected broken doc link violation');
    assert.ok(violations.some((v) => v.includes('[cross-course]')), 'expected cross-course violation');
    assert.ok(violations.some((v) => v.includes('[host-leak]')), 'expected host-leak violation');
    assert.ok(violations.some((v) => v.includes('[cycle]')), 'expected circular import violation');
    assert.ok(violations.some((v) => v.includes('[wildcard-export]')), 'expected wildcard-export violation');
    assert.ok(violations.some((v) => v.includes('[file-size]') && v.includes('huge.ts')), 'expected file-size violation');
    assert.ok(!violations.some((v) => v.includes('lessonStudy/data.ts')), 'lessonStudy data must be excluded from file-size ceiling');
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});
