import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { discoverCourses } from './courses.mjs';
import {
  extractSpecifiers,
  findImportCycles,
  resolveLocalImport,
  toPosix,
  walkSources,
} from './import-graph.mjs';

export { extractSpecifiers, findImportCycles };

const EXPECTED_REPO_URL = 'git+https://github.com/LinearBits/linear-courses.git';
const EXPECTED_BUGS_URL = 'https://github.com/LinearBits/linear-courses/issues';
const MAX_ROOT_SCRIPT_LOC = 300;
const HOST_IMPORT_PREFIXES = ['@/', '@erp/', '@job/', '@linearbits/web'];

function isProhibitedHostImport(spec) {
  return HOST_IMPORT_PREFIXES.some((prefix) => spec.startsWith(prefix));
}

function checkMarkdownLinks(rootDir, relFile, violations) {
  const abs = join(rootDir, relFile);
  if (!existsSync(abs)) return;
  const text = readFileSync(abs, 'utf8');
  for (const match of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].split('#')[0].trim();
    if (!target || /^(?:https?:|mailto:)/i.test(target)) continue;
    const resolved = resolve(dirname(abs), target);
    if (!existsSync(resolved)) {
      violations.push(`[docs] ${relFile}: broken local link '${target}'`);
    }
  }
}

function checkCourseMetadata(course, { rootLicense, lockfile, violations }) {
  const { slug, dir, relDir, packageName, version, pkg } = course;
  const expectedName = `@linearbits/course-${slug}`;

  if (packageName !== expectedName) {
    violations.push(
      `[metadata] ${relDir}/package.json name is ${JSON.stringify(packageName)} (expected ${JSON.stringify(expectedName)})`,
    );
  }
  if (pkg.linearbits?.kind !== 'plugin') {
    violations.push(`[metadata] ${relDir}/package.json must declare linearbits.kind = "plugin"`);
  }
  if (
    pkg.repository?.type !== 'git' ||
    pkg.repository?.url !== EXPECTED_REPO_URL ||
    pkg.repository?.directory !== relDir
  ) {
    violations.push(
      `[metadata] ${relDir}/package.json repository must point to ${EXPECTED_REPO_URL} (directory: ${relDir})`,
    );
  }
  if (pkg.bugs?.url !== EXPECTED_BUGS_URL) {
    violations.push(`[metadata] ${relDir}/package.json bugs.url must be ${EXPECTED_BUGS_URL}`);
  }

  for (const section of ['dependencies', 'devDependencies']) {
    for (const [dep, spec] of Object.entries(pkg[section] ?? {})) {
      if (String(spec).startsWith('file:')) {
        violations.push(
          `[deps] ${relDir}/package.json ${section}.${dep} uses local file spec (${spec}); hoist dev-packs to root package.json`,
        );
      }
    }
  }

  if (existsSync(join(dir, 'dev-packs'))) {
    violations.push(`[layout] ${relDir}/dev-packs must not exist (use root dev-packs/)`);
  }
  if (existsSync(join(dir, 'package-lock.json'))) {
    violations.push(`[layout] ${relDir}/package-lock.json must not exist (use root package-lock.json)`);
  }

  const courseLicensePath = join(dir, 'LICENSE');
  if (!existsSync(courseLicensePath)) {
    violations.push(`[license] ${relDir}/LICENSE missing (required in published npm tarballs)`);
  } else if (rootLicense && !readFileSync(courseLicensePath).equals(rootLicense)) {
    violations.push(`[license] ${relDir}/LICENSE drifted from root LICENSE`);
  }

  const versionTsPath = join(dir, 'src', 'version.ts');
  if (existsSync(versionTsPath)) {
    const versionSrc = readFileSync(versionTsPath, 'utf8');
    const match = versionSrc.match(/PACK_VERSION\s*=\s*['"]([^'"]+)['"]/);
    if (!match || match[1] !== version) {
      violations.push(
        `[version] ${relDir}/src/version.ts PACK_VERSION (${match?.[1] ?? 'missing'}) does not match package.json (${version})`,
      );
    }
  }

  if (lockfile) {
    const lockedVersion = lockfile.packages?.[relDir]?.version;
    if (lockedVersion !== version) {
      violations.push(
        `[lockfile] package-lock.json packages["${relDir}"].version (${lockedVersion}) does not match package.json (${version})`,
      );
    }
  }
}

function checkCourseImports(rootDir, course, violations) {
  const { slug, dir, relDir } = course;
  const srcFiles = walkSources(join(dir, 'src')).sort();
  const relByFull = new Map(srcFiles.map((f) => [f, toPosix(relative(rootDir, f))]));
  const relFiles = [...relByFull.values()];
  const adj = new Map(relFiles.map((r) => [r, []]));

  for (const file of srcFiles) {
    const fromRel = relByFull.get(file);
    const content = readFileSync(file, 'utf8');
    for (const spec of extractSpecifiers(content)) {
      if (spec.startsWith('./') || spec.startsWith('../')) {
        const resolved = resolveLocalImport(file, spec, dir);
        if (resolved.escapesCourse) {
          violations.push(`[boundary] ${fromRel} escapes course directory ${relDir}: '${spec}'`);
        } else if (resolved.unresolved) {
          violations.push(`[resolve] ${fromRel}: unresolved local import '${spec}'`);
        } else if (!resolved.nonSource && resolved.path) {
          const targetRel = relByFull.get(resolved.path);
          if (targetRel) adj.get(fromRel).push(targetRel);
        }
        continue;
      }

      if (isProhibitedHostImport(spec)) {
        violations.push(`[host-leak] ${fromRel} imports prohibited host module '${spec}'`);
      } else if (spec.startsWith('@linearbits/course-')) {
        const importedSlug = spec.slice('@linearbits/course-'.length).split('/')[0];
        if (importedSlug !== slug) {
          violations.push(`[cross-course] ${fromRel} imports sibling course '${spec}'`);
        }
      }
    }
  }

  for (const comp of findImportCycles(relFiles, adj)) {
    violations.push(`[cycle] circular import in ${relDir}: ${comp.join(' -> ')} -> ${comp[0]}`);
  }

  for (const extraDir of ['scripts', 'test']) {
    for (const file of walkSources(join(dir, extraDir))) {
      const fromRel = toPosix(relative(rootDir, file));
      const content = readFileSync(file, 'utf8');
      for (const spec of extractSpecifiers(content)) {
        if (isProhibitedHostImport(spec)) {
          violations.push(`[host-leak] ${fromRel} imports prohibited host module '${spec}'`);
        } else if (spec.startsWith('@linearbits/course-')) {
          const importedSlug = spec.slice('@linearbits/course-'.length).split('/')[0];
          if (importedSlug !== slug) {
            violations.push(`[cross-course] ${fromRel} imports sibling course '${spec}'`);
          }
        }
      }
    }
  }

  return srcFiles.length;
}

export function checkMonorepoArchitecture(rootDir) {
  const violations = [];
  const courses = discoverCourses(rootDir);
  if (courses.length === 0) {
    violations.push('[workspace] no course packages discovered under courses/*');
  }

  const rootLicensePath = join(rootDir, 'LICENSE');
  const rootLicense = existsSync(rootLicensePath) ? readFileSync(rootLicensePath) : null;
  if (!rootLicense) {
    violations.push('[license] missing root LICENSE');
  }

  const lockPath = join(rootDir, 'package-lock.json');
  const lockfile = existsSync(lockPath) ? JSON.parse(readFileSync(lockPath, 'utf8')) : null;

  checkMarkdownLinks(rootDir, 'README.md', violations);
  checkMarkdownLinks(rootDir, 'CONTRIBUTING.md', violations);

  for (const scriptFile of walkSources(join(rootDir, 'scripts'))) {
    const rel = toPosix(relative(rootDir, scriptFile));
    const loc = readFileSync(scriptFile, 'utf8').trimEnd().split('\n').length;
    if (loc > MAX_ROOT_SCRIPT_LOC) {
      violations.push(`[size] ${rel}: ${loc} LOC exceeds ${MAX_ROOT_SCRIPT_LOC} limit`);
    }
  }

  let totalSourceFiles = 0;
  for (const course of courses) {
    checkCourseMetadata(course, { rootLicense, lockfile, violations });
    checkMarkdownLinks(rootDir, `${course.relDir}/README.md`, violations);
    totalSourceFiles += checkCourseImports(rootDir, course, violations);
  }

  return { courses, totalSourceFiles, violations };
}
