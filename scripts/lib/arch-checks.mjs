import { existsSync, readFileSync, readdirSync } from 'node:fs';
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
import { FILE_SIZE_RATCHET, MAX_PRODUCTION_FILE_LINES } from '../fileSizeRatchet.mjs';

export { extractSpecifiers, findImportCycles };

const EXPECTED_REPO_URL = 'git+https://github.com/LinearBits/linear-courses.git';
const EXPECTED_BUGS_URL = 'https://github.com/LinearBits/linear-courses/issues';
const MAX_ROOT_SCRIPT_LOC = 300;
const AUTHORED_DATA_RE =
  /^courses\/[^/]+\/src\/(?:lessonStudy|notebooks)\/|^courses\/math\/src\/topics\//;
const WILDCARD_EXPORT_RE = /^\s*export\s+\*(?:\s+as\s+\w+)?\s+from\s+['"]/m;

function checkLogicFileHygiene(rootDir, files, { maxLines, ratchet, oversized, violations }) {
  for (const file of files) {
    const rel = toPosix(relative(rootDir, file));
    const src = readFileSync(file, 'utf8');
    if (WILDCARD_EXPORT_RE.test(src)) {
      violations.push(`[wildcard-export] ${rel} uses 'export *'; use explicit named exports`);
    }
    if (AUTHORED_DATA_RE.test(rel)) continue;
    const lines = src.split('\n').length;
    if (lines > maxLines) {
      oversized.set(rel, lines);
      const ceiling = ratchet[rel];
      if (ceiling === undefined) {
        violations.push(`[file-size] ${rel} is ${lines} LOC (> ${maxLines})`);
      } else if (lines > ceiling) {
        violations.push(`[file-size] ${rel} grew to ${lines} LOC (ceiling ${ceiling})`);
      }
    }
  }
}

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

export function checkMonorepoArchitecture(
  rootDir,
  {
    maxProductionFileLines = MAX_PRODUCTION_FILE_LINES,
    fileSizeRatchet = FILE_SIZE_RATCHET,
  } = {},
) {
  const violations = [];
  const oversized = new Map();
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
  checkMarkdownLinks(rootDir, 'AGENTS.md', violations);
  const docsDir = join(rootDir, 'docs');
  if (existsSync(docsDir)) {
    for (const name of readdirSync(docsDir).sort()) {
      if (name.endsWith('.md')) checkMarkdownLinks(rootDir, `docs/${name}`, violations);
    }
  }
  checkRootScriptLoc(rootDir, { maxLoc: MAX_ROOT_SCRIPT_LOC, violations });
  checkLogicFileHygiene(rootDir, walkSources(join(rootDir, 'scripts')), {
    maxLines: maxProductionFileLines,
    ratchet: fileSizeRatchet,
    oversized,
    violations,
  });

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
    checkLogicFileHygiene(
      rootDir,
      [
        ...walkSources(join(course.dir, 'src')),
        ...walkSources(join(course.dir, 'scripts')),
      ],
      {
        maxLines: maxProductionFileLines,
        ratchet: fileSizeRatchet,
        oversized,
        violations,
      },
    );
    totalSourceFiles += checkCourseImports(rootDir, course, violations);
  }

  for (const rel of Object.keys(fileSizeRatchet)) {
    if (!oversized.has(rel)) {
      violations.push(
        `[ratchet-stale] remove ${rel} from scripts/fileSizeRatchet.mjs (now <= ${maxProductionFileLines} LOC or removed)`,
      );
    }
  }

  return { courses, totalSourceFiles, oversized, violations };
}
