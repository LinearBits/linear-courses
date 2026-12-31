import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MONOREPO_ROOT } from './lib/courses.mjs';

const npmBin = process.platform === 'win32' ? 'npm.cmd' : 'npm';

const CHECK_STEPS = [
  { script: 'arch', skipCourseBuild: false },
  { script: 'typecheck', skipCourseBuild: false },
  { script: 'test', skipCourseBuild: false },
  { script: 'pages:build', skipCourseBuild: true },
  { script: 'audit', skipCourseBuild: true },
];

export function runCheck(
  env = process.env,
  run = (args, stepEnv) =>
    execFileSync(npmBin, args, { cwd: MONOREPO_ROOT, stdio: 'inherit', env: stepEnv }),
) {
  if (env.LINEARBITS_PREPARE_SOURCES_DONE !== '1') {
    run(['run', 'prepare:sources'], env);
  }
  const baseEnv = { ...env, LINEARBITS_PREPARE_SOURCES_DONE: '1' };
  for (const step of CHECK_STEPS) {
    if (step.script === 'pages:build' && env.LINEARBITS_SKIP_PAGES_BUILD === '1') {
      continue;
    }
    const stepEnv = step.skipCourseBuild
      ? { ...baseEnv, LINEARBITS_SKIP_COURSE_BUILD: '1' }
      : baseEnv;
    run(['run', step.script], stepEnv);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    runCheck();
  } catch (error) {
    process.exitCode = error.status ?? 1;
  }
}
