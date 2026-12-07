import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { MONOREPO_ROOT, discoverCourses } from './lib/cli-helpers.mjs';

const { values } = parseArgs({
  options: {
    out: { type: 'string' },
    only: { type: 'string', multiple: true },
  },
});

const outDir = resolve(MONOREPO_ROOT, values.out?.trim() || '.local/tarballs');
mkdirSync(outDir, { recursive: true });

const onlySet = new Set(
  (values.only ?? [])
    .flatMap((v) => v.split(','))
    .map((v) => v.trim())
    .filter(Boolean),
);

const allCourses = discoverCourses(MONOREPO_ROOT);
const selected =
  onlySet.size === 0
    ? allCourses
    : allCourses.filter((c) => onlySet.has(c.slug) || onlySet.has(c.packageName));

if (selected.length === 0) {
  console.error(`No matching course workspaces found for: ${[...onlySet].join(', ')}`);
  process.exit(1);
}

const npmBin = process.platform === 'win32' ? 'npm.cmd' : 'npm';

for (const course of selected) {
  if (course.pkg.scripts?.build) {
    execFileSync(npmBin, ['run', 'build', '-w', course.packageName], {
      cwd: MONOREPO_ROOT,
      stdio: 'inherit',
    });
  } else if (course.pkg.scripts?.['study:build']) {
    execFileSync(npmBin, ['run', 'study:build', '-w', course.packageName], {
      cwd: MONOREPO_ROOT,
      stdio: 'inherit',
    });
  }
  execFileSync(
    npmBin,
    ['pack', '--workspace', course.packageName, '--pack-destination', outDir],
    { cwd: MONOREPO_ROOT, stdio: 'inherit' },
  );
}

console.log(`✓ Packed ${selected.length} course tarball(s) into ${outDir}`);
