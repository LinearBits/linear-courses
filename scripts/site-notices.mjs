import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PACK_LEGAL_FILES } from './lib/courses.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const files = ['LICENSE', ...PACK_LEGAL_FILES];

function revision() {
  if (!existsSync(join(root, '.git'))) return null;
  const git = (...args) => spawnSync('git', args, { cwd: root, encoding: 'utf8' });
  const status = git('status', '--porcelain');
  if (status.status !== 0 || status.stdout) return null;
  const head = git('rev-parse', '--verify', 'HEAD');
  return head.status === 0 ? head.stdout.trim() : null;
}

const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

export function writeSiteNotices(destination, courses) {
  const rev = revision();
  const repo = 'https://github.com/LinearBits/linear-courses';
  const source = rev ? `${repo}/tree/${rev}` : repo;
  const manifest = { siteRevision: rev, noticeRevision: rev, source, sha256: {} };
  for (const file of files) {
    const bytes = readFileSync(join(root, file));
    if (!bytes.length) throw new Error(`Empty notice: ${file}`);
    const target = join(destination, file);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, bytes);
    manifest.sha256[file] = sha256(bytes);
  }
  for (const file of courses.some(course => course.slug === 'math') ? ['math/assets/KaTeX-LICENSE.txt'] : []) {
    const bytes = readFileSync(join(destination, file));
    if (!bytes.length) throw new Error(`Empty notice: ${file}`);
    manifest.additionalNotices ??= {};
    manifest.additionalNotices[file] = { sha256: sha256(bytes), generatorRevision: rev };
  }
  writeFileSync(join(destination, '.nojekyll'), '');
  writeFileSync(join(destination, 'revision.txt'), `${rev ?? 'local'}\n`);
  writeFileSync(join(destination, 'notices.json'), JSON.stringify(manifest, null, 2) + '\n');
  return source;
}
