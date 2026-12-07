import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { MONOREPO_ROOT, discoverCourses } from './lib/cli-helpers.mjs';

const npmBin = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const courses = discoverCourses(MONOREPO_ROOT);

for (const course of courses) {
  if (!course.pkg.scripts?.cli) continue;
  if (course.isTs && !existsSync(join(course.dir, 'dist', 'index.js'))) {
    execFileSync(npmBin, ['run', 'build', '-w', course.packageName], {
      cwd: MONOREPO_ROOT,
      stdio: 'inherit',
    });
  }
  console.log(`\n=== [${course.packageName}] cli audit ===`);
  execFileSync(npmBin, ['run', '--silent', 'cli', '-w', course.packageName, '--', 'audit'], {
    cwd: MONOREPO_ROOT,
    stdio: 'inherit',
  });
}

console.log(`\n✓ Audited ${courses.length} courses.`);
