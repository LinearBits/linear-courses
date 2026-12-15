import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const SOURCE_REVISIONS = new URL('../source-revisions.json', import.meta.url);
export const ALLOW_UNPINNED = 'LINEARBITS_ALLOW_UNPINNED_SIBLINGS';
const COMMIT = /^[0-9a-f]{40}$/;

/** The pinned LinearBits source: a commit and the Git object of every sparse path in it. */
export function readLinearBitsSource(file = SOURCE_REVISIONS) {
  const [source] = JSON.parse(readFileSync(file, 'utf8'));
  if (!COMMIT.test(source.revision ?? '')) {
    throw new Error(`scripts/source-revisions.json must pin a LinearBits commit SHA, not "${source.revision}".`);
  }
  for (const path of source.sparse) {
    if (!/^[0-9a-f]{40}$/.test(source.objects?.[path] ?? '')) {
      throw new Error(`scripts/source-revisions.json has no pinned Git object for ${path}.`);
    }
  }
  return source;
}

/** Process environment for Git, without variables that would redirect it to another repository. */
export function gitEnv(environment = process.env) {
  const env = { ...environment };
  for (const key of Object.keys(env)) {
    if (/^GIT_(DIR|WORK_TREE|COMMON_DIR|INDEX_FILE|OBJECT_DIRECTORY|ALTERNATE_OBJECT_DIRECTORIES|SHALLOW_FILE|QUARANTINE_PATH|CONFIG)$/.test(key)) {
      delete env[key];
    }
  }
  return env;
}

export function git(cwd, args) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', env: gitEnv(), stdio: ['ignore', 'pipe', 'ignore'] }).trimEnd();
}

/** Whether `directory` is the top of its own Git checkout. */
export function isOwnCheckout(directory) {
  try {
    return realpathSync(git(directory, ['rev-parse', '--show-toplevel'])) === realpathSync(directory);
  } catch {
    return false;
  }
}

/**
 * How the checkout at `directory` differs from the pin: each sparse path whose
 * committed tree differs from the pinned object, and each uncommitted change
 * under those paths. Empty when it matches.
 */
export function sourceDrift(directory, source) {
  const problems = [];
  for (const path of source.sparse) {
    let actual = '';
    try {
      actual = git(directory, ['rev-parse', '--verify', '--quiet', `HEAD:${path}`]);
    } catch {
      // Missing at HEAD.
    }
    if (actual !== source.objects[path]) {
      problems.push(`${path} at HEAD is ${actual || 'missing'} (pinned ${source.objects[path]})`);
    }
  }
  const status = git(directory, ['status', '--porcelain', '--untracked-files=normal', '--', ...source.sparse]);
  for (const line of status.split('\n').filter(Boolean)) problems.push(`uncommitted change: ${line.slice(3)}`);
  return problems;
}

/** Throws unless a fetched source checkout is exactly the pinned commit. */
export function verifySourceObjects(directory, source) {
  const head = git(directory, ['rev-parse', 'HEAD']);
  const problems = sourceDrift(directory, source);
  if (head !== source.revision && head !== source.bundle?.commit) problems.unshift(`HEAD is ${head} (pinned ${source.revision})`);
  if (problems.length) {
    throw new Error(`Source mismatch in ${directory}:\n  ${problems.join('\n  ')}`);
  }
}

/**
 * Checks a LinearBits checkout the courses build against (the sibling or
 * LINEAR_BITS_ROOT) against the pinned objects. A mismatch fails unless
 * LINEARBITS_ALLOW_UNPINNED_SIBLINGS=1, which downgrades it to a warning.
 */
export function checkHostCheckout(directory, source, environment = process.env, warn = console.warn) {
  if (!isOwnCheckout(directory)) {
    warn(`⚠ ${directory} is not a Git checkout, so its LinearBits sources cannot be checked against the pin ${source.revision}.`);
    return;
  }
  const problems = sourceDrift(directory, source);
  if (!problems.length) return;
  const message = [
    `${directory} does not match the LinearBits sources pinned in scripts/source-revisions.json (${source.revision}):`,
    ...problems.map((problem) => `  ${problem}`),
    'Check out the pinned sources there, move the pin with `npm run pin:linear-bits`, or set',
    `${ALLOW_UNPINNED}=1 to build against this checkout anyway.`,
  ].join('\n');
  if (environment[ALLOW_UNPINNED] === '1') {
    warn(`⚠ ${message}`);
    return;
  }
  throw new Error(message);
}

export function installBundle(source, stage, git, environment) {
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
