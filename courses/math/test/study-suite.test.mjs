import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import katex from 'katex';
import { buildCurriculumNavigation } from '@linearbits/plugin-sdk/course-authoring';
import { validateCourseToolkit } from '@linearbits/plugin-sdk/course-toolkit';
import pack from '../dist/index.js';
import curriculum from '../dist/curriculum.js';
import { presentation } from '../dist/presentation.js';
import { practice } from '../dist/practice.js';
import { practiceReferences } from '../dist/practiceReferences.js';
import { toolkit } from '../dist/toolkit.js';
import cheatsheet from '../dist/cheatsheet.json' with { type: 'json' };
import flashcards from '../dist/flashcards.json' with { type: 'json' };
import glossary from '../dist/glossary.json' with { type: 'json' };

const root = fileURLToPath(new URL('..', import.meta.url));
const cliPath = join(root, 'scripts', 'cli.mjs');

function resolvePython312() {
  const uv = spawnSync('uv', ['python', 'find', '3.12.0'], { encoding: 'utf8' });
  if (!uv.error && uv.status === 0 && uv.stdout.trim()) {
    return uv.stdout.trim();
  }
  return 'python3';
}

const PYTHON_312 = resolvePython312();

const topics = curriculum.courses.flatMap((course) => course.topics);
const allItemIds = new Set(
  topics.flatMap((topic) => [
    ...(topic.lessons ?? []).map((l) => l.id),
    ...topic.problems.map((p) => p.id),
    ...(topic.checkpoints ?? []).map((c) => c.id),
  ]),
);

test('calculus workbench toolkit validates and meets all completeness targets', () => {
  const validation = validateCourseToolkit(toolkit);
  assert.deepEqual(validation, { ok: true, errors: [] });
  assert.equal(toolkit.courseId, 'ext-math-calculus');

  assert.ok(Object.keys(toolkit.decisionTree.nodes).length >= 12, 'decisionTree needs 12+ nodes');
  for (const node of Object.values(toolkit.decisionTree.nodes)) {
    for (const opt of node.options) {
      for (const itemId of opt.result?.itemIds ?? []) {
        assert.ok(allItemIds.has(itemId), `decisionTree references unknown item ${itemId}`);
      }
    }
  }

  assert.ok(toolkit.calculators.length >= 1);
  const plotter = toolkit.calculators.find((c) => c.preset === 'math-calculus-plotter');
  assert.ok(plotter, 'calculators must include math-calculus-plotter preset');
  assert.deepEqual(
    plotter.inputs.map((inp) => inp.id),
    ['fn', 'x0', 'h', 'riemannN'],
  );

  const matrixRows = toolkit.comparisonMatrices.flatMap((m) => m.rows);
  assert.ok(matrixRows.length >= 14, 'comparisonMatrices needs 14+ rows');
  for (const row of matrixRows) {
    if (row.itemId) assert.ok(allItemIds.has(row.itemId), `matrix row references unknown ${row.itemId}`);
  }

  const idiomPairs = toolkit.idiomTranslators.flatMap((t) => t.pairs);
  assert.ok(idiomPairs.length >= 8, 'idiomTranslators needs 8+ pairs');
  for (const pair of idiomPairs) {
    if (pair.itemId) assert.ok(allItemIds.has(pair.itemId), `idiom pair references unknown ${pair.itemId}`);
  }

  const scenarios = toolkit.memoryInspectors.flatMap((m) => m.scenarios);
  assert.equal(scenarios.length, 4, 'memoryInspectors needs 4 multi-step trace scenarios');
  for (const scenario of scenarios) {
    assert.ok(scenario.steps.length >= 3, `${scenario.id} needs multi-step trace`);
  }

  const drills = toolkit.refactorClinics.flatMap((c) => c.drills);
  assert.equal(drills.length, 8, 'refactorClinics needs 8 Calculus trap drills');

  const cards = toolkit.referenceDecks.flatMap((d) => d.cards);
  assert.ok(cards.length >= 12, 'referenceDecks needs 12+ theorem & formula cards');
  for (const card of cards) {
    if (card.itemId) assert.ok(allItemIds.has(card.itemId), `reference card references unknown ${card.itemId}`);
  }

  assert.ok(toolkit.realWorldScenarios.length >= 6, 'realWorldScenarios needs 6+ engineering scenarios');
  for (const sc of toolkit.realWorldScenarios) {
    for (const itemId of sc.itemIds ?? []) {
      assert.ok(allItemIds.has(itemId), `scenario references unknown ${itemId}`);
    }
  }
});

test('generated JSON study exports (cheatsheet, flashcards, glossary) are populated and consistent', () => {
  assert.equal(cheatsheet.courseId, 'ext-math-calculus');
  assert.equal(cheatsheet.sections.length, 4, 'one cheatsheet section per teaching chapter');
  assert.ok(cheatsheet.referenceDecks.length >= 1);

  assert.ok(Array.isArray(flashcards) && flashcards.length >= 40, 'expected 40+ active-recall flashcards');
  for (const card of flashcards) {
    assert.ok(card.id && card.front && card.back && card.category);
  }

  assert.ok(Array.isArray(glossary) && glossary.length >= 28, 'expected 28+ glossary terms (lessons + theorem cards)');
  const terms = glossary.map((entry) => entry.term);
  assert.deepEqual(terms, [...terms].sort((a, b) => a.localeCompare(b)), 'glossary is sorted A–Z');
});

test('companion HTML study pages build cleanly with live workbench, labs, flashcards, exam, and KaTeX', async () => {
  const { reviewPages } = await import('@linearbits/plugin-sdk/course-review-site');
  const [course] = curriculum.courses;
  const navigation = buildCurriculumNavigation(course, presentation, 'Sigma');
  const chaptersById = new Map(navigation.chapters.map((ch) => [ch.id, ch]));
  const problemsById = new Map((pack.problems ?? []).map(({ meta }) => [meta.id, meta.title]));
  const chapters = course.topics.map((topic) => ({
    id: topic.id,
    title: chaptersById.get(topic.id)?.title ?? topic.title,
    summary: chaptersById.get(topic.id)?.summary ?? topic.summary ?? '',
    description: chaptersById.get(topic.id)?.description,
    lessons: topic.lessons ?? [],
    problems: topic.problems.map((p) => ({ ...p, title: problemsById.get(p.id) ?? p.id })),
    checkpoints: topic.checkpoints ?? [],
    labs: (topic.lessons ?? []).filter((l) => l.blocks.some((b) => b.kind === 'code' && b.run)).length,
  }));

  const pages = reviewPages({
    course,
    chapters,
    navigation,
    appOrigin: 'https://linearbits.com',
    pack,
    practice,
    references: practiceReferences,
    toolkit,
    stats: '16 lessons · 16 runnable labs · 16 practice problems · 5 graded checkpoints',
    math: (source, displayMode) => katex.renderToString(source, { displayMode, throwOnError: false }),
    mathAssets: { 'assets/katex.min.css': Buffer.from('/* katex */') },
  });

  for (const requiredPage of [
    'index.html',
    'roadmap.html',
    'workbench.html',
    'flashcards.html',
    'exam.html',
    'cheatsheet.html',
    'glossary.html',
    'bugs.html',
    'labs.html',
    'assets/course-data.js',
  ]) {
    assert.ok(pages.has(requiredPage), `missing companion page ${requiredPage}`);
  }

  assert.match(pages.get('workbench.html'), /Calculus &amp; Numerical Analysis Workbench/);
  assert.match(pages.get('assets/course-data.js'), /math-calculus-plotter/);
  assert.match(pages.get('cheatsheet.html'), /katex/);

  if (existsSync(join(root, 'preview', 'workbench.html'))) {
    for (const built of ['workbench.html', 'flashcards.html', 'exam.html', 'cheatsheet.html', 'labs.html']) {
      assert.ok(existsSync(join(root, 'preview', built)), `preview/${built} exists`);
    }
  }
});

test('every lesson lab and practice reference executes deterministically on isolated Python 3.12', () => {
  for (const lesson of topics.flatMap((t) => t.lessons ?? [])) {
    const lab = lesson.blocks.find((b) => b.kind === 'code' && b.run);
    const res = spawnSync(PYTHON_312, ['-I', '-c', lab.code], {
      input: lab.run.stdin,
      encoding: 'utf8',
      timeout: 60_000,
    });
    assert.ifError(res.error);
    assert.equal(res.status, 0, `${lesson.id}: ${res.stderr}`);
    assert.equal(res.stdout.replaceAll('\r\n', '\n'), lab.run.expectedStdout, `${lesson.id} Python 3.12 output`);
  }

  const dir = mkdtempSync(join(tmpdir(), 'linear-math-py312-'));
  try {
    for (const exercise of practice) {
      const { id } = exercise.meta;
      const ref = practiceReferences[id];
      assert.ok(ref.cases.length >= 3, `${id} needs >= 3 edge cases`);
      const scriptFile = join(dir, 'main.py');
      writeFileSync(scriptFile, ref.code);
      for (const tc of [exercise.sample, ...ref.cases]) {
        const res = spawnSync(PYTHON_312, ['-I', scriptFile], {
          cwd: dirname(scriptFile),
          input: tc.stdin,
          encoding: 'utf8',
          timeout: 60_000,
        });
        assert.ifError(res.error);
        assert.equal(res.status, 0, `${id}: ${res.stderr}`);
        assert.equal(res.stdout.replaceAll('\r\n', '\n'), tc.stdout, `${id} on ${JSON.stringify(tc.stdin)}`);
      }
    }
  } finally {
    rmSync(dir, { recursive: true });
  }
});

function runCli(args) {
  const res = spawnSync(process.execPath, [cliPath, ...args], {
    cwd: root,
    encoding: 'utf8',
    timeout: 30_000,
  });
  assert.ifError(res.error);
  assert.equal(res.status, 0, `CLI ${args.join(' ')} failed: ${res.stderr}`);
  return res.stdout;
}

test('course CLI subcommands execute and pass audit', () => {
  const stats = JSON.parse(runCli(['stats', '--json']));
  assert.equal(stats.courseId, 'ext-math-calculus');
  assert.equal(stats.lessons, 16);
  assert.equal(stats.labs, 16);
  assert.equal(stats.problems, 16);
  assert.equal(stats.checkpoints, 5);
  assert.equal(stats.toolkitTools, 8);

  const hits = JSON.parse(runCli(['search', 'squeeze', '--json']));
  assert.ok(hits.some((h) => h.id === 'ext-math-limits-squeeze'));

  const anki = runCli(['anki']);
  assert.match(anki, /^#separator:tab/m);

  const cheatMd = runCli(['cheatsheet']);
  assert.match(cheatMd, /# Calculus — Master Cheat Sheet/);

  const glossaryMd = runCli(['glossary']);
  assert.match(glossaryMd, /Squeeze theorem/);

  const quiz = JSON.parse(runCli(['quiz', '--count', '5', '--json']));
  assert.equal(quiz.length, 5);

  const audit = runCli(['audit']);
  assert.match(audit, /Audit passed for Calculus/);
});

test('course CLI accepts the advertised JSON aliases', () => {
  const json = (...args) => JSON.parse(runCli(args));
  assert.deepEqual(json('search', 'squeeze', '--format', 'json'), json('search', 'squeeze', '--json'));
  assert.deepEqual(json('stats', '--format', 'json'), json('stats', '--json'));
  assert.equal(json('quiz', '--count', '2', '--format', 'json').length, 2);

  assert.deepEqual(json('flashcards', '--json'), flashcards);
  assert.deepEqual(json('cheatsheet', '--json'), cheatsheet);
  assert.deepEqual(json('glossary', '--json'), glossary);
  assert.equal(runCli(['flashcards', '--json', '--format', 'tsv']), runCli(['anki']));
});
