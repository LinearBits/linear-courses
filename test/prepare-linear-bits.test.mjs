import { useSiblingWorktree } from '../scripts/vendor/pinned-source.mjs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { checkHostCheckout, readLinearBitsSource, sourceDrift } from '../scripts/lib/linear-bits-source.mjs';
import { pinLinearBits } from '../scripts/pin-linear-bits.mjs';
import {
  buildHostWorkspaces,
  ensurePluginSdkBuilt,
  prepareLinearBits,
  resolveLinearBitsRoot,
} from '../scripts/prepare-linear-bits.mjs';

const source = readLinearBitsSource();

function fixture(t) {
  const parent = realpathSync(mkdtempSync(join(tmpdir(), 'linear-courses-test-')));
  t.after(() => rmSync(parent, { recursive: true, force: true }));
  const root = join(parent, 'courses');
  mkdirSync(root);
  return root;
}

function put(file, text) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
}

function hostFixture(host) {
  for (const file of source.required) put(join(host, file), file.endsWith('.json') ? '{}' : '');
  put(join(host, 'packages/sdk/scripts/build-course-client.mjs'), '');
  put(join(host, 'packages/sdk/course/course-review-client.js'), '');
  put(join(host, 'packages/tsconfig.core.json'), '{}');
  return host;
}

function gitRepo(dir) {
  const run = (...args) => execFileSync('git', args, {
    cwd: dir,
    encoding: 'utf8',
    env: { ...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@example.test', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@example.test' },
  }).trim();
  run('init', '--quiet');
  run('add', '-A');
  run('commit', '--quiet', '-m', 'fixture');
  return run;
}

test('the pin names a commit and every sparse path object', () => {
  assert.match(source.revision, /^[0-9a-f]{40}$/);
  assert.deepEqual(Object.keys(source.objects).sort(), [...source.sparse].sort());
});

test('leaves an incomplete source checkout in place without fetching', (t) => {
  const root = fixture(t);
  const local = join(root, source.path, 'notes.md');
  put(local, 'work in progress');
  assert.throws(() => resolveLinearBitsRoot(root, { PATH: root }), /Incomplete LinearBits checkout/);
  assert.equal(readFileSync(local, 'utf8'), 'work in progress');
});

test('refuses to replace an existing package directory with a link', (t) => {
  const root = fixture(t);
  const host = hostFixture(join(root, 'host checkout'));
  const file = join(root, 'node_modules/@linear-anim/runtime/local.ts');
  put(file, 'local edits');
  assert.throws(() => prepareLinearBits(root, { LINEAR_BITS_ROOT: host }, { buildHost() {} }), /existing package/);
  assert.equal(readFileSync(file, 'utf8'), 'local edits');
});

test('a sibling checkout must match the pinned objects unless explicitly allowed', (t) => {
  const root = fixture(t);
  const sibling = hostFixture(join(root, source.siblingPath));
  gitRepo(sibling);
  assert.throws(() => resolveLinearBitsRoot(root, {}), /does not match the LinearBits sources pinned/);
  const warnings = [];
  const original = console.warn;
  console.warn = (message) => warnings.push(message);
  try {
    assert.equal(resolveLinearBitsRoot(root, { LINEARBITS_ALLOW_UNPINNED_SIBLINGS: '1' }), sibling);
  } finally {
    console.warn = original;
  }
  assert.match(warnings.join('\n'), /packages\/sdk at HEAD is [0-9a-f]{40} \(pinned /);
});

test('a clean newer host can supply the exact pin without using its working files', (t) => {
  const root = fixture(t);
  const sibling = hostFixture(join(root, source.siblingPath));
  gitRepo(sibling);
  const git = (...args) => execFileSync('git', args, { cwd: sibling, encoding: 'utf8' }).trim();
  const pinned = {
    ...source,
    revision: git('rev-parse', 'HEAD'),
    objects: Object.fromEntries(source.sparse.map(path => [path, git('rev-parse', 'HEAD:' + path)])),
  };
  assert.equal(useSiblingWorktree(sibling, pinned, {}, checkHostCheckout), true);
  writeFileSync(join(sibling, source.required[0]), 'edited');
  assert.throws(() => useSiblingWorktree(sibling, pinned, {}, checkHostCheckout), /uncommitted/);
  git('add', source.required[0]);
  git('commit', '--quiet', '-m', 'newer SDK');
  assert.equal(useSiblingWorktree(sibling, pinned, {}, checkHostCheckout), false);
  assert.throws(() => useSiblingWorktree(sibling, { ...pinned, revision: '0'.repeat(40) }, {}, checkHostCheckout),
    /does not match/);
});

test('a host checkout passes at its pinned trees and fails on uncommitted edits', (t) => {
  const host = hostFixture(join(fixture(t), 'host'));
  const git = gitRepo(host);
  const pinned = {
    ...source,
    revision: git('rev-parse', 'HEAD'),
    objects: Object.fromEntries(source.sparse.map((path) => [path, git('rev-parse', `HEAD:${path}`)])),
  };
  assert.deepEqual(sourceDrift(host, pinned), []);
  checkHostCheckout(host, pinned, {}, () => assert.fail('no warning expected'));
  put(join(host, 'packages/sdk/src/plugin/index.ts'), 'export {};\n');
  assert.throws(() => checkHostCheckout(host, pinned, {}), /uncommitted change: packages\/sdk\/src\/plugin\/index\.ts/);
  const warnings = [];
  checkHostCheckout(host, pinned, { LINEARBITS_ALLOW_UNPINNED_SIBLINGS: '1' }, (message) => warnings.push(message));
  assert.equal(warnings.length, 1);
});

test('a host directory outside Git is used with a warning', (t) => {
  const host = hostFixture(join(fixture(t), 'export'));
  const warnings = [];
  checkHostCheckout(host, source, {}, (message) => warnings.push(message));
  assert.match(warnings[0], /not a Git checkout/);
});

test('pin:linear-bits records a commit and its sparse objects, never uncommitted edits', (t) => {
  const root = fixture(t);
  const host = hostFixture(join(root, 'host'));
  const git = gitRepo(host);
  const file = join(root, 'source-revisions.json');
  copyFileSync(new URL('../scripts/source-revisions.json', import.meta.url), file);
  const pinned = pinLinearBits({ from: host, file });
  assert.equal(pinned.revision, git('rev-parse', 'HEAD'));
  assert.equal(pinned.objects['packages/sdk'], git('rev-parse', 'HEAD:packages/sdk'));
  assert.deepEqual(JSON.parse(readFileSync(file, 'utf8'))[0], pinned);
  put(join(host, 'packages/sdk/package.json'), '{"edited":true}');
  assert.throws(() => pinLinearBits({ from: host, file }), /Commit these first/);
});

test('a developer checkout builds its own SDK; no stub-typed output is written into it', (t) => {
  const root = fixture(t);
  const host = hostFixture(join(root, 'host checkout'));
  const built = [];
  assert.equal(prepareLinearBits(root, { LINEAR_BITS_ROOT: host }, { buildHost: (dir) => built.push(dir) }), host);
  assert.deepEqual(built, [host]);
  assert.equal(existsSync(join(host, 'packages/sdk/dist')), false);
  assert.throws(() => buildHostWorkspaces(host, {}), /LINEARBITS_BUILD_HOST_WORKSPACES=1/);
  put(join(host, 'node_modules/.bin/tsc'), '');
  assert.throws(() => buildHostWorkspaces(host, {}), /LINEARBITS_BUILD_HOST_WORKSPACES=1/);
  const old = new Date(Date.now() - 60_000);
  for (const [dir, outputs] of [
    ['packages/anim-runtime', ['dist/core/types.d.ts', 'dist/core/types.js']],
    ['packages/sdk', ['index', 'courseAuthoring', 'courseToolkit', 'course-practice', 'microCodingAuthoring', 'languageCurriculum']
      .flatMap((name) => [`dist/plugin/${name}.js`, `dist/plugin/${name}.d.ts`])],
  ]) {
    for (const rel of ['package.json', 'src/index.ts']) {
      put(join(host, dir, rel), '{}');
      utimesSync(join(host, dir, rel), old, old);
    }
    for (const rel of outputs) put(join(host, dir, rel), '');
  }
  buildHostWorkspaces(host, {});
});

test('prepare-linear-bits exits immediately when LINEARBITS_PREPARE_SOURCES_DONE=1', () => {
  const output = execFileSync(process.execPath, ['scripts/prepare-linear-bits.mjs'], {
    cwd: new URL('..', import.meta.url),
    encoding: 'utf8',
    env: { ...process.env, LINEARBITS_PREPARE_SOURCES_DONE: '1' },
  });
  assert.equal(output, '');
});

for (const fail of [false, true]) {
  test(`the source cache compiles in isolation and rebuilds only when the pin moves (${fail ? 'failure' : 'success'})`, (t) => {
    const root = fixture(t);
    const cache = hostFixture(join(root, source.path));
    const originals = [
      'anim-runtime/tsconfig.runtime-stubs.d.ts', 'anim-runtime/tsconfig.runtime-types.json',
      'sdk/tsconfig.plugin-stubs.d.ts', 'sdk/tsconfig.plugin-build.json',
    ].map((name) => join(cache, 'packages', name));
    for (const file of originals) put(file, 'developer settings');
    put(join(root, 'node_modules/typescript/bin/tsc'), `
      const fs = require('node:fs');
      const path = require('node:path');
      const file = process.argv[3];
      const project = path.dirname(file);
      const config = JSON.parse(fs.readFileSync(file));
      const stub = fs.readFileSync(path.resolve(project, config.include[0]), 'utf8');
      fs.writeFileSync('compiler-record.json', JSON.stringify({ project, config, stub }));
      if (path.basename(process.cwd()) === 'sdk') {
        if (${fail}) process.exitCode = 1;
        for (const name of ['index', 'courseAuthoring', 'courseToolkit', 'course-practice', 'microCodingAuthoring', 'languageCurriculum']) {
          for (const ext of ['.js', '.d.ts']) {
            fs.mkdirSync('dist/plugin', { recursive: true });
            fs.writeFileSync('dist/plugin/' + name + ext, '');
          }
        }
      }
    `);
    const build = () => ensurePluginSdkBuilt(cache, root);
    if (fail) assert.throws(build, /Command failed/);
    else build();
    for (const file of originals) assert.equal(readFileSync(file, 'utf8'), 'developer settings');
    for (const [name, input] of [['anim-runtime', 'src/core/types.ts'], ['sdk', 'src/plugin/**/*.ts']]) {
      const dir = join(cache, 'packages', name);
      const { project, config, stub } = JSON.parse(readFileSync(join(dir, 'compiler-record.json')));
      assert.ok(!project.startsWith(cache));
      assert.ok(!existsSync(project));
      assert.match(stub, /declare module 'react'/);
      const sourceRoot = name === 'sdk' ? project : dir;
      assert.equal(config.include[1], join(sourceRoot, input));
      assert.equal(config.compilerOptions.rootDir, join(sourceRoot, 'src'));
      assert.equal(config.compilerOptions.outDir, join(dir, 'dist'));
      if (input.includes('plugin')) {
        assert.equal(config.compilerOptions.strict, true);
        assert.equal(config.compilerOptions.exactOptionalPropertyTypes, true);
        assert.equal(config.compilerOptions.noUncheckedIndexedAccess, true);
        assert.deepEqual(config.compilerOptions.paths['@linear-anim/runtime/core/types'], [
          join(dir, '../anim-runtime/dist/core/types.d.ts'),
        ]);
        assert.match(stub, /declare module '@linear-anim\/runtime\/board'/);
      } else {
        assert.match(stub, /ComponentType/);
      }
    }
    const stamp = join(cache, 'packages/sdk/dist/.linear-courses-build.json');
    if (fail) {
      assert.equal(existsSync(stamp), false);
      return;
    }
    const { extensionHash, ...pin } = JSON.parse(readFileSync(stamp, 'utf8'));
    assert.deepEqual(pin, { revision: source.revision, objects: source.objects });
    assert.match(extensionHash, /^[a-f0-9]{64}$/);
    assert.equal(existsSync(join(cache, 'packages/sdk/src/plugin/languageCurriculum.ts')), false);
    assert.equal(readFileSync(join(cache, 'packages/sdk/src/plugin/index.ts'), 'utf8'), '');
    const record = join(cache, 'packages/sdk/compiler-record.json');
    rmSync(record);
    build();
    assert.equal(existsSync(record), false, 'an up-to-date cache is not rebuilt');
    writeFileSync(stamp, '{"revision":"an earlier pin"}\n');
    build();
    assert.ok(existsSync(record), 'a moved pin rebuilds the cache');
  });
}

test('rejects a corrupted SDK bundle before importing its objects', (t) => {
  const root = fixture(t);
  const bundle = join(root, 'corrupt.bundle');
  put(bundle, 'not the pinned bundle');
  assert.throws(() => resolveLinearBitsRoot(root, { LINEARBITS_SOURCE_BUNDLE: bundle }), /checksum/);
  assert.equal(existsSync(join(root, source.path)), false);
});
