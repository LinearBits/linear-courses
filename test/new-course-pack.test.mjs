import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdtempSync,
  mkdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { planCoursePack } from '../scripts/new-course-pack.mjs';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');

test('course-pack CLI prints its usage on request', () => {
  for (const flag of ['--help', '-h']) {
    const result = spawnSync(process.execPath, ['scripts/new-course-pack.mjs', flag], { cwd: repoRoot, encoding: 'utf8' });
    assert.equal(result.status, 0, flag);
    assert.match(result.stdout, /^Usage: /);
    assert.equal(result.stderr, '');
  }
});

test('course-pack CLI rejects malformed arguments before creating a pack', async (t) => {
  for (const args of [
    ['demo-pack', 'Demo Pack', '--dry-ru'],
    ['demo-pack', 'Demo Pack', '--section'],
    ['demo-pack', 'Demo Pack', '--lang'],
    ['demo-pack', 'Demo Pack', '--out'],
    ['demo-pack', 'Demo Pack', 'unexpected'],
    ['demo-pack', 'Demo Pack', '--section', ''],
  ]) {
    await t.test(args.join(' '), (t) => {
      const fixture = mkdtempSync(join(tmpdir(), 'linear-course-pack-cli-'));
      t.after(() => rmSync(fixture, { recursive: true, force: true }));
      const out = join(fixture, 'pack');
      const result = spawnSync(
        process.execPath,
        [join(repoRoot, 'scripts/new-course-pack.mjs'), '--out', out, ...args],
        { cwd: fixture, encoding: 'utf8' },
      );
      assert.equal(result.status, 1, 'invalid arguments must not create a pack');
      assert.match(result.stderr, /Usage:/);
      assert.equal(existsSync(out), false);
    });
  }
});

test('course-pack CLI previews the planned files with all documented options and no writes', (t) => {
  const fixture = mkdtempSync(join(tmpdir(), 'linear-course-pack-preview-'));
  t.after(() => rmSync(fixture, { recursive: true, force: true }));
  const result = spawnSync(
    process.execPath,
    [
      join(repoRoot, 'scripts/new-course-pack.mjs'),
      '--section',
      'Custom Section',
      '--lang',
      'go',
      '--out',
      'pack',
      'demo-pack',
      'Demo Pack',
      '--dry-run',
    ],
    { cwd: fixture, encoding: 'utf8' },
  );
  assert.equal(result.status, 0, result.stderr);
  const files = planCoursePack('demo-pack', 'Demo Pack', {
    section: 'Custom Section',
    language: 'go',
  });
  const expected = Object.entries(files)
    .map(([name, source]) => `# (dry run) would write pack/${name}\n${source}\n`)
    .join('');
  assert.equal(result.stdout, expected);
  assert.equal(existsSync(join(fixture, 'pack')), false);
});

test('planCoursePack scaffolds an @linearbits/sdk course pack with PackLessonBook and zero-bridge exports', () => {
  const files = planCoursePack('rust-basics', 'Rust Basics', {
    section: 'Programming Languages',
    language: 'python',
    version: '0.2.0',
  });

  const pkg = JSON.parse(files['package.json']);
  assert.equal(pkg.name, '@linearbits/course-rust-basics');
  assert.equal(pkg.version, '0.2.0');
  assert.deepEqual(pkg.repository, {
    type: 'git',
    url: 'git+https://github.com/LinearBits/linear-courses.git',
    directory: 'courses/rust-basics',
  });
  assert.deepEqual(pkg.bugs, {
    url: 'https://github.com/LinearBits/linear-courses/issues',
  });
  assert.deepEqual(pkg.linearPad, { pack: true });
  assert.deepEqual(Object.keys(pkg.exports), ['.', './curriculum', './navigation', './review']);
  assert.equal(pkg.exports['./navigation'].import, './dist/navigation.js');
  assert.equal(pkg.exports['./review'], './dist/course-review.json');
  assert.equal(pkg.scripts.precli, 'tsc -p tsconfig.json');
  assert.equal(pkg.scripts.cli, 'node scripts/cli.mjs');
  assert.match(files['scripts/cli.mjs'], /runCoursePackCli/);

  assert.match(files['src/books/intro.ts'], /keyword:/);
  assert.match(files['src/books/intro.ts'], /anatomy:/);
  assert.match(files['src/books/intro.ts'], /comic:/);
  assert.match(files['src/books/intro.ts'], /quiz:/);
  assert.match(files['src/books/intro.ts'], /animation:/);
  assert.match(files['src/books/intro.ts'], /doodles:/);
  assert.match(files['src/books/intro.ts'], /game:\s*'read-write'/);
  assert.match(files['src/books/intro.ts'], /similar:/);
  assert.match(files['src/curriculum.ts'], /packId:\s*PACK_ID/);
  assert.match(files['src/curriculum.ts'], /withCoursePractice/);
  assert.match(files['src/index.ts'], /coursePracticeAnimations/);
  assert.match(files['scripts/course-pages.mjs'], /prepareCoursePages/);
});

test('scaffolded course pack compiles, builds syllabus/review pages, and passes checkCoursePractice end-to-end', () => {
  const dir = mkdtempSync(join(tmpdir(), 'linear-scaffold-pack-'));
  try {
    const files = planCoursePack('demo-py', 'Demo Python', {
      section: 'Programming Languages',
      language: 'python',
      version: '0.1.0',
    });
    for (const [rel, content] of Object.entries(files)) {
      const target = join(dir, rel);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, content);
    }
    mkdirSync(join(dir, 'node_modules', '@linearbits'), { recursive: true });
    symlinkSync(
      join(repoRoot, 'node_modules', '@linearbits', 'sdk'),
      join(dir, 'node_modules', '@linearbits', 'sdk'),
      'dir',
    );
    symlinkSync(
      join(repoRoot, 'node_modules', 'typescript'),
      join(dir, 'node_modules', 'typescript'),
      'dir',
    );

    const docsBuild = spawnSync(
      process.execPath,
      [join(repoRoot, 'node_modules/typescript/bin/tsc'), '-p', 'tsconfig.json'],
      { cwd: dir, encoding: 'utf8' },
    );
    assert.equal(docsBuild.status, 0, docsBuild.stderr || docsBuild.stdout);

    for (const args of [
      ['scripts/course-pages.mjs'],
      ['scripts/course-pages.mjs', 'docs'],
      ['--test', 'test/course.test.mjs'],
      ['scripts/course-pages.mjs', 'check'],
      ['scripts/course-pages.mjs', 'site'],
      ['scripts/cli.mjs', 'stats', '--json'],
    ]) {
      const res = spawnSync(process.execPath, args, { cwd: dir, encoding: 'utf8' });
      assert.equal(res.status, 0, `${args.join(' ')} failed:\n${res.stderr}\n${res.stdout}`);
      if (args[0] === 'scripts/cli.mjs') {
        const stats = JSON.parse(res.stdout);
        assert.ok(stats.lessons >= 1);
        assert.ok(stats.flashcards >= 1);
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('course-pack CLI defaults to courses/<id> when --out is omitted', (t) => {
  const fixture = mkdtempSync(join(tmpdir(), 'linear-course-pack-default-out-'));
  t.after(() => rmSync(fixture, { recursive: true, force: true }));
  const script = join(fixture, 'linear-courses/scripts/new-course-pack.mjs');
  mkdirSync(join(fixture, 'linear-courses/scripts/lib'), { recursive: true });
  copyFileSync(join(repoRoot, 'scripts/new-course-pack.mjs'), script);
  copyFileSync(
    join(repoRoot, 'scripts/lib/course-pack-plan.mjs'),
    join(fixture, 'linear-courses/scripts/lib/course-pack-plan.mjs'),
  );
  copyFileSync(
    join(repoRoot, 'scripts/lib/course-pack-books.mjs'),
    join(fixture, 'linear-courses/scripts/lib/course-pack-books.mjs'),
  );
  copyFileSync(
    join(repoRoot, 'scripts/lib/course-pack-curriculum.mjs'),
    join(fixture, 'linear-courses/scripts/lib/course-pack-curriculum.mjs'),
  );
  copyFileSync(
    join(repoRoot, 'scripts/lib/course-pack-templates.mjs'),
    join(fixture, 'linear-courses/scripts/lib/course-pack-templates.mjs'),
  );
  for (const file of ['courses.mjs', 'course-inventory.mjs']) {
    copyFileSync(join(repoRoot, 'scripts/lib', file), join(fixture, 'linear-courses/scripts/lib', file));
  }
  const result = spawnSync(process.execPath, [script, 'rust-basics', 'Rust Basics', '--dry-run'], {
    cwd: join(fixture, 'linear-courses'),
    encoding: 'utf8',
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /# \(dry run\) would write courses\/rust-basics\/package\.json/);
  assert.match(result.stdout, /"extends": "\.\.\/\.\.\/tsconfig\.base\.json"/);
  assert.doesNotMatch(result.stdout, /"devDependencies":/);
  assert.equal(existsSync(join(fixture, 'linear-courses/courses')), false);
  const legal = ['LICENSE', 'NOTICE', 'LICENSE-CONTENT.md', 'LICENSE-MAP.md', 'CLA.md', 'COMMERCIAL-LICENSE.md', 'TRADEMARKS.md'];
  for (const name of legal) {
    copyFileSync(join(repoRoot, name), join(fixture, 'linear-courses', name));
  }
  const generated = spawnSync(process.execPath, [script, 'rust-basics', 'Rust Basics'], {
    cwd: join(fixture, 'linear-courses'),
    encoding: 'utf8',
  });
  assert.equal(generated.status, 0, generated.stderr);
  const output = join(fixture, 'linear-courses/courses/rust-basics');
  const { files } = JSON.parse(readFileSync(join(output, 'package.json'), 'utf8'));
  for (const name of legal) {
    if (name !== 'LICENSE') assert.ok(files.includes(name), name);
    assert.deepEqual(readFileSync(join(output, name)), readFileSync(join(repoRoot, name)));
  }
});

test('planCoursePack rejects invalid pack IDs and unsupported languages', () => {
  assert.throws(() => planCoursePack('Invalid_ID', 'Invalid'), /Usage:/);
  assert.throws(
    () => planCoursePack('valid-id', 'Valid', { language: 'ruby' }),
    /Unsupported --lang/,
  );
});
