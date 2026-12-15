import { existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import {
  extractSpecifiers,
  findImportCycles,
  resolveLocalImport,
  toPosix,
  walkSources,
} from '@linearbits/arch-tools/graph';
import {
  checkMarkdownLinks,
  checkMemberMetadata,
  checkRootScriptLoc,
  isProhibitedHostImport,
} from '@linearbits/arch-tools/monorepo';
import { PACK_LEGAL_FILES, discoverCourses } from './courses.mjs';

export { extractSpecifiers, findImportCycles };

const EXPECTED_REPO_URL = 'git+https://github.com/LinearBits/linear-courses-oss.git';
const EXPECTED_BUGS_URL = 'https://github.com/LinearBits/linear-courses-oss/issues';
const MAX_ROOT_SCRIPT_LOC = 300;

function checkCourseMetadata(course, { rootLicense, lockfile, violations }) {
  const { slug, dir, relDir, version } = course;
  checkMemberMetadata(course, {
    expectedName: `@linearbits/course-${slug}`,
    expectedKind: 'plugin',
    expectedRepoUrl: EXPECTED_REPO_URL,
    expectedBugsUrl: EXPECTED_BUGS_URL,
    rootLicense,
    lockfile,
    violations,
  });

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
}

function checkCourseImports(rootDir, course, violations) {
  const { slug, dir, relDir } = course;
  const srcFiles = walkSources(join(dir, 'src'));
  const relByFull = new Map(srcFiles.map((f) => [f, toPosix(relative(rootDir, f))]));
  const relFiles = [...relByFull.values()];
  const adj = new Map(relFiles.map((r) => [r, []]));

  for (const file of srcFiles) {
    const fromRel = relByFull.get(file);
    for (const spec of extractSpecifiers(readFileSync(file, 'utf8'))) {
      if (spec.startsWith('./') || spec.startsWith('../')) {
        const resolved = resolveLocalImport(file, spec, dir);
        if (resolved.escapesBoundary) {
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
      for (const spec of extractSpecifiers(readFileSync(file, 'utf8'))) {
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
  const legal = new Map();
  for (const name of PACK_LEGAL_FILES) {
    const path = join(rootDir, name);
    const text = existsSync(path) ? readFileSync(path) : null;
    if (!text?.length) violations.push(`[license] missing root ${name}`);
    legal.set(name, text);
  }
  if (!rootLicense?.length) {
    violations.push('[license] missing root LICENSE');
  }

  const lockPath = join(rootDir, 'package-lock.json');
  const lockfile = existsSync(lockPath) ? JSON.parse(readFileSync(lockPath, 'utf8')) : null;

  checkMarkdownLinks(rootDir, 'README.md', violations);
  checkMarkdownLinks(rootDir, 'CONTRIBUTING.md', violations);
  checkMarkdownLinks(rootDir, 'LICENSE-MAP.md', violations);
  checkRootScriptLoc(rootDir, { maxLoc: MAX_ROOT_SCRIPT_LOC, violations });

  let totalSourceFiles = 0;
  for (const course of courses) {
    checkCourseMetadata(course, { rootLicense, lockfile, violations });
    for (const [name, text] of legal) {
      const copy = join(course.dir, name);
      if (!text || !existsSync(copy) || !text.equals(readFileSync(copy))) {
        violations.push(`[license] ${course.relDir}/${name} must match the root ${name}`);
      }
      if (!course.pkg.files?.includes(name)) {
        violations.push(`[license] ${course.relDir}/package.json must ship ${name}`);
      }
    }
    checkMarkdownLinks(rootDir, `${course.relDir}/README.md`, violations);
    checkMarkdownLinks(rootDir, `${course.relDir}/LICENSE-MAP.md`, violations);
    totalSourceFiles += checkCourseImports(rootDir, course, violations);
  }

  return { courses, totalSourceFiles, violations };
}
