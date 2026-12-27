#!/usr/bin/env node
// Scaffold a standardized standalone ("from-scratch") course pack for @linearbits/sdk 1.1.0.
// Usage:
//   npm run new-course-pack -- <pack-id> ["Display Name"] [--section <section>] [--lang <go|java|python>] [--out <dir>] [--dry-run]

import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { USAGE, planCoursePack } from './lib/course-pack-plan.mjs';
import { PACK_LEGAL_FILES } from './lib/courses.mjs';

export { USAGE, planCoursePack };

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');

function readFlagValue(values, flag, defaultValue) {
  const value = values[flag.slice(2)];
  if (value === undefined) return defaultValue;
  if (!value.trim() || value.startsWith('--')) {
    throw new Error(`Missing value for ${flag}\n${USAGE}`);
  }
  return value;
}

function main() {
  let values;
  let positional;
  try {
    ({ values, positionals: positional } = parseArgs({
      allowPositionals: true,
      options: {
        section: { type: 'string' },
        lang: { type: 'string' },
        out: { type: 'string' },
        'dry-run': { type: 'boolean' },
        help: { type: 'boolean', short: 'h' },
      },
    }));
  } catch (error) {
    console.error(`${error.message}\n${USAGE}`);
    process.exit(1);
  }
  if (values.help) {
    console.log(USAGE);
    return;
  }
  if (positional.length < 1 || positional.length > 2) {
    console.error(USAGE);
    process.exit(1);
  }

  const dryRun = values['dry-run'] ?? false;
  const [id, displayName] = positional;
  let files;
  let outDir;
  let inMonorepo = false;
  let rawOut = '';
  try {
    const section = readFlagValue(values, '--section', 'Programming Languages');
    const language = readFlagValue(values, '--lang', 'python');
    rawOut = readFlagValue(values, '--out', '');
    const coursesRoot = join(repoRoot, 'courses');
    outDir = rawOut ? resolve(process.cwd(), rawOut) : join(coursesRoot, id);
    inMonorepo = dirname(outDir) === coursesRoot;
    if (relative(coursesRoot, outDir).split(/[\\/]/)[0] !== '..' && outDir !== join(coursesRoot, id)) {
      throw new Error('A workspace pack must be written directly to courses/<pack-id>');
    }
    files = planCoursePack(id, displayName, { section, language, inMonorepo });
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }

  if (!dryRun && existsSync(outDir)) {
    console.error(`${outDir} already exists`);
    process.exit(1);
  }

  if (!dryRun) {
    for (const name of ['LICENSE', ...PACK_LEGAL_FILES]) files[name] = readFileSync(join(repoRoot, name));
    mkdirSync(dirname(outDir), { recursive: true });
    mkdirSync(outDir);
  }
  for (const [name, source] of Object.entries(files)) {
    const targetPath = join(outDir, name);
    const shown = rawOut ? relative(process.cwd(), targetPath) : relative(repoRoot, targetPath);
    if (dryRun) {
      console.log(`# (dry run) would write ${shown}\n${source}`);
      continue;
    }
    mkdirSync(dirname(targetPath), { recursive: true });
    writeFileSync(targetPath, source, { flag: 'wx' });
    console.log(`✓ created ${shown}`);
  }

  if (!dryRun) {
    if (inMonorepo) {
      console.log(`\nNext steps for @linearbits/course-${id} inside courses/${id}:
  1. npm install && npm run docs:build -w @linearbits/course-${id} && npm test -w @linearbits/course-${id}
  2. From ../linear-bits: npm run sync:content && npm --prefix web run build-pack-catalog && npm --prefix web run check:course-review`);
    } else {
      console.log(`\nNext steps for @linearbits/course-${id}:
  1. cd ${outDir} && npm install && npm run docs:build && npm test`);
    }
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  main();
}
