import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const MONOREPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

const JSON_FLAG_COMMANDS = new Set(['stats', 'search', 'quiz']);
const JSON_FORMAT_COMMANDS = new Set(['flashcards', 'cheatsheet', 'glossary']);

/**
 * Normalizes `--format json` and `--json` aliases across course CLI subcommands.
 */
export function withJsonOutputAliases(argv) {
  const [command, ...rest] = argv;
  if (command === undefined) return argv;

  const args = [...rest];
  const formatIndex = args.indexOf('--format');
  if (JSON_FLAG_COMMANDS.has(command) && formatIndex >= 0 && args[formatIndex + 1] === 'json') {
    args.splice(formatIndex, 2, '--json');
  } else if (JSON_FORMAT_COMMANDS.has(command) && formatIndex < 0 && args.includes('--json')) {
    args.push('--format', 'json');
  }
  return [command, ...args];
}

/**
 * Dynamically discovers every course workspace under `courses/<slug>/`.
 */
export function discoverCourses(rootDir = MONOREPO_ROOT) {
  const coursesDir = join(rootDir, 'courses');
  if (!existsSync(coursesDir)) return [];

  const entries = readdirSync(coursesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.') && !entry.name.startsWith('_'))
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
