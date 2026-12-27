import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MONOREPO_ROOT, discoverCourses } from './lib/courses.mjs';
import { runCommand, runPool } from './lib/pool.mjs';

const npmBin = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const WORKER_CONCURRENCY = 4;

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

export async function auditCoursesAsync(
  courses,
  {
    concurrency = WORKER_CONCURRENCY,
    env = process.env,
    hasBuiltDist = (course) => existsSync(join(course.dir, 'dist', 'index.js')),
    exec = (args, cmdEnv) => runCommand(npmBin, args, { cwd: MONOREPO_ROOT, env: cmdEnv }),
    log = console.log,
    writeOut = (text) => process.stdout.write(text),
    writeErr = (text) => process.stderr.write(text),
  } = {},
) {
  const targets = courses.filter((course) => course.pkg?.scripts?.cli);
  const skipBuild = env.LINEARBITS_SKIP_COURSE_BUILD === '1';
  const results = await runPool(targets, concurrency, async (course) => {
    const built = !course.isTs || hasBuiltDist(course);
    let buildRes = null;
    if (course.isTs && !built) {
      buildRes = await exec(['run', 'build', '-w', course.packageName], {
        ...env,
        LINEARBITS_SKIP_COURSE_BUILD: '0',
      });
      if (buildRes.error || buildRes.status !== 0) {
        return { course, buildRes, auditRes: null };
      }
    }
    const auditEnv = {
      ...env,
      LINEARBITS_SKIP_COURSE_BUILD: skipBuild && built ? '1' : '0',
    };
    const auditRes = await exec(
      ['run', '--silent', 'cli', '-w', course.packageName, '--', 'audit'],
      auditEnv,
    );
    return { course, buildRes, auditRes };
  });

  const failed = [];
  for (const { course, buildRes, auditRes } of results) {
    if (buildRes?.stdout) writeOut(buildRes.stdout);
    if (buildRes?.stderr) writeErr(buildRes.stderr);
    log(`\n=== [${course.packageName}] cli audit ===`);
    if (auditRes?.stdout) writeOut(auditRes.stdout);
    if (auditRes?.stderr) writeErr(auditRes.stderr);
    if (buildRes?.error || (buildRes && buildRes.status !== 0) || auditRes?.error || auditRes?.status !== 0) {
      failed.push(course.packageName);
    }
  }
  const audited = targets.length;
  const skipped = courses.length - audited;
  if (failed.length) throw new Error(`Audit failed for ${failed.join(', ')}.`);
  log(
    `\n✓ Audited ${audited} course(s)${skipped > 0 ? ` (${skipped} skipped without scripts.cli)` : ''}.`,
  );
  return { audited, skipped };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  auditCoursesAsync(discoverCourses(MONOREPO_ROOT)).catch((error) => {
    console.error(`\n${error.message}`);
    process.exitCode = 1;
  });
}
