import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { validateCourseToolkit } from '@linearbits/plugin-sdk/course-toolkit';
import pack from '../dist/index.js';
import curriculum from '../dist/curriculum.js';
import { practice } from '../dist/practice.js';
import { practiceReferences } from '../dist/practiceReferences.js';
import { toolkit } from '../dist/toolkit.js';
import cheatsheet from '../dist/cheatsheet.json' with { type: 'json' };
import flashcards from '../dist/flashcards.json' with { type: 'json' };
import glossary from '../dist/glossary.json' with { type: 'json' };

const ROOT = fileURLToPath(new URL('..', import.meta.url));

function resolvePythonInterpreters() {
  const bins = ['python3'];
  const uvProbe = spawnSync('uv', ['python', 'find', '3.12.0'], { encoding: 'utf8' });
  if (!uvProbe.error && uvProbe.status === 0 && uvProbe.stdout.trim()) {
    const py312 = uvProbe.stdout.trim();
    if (existsSync(py312) && !bins.includes(py312)) {
      bins.push(py312);
    }
  }
  return bins;
}

const PYTHON_BINS = resolvePythonInterpreters();

function runPython(bin, file, cwd, input = '') {
  const res = spawnSync(bin, ['-I', file], {
    cwd,
    input,
    encoding: 'utf8',
    timeout: 30_000,
  });
  assert.ifError(res.error);
  assert.equal(res.status, 0, `${bin} failed:\n${res.stderr}`);
  return res.stdout.replaceAll('\r\n', '\n');
}

test('validates the Python Data-Model & Stdlib Workbench toolkit and item links', () => {
  const check = validateCourseToolkit(toolkit);
  assert.deepEqual(check, { ok: true, errors: [] });
  assert.equal(toolkit.courseId, 'python-micro-coding');
  assert.ok(Object.keys(toolkit.decisionTree.nodes).length >= 12);
  assert.equal(toolkit.calculators[0].preset, 'python-container-cost');
  assert.deepEqual(
    toolkit.calculators[0].inputs.map(({ id }) => id),
    ['items', 'frontPops', 'lookups'],
  );
  assert.ok(toolkit.comparisonMatrices[0].rows.length >= 12);
  for (const row of toolkit.comparisonMatrices[0].rows) {
    assert.equal(row.values.length, toolkit.comparisonMatrices[0].columns.length, row.name);
  }
  assert.ok(toolkit.idiomTranslators[0].pairs.length >= 8);
  assert.equal(toolkit.idiomTranslators[0].beforeLabel, 'Slow / Bug-Prone Python');
  assert.equal(toolkit.idiomTranslators[0].afterLabel, 'Idiomatic Optimal Python');
  assert.ok(toolkit.memoryInspectors[0].scenarios.length >= 4);
  assert.ok(toolkit.refactorClinics[0].drills.length >= 8);
  assert.ok(toolkit.referenceDecks[0].cards.length >= 12);
  assert.ok(toolkit.realWorldScenarios.length >= 6);

  const [course] = curriculum.courses;
  const validItemIds = new Set([
    ...course.topics.flatMap((t) => t.lessons.map((l) => l.id)),
    ...course.topics.flatMap((t) => t.problems.map((p) => p.id)),
    ...course.topics.flatMap((t) => t.checkpoints.map((c) => c.id)),
  ]);

  for (const node of Object.values(toolkit.decisionTree.nodes)) {
    for (const opt of node.options) {
      for (const id of opt.result?.itemIds ?? []) {
        assert.ok(validItemIds.has(id), `Unknown decisionTree itemId: ${id}`);
      }
    }
  }
  for (const row of toolkit.comparisonMatrices[0].rows) {
    if (row.itemId) assert.ok(validItemIds.has(row.itemId), `Unknown matrix itemId: ${row.itemId}`);
  }
  for (const pair of toolkit.idiomTranslators[0].pairs) {
    if (pair.itemId) assert.ok(validItemIds.has(pair.itemId), `Unknown idiom itemId: ${pair.itemId}`);
  }
  for (const card of toolkit.referenceDecks[0].cards) {
    if (card.itemId) assert.ok(validItemIds.has(card.itemId), `Unknown reference card itemId: ${card.itemId}`);
  }
  for (const scenario of toolkit.realWorldScenarios) {
    for (const id of scenario.itemIds ?? []) {
      assert.ok(validItemIds.has(id), `Unknown scenario itemId: ${id}`);
    }
  }
});

test('emits populated JSON study exports for cheatsheet, flashcards, and glossary', () => {
  assert.equal(pack.version, '2.3.2');
  assert.equal(cheatsheet.courseId, 'python-micro-coding');
  assert.equal(cheatsheet.sections.length, 12);
  assert.ok(cheatsheet.referenceDecks.length >= 1);
  assert.ok(Array.isArray(flashcards) && flashcards.length >= 140);
  assert.ok(Array.isArray(glossary) && glossary.length >= 45);
});

test('generates companion HTML study pages including workbench.html', () => {
  const res = spawnSync(process.execPath, ['scripts/course-pages.mjs', 'site'], {
    cwd: ROOT,
    encoding: 'utf8',
  });
  assert.ifError(res.error);
  assert.equal(res.status, 0, res.stderr);

  const expectedPages = [
    'index.html',
    'roadmap.html',
    'flashcards.html',
    'exam.html',
    'cheatsheet.html',
    'glossary.html',
    'bugs.html',
    'labs.html',
    'workbench.html',
    'assets/course-data.js',
    'assets/course.js',
    'assets/course.css',
  ];
  for (const relPath of expectedPages) {
    const absPath = join(ROOT, 'preview', relPath);
    assert.ok(existsSync(absPath), `Missing companion page: preview/${relPath}`);
  }
  const workbenchHtml = readFileSync(join(ROOT, 'preview', 'workbench.html'), 'utf8');
  assert.match(workbenchHtml, /Python Data-Model &amp; Stdlib Workbench/);
  assert.match(workbenchHtml, /data-workbench-mount/);
});

test('runs course CLI commands cleanly (stats, search, flashcards, cheatsheet, glossary, quiz, audit)', () => {
  const runCli = (...args) => {
    const res = spawnSync(process.execPath, ['scripts/cli.mjs', ...args], {
      cwd: ROOT,
      encoding: 'utf8',
    });
    assert.ifError(res.error);
    assert.equal(res.status, 0, res.stderr);
    return res.stdout;
  };

  const stats = JSON.parse(runCli('stats', '--json'));
  assert.equal(stats.courseId, 'python-micro-coding');
  assert.equal(stats.lessons, 44);
  assert.equal(stats.labs, 44);
  assert.equal(stats.problems, 40);
  assert.equal(stats.checkpoints, 13);
  assert.equal(stats.toolkitTools, 8);

  const exactHits = JSON.parse(runCli('search', 'heapreplace', '--json'));
  assert.ok(exactHits.some((h) => h.id === 'python-micro-bounded-heapreplace-topk'));

  const heapHits = JSON.parse(runCli('search', 'heap', '--json'));
  assert.ok(heapHits.length >= 4);

  const anki = runCli('flashcards');
  assert.match(anki, /^#separator:tab\n/);

  const cheatMd = runCli('cheatsheet');
  assert.match(cheatMd, /Master Cheat Sheet/);

  const glossaryMd = runCli('glossary');
  assert.match(glossaryMd, /A–Z Glossary/);

  const quiz = JSON.parse(runCli('quiz', '--count', '5', '--json'));
  assert.equal(quiz.length, 5);

  const audit = runCli('audit');
  assert.match(audit, /✓ Audit passed/);
});

test('executes all 44 lesson labs and 40 practice references in isolated mode across Python interpreters (including 3.12)', () => {
  const lessons = curriculum.courses[0].topics.flatMap((t) => t.lessons ?? []);
  assert.equal(lessons.length, 44);
  assert.equal(practice.length, 40);

  const dir = mkdtempSync(join(tmpdir(), 'linear-py-suite-'));
  try {
    const labFile = join(dir, 'lab.py');
    const refFile = join(dir, 'main.py');

    for (const bin of PYTHON_BINS) {
      for (const lesson of lessons) {
        const lab = lesson.blocks.find((b) => b.kind === 'code' && b.run);
        assert.ok(lab, `Missing runnable lab on ${lesson.id}`);
        writeFileSync(labFile, lab.code);
        const actual = runPython(bin, labFile, dir, lab.run.stdin ?? '');
        assert.equal(actual, lab.run.expectedStdout, `${bin} lab mismatch on ${lesson.id}`);
      }

      for (const exercise of practice) {
        const { id } = exercise.meta;
        const ref = practiceReferences[id];
        assert.ok(ref, `Missing reference for ${id}`);
        writeFileSync(refFile, ref.code);
        for (const tc of [exercise.sample, ...ref.cases]) {
          const actual = runPython(bin, refFile, dir, tc.stdin);
          assert.equal(actual, tc.stdout, `${bin} practice mismatch on ${id}`);
        }
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
