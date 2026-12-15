import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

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

/**
 * Dynamically discovers every course workspace under `courses/<slug>/`.
 */
export function discoverCourses(rootDir = MONOREPO_ROOT) {
  const coursesDir = join(rootDir, 'courses');
  if (!existsSync(coursesDir)) return [];

  const entries = readdirSync(coursesDir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() &&
        !entry.name.startsWith('.') &&
        !entry.name.startsWith('_'),
    )
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, 'en'));

  return entries
    .map((slug) => {
      const dir = join(coursesDir, slug);
      const pkgPath = join(dir, 'package.json');
      if (!existsSync(pkgPath)) return null;
      const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
      return {
        slug,
        title: DISPLAY_TITLES[slug] ?? slug,
        dir,
        relDir: `courses/${slug}`,
        packageName: pkg.name,
        version: pkg.version,
        description: pkg.description ?? '',
        homepage: pkg.homepage ?? `https://linearbits.com/learn/map/${slug}`,
        isTs: existsSync(join(dir, 'tsconfig.json')),
        pkg,
      };
    })
    .filter(Boolean);
}
