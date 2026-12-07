import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { MONOREPO_ROOT, discoverCourses } from './lib/cli-helpers.mjs';

const SOURCE_EXTS = new Set(['.ts', '.tsx', '.mts', '.js', '.jsx', '.mjs']);
const RESOLVE_EXTS = ['.ts', '.tsx', '.mts', '.mjs', '.js', '.jsx'];
const EXPECTED_REPO_URL = 'git+https://github.com/LinearBits/linear-courses.git';
const EXPECTED_BUGS_URL = 'https://github.com/LinearBits/linear-courses/issues';

function toPosix(p) {
  return p.replaceAll('\\', '/');
}

function walkSources(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'preview') continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      walkSources(full, out);
    } else if (entry.isFile() && SOURCE_EXTS.has(extname(entry.name))) {
      out.push(full);
    }
  }
  return out;
}

function stripCommentsAndStrings(code) {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:\\])\/\/[^\n]*/g, '$1');
}

function extractSpecifiers(content) {
  const stripped = stripCommentsAndStrings(content);
  const specs = [];
  const patterns = [
    /\b(?:import|export)\s+(?:type\s+)?(?:[\s\S]*?\s+from\s+)?['"]([^'"]+)['"]/g,
    /\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g,
  ];
  for (const regex of patterns) {
    for (const match of stripped.matchAll(regex)) {
      specs.push(match[1]);
    }
  }
  return specs;
}

function statSafeIsFile(p) {
  try {
    return statSync(p).isFile();
  } catch {
    return false;
  }
}

function resolveLocalImport(fromFile, spec, courseRoot) {
  const base = resolve(dirname(fromFile), spec);
  if (base !== courseRoot && !base.startsWith(`${courseRoot}/`)) {
    return { escapesCourse: true };
  }
  const attempts = [];
  if (extname(base)) {
    attempts.push(base);
    if (base.endsWith('.js')) {
      const stem = base.slice(0, -3);
      attempts.push(`${stem}.ts`, `${stem}.tsx`, `${stem}.mts`);
    }
    if (!SOURCE_EXTS.has(extname(base)) && statSafeIsFile(base)) {
      return { nonSource: true };
    }
  } else {
    for (const ext of RESOLVE_EXTS) attempts.push(base + ext);
    for (const ext of RESOLVE_EXTS) attempts.push(join(base, `index${ext}`));
  }
  for (const attempt of attempts) {
    if (statSafeIsFile(attempt)) return { path: attempt };
  }
  return { unresolved: true };
}

function findSccs(nodes, adj) {
  let index = 0;
  const indices = new Map();
  const lowlink = new Map();
  const onStack = new Set();
  const stack = [];
  const sccs = [];

  function strongConnect(v) {
    indices.set(v, index);
    lowlink.set(v, index);
    index += 1;
    stack.push(v);
    onStack.add(v);
    for (const w of adj.get(v) ?? []) {
      if (!indices.has(w)) {
        strongConnect(w);
        lowlink.set(v, Math.min(lowlink.get(v), lowlink.get(w)));
      } else if (onStack.has(w)) {
        lowlink.set(v, Math.min(lowlink.get(v), indices.get(w)));
      }
    }
    if (lowlink.get(v) === indices.get(v)) {
      const comp = [];
      let w;
      do {
        w = stack.pop();
        onStack.delete(w);
        comp.push(w);
      } while (w !== v);
      if (comp.length > 1 || (adj.get(v) ?? []).includes(v)) sccs.push(comp.reverse());
    }
  }

  for (const v of nodes) {
    if (!indices.has(v)) strongConnect(v);
  }
  return sccs;
}

const violations = [];
const courses = discoverCourses(MONOREPO_ROOT);
if (courses.length === 0) {
  violations.push('[workspace] no course packages discovered under courses/*');
}

const rootLicensePath = join(MONOREPO_ROOT, 'LICENSE');
const rootLicense = existsSync(rootLicensePath) ? readFileSync(rootLicensePath) : null;
if (!rootLicense) {
  violations.push('[license] missing root LICENSE');
}

const lockPath = join(MONOREPO_ROOT, 'package-lock.json');
const lockfile = existsSync(lockPath) ? JSON.parse(readFileSync(lockPath, 'utf8')) : null;

let totalSourceFiles = 0;

for (const course of courses) {
  const { slug, dir, relDir, packageName, version, pkg } = course;
  const expectedName = `@linearbits/course-${slug}`;

  if (packageName !== expectedName) {
    violations.push(`[metadata] ${relDir}/package.json name is ${JSON.stringify(packageName)} (expected ${JSON.stringify(expectedName)})`);
  }
  if (pkg.linearbits?.kind !== 'plugin') {
    violations.push(`[metadata] ${relDir}/package.json must declare linearbits.kind = "plugin"`);
  }
  if (
    pkg.repository?.type !== 'git' ||
    pkg.repository?.url !== EXPECTED_REPO_URL ||
    pkg.repository?.directory !== relDir
  ) {
    violations.push(`[metadata] ${relDir}/package.json repository must point to ${EXPECTED_REPO_URL} (directory: ${relDir})`);
  }
  if (pkg.bugs?.url !== EXPECTED_BUGS_URL) {
    violations.push(`[metadata] ${relDir}/package.json bugs.url must be ${EXPECTED_BUGS_URL}`);
  }

  for (const section of ['dependencies', 'devDependencies']) {
    for (const [dep, spec] of Object.entries(pkg[section] ?? {})) {
      if (String(spec).startsWith('file:')) {
        violations.push(`[deps] ${relDir}/package.json ${section}.${dep} uses local file spec (${spec}); hoist dev-packs to root package.json`);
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

  // Source boundary & cycle checks inside courses/<slug>/src
  const srcFiles = walkSources(join(dir, 'src')).sort();
  totalSourceFiles += srcFiles.length;
  const relByFull = new Map(srcFiles.map((f) => [f, toPosix(relative(MONOREPO_ROOT, f))]));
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
          continue;
        }
        if (resolved.unresolved) {
          violations.push(`[resolve] ${fromRel}: unresolved local import '${spec}'`);
          continue;
        }
        if (resolved.nonSource) continue;
        const targetRel = resolved.path ? relByFull.get(resolved.path) : null;
        if (targetRel) {
          adj.get(fromRel).push(targetRel);
        }
        continue;
      }

      if (spec.startsWith('@/') || spec.startsWith('@erp/') || spec.startsWith('@job/') || spec.startsWith('@linearbits/web')) {
        violations.push(`[host-leak] ${fromRel} imports prohibited host module '${spec}'`);
        continue;
      }
      if (spec.startsWith('@linearbits/course-')) {
        const importedSlug = spec.slice('@linearbits/course-'.length).split('/')[0];
        if (importedSlug !== slug) {
          violations.push(`[cross-course] ${fromRel} imports sibling course '${spec}'`);
        }
      }
    }
  }

  for (const comp of findSccs(relFiles, adj)) {
    violations.push(`[cycle] circular import in ${relDir}: ${comp.join(' -> ')} -> ${comp[0]}`);
  }

  // Ensure scripts/ and test/ never import sibling courses or host internals
  for (const extraDir of ['scripts', 'test']) {
    for (const file of walkSources(join(dir, extraDir))) {
      const fromRel = toPosix(relative(MONOREPO_ROOT, file));
      const content = readFileSync(file, 'utf8');
      for (const spec of extractSpecifiers(content)) {
        if (spec.startsWith('@/') || spec.startsWith('@erp/') || spec.startsWith('@job/') || spec.startsWith('@linearbits/web')) {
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
}

if (violations.length > 0) {
  console.error(`linear-courses architecture violations (${violations.length}):`);
  for (const v of violations) console.error(`  - ${v}`);
  process.exit(1);
}

console.log(
  `linear-courses architecture check passed (${courses.length} courses, ${totalSourceFiles} source files, 0 boundary violations, 0 cycles).`,
);
