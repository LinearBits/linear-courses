#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  checkHostCheckout, gitEnv, readLinearBitsSource, sourceDrift, verifySourceObjects,
} from './lib/linear-bits-source.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const npmBin = process.platform === 'win32' ? 'npm.cmd' : 'npm';
// Records which pinned objects the cached SDK output was compiled from.
const BUILD_STAMP = 'packages/sdk/dist/.linear-courses-build.json';

function hasRequired(dir, required) {
  return required.every((entry) => statSync(join(dir, entry), { throwIfNoEntry: false })?.isFile());
}

function ensureSymlink(linkPath, targetDir) {
  mkdirSync(dirname(linkPath), { recursive: true });
  const desired = relative(dirname(linkPath), targetDir);
  const stat = lstatSync(linkPath, { throwIfNoEntry: false });
  if (stat) {
    if (!stat.isSymbolicLink()) {
      throw new Error(`Refusing to replace an existing package at ${linkPath}. Move it aside before retrying.`);
    }
    if (existsSync(linkPath) && realpathSync(linkPath) === realpathSync(targetDir)) return;
    unlinkSync(linkPath);
  }
  symlinkSync(desired, linkPath, process.platform === 'win32' ? 'junction' : 'dir');
}

function installBundle(source, stage, git, environment) {
  const { url, sha256, commit } = source.bundle;
  const local = environment.LINEARBITS_SOURCE_BUNDLE;
  const bytes = local ? readFileSync(local) : execFileSync('curl', [
    '--disable', '--fail', '--silent', '--show-error', '--location', '--proto', '=https',
    '--retry', '2', '--max-time', '90', url,
  ], { maxBuffer: 8 * 1024 * 1024 });
  if (createHash('sha256').update(bytes).digest('hex') !== sha256) {
    throw new Error('Unexpected LinearBits SDK bundle checksum.');
  }
  const file = join(stage, '.git', 'sdk.bundle');
  writeFileSync(file, bytes);
  git('bundle', 'unbundle', file);
  writeFileSync(join(stage, '.git', 'info', 'exclude'), '/packages/*/dist/\n');
  git('checkout', '--quiet', '--detach', commit);
  rmSync(file);
}

function fetchSparseLinearBits(source, target, environment) {
  const remote = environment[source.remoteEnv] || source.remote;
  const { LINEARBITS_SOURCE_TOKEN: token, ...env } = gitEnv(environment);
  env.GIT_TERMINAL_PROMPT = '0';
  const gitOptions = [];
  if (token && remote === source.remote) {
    env.LINEARBITS_SOURCE_AUTH_HEADER = `Authorization: Basic ${Buffer.from(`x-access-token:${token}`).toString('base64')}`;
    gitOptions.push(`--config-env=http.${source.remote}.extraheader=LINEARBITS_SOURCE_AUTH_HEADER`);
  }
  mkdirSync(dirname(target), { recursive: true });
  const stage = mkdtempSync(join(dirname(target), `.${source.name}-build-`));
  const git = (...args) => {
    const res = spawnSync('git', [...gitOptions, ...args], { cwd: stage, env, stdio: 'inherit' });
    if (res.error) throw res.error;
    if (res.status !== 0) throw new Error(`git ${args[0]} failed while preparing ${source.name}.`);
  };
  try {
    git('init', '--quiet');
    if (source.bundle && !environment[source.remoteEnv]) {
      installBundle(source, stage, git, environment);
    } else {
      git('remote', 'add', 'origin', remote);
      git('config', 'remote.origin.promisor', 'true');
      git('config', 'remote.origin.partialclonefilter', 'blob:none');
      git('sparse-checkout', 'set', ...source.sparse);
      git('fetch', '--quiet', '--no-tags', '--depth=1', '--filter=blob:none', 'origin', source.revision);
      git('checkout', '--quiet', '--detach', 'FETCH_HEAD');
    }
    verifySourceObjects(stage, source);
    if (!hasRequired(stage, source.required)) {
      throw new Error(`Pinned ${source.name} revision is missing required packages.`);
    }
    // A cache fetched for an earlier pin is replaced, not reused.
    const previous = existsSync(target) ? `${target}.previous-${process.pid}` : null;
    if (previous) renameSync(target, previous);
    try {
      renameSync(stage, target);
    } catch (error) {
      if (previous && !existsSync(target)) renameSync(previous, target);
      if (!hasRequired(target, source.required)) throw error;
    }
    if (previous) rmSync(previous, { recursive: true, force: true });
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}

export function resolveLinearBitsRoot(root = REPO_ROOT, environment = process.env) {
  const source = readLinearBitsSource();
  if (environment.LINEAR_BITS_ROOT?.trim()) {
    const configured = resolve(environment.LINEAR_BITS_ROOT.trim());
    if (!hasRequired(configured, source.required)) {
      throw new Error(`LINEAR_BITS_ROOT is missing required packages at ${configured}.`);
    }
    checkHostCheckout(configured, source, environment);
    return configured;
  }
  const sibling = resolve(root, source.siblingPath);
  if (hasRequired(sibling, source.required)) {
    checkHostCheckout(sibling, source, environment);
    return sibling;
  }
  const cached = resolve(root, source.path);
  if (hasRequired(cached, source.required)) {
    try {
      verifySourceObjects(cached, source);
      return cached;
    } catch {
      // Fetched for an earlier pin: replaced below unless it holds local edits.
    }
    let edited = true;
    try {
      edited = sourceDrift(cached, source).some((problem) => problem.startsWith('uncommitted'));
    } catch {
      // Not a Git checkout: treat it as local work.
    }
    if (edited) {
      throw new Error(`The LinearBits source cache at ${cached} has local edits. Move it aside before retrying.`);
    }
    console.log(`→ refreshing ${source.path} for the pinned LinearBits commit ${source.revision}`);
  } else if (lstatSync(cached, { throwIfNoEntry: false })) {
    throw new Error(`Incomplete LinearBits checkout at ${cached}. Move it aside or set LINEAR_BITS_ROOT before retrying.`);
  }
  fetchSparseLinearBits(source, cached, environment);
  return cached;
}

function compileTypes(tscBin, cwd, { stub, include, exclude = [], options = {} }) {
  const project = mkdtempSync(join(tmpdir(), 'linear-courses-types-'));
  try {
    const config = join(project, 'tsconfig.json');
    writeFileSync(join(project, 'stubs.d.ts'), stub);
    writeFileSync(config, JSON.stringify({
      compilerOptions: {
        target: 'ES2023',
        lib: ['ES2023', 'DOM', 'DOM.Iterable'],
        module: 'ESNext',
        moduleResolution: 'bundler',
        strict: true,
        declaration: true,
        declarationMap: true,
        sourceMap: true,
        skipLibCheck: true,
        rootDir: join(cwd, 'src'),
        outDir: join(cwd, 'dist'),
        ...options,
      },
      include: ['stubs.d.ts', join(cwd, include)],
      exclude: exclude.map((pattern) => join(cwd, pattern)),
    }));
    execFileSync(process.execPath, [tscBin, '-p', config], { cwd, stdio: 'inherit' });
  } finally {
    rmSync(project, { recursive: true, force: true });
  }
}

const SDK_OUTPUTS = ['index', 'courseAuthoring', 'courseToolkit', 'course-practice', 'microCodingAuthoring']
  .flatMap((name) => [`dist/plugin/${name}.js`, `dist/plugin/${name}.d.ts`]);
const RUNTIME_OUTPUTS = ['dist/core/types.d.ts', 'dist/core/types.js'];

function newestMtime(dir, include) {
  if (!existsSync(dir)) return 0;
  return readdirSync(dir, { recursive: true })
    .filter((name) => include(String(name)))
    .reduce((newest, name) => Math.max(newest, statSync(join(dir, String(name))).mtimeMs), 0);
}

/** A host workspace's build is stale when an output is missing or older than its newest input. */
function hostOutputsStale(packageDir, outputs) {
  if (outputs.some((rel) => !existsSync(join(packageDir, rel)))) return true;
  const inputs = Math.max(
    ...['package.json', 'tsconfig.json', 'tsconfig.build.json']
      .filter((name) => existsSync(join(packageDir, name)))
      .map((name) => statSync(join(packageDir, name)).mtimeMs),
    newestMtime(join(packageDir, 'src'), (name) => /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name)),
  );
  return outputs.some((rel) => statSync(join(packageDir, rel)).mtimeMs < inputs);
}

/**
 * A LinearBits checkout of the developer's (the sibling or LINEAR_BITS_ROOT)
 * builds its own packages with its real dependencies, so stub-typed output
 * never lands in its tree.
 */
export function buildHostWorkspaces(linearBitsRoot) {
  const stale = [
    ['@linear-anim/runtime', 'packages/anim-runtime', RUNTIME_OUTPUTS],
    ['@linearbits/sdk', 'packages/sdk', SDK_OUTPUTS],
  ].filter(([, dir, outputs]) => hostOutputsStale(join(linearBitsRoot, dir), outputs));
  if (!stale.length) return;
  if (!existsSync(join(linearBitsRoot, 'node_modules/.bin/tsc'))) {
    throw new Error(
      `The LinearBits packages in ${linearBitsRoot} are missing or stale (${stale.map(([name]) => name).join(', ')}). ` +
        'Build them there: npm ci && npm run build:workspaces',
    );
  }
  for (const [name] of stale) {
    execFileSync(npmBin, ['run', 'build', '--workspace', name], { cwd: linearBitsRoot, stdio: 'inherit' });
  }
}

function buildCachedSdk(linearBitsRoot, root, source) {
  const sdkDir = join(linearBitsRoot, 'packages/sdk');
  const runtimeDir = join(linearBitsRoot, 'packages/anim-runtime');
  const stampPath = join(linearBitsRoot, BUILD_STAMP);
  const stamp = `${JSON.stringify({ revision: source.revision, objects: source.objects })}\n`;
  if (
    [...SDK_OUTPUTS, 'course/course-review-client.js'].every((rel) => existsSync(join(sdkDir, rel))) &&
    existsSync(stampPath) &&
    readFileSync(stampPath, 'utf8') === stamp
  ) {
    return;
  }
  const tscBin = join(root, 'node_modules/typescript/bin/tsc');
  if (!existsSync(tscBin)) {
    throw new Error(`Missing typescript compiler at ${tscBin}; run npm ci first.`);
  }
  rmSync(join(sdkDir, 'dist'), { recursive: true, force: true });
  rmSync(join(runtimeDir, 'dist'), { recursive: true, force: true });
  compileTypes(tscBin, runtimeDir, {
    stub: "declare module 'react' {\n  export type ComponentType<P = Record<string, unknown>> = (props: P) => unknown;\n}\n",
    include: 'src/core/types.ts',
  });
  execFileSync(process.execPath, [join(sdkDir, 'scripts/build-course-client.mjs')], {
    cwd: sdkDir,
    stdio: 'inherit',
  });
  compileTypes(tscBin, sdkDir, {
    stub: [
      "declare module 'react' {",
      '  export function createElement(...args: unknown[]): unknown;',
      '}',
      "declare module '@linear-anim/runtime/board' {",
      '  export const ArrayRow: unknown;',
      '}',
      '',
    ].join('\n'),
    include: 'src/plugin/**/*.ts',
    exclude: ['src/plugin/**/*.test.ts'],
    options: {
      exactOptionalPropertyTypes: true,
      noImplicitOverride: true,
      noUncheckedIndexedAccess: true,
      noUnusedLocals: true,
      noUnusedParameters: true,
      noImplicitReturns: true,
      noFallthroughCasesInSwitch: true,
      paths: {
        '@linear-anim/runtime/core/types': [join(runtimeDir, 'dist/core/types.d.ts')],
      },
    },
  });
  writeFileSync(stampPath, stamp);
}

/**
 * Builds the SDK output the course packs compile against. The private source
 * cache is compiled here against stub React types and rebuilt whenever the pin
 * moves; any other checkout builds itself.
 */
export function ensurePluginSdkBuilt(linearBitsRoot, root = REPO_ROOT, { buildHost = buildHostWorkspaces } = {}) {
  const source = readLinearBitsSource();
  if (resolve(linearBitsRoot) === resolve(root, source.path)) buildCachedSdk(linearBitsRoot, root, source);
  else buildHost(linearBitsRoot);
}

export function prepareLinearBits(root = REPO_ROOT, environment = process.env, options = {}) {
  const linearBitsRoot = resolveLinearBitsRoot(root, environment);
  const nodeModules = join(root, 'node_modules');
  mkdirSync(nodeModules, { recursive: true });
  ensureSymlink(join(nodeModules, '@linear-anim/runtime'), join(linearBitsRoot, 'packages/anim-runtime'));
  ensureSymlink(join(nodeModules, '@linearbits/runtime'), join(linearBitsRoot, 'packages/anim-runtime'));
  ensureSymlink(join(nodeModules, '@linearbits/arch-tools'), join(linearBitsRoot, 'packages/arch-tools'));
  ensureSymlink(join(nodeModules, '@linearbits/sdk'), join(linearBitsRoot, 'packages/sdk'));
  ensurePluginSdkBuilt(linearBitsRoot, root, options);
  return linearBitsRoot;
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const linearBitsRoot = prepareLinearBits();
  console.log(`✓ prepared @linearbits/{sdk,runtime,arch-tools} from ${linearBitsRoot}`);
}
