import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MONOREPO_ROOT, discoverCourses } from './lib/courses.mjs';

const npmBin = process.platform === 'win32' ? 'npm.cmd' : 'npm';

export function auditCourses(
  courses,
  {
    hasBuiltDist = (course) => existsSync(join(course.dir, 'dist', 'index.js')),
    runNpm = (args) =>
      execFileSync(npmBin, args, {
        cwd: MONOREPO_ROOT,
        stdio: 'inherit',
      }),
    log = console.log,
  } = {},
) {
  let audited = 0;
  const failed = [];
  for (const course of courses) {
    if (!course.pkg?.scripts?.cli) continue;
    if (course.isTs && !hasBuiltDist(course)) {
      runNpm(['run', 'build', '-w', course.packageName]);
    }
    log(`\n=== [${course.packageName}] cli audit ===`);
    try {
      runNpm(['run', '--silent', 'cli', '-w', course.packageName, '--', 'audit']);
    } catch {
      failed.push(course.packageName);
    }
    audited += 1;
  }
  const skipped = courses.length - audited;
  if (failed.length) throw new Error(`Audit failed for ${failed.join(', ')}.`);
  log(
    `\n✓ Audited ${audited} course(s)${skipped > 0 ? ` (${skipped} skipped without scripts.cli)` : ''}.`,
  );
  return { audited, skipped };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    auditCourses(discoverCourses(MONOREPO_ROOT));
  } catch (error) {
    console.error(`\n${error.message}`);
    process.exitCode = 1;
  }
}
