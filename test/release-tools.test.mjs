import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { once } from 'node:events';
import http from 'node:http';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { installPreviewHub, previewServer } from '../scripts/preview-hub.mjs';
import { planCoursePack } from '../scripts/new-course-pack.mjs';
import { prepackBuildScriptForCourse } from '../scripts/pack-tarballs.mjs';
import { auditCourses, auditCoursesAsync } from '../scripts/run-audit.mjs';
import { runCheck } from '../scripts/run-check.mjs';
import { runPool } from '../scripts/lib/pool.mjs';
import { runJsonTrackPages } from '../scripts/lib/course-runners.mjs';
import { pathToFileURL } from 'node:url';

test('bad or partial selections never start a pack', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'selection-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const out = join(root, 'packs');
  for (const only of [' ', 'math,wrong', 'math,']) {
    const result = spawnSync(process.execPath, ['scripts/pack-tarballs.mjs', '--only', only, '--out', out]);
    assert.notEqual(result.status, 0);
    assert.equal(existsSync(out), false);
  }
});

test('validate scaffold metadata before writing a pack', () => {
  for (const args of [[123], ['a'.repeat(201)], ['go', '   '], ['go', 'Hi', { section: ' ' }], ['go', 'Hi', { version: '1' }]]) {
    assert.throws(() => planCoursePack(...args));
  }
  const pkg = JSON.parse(planCoursePack('test')['package.json']);
  for (const name of ['NOTICE', 'LICENSE-CONTENT.md', 'LICENSE-MAP.md', 'CLA.md', 'COMMERCIAL-LICENSE.md', 'TRADEMARKS.md']) assert.ok(pkg.files.includes(name));
  assert.ok(pkg.files.includes('src'));
  assert.equal(pkg.peerDependencies['@linearbits/sdk'], '>=1.1.0 <2');
});

test('preview serves nested links and recovers from malformed paths', async (t) => {
  const root = mkdtempSync(join(tmpdir(), 'preview-'));
  mkdirSync(join(root, 'math'));
  writeFileSync(join(root, 'math/index.html'), 'page');
  const server = previewServer(root).listen(0, '127.0.0.1');
  t.after(() => { server.close(); rmSync(root, { recursive: true, force: true }); });
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  for (const path of ['/%', '/%00']) assert.equal((await fetch(base + path)).status, 400);
  assert.equal((await fetch(base + '/math/', { method: 'POST' })).status, 405);
  assert.equal((await fetch(base + '/missing')).status, 404);
  const result = await fetch(base + '/math?lesson=1');
  assert.equal(result.url, base + '/math/?lesson=1');
  assert.equal(await result.text(), 'page');
  assert.equal((await fetch(base + '/math/', { method: 'HEAD' })).headers.get('content-length'), '4');

  const rawRedirect = (path) => new Promise((resolve, reject) => {
    const req = http.request({ host: '127.0.0.1', port: server.address().port, path, method: 'GET' }, (res) => {
      res.resume();
      res.on('end', () => resolve({ status: res.statusCode, location: res.headers.location }));
    });
    req.on('error', reject);
    req.end();
  });
  assert.deepEqual(await rawRedirect('/math/..'), { status: 308, location: '/' });
  assert.deepEqual(await rawRedirect('/math/..?lesson=1'), { status: 308, location: '/?lesson=1' });
  assert.deepEqual(await rawRedirect('/math/.'), { status: 308, location: '/math/' });
});

test('external packs carry the legal files and scaffolding rejects mismatched workspace paths', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'standalone-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const run = (...args) => spawnSync(process.execPath, ['scripts/new-course-pack.mjs', 'example', '--out', ...args]);
  const out = join(root, 'example');
  assert.equal(run(out).status, 0);
  for (const name of ['LICENSE', 'NOTICE', 'LICENSE-CONTENT.md', 'LICENSE-MAP.md', 'CLA.md', 'COMMERCIAL-LICENSE.md', 'TRADEMARKS.md']) assert.ok(existsSync(join(out, name)));
  assert.notEqual(run(out).status, 0);
  for (const bad of ['  ', 'courses/wrong', 'courses/group/example']) {
    assert.notEqual(run(bad, '--dry-run').status, 0);
  }
});

test('a failed course build preserves the previous preview and replaces stale files on success', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'publish-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const destination = join(dir, 'hub');
  const source = join(dir, 'preview');
  mkdirSync(destination);
  mkdirSync(source);
  writeFileSync(join(destination, 'stale'), 'original');
  writeFileSync(join(source, 'index.html'), '   ');
  const entry = { dir, slug: 'math', title: 'Math', packageName: '@linearbits/course-math', version: '1.0.0' };
  assert.throws(() => installPreviewHub([], destination), /No course/);
  assert.throws(() => installPreviewHub([entry], destination), /Missing course/);
  writeFileSync(join(source, 'index.html'), 'replacement');
  assert.throws(() => installPreviewHub([entry, entry], destination), /Duplicate/);
  assert.equal(readFileSync(join(destination, 'stale'), 'utf8'), 'original');
  assert.throws(() => installPreviewHub([entry], destination), /KaTeX-LICENSE/);
  mkdirSync(join(source, 'assets'));
  writeFileSync(join(source, 'assets/KaTeX-LICENSE.txt'), 'Math license');
  installPreviewHub([entry], destination);
  const manifest = JSON.parse(readFileSync(join(destination, 'notices.json')));
  assert.equal(manifest.additionalNotices['math/assets/KaTeX-LICENSE.txt'].sha256,
    createHash('sha256').update('Math license').digest('hex'));
  for (const name of ['LICENSE', 'NOTICE', 'LICENSE-MAP.md', 'LICENSE-CONTENT.md', 'CLA.md', 'TRADEMARKS.md', 'COMMERCIAL-LICENSE.md']) {
    const bytes = readFileSync(new URL(`../${name}`, import.meta.url));
    assert.deepEqual(readFileSync(join(destination, name)), bytes);
    assert.equal(manifest.sha256[name], createHash('sha256').update(bytes).digest('hex'));
  }
  const html = readFileSync(join(destination, 'index.html'), 'utf8');
  assert.ok(html.includes(`href="${manifest.source}"`));
  assert.ok(html.includes('href="LICENSE-MAP.md"'));
  assert.equal(readFileSync(join(destination, 'math/index.html'), 'utf8'), 'replacement');
  assert.equal(existsSync(join(destination, 'stale')), false);
});

test('every course page in the hub links back to the course list', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'preview-back-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const source = join(root, 'source/preview');
  mkdirSync(join(source, 'chapters'), { recursive: true });
  const page = '<main><nav class="suite-nav" aria-label="Course study tools"><a href="index.html">Syllabus</a></nav></main>';
  writeFileSync(join(source, 'index.html'), page);
  writeFileSync(join(source, 'chapters/one.html'), page);
  const hub = join(root, 'hub');
  installPreviewHub([{ dir: join(root, 'source'), slug: 'go', title: 'Go', description: 'Go' }], hub);
  assert.match(readFileSync(join(hub, 'go/index.html'), 'utf8'), /<a href="\.\.\/index\.html" class="suite-link">.*All courses<\/a><a href="index\.html">Syllabus/);
  assert.match(readFileSync(join(hub, 'go/chapters/one.html'), 'utf8'), /<a href="\.\.\/\.\.\/index\.html" class="suite-link">/);
  assert.equal(readFileSync(join(source, 'index.html'), 'utf8'), page);
});

test('linked previews cannot expose content outside the hub through a directory or its index', async (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'preview-link-'));
  const root = join(dir, 'preview');
  mkdirSync(join(root, 'course'), { recursive: true });
  const outside = join(dir, 'outside.html');
  writeFileSync(outside, 'external');
  symlinkSync(outside, join(root, 'course/index.html'));
  symlinkSync(dir, join(root, 'linked'), 'dir');
  const server = previewServer(root).listen(0, '127.0.0.1');
  t.after(() => { server.close(); rmSync(dir, { recursive: true, force: true }); });
  await once(server, 'listening');
  for (const path of ['/course/', '/linked/outside.html']) {
    const reply = await fetch(`http://127.0.0.1:${server.address().port}${path}`);
    assert.equal(reply.status, 404);
  }
  assert.throws(() => installPreviewHub([{ dir, slug: 'math' }], join(dir, 'hub')), /Linked preview/);
});

test('prepackBuildScriptForCourse skips redundant pre-loop build when prepack already runs npm run build', () => {
  assert.equal(
    prepackBuildScriptForCourse({
      pkg: { scripts: { build: 'tsc -p tsconfig.json', prepack: 'npm run build' } },
    }),
    null,
  );
  assert.equal(
    prepackBuildScriptForCourse({
      pkg: { scripts: { build: 'tsc -p tsconfig.json' } },
    }),
    'build',
  );
  assert.equal(
    prepackBuildScriptForCourse({
      pkg: { scripts: { 'study:build': 'node scripts/build-study-exports.mjs' } },
    }),
    'study:build',
  );
});

test('auditCourses counts only courses that define scripts.cli', () => {
  const logs = [];
  const commands = [];
  const result = auditCourses(
    [
      { packageName: '@linearbits/course-a', isTs: true, pkg: { scripts: { cli: 'node scripts/cli.mjs' } } },
      { packageName: '@linearbits/course-b', isTs: false, pkg: { scripts: {} } },
      { packageName: '@linearbits/course-c', isTs: false, pkg: { scripts: { cli: 'node scripts/cli.mjs' } } },
    ],
    {
      hasBuiltDist: () => true,
      runNpm: (args) => commands.push(args),
      log: (msg) => logs.push(msg),
    },
  );
  assert.deepEqual(result, { audited: 2, skipped: 1 });
  assert.equal(commands.length, 2);
  assert.match(logs.at(-1), /✓ Audited 2 course\(s\) \(1 skipped without scripts\.cli\)\./);
});

test('auditCourses audits every course before it reports the failures', () => {
  const audited = [];
  const course = (name) => ({ packageName: name, isTs: false, pkg: { scripts: { cli: 'node scripts/cli.mjs' } } });
  assert.throws(
    () => auditCourses([course('a'), course('b'), course('c')], {
      runNpm: (args) => {
        audited.push(args[4]);
        if (args[4] !== 'b') throw new Error('Command failed');
      },
      log: () => {},
    }),
    /^Error: Audit failed for a, c\.$/,
  );
  assert.deepEqual(audited, ['a', 'b', 'c']);
});

test('runPool preserves input order while bounding concurrency', async () => {
  let active = 0;
  let peak = 0;
  const delays = [30, 5, 20, 10, 5];
  const out = await runPool(delays, 2, async (ms, index) => {
    active += 1;
    peak = Math.max(peak, active);
    await new Promise((r) => setTimeout(r, ms));
    active -= 1;
    return index;
  });
  assert.deepEqual(out, [0, 1, 2, 3, 4]);
  assert.ok(peak <= 2, `expected concurrency <= 2, got ${peak}`);
});

test('auditCoursesAsync flushes output in deterministic order and forwards skip-build flag', async () => {
  const logs = [];
  const stdout = [];
  const seenEnvs = [];
  const courses = [
    { packageName: 'first', isTs: true, pkg: { scripts: { cli: 'node scripts/cli.mjs' } } },
    { packageName: 'second', isTs: false, pkg: { scripts: { cli: 'node scripts/cli.mjs' } } },
  ];
  const result = await auditCoursesAsync(courses, {
    concurrency: 2,
    env: { LINEARBITS_SKIP_COURSE_BUILD: '1' },
    hasBuiltDist: () => true,
    exec: async (args, env) => {
      seenEnvs.push({ pkg: args[4], skip: env.LINEARBITS_SKIP_COURSE_BUILD });
      if (args[4] === 'first') await new Promise((r) => setTimeout(r, 20));
      return { status: 0, stdout: `${args[4]} ok\n`, stderr: '', error: null };
    },
    log: (msg) => logs.push(msg),
    writeOut: (msg) => stdout.push(msg),
    writeErr: () => {},
  });
  assert.deepEqual(result, { audited: 2, skipped: 0 });
  assert.deepEqual(stdout, ['first ok\n', 'second ok\n']);
  assert.deepEqual(seenEnvs.sort((a, b) => a.pkg.localeCompare(b.pkg)), [
    { pkg: 'first', skip: '1' },
    { pkg: 'second', skip: '1' },
  ]);
  assert.match(logs[0], /first/);
  assert.match(logs[1], /second/);
});

test('runCheck runs prepare:sources once and sets skip-build only for pages:build and audit', () => {
  const calls = [];
  runCheck({}, (args, env) => {
    calls.push({
      script: args[1],
      prepDone: env.LINEARBITS_PREPARE_SOURCES_DONE ?? null,
      skipBuild: env.LINEARBITS_SKIP_COURSE_BUILD ?? null,
    });
  });
  assert.deepEqual(calls, [
    { script: 'prepare:sources', prepDone: null, skipBuild: null },
    { script: 'arch', prepDone: '1', skipBuild: null },
    { script: 'typecheck', prepDone: '1', skipBuild: null },
    { script: 'test', prepDone: '1', skipBuild: null },
    { script: 'pages:build', prepDone: '1', skipBuild: '1' },
    { script: 'audit', prepDone: '1', skipBuild: '1' },
  ]);

  const skippedPrep = [];
  runCheck({ LINEARBITS_PREPARE_SOURCES_DONE: '1' }, (args) => skippedPrep.push(args[1]));
  assert.deepEqual(skippedPrep, ['arch', 'typecheck', 'test', 'pages:build', 'audit']);
});

test('runJsonTrackPages reuses compiled preview course-data in build mode instead of compiling study suite twice', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'json-track-single-compile-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, 'src'), { recursive: true });
  mkdirSync(join(root, 'preview', 'assets'), { recursive: true });

  const compiledSuite = {
    cheatsheet: { sections: [{ topicTitle: 'Graphs' }] },
    flashcards: [{ id: 'fc-1', front: 'BFS <!-- note -->', back: 'Queue </script>' }],
    glossary: [{ id: 'bfs', term: 'BFS' }],
  };

  let buildStudyExportsCalls = 0;
  let prepareCalls = 0;
  const summaries = [];
  const prevArgv1 = process.argv[1];
  const fakeScript = join(root, 'course-pages.mjs');
  writeFileSync(fakeScript, '');
  process.argv[1] = fakeScript;
  t.after(() => {
    process.argv[1] = prevArgv1;
  });

  runJsonTrackPages(
    pathToFileURL(fakeScript).href,
    {
      root,
      loadTrackReview: () => ({ track: { id: 'algorithms', title: 'Algorithms' } }),
      buildStudyExports: () => {
        buildStudyExportsCalls += 1;
        return compiledSuite;
      },
      logStudyExportSummary: (data) => summaries.push(data),
      prepareTrackPages: ({ mode }) => {
        prepareCalls += 1;
        assert.equal(mode, 'site');
        const payload = JSON.stringify(compiledSuite)
          .replaceAll('</', '<\\/')
          .replaceAll('<!--', '<\\!--');
        writeFileSync(
          join(root, 'preview', 'assets', 'course-data.js'),
          `window.__LINEAR_COURSE_DATA__ = ${payload};\n`,
        );
      },
    },
    'build',
  );

  assert.equal(prepareCalls, 1);
  assert.equal(buildStudyExportsCalls, 0, 'must not compile study exports a second time');
  assert.equal(summaries.length, 1);
  assert.deepEqual(JSON.parse(readFileSync(join(root, 'src', 'flashcards.json'), 'utf8')), compiledSuite.flashcards);
  assert.deepEqual(JSON.parse(readFileSync(join(root, 'src', 'glossary.json'), 'utf8')), compiledSuite.glossary);
  assert.deepEqual(JSON.parse(readFileSync(join(root, 'src', 'cheatsheet.json'), 'utf8')), compiledSuite.cheatsheet);
});

test('installPreviewHub deduplicates identical course.js into preview/assets/course.js and rewrites script paths', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'dedupe-course-js-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const makeCourse = (slug) => {
    const cDir = join(dir, slug);
    mkdirSync(join(cDir, 'preview', 'assets'), { recursive: true });
    mkdirSync(join(cDir, 'preview', 'items'), { recursive: true });
    writeFileSync(join(cDir, 'preview', 'assets', 'course.js'), '/* shared course runtime */\n');
    writeFileSync(join(cDir, 'preview', 'index.html'), '<script src="assets/course.js" defer></script><script src="https://cdn.example.com/assets/course.js" defer></script>');
    writeFileSync(join(cDir, 'preview', 'items', 'lesson.html'), '<script src="../assets/course.js" defer></script>');
    return { dir: cDir, slug, title: slug, packageName: `@linearbits/course-${slug}`, version: '1.0.0' };
  };
  const hub = join(dir, 'hub');
  installPreviewHub([makeCourse('alpha'), makeCourse('beta')], hub);
  assert.equal(readFileSync(join(hub, 'assets', 'course.js'), 'utf8'), '/* shared course runtime */\n');
  for (const slug of ['alpha', 'beta']) {
    assert.equal(existsSync(join(hub, slug, 'assets', 'course.js')), false);
    const indexHtml = readFileSync(join(hub, slug, 'index.html'), 'utf8');
    assert.ok(indexHtml.includes('<script src="../assets/course.js" defer></script>'));
    assert.ok(indexHtml.includes('<script src="https://cdn.example.com/assets/course.js" defer></script>'));
    assert.equal(readFileSync(join(hub, slug, 'items', 'lesson.html'), 'utf8'), '<script src="../../assets/course.js" defer></script>');
  }
});
