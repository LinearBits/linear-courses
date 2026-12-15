import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { validateCourseToolkit } from '@linearbits/sdk/course-toolkit';
import pack from '../dist/index.js';
import curriculum from '../dist/curriculum.js';
import { toolkit } from '../dist/toolkit.js';
import { practice } from '../dist/practice.js';
import { practiceReferences } from '../dist/practiceReferences.js';
import cheatsheet from '../dist/cheatsheet.json' with { type: 'json' };
import flashcards from '../dist/flashcards.json' with { type: 'json' };
import glossary from '../dist/glossary.json' with { type: 'json' };

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const runnerRoot = process.env.LINEAR_COURSE_RUNNER_GO_ROOT;
const runnerGo = runnerRoot ? join(runnerRoot, 'bin', 'go') : 'go';
const runnerGofmt = runnerRoot ? join(runnerRoot, 'bin', 'gofmt') : 'gofmt';

function runCmd(command, args, cwd = ROOT, input = undefined) {
  const result = spawnSync(command, args, {
    cwd,
    input,
    encoding: 'utf8',
    timeout: 60_000,
  });
  assert.ifError(result.error);
  assert.equal(
    result.status,
    0,
    `${command} ${args.join(' ')} failed:\n${result.stderr || result.stdout}`,
  );
  return result.stdout.replaceAll('\r\n', '\n');
}

const secondToolchain = runnerRoot && runCmd(runnerGo, ['version']) !== runCmd('go', ['version']);

function checkGoSource(file, dir, id) {
  assert.equal(runCmd(runnerGofmt, ['-l', file], dir), '', `${id} runner gofmt`);
  runCmd(runnerGo, ['vet', file], dir);
  if (secondToolchain) {
    assert.equal(runCmd('gofmt', ['-l', file], dir), '', `${id} current gofmt`);
    runCmd('go', ['vet', file], dir);
  }
}

test('validates the bespoke Go Runtime & Idiom Workbench toolkit', () => {
  const check = validateCourseToolkit(toolkit);
  assert.deepEqual(check, { ok: true, errors: [] });
  assert.equal(toolkit.courseId, 'golang-tiny');
  assert.ok(Object.keys(toolkit.decisionTree.nodes).length >= 10, '10+ decision tree nodes');
  assert.equal(toolkit.calculators[0]?.preset, 'go-slice-growth');
  assert.ok(toolkit.comparisonMatrices[0]?.rows.length >= 12, '12+ comparison matrix rows');
  assert.ok(toolkit.idiomTranslators[0]?.pairs.length >= 8, '8+ idiom pairs');
  assert.equal(toolkit.memoryInspectors[0]?.scenarios.length, 4, '4 memory scenarios');
  assert.equal(toolkit.refactorClinics[0]?.drills.length, 8, '8 refactor clinic drills');
  assert.ok(toolkit.referenceDecks[0]?.cards.length >= 12, '12+ reference cards');
  assert.ok(toolkit.realWorldScenarios.length >= 6, '6+ production scenarios');
});

test('every refactor clinic drill compiles on the course runner and is gofmt-clean', () => {
  const dir = mkdtempSync(join(tmpdir(), 'go-clinic-116-'));
  try {
    for (const clinic of toolkit.refactorClinics) {
      for (const drill of clinic.drills) {
        const buggyFile = join(dir, `${drill.id}-buggy.go`);
        writeFileSync(buggyFile, drill.buggyCode);
        assert.equal(runCmd(runnerGofmt, ['-l', buggyFile], dir), '', `${drill.id} buggy gofmt`);
        runCmd(runnerGo, ['build', '-o', join(dir, `${drill.id}-buggy`), buggyFile], dir);

        const rightChoice = drill.choices.find((choice) => choice.correct);
        assert.ok(rightChoice?.fixedCode, `${drill.id} fixedCode`);
        const fixedFile = join(dir, `${drill.id}-fixed.go`);
        writeFileSync(fixedFile, rightChoice.fixedCode);
        checkGoSource(fixedFile, dir, drill.id);
        runCmd(runnerGo, ['build', '-o', join(dir, `${drill.id}-fixed`), fixedFile], dir);
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('all 48 runnable Go labs pass formatting, vet, and course runner execution', () => {
  const lessons = curriculum.courses[0].topics.flatMap((topic) => topic.lessons ?? []);
  assert.equal(lessons.length, 48);
  const dir = mkdtempSync(join(tmpdir(), 'go-labs-116-'));
  try {
    for (const lesson of lessons) {
      const lab = lesson.blocks.find((block) => block.kind === 'code' && block.run);
      assert.ok(lab, `${lesson.id} runnable lab`);
      const file = join(dir, `${lesson.id}.go`);
      writeFileSync(file, lab.code);
      checkGoSource(file, dir, lesson.id);
      const bin = join(dir, lesson.id);
      runCmd(runnerGo, ['build', '-o', bin, file], dir);
      const actual = runCmd(bin, [], dir, lab.run.stdin ?? '');
      assert.equal(actual, lab.run.expectedStdout, `${lesson.id} runner stdout`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('all 44 practice references match the installed solutions and pass the runner checks', () => {
  assert.equal(practice.length, 44);
  const installed = new Map(curriculum.courses[0].topics.flatMap(({ problems }) => problems.map(({ id, solutions }) => [id, solutions[0]?.code])));
  const newIds = new Set([
    'ext-go-forked-timeline',
    'ext-go-sorted-ledger',
    'ext-go-batch-checksums',
    'ext-go-run-length-banner',
    'ext-go-courier-quote',
    'ext-go-studio-peak-hours',
    'ext-go-gift-card-pair',
    'ext-go-parking-tariffs',
    'ext-go-price-tag-tree',
    'ext-go-steady-signal',
    'ext-go-delivery-windows',
    'ext-go-urgent-dispatch',
    'ext-go-wifi-reach',
    'ext-go-deployment-waves',
    'ext-go-orchard-path',
    'ext-go-feature-flags',
    'ext-go-bounded-mailbox',
    'ext-go-word-tally-workers',
    'ext-go-cancel-cascade',
    'ext-go-subtest-names',
  ]);
  const dir = mkdtempSync(join(tmpdir(), 'go-practice-116-'));
  try {
    for (const exercise of practice) {
      const { id } = exercise.meta;
      const ref = practiceReferences[id];
      assert.ok(ref, `${id} reference`);
      assert.equal(ref.code, installed.get(id), `${id} installed solution`);
      if (newIds.has(id)) {
        assert.ok(ref.cases.length >= 3, `${id} needs >=3 extra cases`);
        for (const c of ref.cases) {
          assert.notEqual(c.stdin, exercise.sample.stdin, `${id} repeats sample stdin`);
        }
      }
      for (const frame of exercise.trace) {
        assert.ok(!frame.explanation.includes('**'), `${id}: explanation has **`);
        assert.ok(!frame.explanation.includes('[['), `${id}: explanation has [[`);
      }
      const file = join(dir, `${id}.go`);
      writeFileSync(file, ref.code);
      checkGoSource(file, dir, id);
      // The practice suite already executes these same installed bytes on PATH Go.
      if (secondToolchain) {
        const bin = join(dir, id);
        runCmd(runnerGo, ['build', '-o', bin, file], dir);
        for (const example of [exercise.sample, ...ref.cases]) {
          assert.equal(runCmd(bin, [], dir, example.stdin), example.stdout, `${id} runner stdout`);
        }
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('ships compiled cheatsheet, flashcards, and glossary JSON exports', () => {
  assert.equal(cheatsheet.courseId, 'golang-tiny');
  assert.equal(cheatsheet.sections.length, 13);
  assert.ok(cheatsheet.referenceDecks.length >= 1);
  assert.ok(Array.isArray(flashcards) && flashcards.length >= 140);
  assert.ok(Array.isArray(glossary) && glossary.length >= 50);
  assert.equal(pack.version, '2.4.0');
});

test('generates interactive study suite preview pages and runs CLI commands', () => {
  runCmd(process.execPath, ['scripts/course-pages.mjs', 'site'], ROOT);
  for (const page of [
    'index.html',
    'workbench.html',
    'flashcards.html',
    'exam.html',
    'labs.html',
    'cheatsheet.html',
    'glossary.html',
    'bugs.html',
    'roadmap.html',
    'assets/course-data.js',
  ]) {
    const full = join(ROOT, 'preview', page);
    assert.ok(existsSync(full), `missing preview/${page}`);
    const content = readFileSync(full, 'utf8');
    assert.ok(content.length > 200, `empty preview/${page}`);
  }
  const wbHtml = readFileSync(join(ROOT, 'preview', 'workbench.html'), 'utf8');
  assert.match(wbHtml, /Go Runtime &amp; Idiom Workbench/);

  const statsJson = JSON.parse(runCmd(process.execPath, ['scripts/cli.mjs', 'stats', '--json']));
  assert.equal(statsJson.courseId, 'golang-tiny');
  assert.equal(statsJson.lessons, 48);
  assert.equal(statsJson.labs, 48);
  assert.equal(statsJson.problems, 44);
  assert.equal(statsJson.checkpoints, 14);
  assert.ok(statsJson.toolkitTools >= 8);

  const searchHits = JSON.parse(
    runCmd(process.execPath, ['scripts/cli.mjs', 'search', 'strings.Builder', '--json']),
  );
  assert.ok(searchHits.length >= 1);

  const auditOut = runCmd(process.execPath, ['scripts/cli.mjs', 'audit']);
  assert.match(auditOut, /Audit passed/);
});

test('CLI accepts the advertised JSON aliases', () => {
  const cli = (...args) => runCmd(process.execPath, ['scripts/cli.mjs', ...args]);
  assert.deepEqual(
    JSON.parse(cli('search', 'strings.Builder', '--format', 'json')),
    JSON.parse(cli('search', 'strings.Builder', '--json')),
  );
  assert.deepEqual(JSON.parse(cli('stats', '--format', 'json')), JSON.parse(cli('stats', '--json')));
  assert.equal(JSON.parse(cli('quiz', '--count', '2', '--format', 'json')).length, 2);

  for (const [command, expected] of Object.entries({ flashcards, cheatsheet, glossary })) {
    assert.deepEqual(JSON.parse(cli(command, '--json')), expected);
  }
  assert.equal(cli('flashcards', '--json', '--format', 'tsv'), cli('anki'));
});
