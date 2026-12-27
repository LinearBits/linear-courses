import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { MONOREPO_ROOT, discoverCourses } from './lib/courses.mjs';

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

function main() {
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

  mkdirSync(outDir, { recursive: true });
  for (const course of selected) {
    const buildScript = prepackBuildScriptForCourse(course);
    if (buildScript) {
      execFileSync(npmBin, ['run', buildScript, '-w', course.packageName], {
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
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
