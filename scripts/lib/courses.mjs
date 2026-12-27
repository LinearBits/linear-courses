import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { discoverCoursePackages } from './course-inventory.mjs';

export const MONOREPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/** Root legal files every pack carries as byte-identical copies and ships in `files`. */
export const PACK_LEGAL_FILES = Object.freeze([
  'NOTICE', 'LICENSE-CONTENT.md', 'LICENSE-MAP.md', 'CLA.md', 'COMMERCIAL-LICENSE.md', 'TRADEMARKS.md',
]);

export const DISPLAY_TITLES = Object.freeze({
  algorithms: 'Algorithms',
  'data-structures': 'Data Structures',
  design: 'System Design',
  go: 'Go (Micro)',
  java: 'Java (Micro)',
  math: 'Calculus (Mathematics)',
  python: 'Python (Micro)',
});

const JSON_STUDY_EXPORTS = ['cheatsheet.json', 'flashcards.json', 'glossary.json'];

/** Returns true when a course already has compiled build artifacts on disk. */
export function hasCourseBuildArtifacts(course) {
  if (course.isTs) {
    return (
      existsSync(join(course.dir, 'dist', 'index.js')) &&
      existsSync(join(course.dir, 'dist', 'course-review.json'))
    );
  }
  return JSON_STUDY_EXPORTS.every((file) => existsSync(join(course.dir, 'src', file)));
}

/**
 * Dynamically discovers every course workspace under `courses/<slug>/`.
 */
export function discoverCourses(rootDir = MONOREPO_ROOT) {
  return discoverCoursePackages(rootDir).map(({ slug, dir, relDir, pkg }) => ({
    slug,
    title: DISPLAY_TITLES[slug] ?? slug,
    dir,
    relDir,
    packageName: pkg.name,
    version: pkg.version,
    description: pkg.description ?? '',
    homepage: pkg.homepage ?? `https://linearbits.com/learn/map/${slug}`,
    isTs: existsSync(join(dir, 'tsconfig.json')),
    pkg,
  }));
}
