import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { defineCourseToolkit, validateCourseToolkit } from '@linearbits/plugin-sdk/course-toolkit';
import {
  compileTrackStudySuite,
  courseTrackPages,
} from '@linearbits/plugin-sdk/course-track-review';
import { loadTrackReview } from '../scripts/course-pages.mjs';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const read = (file) => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));

const pkg = read('../package.json');
const toolkit = defineCourseToolkit(read('../src/toolkit.json'));
const lessonIds = new Set(read('../src/lessons.json').entries.map(({ id }) => id));
const input = loadTrackReview();
const suite = compileTrackStudySuite(input);
const pages = courseTrackPages(input);

test('toolkit validates cleanly with rich counts across all 8 Algorithm Workbench modules', () => {
  const result = validateCourseToolkit(toolkit);
  assert.deepEqual(result, { ok: true, errors: [] });
  assert.equal(toolkit.courseId, 'algorithms');

  // 1. Decision Tree (12+ nodes, valid lesson links)
  const nodes = Object.entries(toolkit.decisionTree.nodes);
  assert.ok(nodes.length >= 12, `expected >= 12 decision nodes, got ${nodes.length}`);
  for (const [nodeId, node] of nodes) {
    for (const opt of node.options) {
      for (const id of opt.result?.itemIds ?? []) {
        assert.ok(lessonIds.has(id), `decisionTree.${nodeId} references unknown lesson ${id}`);
      }
    }
  }

  // 2. Complexity-budget calculator
  assert.ok(toolkit.calculators.length >= 1);
  const calc = toolkit.calculators.find(({ id }) => id === 'algo-complexity-budget');
  assert.ok(calc, 'missing algo-complexity-budget calculator');
  assert.equal(calc.preset, 'complexity-budget');
  const logN = calc.inputs.find(({ id }) => id === 'logN');
  const ops = calc.inputs.find(({ id }) => id === 'opsPerSec');
  assert.deepEqual(
    { kind: logN?.kind, min: logN?.min, max: logN?.max, defaultValue: logN?.defaultValue },
    { kind: 'range', min: 1, max: 7, defaultValue: 5 },
  );
  assert.equal(ops?.kind, 'select');
  assert.equal(String(ops?.defaultValue), '100000000');
  assert.deepEqual(
    ops?.options?.map(({ value }) => value),
    ['10000000', '100000000', '500000000'],
  );
  assert.ok((calc.notes?.length ?? 0) >= 3);

  // 3. Comparison Matrix (14+ rows)
  const matrix = toolkit.comparisonMatrices[0];
  assert.ok(matrix.rows.length >= 14, `expected >= 14 matrix rows, got ${matrix.rows.length}`);
  for (const row of matrix.rows) {
    assert.equal(row.values.length, matrix.columns.length, row.name);
    if (row.itemId) assert.ok(lessonIds.has(row.itemId), row.itemId);
  }

  // 4. Idiom Translator (8+ pairs)
  const translator = toolkit.idiomTranslators[0];
  assert.equal(translator.beforeLabel, 'Naive / Brute-Force');
  assert.equal(translator.afterLabel, 'Invariant-Driven Optimal');
  assert.ok(translator.pairs.length >= 8, `expected >= 8 idiom pairs, got ${translator.pairs.length}`);
  for (const pair of translator.pairs) {
    assert.ok(pair.beforeCode.trim() && pair.afterCode.trim() && pair.whyItMatters.trim(), pair.id);
    if (pair.itemId) assert.ok(lessonIds.has(pair.itemId), pair.itemId);
  }

  // 5. Memory Inspector (4 multi-step scenarios, >= 3 steps each)
  const inspector = toolkit.memoryInspectors[0];
  assert.equal(inspector.scenarios.length, 4);
  for (const scenario of inspector.scenarios) {
    assert.ok(scenario.steps.length >= 3, `${scenario.id} has < 3 steps`);
    for (const step of scenario.steps) {
      assert.ok(step.stack.length >= 1 && step.heap.length >= 1, `${scenario.id}: ${step.label}`);
    }
  }

  // 6. Refactor Clinic (8 interactive bug-diagnosis drills)
  const clinic = toolkit.refactorClinics[0];
  assert.ok(clinic.drills.length >= 8, `expected >= 8 drills, got ${clinic.drills.length}`);
  for (const drill of clinic.drills) {
    const winners = drill.choices.filter((choice) => choice.correct === true);
    assert.equal(winners.length, 1, drill.id);
    assert.ok(winners[0].fixedCode?.trim(), `${drill.id} missing fixedCode`);
    for (const choice of drill.choices) {
      assert.ok(choice.feedback.trim(), `${drill.id} missing feedback`);
    }
  }

  // 7. Reference Deck (12+ canonical pattern cards)
  const deck = toolkit.referenceDecks[0];
  assert.ok(deck.cards.length >= 12, `expected >= 12 reference cards, got ${deck.cards.length}`);
  for (const card of deck.cards) {
    assert.ok(card.signature && card.complexity && card.gotcha && card.rules.length >= 2, card.id);
    assert.ok(card.itemId && lessonIds.has(card.itemId), `${card.id} -> ${card.itemId}`);
  }

  // 8. Real-World Scenarios (6+ production engineering systems)
  assert.ok(
    toolkit.realWorldScenarios.length >= 6,
    `expected >= 6 real-world scenarios, got ${toolkit.realWorldScenarios.length}`,
  );
  for (const scenario of toolkit.realWorldScenarios) {
    assert.ok(scenario.metrics.length >= 2, scenario.id);
    for (const id of scenario.itemIds ?? []) {
      assert.ok(lessonIds.has(id), `${scenario.id} -> ${id}`);
    }
  }
});

test('courseTrackPages generates all 8 companion study pages and course-data.js', () => {
  const companionPages = [
    'roadmap.html',
    'flashcards.html',
    'exam.html',
    'cheatsheet.html',
    'glossary.html',
    'bugs.html',
    'labs.html',
    'workbench.html',
  ];
  for (const page of companionPages) {
    const html = pages.get(page);
    assert.ok(html, `missing companion page ${page}`);
    assert.ok(html.includes('assets/course-data.js'), `${page} missing course-data.js script`);
  }
  assert.ok(pages.get('workbench.html')?.includes('data-workbench-mount'));
  const dataAsset = String(pages.get('assets/course-data.js') ?? '');
  assert.ok(dataAsset.startsWith('window.__LINEAR_COURSE_DATA__ = '));
  assert.ok(dataAsset.includes('"algo-complexity-budget"'));
});

test('published JSON exports match compiled study suite and package.json declarations', () => {
  assert.equal(pkg.version, '1.5.1');
  assert.equal(pkg.exports['./toolkit'], './src/toolkit.json');
  assert.equal(pkg.exports['./cheatsheet'], './src/cheatsheet.json');
  assert.equal(pkg.exports['./flashcards'], './src/flashcards.json');
  assert.equal(pkg.exports['./glossary'], './src/glossary.json');

  assert.deepEqual(read('../src/cheatsheet.json'), suite.cheatsheet);
  assert.deepEqual(read('../src/flashcards.json'), suite.flashcards);
  assert.deepEqual(read('../src/glossary.json'), suite.glossary);
  assert.equal(suite.stats.toolkitTools, 8);
});

const runCli = (...args) =>
  execFileSync(process.execPath, ['scripts/cli.mjs', ...args], {
    cwd: rootDir,
    encoding: 'utf8',
  });

test('course CLI stats, search, and audit commands exit 0 with valid output', () => {
  const stats = JSON.parse(runCli('stats', '--json'));
  assert.equal(stats.courseId, 'algorithms');
  assert.equal(stats.toolkitTools, 8);
  assert.equal(stats.flashcards, suite.flashcards.length);
  assert.equal(stats.glossaryTerms, suite.glossary.length);

  const hits = JSON.parse(runCli('search', 'binary', '--json'));
  assert.ok(Array.isArray(hits) && hits.length >= 3);
  assert.ok(hits.some((hit) => hit.id.includes('binary-search')));

  const auditOut = runCli('audit');
  assert.match(auditOut, /Audit passed for Algorithms/);
});

test('course CLI search and study exports accept the advertised JSON aliases', () => {
  assert.deepEqual(
    JSON.parse(runCli('search', 'binary', '--format', 'json')),
    JSON.parse(runCli('search', 'binary', '--json')),
  );
  assert.deepEqual(
    JSON.parse(runCli('stats', '--format', 'json')),
    JSON.parse(runCli('stats', '--json')),
  );
  assert.equal(JSON.parse(runCli('quiz', '--count', '2', '--format', 'json')).length, 2);

  for (const command of ['flashcards', 'cheatsheet', 'glossary']) {
    assert.deepEqual(JSON.parse(runCli(command, '--json')), suite[command]);
  }
});
