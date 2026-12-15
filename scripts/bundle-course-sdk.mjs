import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { gitEnv, readLinearBitsSource } from './lib/linear-bits-source.mjs';

const source = readLinearBitsSource();
const host = resolve(process.env.LINEAR_BITS_ROOT || source.siblingPath);
const out = resolve(process.argv[2] || 'linearbits-course-sdk.bundle');
const cwd = mkdtempSync(join(tmpdir(), 'linearbits-sdk-'));
const env = gitEnv();
const git = (args, input) => execFileSync('git', args, { cwd, env, input, encoding: 'utf8' }).trim();

try {
  git(['init', '--quiet', '--bare']);
  env.GIT_ALTERNATE_OBJECT_DIRECTORIES = git(['-C', host, 'rev-parse', '--path-format=absolute', '--git-path', 'objects']);
  const names = ['anim-runtime', 'arch-tools', 'sdk'];
  const packages = names.map((name) => {
    const path = 'packages/' + name;
    const tree = git(['rev-parse', source.revision + ':' + path]);
    if (tree !== source.objects[path] || !git(['show', tree + ':LICENSE']).startsWith('MIT License')) {
      throw new Error('Unexpected source or license for ' + path);
    }
    return '040000 tree ' + tree + '\t' + name + '\n';
  });
  const subTree = git(['mktree'], packages.join(''));
  const root = git(['mktree'], '040000 tree ' + subTree + '\tpackages\n');
  env.GIT_AUTHOR_NAME = env.GIT_COMMITTER_NAME = 'LinearBits';
  env.GIT_AUTHOR_EMAIL = env.GIT_COMMITTER_EMAIL = 'licensing@linearbits.com';
  env.GIT_AUTHOR_DATE = env.GIT_COMMITTER_DATE = git(['show', '-s', '--format=%cI', source.revision]);
  const commit = git(['commit-tree', root, '-m', 'MIT course dependencies from ' + source.revision]);
  git(['update-ref', 'refs/heads/sdk', commit]);
  git(['-c', 'pack.threads=1', 'bundle', 'create', out, 'refs/heads/sdk']);
  const sha256 = createHash('sha256').update(readFileSync(out)).digest('hex');
  console.log(JSON.stringify({ commit, sha256 }));
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
