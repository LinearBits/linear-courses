import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { validateCourseToolkit } from '@linearbits/plugin-sdk/course-toolkit';
import {
  compileTrackStudySuite,
  courseTrackPages,
} from '@linearbits/plugin-sdk/course-track-review';
import { loadTrackReview } from '../scripts/course-pages.mjs';

const rootUrl = new URL('..', import.meta.url);
const rootDir = fileURLToPath(rootUrl);
const readJson = (relPath) => JSON.parse(readFileSync(new URL(relPath, rootUrl), 'utf8'));

const pkg = readJson('package.json');
const lessons = readJson('src/lessons.json').entries;
const lessonIds = new Set(lessons.map(({ id }) => id));
const input = loadTrackReview();
const studyData = compileTrackStudySuite(input);
const pages = courseTrackPages(input);

function runCli(args) {
  return execFileSync(process.execPath, ['scripts/cli.mjs', ...args], {
    cwd: rootDir,
    encoding: 'utf8',
  });
}

test('toolkit passes SDK validation and meets all Data Structures & SQL depth invariants', () => {
  const { toolkit } = input;
  const validation = validateCourseToolkit(toolkit);
  assert.deepEqual(validation, { ok: true, errors: [] });
  assert.equal(toolkit.schema, 1);
  assert.equal(toolkit.courseId, 'data-structures');

  // 1. Decision Tree (12+ nodes, all reachable from root, linking to real lessons)
  const { decisionTree } = toolkit;
  const nodeIds = Object.keys(decisionTree.nodes);
  assert.ok(nodeIds.length >= 12, `expected >= 12 decision nodes, got ${nodeIds.length}`);
  const visited = new Set();
  const queue = [decisionTree.rootId];
  let resultCount = 0;
  while (queue.length > 0) {
    const curr = queue.shift();
    if (visited.has(curr)) continue;
    visited.add(curr);
    const node = decisionTree.nodes[curr];
    assert.ok(node, `missing decision node ${curr}`);
    for (const opt of node.options) {
      if (opt.nextId) queue.push(opt.nextId);
      if (opt.result) {
        resultCount += 1;
        assert.ok(opt.result.itemIds?.length > 0, `result "${opt.result.title}" needs lesson links`);
        for (const itemId of opt.result.itemIds) {
          assert.ok(lessonIds.has(itemId), `unknown lesson ID "${itemId}" in decisionTree`);
          assert.ok(pages.has(`items/${itemId}.html`), `missing page items/${itemId}.html`);
        }
      }
    }
  }
  assert.deepEqual([...visited].sort(), [...nodeIds].sort(), 'all decision nodes must be reachable');
  assert.ok(resultCount >= 12, `expected >= 12 terminal recommendations, got ${resultCount}`);

  // 2. Calculator (ds-operations preset with exact parameter contract)
  const calc = toolkit.calculators.find((c) => c.id === 'ds-layout-probe-calc');
  assert.ok(calc, 'missing calculator ds-layout-probe-calc');
  assert.equal(calc.preset, 'ds-operations');
  const calcInputs = new Map(calc.inputs.map((inp) => [inp.id, inp]));
  assert.deepEqual(
    {
      kind: calcInputs.get('elements')?.kind,
      min: calcInputs.get('elements')?.min,
      max: calcInputs.get('elements')?.max,
      step: calcInputs.get('elements')?.step,
      defaultValue: calcInputs.get('elements')?.defaultValue,
    },
    { kind: 'range', min: 64, max: 16384, step: 64, defaultValue: 1024 },
  );
  assert.deepEqual(
    {
      kind: calcInputs.get('loadFactor')?.kind,
      min: calcInputs.get('loadFactor')?.min,
      max: calcInputs.get('loadFactor')?.max,
      step: calcInputs.get('loadFactor')?.step,
      defaultValue: calcInputs.get('loadFactor')?.defaultValue,
      unit: calcInputs.get('loadFactor')?.unit,
    },
    { kind: 'range', min: 30, max: 95, step: 5, defaultValue: 75, unit: '%' },
  );
  assert.deepEqual(
    {
      kind: calcInputs.get('heapNode')?.kind,
      min: calcInputs.get('heapNode')?.min,
      max: calcInputs.get('heapNode')?.max,
      defaultValue: calcInputs.get('heapNode')?.defaultValue,
    },
    { kind: 'number', min: 0, max: 50, defaultValue: 3 },
  );
  assert.ok(calc.notes?.some((n) => n.toLowerCase().includes('linear probing')));
  assert.ok(calc.notes?.some((n) => n.includes('2i + 1') || n.includes('2i+1')));

  // 3. Comparison Matrix (14+ rows, aligned columns, valid lesson links)
  const [matrix] = toolkit.comparisonMatrices;
  assert.ok(matrix.rows.length >= 14, `expected >= 14 matrix rows, got ${matrix.rows.length}`);
  assert.deepEqual(matrix.columns, ['Access', 'Insert / Delete', 'Search', 'Memory Locality']);
  for (const row of matrix.rows) {
    assert.equal(row.values.length, matrix.columns.length, row.name);
    assert.ok(row.takeaway.trim().length > 0, row.name);
    if (row.itemId) assert.ok(lessonIds.has(row.itemId), `${row.name} -> ${row.itemId}`);
  }

  // 4. Idiom Translator (8+ pairs with exact labels)
  const [translator] = toolkit.idiomTranslators;
  assert.equal(translator.beforeLabel, 'Naive / Fragile Representation');
  assert.equal(translator.afterLabel, 'Cache & Invariant Optimal');
  assert.ok(translator.pairs.length >= 8, `expected >= 8 idiom pairs, got ${translator.pairs.length}`);
  for (const pair of translator.pairs) {
    assert.ok(pair.beforeCode.trim() && pair.afterCode.trim() && pair.whyItMatters.trim(), pair.id);
    if (pair.itemId) assert.ok(lessonIds.has(pair.itemId), `${pair.id} -> ${pair.itemId}`);
  }

  // 5. Memory Inspector (4 multi-step scenarios with >= 3 steps & stack/heap state)
  const [inspector] = toolkit.memoryInspectors;
  assert.equal(inspector.scenarios.length, 4);
  for (const scenario of inspector.scenarios) {
    assert.ok(scenario.steps.length >= 3, `${scenario.id} needs >= 3 steps`);
    for (const step of scenario.steps) {
      assert.ok(step.stack.length >= 1 && step.heap.length >= 1, `${scenario.id}: ${step.label}`);
    }
  }

  // 6. Refactoring Clinic (8 interactive debugging drills)
  const [clinic] = toolkit.refactorClinics;
  assert.ok(clinic.drills.length >= 8, `expected >= 8 refactor drills, got ${clinic.drills.length}`);
  for (const drill of clinic.drills) {
    const winners = drill.choices.filter((c) => c.correct);
    assert.equal(winners.length, 1, drill.id);
    assert.ok(winners[0].fixedCode?.trim().length > 0, `${drill.id} needs fixedCode`);
    assert.ok(drill.choices.every((c) => c.feedback.trim().length > 0), drill.id);
  }

  // 7. Reference Deck (12+ cards) & 8. Production Case Studies (6+ scenarios)
  const [deck] = toolkit.referenceDecks;
  assert.ok(deck.cards.length >= 12, `expected >= 12 reference cards, got ${deck.cards.length}`);
  for (const card of deck.cards) {
    assert.ok(card.rules.length >= 2 && card.signature && card.complexity && card.gotcha, card.id);
    if (card.itemId) assert.ok(lessonIds.has(card.itemId), `${card.id} -> ${card.itemId}`);
  }

  assert.ok(
    toolkit.realWorldScenarios.length >= 6,
    `expected >= 6 real-world scenarios, got ${toolkit.realWorldScenarios.length}`,
  );
  for (const sc of toolkit.realWorldScenarios) {
    assert.ok(sc.metrics.length >= 2, sc.id);
    for (const itemId of sc.itemIds ?? []) {
      assert.ok(lessonIds.has(itemId), `${sc.id} -> ${itemId}`);
    }
  }
});

test('generates all 8 interactive study suite pages and embeds workbench & study controls', () => {
  const expectedStudyPages = [
    ['roadmap.html', 'data-pace-planner'],
    ['flashcards.html', 'data-flashcard-app'],
    ['exam.html', 'data-exam-app'],
    ['cheatsheet.html', 'data-print-page'],
    ['glossary.html', 'data-glossary-filter'],
    ['bugs.html', 'data-bug-card'],
    ['labs.html', 'data-lab-workbench'],
    ['workbench.html', 'data-workbench-mount'],
  ];

  for (const [pagePath, marker] of expectedStudyPages) {
    const html = pages.get(pagePath);
    assert.ok(html, `missing study page ${pagePath}`);
    assert.ok(html.includes(marker), `${pagePath} missing marker ${marker}`);
    assert.ok(html.includes('data-open-palette'), `${pagePath} missing command palette button`);
    assert.ok(html.includes('data-cycle-theme'), `${pagePath} missing theme toggle`);
  }

  const workbenchHtml = pages.get('workbench.html');
  for (const tab of [
    'decision',
    'calculators',
    'matrices',
    'idioms',
    'memory',
    'clinic',
    'reference',
    'scenarios',
  ]) {
    assert.ok(workbenchHtml.includes(`data-wb-tab="${tab}"`), `workbench missing tab ${tab}`);
  }

  const dataAsset = String(pages.get('assets/course-data.js') ?? '');
  assert.ok(dataAsset.startsWith('window.__LINEAR_COURSE_DATA__ = '));
  assert.ok(dataAsset.includes('"ds-layout-probe-calc"'));

  const sampleLessonPage = pages.get('items/arrays-two-pointer-sorted.html');
  assert.ok(sampleLessonPage?.includes('data-toggle-done="arrays-two-pointer-sorted"'));
  assert.ok(sampleLessonPage?.includes('data-toggle-bookmark="arrays-two-pointer-sorted"'));
  assert.ok(sampleLessonPage?.includes('data-toggle-notes="arrays-two-pointer-sorted"'));
});

test('package.json exports match compiled study artifacts at version 1.4.1', () => {
  assert.equal(pkg.version, '1.4.1');
  assert.equal(pkg.exports['./toolkit'], './src/toolkit.json');
  assert.equal(pkg.exports['./cheatsheet'], './src/cheatsheet.json');
  assert.equal(pkg.exports['./flashcards'], './src/flashcards.json');
  assert.equal(pkg.exports['./glossary'], './src/glossary.json');

  const exportedCheatsheet = readJson('src/cheatsheet.json');
  const exportedFlashcards = readJson('src/flashcards.json');
  const exportedGlossary = readJson('src/glossary.json');

  assert.deepEqual(exportedCheatsheet, studyData.cheatsheet);
  assert.deepEqual(exportedFlashcards, studyData.flashcards);
  assert.deepEqual(exportedGlossary, studyData.glossary);

  assert.equal(exportedCheatsheet.sections.length, 10);
  assert.equal(exportedCheatsheet.referenceDecks.length, 1);
  assert.ok(exportedFlashcards.length >= 270);
  assert.ok(exportedGlossary.length >= 40);
});

test('course CLI supports stats, search, flashcards, anki, cheatsheet, glossary, quiz, and audit', () => {
  const statsJson = JSON.parse(runCli(['stats', '--json']));
  assert.equal(statsJson.courseId, 'data-structures');
  assert.equal(statsJson.topics, 10);
  assert.equal(statsJson.lessons, 30);
  assert.equal(statsJson.toolkitTools, 8);
  assert.equal(statsJson.flashcards, studyData.stats.flashcards);

  const hits = JSON.parse(runCli(['search', 'trie', '--json']));
  assert.ok(Array.isArray(hits) && hits.length >= 3);
  assert.ok(hits.some((h) => h.id === 'tries' || h.id.includes('trie')));

  const fcJson = JSON.parse(runCli(['flashcards', '--format', 'json']));
  assert.equal(fcJson.length, studyData.flashcards.length);

  const ankiTsv = runCli(['anki']);
  assert.ok(ankiTsv.startsWith('#separator:tab\n#html:true\n#deck:Data Structures\n'));

  const cheatMd = runCli(['cheatsheet']);
  assert.ok(cheatMd.includes('# Data Structures — Master Cheat Sheet'));
  assert.ok(cheatMd.includes('Data Structures & SQL Invariant Reference Deck'));

  const glossaryMd = runCli(['glossary']);
  assert.ok(glossaryMd.includes('# Data Structures — A–Z Glossary'));

  const quizOut = runCli(['quiz', '--count', '4', '--topic', 'heaps']);
  assert.ok(quizOut.includes('Practice Quiz (4 questions)'));
  assert.ok(quizOut.includes('--- Answer Key ---'));

  const auditOut = runCli(['audit']);
  assert.ok(auditOut.includes('✓ Audit passed for Data Structures'));
});

test('course CLI accepts the advertised JSON aliases', () => {
  assert.deepEqual(
    JSON.parse(runCli(['search', 'trie', '--format', 'json'])),
    JSON.parse(runCli(['search', 'trie', '--json'])),
  );
  assert.deepEqual(
    JSON.parse(runCli(['stats', '--format', 'json'])),
    JSON.parse(runCli(['stats', '--json'])),
  );
  const questions = JSON.parse(runCli(['quiz', '--count', '2', '--topic', 'heaps', '--format', 'json']));
  assert.equal(questions.length, 2);
  assert.ok(questions.every(({ topicId }) => topicId === 'heaps'));

  for (const command of ['flashcards', 'cheatsheet', 'glossary']) {
    assert.deepEqual(JSON.parse(runCli([command, '--json'])), studyData[command]);
  }
  assert.equal(runCli(['flashcards', '--json', '--format', 'tsv']), runCli(['anki']));
});
