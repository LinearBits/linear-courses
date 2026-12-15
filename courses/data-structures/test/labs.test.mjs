import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

// Executes every runnable Go lab in this pack (gap analysis E9). Labs are built
// as Go 1.16 modules, the production runner's version, so generics and the
// min/max/clear builtins fail to compile even on a newer local toolchain.
// Complete programs run as written; solution helpers (no func main) get a small
// harness that mirrors Learn's: stdin is a JSON object of named arguments and
// the return value is printed as JSON (several results as a JSON array).
// Set LINEAR_COURSE_RUNNER_GO_ROOT to run the labs on a second Go install.

const lessons = JSON.parse(readFileSync(new URL('../src/lessons.json', import.meta.url), 'utf8')).entries;
const goRoot = process.env.LINEAR_COURSE_RUNNER_GO_ROOT;
const GO = goRoot ? join(goRoot, 'bin', 'go') : 'go';
const hasGo = !spawnSync(GO, ['version'], { encoding: 'utf8' }).error;

// Standard-library packages and APIs that do not exist in Go 1.16.
const NEWER_THAN_GO116 = [
  /"(slices|maps|cmp|iter|unique|structs|weak|log\/slog|math\/rand\/v2|net\/netip|crypto\/ecdh)"/,
  /\b(strings|bytes)\.(Cut|CutPrefix|CutSuffix|Clone)\(/,
  /\bsort\.Find\(/,
  /\berrors\.Join\(/,
  /\bfmt\.Append(f|ln)?\(/,
  /\batomic\.(Int32|Int64|Uint32|Uint64|Bool|Pointer|Value)\{/,
  /\bsync\.Once(Func|Value|Values)\(/,
  /\btime\.(DateTime|DateOnly|TimeOnly)\b/,
];

const labs = lessons.flatMap((lesson) =>
  lesson.blocks
    .filter((block) => block.kind === 'code' && block.run)
    .map((block, index) => ({ id: `${lesson.id}#${index + 1}`, lesson: lesson.id, block })),
);

const normalize = (text) =>
  text.replaceAll('\r\n', '\n').split('\n').map((line) => line.trimEnd()).join('\n').trimEnd();

function splitParams(list) {
  const pieces = list.split(',').map((p) => p.trim()).filter(Boolean);
  const params = [];
  let pendingType = '';
  for (let i = pieces.length - 1; i >= 0; i--) {
    const [name, ...rest] = pieces[i].split(/\s+/);
    if (rest.length) pendingType = rest.join(' ');
    params.unshift({ name, type: pendingType });
  }
  return params;
}

function resultCount(results) {
  const r = results.trim();
  if (!r) return 0;
  return r.startsWith('(') ? splitParams(r.slice(1, -1)).length : 1;
}

/** Code without comments and string literals, so API checks ignore prose. */
const codeOnly = (code) =>
  code.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\n]|\\.)*"|`[^`]*`|'(?:[^'\\]|\\.)*'/g, '""');

const IMPORTS = {
  fmt: 'fmt', sort: 'sort', strings: 'strings', strconv: 'strconv', math: 'math', bits: 'math/bits',
  unicode: 'unicode', bytes: 'bytes', errors: 'errors', heap: 'container/heap', list: 'container/list',
};

/** Wraps a solution helper the way Learn's Run Studio harness does. */
export function harness(code, stdin) {
  const args = JSON.parse(stdin || '{}');
  const keys = Object.keys(args).sort().join(',');
  const funcs = [...code.matchAll(/^func\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*([^{]*)\{/gm)].map((m) => ({
    name: m[1],
    params: splitParams(m[2]),
    results: resultCount(m[3]),
  }));
  const entry = funcs.filter((f) => f.params.map((p) => p.name).sort().join(',') === keys).at(-1);
  if (!entry) throw new Error(`no function takes exactly the arguments ${keys}`);
  const imports = new Set(['encoding/json', 'io/ioutil', 'os']);
  const body = code.replace(/^import\s+(\(([^)]*)\)|"[^"]+")\s*$/gm, (_, __, group) => {
    for (const path of (group ?? _).match(/"[^"]+"/g) ?? []) imports.add(path.slice(1, -1));
    return '';
  });
  for (const [ident, path] of Object.entries(IMPORTS)) {
    if (new RegExp(`\\b${ident}\\.[A-Z]`).test(body)) imports.add(path);
  }
  const types = [];
  if (/\bListNode\b/.test(body) && !/type\s+ListNode\b/.test(body)) {
    types.push('type ListNode struct {\n\tVal  int\n\tNext *ListNode\n}');
  }
  if (/\bTreeNode\b/.test(body) && !/type\s+TreeNode\b/.test(body)) {
    types.push('type TreeNode struct {\n\tVal   int\n\tLeft  *TreeNode\n\tRight *TreeNode\n}');
  }
  const decode = entry.params
    .map(({ name, type }, i) => {
      if (type === '*ListNode') return `\ta${i} := lpList(in[${JSON.stringify(name)}])`;
      if (type === '*TreeNode') return `\ta${i} := lpTree(in[${JSON.stringify(name)}])`;
      return `\tvar a${i} ${type}\n\tlpDecode(in[${JSON.stringify(name)}], &a${i})`;
    })
    .join('\n');
  const call = `${entry.name}(${entry.params.map((_, i) => `a${i}`).join(', ')})`;
  const results = Array.from({ length: entry.results }, (_, i) => `r${i}`);
  const invoke =
    entry.results === 0
      ? `\t${call}\n\tos.Stdout.Write([]byte("null\\n"))`
      : `\t${results.join(', ')} := ${call}\n\tlpPrint(${entry.results === 1 ? 'r0' : `[]interface{}{${results.join(', ')}}`})`;
  const helpers = [
    'func lpDecode(raw json.RawMessage, into interface{}) {\n\tif err := json.Unmarshal(raw, into); err != nil {\n\t\tpanic(err)\n\t}\n}',
    'func lpPrint(value interface{}) {\n\tout, err := json.Marshal(value)\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tos.Stdout.Write(append(out, \'\\n\'))\n}',
  ];
  if (decode.includes('lpList(')) {
    helpers.push('func lpList(raw json.RawMessage) *ListNode {\n\tvar vals []int\n\tlpDecode(raw, &vals)\n\tdummy := &ListNode{}\n\ttail := dummy\n\tfor _, v := range vals {\n\t\ttail.Next = &ListNode{Val: v}\n\t\ttail = tail.Next\n\t}\n\treturn dummy.Next\n}');
  }
  if (decode.includes('lpTree(')) {
    helpers.push('func lpTree(raw json.RawMessage) *TreeNode {\n\tvar vals []*int\n\tlpDecode(raw, &vals)\n\tif len(vals) == 0 || vals[0] == nil {\n\t\treturn nil\n\t}\n\troot := &TreeNode{Val: *vals[0]}\n\tqueue := []*TreeNode{root}\n\tfor i := 1; i < len(vals); i += 2 {\n\t\tnode := queue[0]\n\t\tqueue = queue[1:]\n\t\tif vals[i] != nil {\n\t\t\tnode.Left = &TreeNode{Val: *vals[i]}\n\t\t\tqueue = append(queue, node.Left)\n\t\t}\n\t\tif i+1 < len(vals) && vals[i+1] != nil {\n\t\t\tnode.Right = &TreeNode{Val: *vals[i+1]}\n\t\t\tqueue = append(queue, node.Right)\n\t\t}\n\t}\n\treturn root\n}');
  }
  const main = `func main() {\n\tdata, err := ioutil.ReadAll(os.Stdin)\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tvar in map[string]json.RawMessage\n\tlpDecode(data, &in)\n${decode}\n${invoke}\n}`;
  const importBlock = `import (\n${[...imports].sort().map((p) => `\t"${p}"`).join('\n')}\n)`;
  return ['package main', importBlock, ...types, body.trim(), ...helpers, main].join('\n\n') + '\n';
}

function run(command, args, options) {
  return new Promise((resolve) => {
    const child = spawn(command, args, { ...options, stdio: ['pipe', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    const timer = setTimeout(() => child.kill('SIGKILL'), 60_000);
    child.stdout.on('data', (chunk) => (stdout += chunk));
    child.stderr.on('data', (chunk) => (stderr += chunk));
    child.on('close', (status) => {
      clearTimeout(timer);
      resolve({ status, stdout, stderr });
    });
    child.stdin.on('error', () => {}); // a program may exit without reading stdin
    child.stdin.end(options.input ?? '');
  });
}

async function pool(items, size, worker) {
  const results = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (next < items.length) {
        const index = next++;
        results[index] = await worker(items[index]);
      }
    }),
  );
  return results;
}

test('every runnable lab is Go and avoids APIs newer than the Go 1.16 runner', () => {
  assert.ok(labs.length > 0);
  for (const { id, block } of labs) {
    assert.equal(block.lang, 'go', id);
    assert.equal(typeof block.run.expectedStdout, 'string', `${id}: expectedStdout`);
    const imports = (block.code.match(/^import\s+(\([^)]*\)|"[^"]+")/gm) ?? []).join('\n');
    for (const pattern of NEWER_THAN_GO116) {
      assert.doesNotMatch(`${imports}\n${codeOnly(block.code)}`, pattern, `${id} uses ${pattern} (not in Go 1.16)`);
    }
  }
});

test('every runnable lab compiles as Go 1.16 and prints its expectedStdout', { skip: !hasGo && 'go is not on PATH' }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'lb-labs-'));
  try {
    const failures = (
      await pool(labs, 6, async ({ id, block }) => {
        const work = join(dir, id.replace(/[^a-z0-9-]/gi, '_'));
        mkdirSync(work);
        const complete = /func\s+main\s*\(/.test(block.code);
        let source;
        try {
          source = complete ? block.code : harness(block.code, block.run.stdin);
        } catch (error) {
          return `${id}: ${error.message}`;
        }
        writeFileSync(join(work, 'go.mod'), 'module lab\n\ngo 1.16\n');
        writeFileSync(join(work, 'main.go'), source);
        const env = { ...process.env, GOFLAGS: '-mod=mod', GO111MODULE: 'on' };
        const build = await run(GO, ['build', '-o', 'lab', '.'], { cwd: work, env });
        if (build.status !== 0) return `${id}: build failed\n${build.stderr}`;
        const out = await run(join(work, 'lab'), [], {
          cwd: work,
          input: complete ? (block.run.stdin ?? '') : block.run.stdin,
        });
        if (out.status !== 0) return `${id}: exited ${out.status}\n${out.stderr}`;
        if (normalize(out.stdout) !== normalize(block.run.expectedStdout)) {
          return `${id}: stdout differs\n--- expected\n${block.run.expectedStdout}\n--- actual\n${out.stdout}`;
        }
        return null;
      })
    ).filter(Boolean);
    assert.deepEqual(failures, [], failures.join('\n\n'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
