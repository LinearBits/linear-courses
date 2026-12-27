import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { MONOREPO_ROOT, discoverCourses, hasCourseBuildArtifacts } from './lib/courses.mjs';
import { runCommand, runPool } from './lib/pool.mjs';

const WORKER_CONCURRENCY = 4;

export function prepackBuildScriptForCourse(course) {
  const scripts = course.pkg?.scripts ?? {};
  const prepackRunsBuild = /\bnpm\s+run\s+build\b/.test(scripts.prepack ?? '');
  if (scripts.build) {
    return prepackRunsBuild ? null : 'build';
  }
  if (scripts['study:build']) {
    return 'study:build';
  }
  return null;
}

async function main() {
  const { values } = parseArgs({
    options: {
      out: { type: 'string' },
      only: { type: 'string', multiple: true },
    },
  });

  const outDir = resolve(MONOREPO_ROOT, values.out?.trim() || '.local/tarballs');
  if (values.out !== undefined && !values.out.trim()) {
    throw new Error('Expected a nonempty --out directory');
  }
  if (values.only?.some((v) => v.split(',').some((id) => !id.trim()))) {
    throw new Error('Expected a nonempty course name for --only');
  }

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

  const unknown = [...onlySet].filter(
    (id) => !selected.some((c) => id === c.slug || id === c.packageName),
  );
  if (unknown.length) throw new Error(`Unknown course selection: ${unknown.join(', ')}`);
  if (selected.length === 0) {
    throw new Error(`No matching course workspaces found for: ${[...onlySet].join(', ')}`);
  }

  const npmBin = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const skipBuild = process.env.LINEARBITS_SKIP_COURSE_BUILD === '1';

  mkdirSync(outDir, { recursive: true });
  const results = await runPool(selected, WORKER_CONCURRENCY, async (course) => {
    const canSkip = skipBuild && hasCourseBuildArtifacts(course);
    const courseEnv = {
      ...process.env,
      LINEARBITS_SKIP_COURSE_BUILD: canSkip ? '1' : '0',
    };
    const buildScript = canSkip ? null : prepackBuildScriptForCourse(course);
    let buildRes = null;
    if (buildScript) {
      buildRes = await runCommand(npmBin, ['run', buildScript, '-w', course.packageName], {
        cwd: MONOREPO_ROOT,
        env: courseEnv,
      });
      if (buildRes.error || buildRes.status !== 0) {
        return { course, buildRes, packRes: null };
      }
    }
    const packRes = await runCommand(
      npmBin,
      ['pack', '--workspace', course.packageName, '--pack-destination', outDir],
      { cwd: MONOREPO_ROOT, env: courseEnv },
    );
    return { course, buildRes, packRes };
  });

  const failed = [];
  for (const { course, buildRes, packRes } of results) {
    if (buildRes?.stdout) process.stdout.write(buildRes.stdout);
    if (buildRes?.stderr) process.stderr.write(buildRes.stderr);
    if (packRes?.stdout) process.stdout.write(packRes.stdout);
    if (packRes?.stderr) process.stderr.write(packRes.stderr);
    if (buildRes?.error || (buildRes && buildRes.status !== 0) || packRes?.error || packRes?.status !== 0) {
      failed.push(course.packageName);
    }
  }
  if (failed.length) {
    throw new Error(`Tarball packing failed for ${failed.join(', ')}.`);
  }

  console.log(`✓ Packed ${selected.length} course tarball(s) into ${outDir}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
