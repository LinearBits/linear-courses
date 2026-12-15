import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { validateCourseToolkit } from '@linearbits/sdk/course-toolkit';
import {
  compileTrackStudySuite,
  courseTrackPages,
} from '@linearbits/sdk/course-track-review';
import { loadTrackReview } from '../scripts/course-pages.mjs';
import cheatsheet from '../src/cheatsheet.json' with { type: 'json' };
import flashcards from '../src/flashcards.json' with { type: 'json' };
import glossary from '../src/glossary.json' with { type: 'json' };
import lessons from '../src/lessons.json' with { type: 'json' };
import toolkit from '../src/toolkit.json' with { type: 'json' };
import pkg from '../package.json' with { type: 'json' };
import lockfile from '../../../package-lock.json' with { type: 'json' };

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const cliPath = fileURLToPath(new URL('../scripts/cli.mjs', import.meta.url));
const input = loadTrackReview();
const studyData = compileTrackStudySuite(input);
const pages = courseTrackPages(input);

test('package metadata agrees with the lockfile and exposes study assets', () => {
  assert.equal(pkg.version, '1.5.2');
  assert.equal(lockfile.packages['courses/design']?.version, '1.5.2');
  assert.equal(pkg.exports['./toolkit'], './src/toolkit.json');
  assert.equal(pkg.exports['./cheatsheet'], './src/cheatsheet.json');
  assert.equal(pkg.exports['./flashcards'], './src/flashcards.json');
  assert.equal(pkg.exports['./glossary'], './src/glossary.json');
});

test('src/toolkit.json passes validateCourseToolkit and satisfies all 8 System Design tool specs', () => {
  const validation = validateCourseToolkit(toolkit);
  assert.deepEqual(validation, { ok: true, errors: [] });
  assert.equal(toolkit.courseId, 'design');

  // 1. Decision tree (12+ nodes, valid links to real course items)
  const nodes = Object.entries(toolkit.decisionTree.nodes);
  assert.ok(nodes.length >= 12, `expected >= 12 decision tree nodes, got ${nodes.length}`);
  for (const [nodeId, node] of nodes) {
    for (const opt of node.options) {
      for (const id of opt.result?.itemIds ?? []) {
        assert.ok(pages.has(`items/${id}.html`), `decisionTree.${nodeId} missing item page: ${id}`);
      }
    }
  }

  // 2. Two calculators: system-capacity and sla-availability with exact input specs
  assert.equal(toolkit.calculators.length, 2);
  const [capCalc, slaCalc] = toolkit.calculators;
  assert.equal(capCalc.preset, 'system-capacity');
  const capInputs = Object.fromEntries(capCalc.inputs.map((inp) => [inp.id, inp]));
  assert.equal(capInputs.dauMillions.min, 1);
  assert.equal(capInputs.dauMillions.max, 100);
  assert.equal(capInputs.dauMillions.defaultValue, 10);
  assert.equal(capInputs.readsPerDay.min, 5);
  assert.equal(capInputs.readsPerDay.max, 100);
  assert.equal(capInputs.readsPerDay.defaultValue, 25);
  assert.equal(capInputs.writesPerDay.min, 1);
  assert.equal(capInputs.writesPerDay.max, 30);
  assert.equal(capInputs.writesPerDay.defaultValue, 4);
  assert.equal(capInputs.payloadKb.min, 1);
  assert.equal(capInputs.payloadKb.max, 64);
  assert.equal(capInputs.payloadKb.defaultValue, 4);

  assert.equal(slaCalc.preset, 'sla-availability');
  const slaInputs = Object.fromEntries(slaCalc.inputs.map((inp) => [inp.id, inp]));
  assert.equal(slaInputs.syncHops.min, 1);
  assert.equal(slaInputs.syncHops.max, 10);
  assert.equal(slaInputs.syncHops.defaultValue, 4);
  assert.equal(slaInputs.serviceNines.defaultValue, '99.9');
  assert.deepEqual(
    slaInputs.serviceNines.options.map((o) => o.value),
    ['99', '99.9', '99.95', '99.99'],
  );
  assert.equal(slaInputs.redundancy.defaultValue, 'none');
  assert.deepEqual(
    slaInputs.redundancy.options.map((o) => o.value),
    ['none', 'active-active'],
  );

  // 3. Comparison matrix (12+ rows across Latency, Consistency, Throughput, Failure Mode)
  const matrix = toolkit.comparisonMatrices[0];
  assert.deepEqual(matrix.columns, ['Latency', 'Consistency', 'Throughput', 'Failure Mode']);
  assert.ok(matrix.rows.length >= 12);
  for (const row of matrix.rows) {
    assert.equal(row.values.length, matrix.columns.length, row.name);
    assert.ok(row.takeaway.trim().length > 0, row.name);
    if (row.itemId) assert.ok(pages.has(`items/${row.itemId}.html`), row.itemId);
  }

  // 4. Idiom translator (8+ pairs, Fragile / Unbounded Design -> Resilient Production Design)
  const translator = toolkit.idiomTranslators[0];
  assert.equal(translator.beforeLabel, 'Fragile / Unbounded Design');
  assert.equal(translator.afterLabel, 'Resilient Production Design');
  assert.ok(translator.pairs.length >= 8);
  for (const pair of translator.pairs) {
    assert.ok(pair.beforeCode.trim().length > 0 && pair.afterCode.trim().length > 0, pair.id);
    if (pair.itemId) assert.ok(pages.has(`items/${pair.itemId}.html`), pair.itemId);
  }

  // 5. Memory / state-machine inspector (4 scenarios, >= 3 steps each)
  const scenarios = toolkit.memoryInspectors[0].scenarios;
  assert.equal(scenarios.length, 4);
  for (const scenario of scenarios) {
    assert.ok(scenario.steps.length >= 3, scenario.id);
    for (const step of scenario.steps) {
      assert.ok(step.stack.length > 0 && step.heap.length > 0, `${scenario.id}: ${step.label}`);
    }
  }

  // 6. Refactor clinic (8 bottleneck & SPOF triage drills)
  const drills = toolkit.refactorClinics[0].drills;
  assert.ok(drills.length >= 8);
  for (const drill of drills) {
    const right = drill.choices.filter((c) => c.correct);
    assert.equal(right.length, 1, drill.id);
    assert.ok(right[0].fixedCode?.trim().length > 0, drill.id);
    assert.ok(drill.choices.every((c) => c.feedback.trim().length > 0), drill.id);
  }

  // 7. Reference decks (12+ System Design & Latency Numbers cards)
  const allRefCards = toolkit.referenceDecks.flatMap((d) => d.cards);
  assert.ok(allRefCards.length >= 12);
  for (const card of allRefCards) {
    assert.ok(card.rules.length >= 2, card.id);
    if (card.itemId) assert.ok(pages.has(`items/${card.itemId}.html`), card.itemId);
  }

  // 8. Real-world production scenarios (6+ case studies)
  assert.ok(toolkit.realWorldScenarios.length >= 6);
  for (const sc of toolkit.realWorldScenarios) {
    assert.ok(sc.metrics.length >= 2, sc.id);
    for (const id of sc.itemIds ?? []) {
      assert.ok(pages.has(`items/${id}.html`), `${sc.id} missing item page: ${id}`);
    }
  }
});

test('standalone review builds all study suite companion pages and preserves custom practice rendering', () => {
  const expectedPages = [
    'index.html',
    'roadmap.html',
    'flashcards.html',
    'exam.html',
    'cheatsheet.html',
    'glossary.html',
    'bugs.html',
    'workbench.html',
    'assets/course-data.js',
    'assets/course.js',
    'assets/course.css',
  ];
  for (const page of expectedPages) {
    assert.ok(pages.has(page), `missing generated page/asset: ${page}`);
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
    assert.ok(workbenchHtml.includes(`data-wb-tab="${tab}"`), `missing workbench tab: ${tab}`);
  }

  assert.ok(pages.get('roadmap.html').includes('data-pace-planner'));
  assert.ok(pages.get('flashcards.html').includes('data-flashcard-app'));
  assert.ok(pages.get('exam.html').includes('data-exam-app'));
  assert.ok(pages.get('cheatsheet.html').includes('data-download-md='));
  assert.ok(pages.get('glossary.html').includes('data-glossary-filter'));
  assert.ok(pages.get('bugs.html').includes('data-bug-card'));

  // Verify item study controls coexist cleanly with custom designPracticeRenderer panels
  const lruHtml = pages.get('items/lru-cache-core.html');
  assert.ok(lruHtml.includes('data-item-controls="lru-cache-core"'));
  assert.ok(lruHtml.includes('<h2>Mermaid blueprints</h2>'));
  assert.ok(lruHtml.includes('<h2>Design jigsaw</h2>'));
});

test('compiled JSON study exports stay in sync with course sources', () => {
  const readRaw = (rel) => readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8');
  assert.equal(readRaw('src/cheatsheet.json'), `${JSON.stringify(studyData.cheatsheet, null, 2)}\n`);
  assert.equal(readRaw('src/flashcards.json'), `${JSON.stringify(studyData.flashcards, null, 2)}\n`);
  assert.equal(readRaw('src/glossary.json'), `${JSON.stringify(studyData.glossary, null, 2)}\n`);

  assert.ok(flashcards.length >= 70);
  const categories = new Set(flashcards.map((c) => c.category));
  for (const cat of [
    'Definition',
    'Code Anatomy',
    'Mistake & Fix',
    'Pattern Recall',
    'Domain Reference',
  ]) {
    assert.ok(categories.has(cat), `missing flashcard category: ${cat}`);
  }
  assert.ok(glossary.length >= 22);
  assert.equal(cheatsheet.courseId, 'design');
  assert.equal(cheatsheet.referenceDecks.length, toolkit.referenceDecks.length);
});

const run = (...args) =>
  execFileSync(process.execPath, [cliPath, ...args], {
    cwd: rootDir,
    encoding: 'utf8',
  });

test('scripts/cli.mjs executes stats, search, flashcards, anki, cheatsheet, glossary, quiz, and audit', () => {
  const stats = JSON.parse(run('stats', '--json'));
  assert.equal(stats.courseId, 'design');
  assert.equal(stats.lessons, lessons.entries.length);
  assert.equal(stats.problems, 30);
  assert.equal(stats.flashcards, flashcards.length);
  assert.equal(stats.glossaryTerms, glossary.length);
  assert.ok(stats.toolkitTools >= 8);

  const searchHits = JSON.parse(run('search', 'lru', '--json'));
  assert.ok(searchHits.length >= 2);
  assert.ok(searchHits.some((hit) => hit.id === 'lru-cache-core'));

  const cliCards = JSON.parse(run('flashcards', '--format', 'json'));
  assert.equal(cliCards.length, flashcards.length);

  const anki = run('anki');
  assert.match(anki, /^#separator:tab\n#html:true\n#deck:Design\n/);

  const cheatMd = run('cheatsheet');
  assert.ok(cheatMd.includes('# Design — Master Cheat Sheet'));
  assert.ok(cheatMd.includes('Latency Numbers Every Designer Should Know'));

  const glossaryMd = run('glossary');
  assert.ok(glossaryMd.includes(`# Design — A–Z Glossary (${glossary.length} terms)`));

  const quiz = JSON.parse(run('quiz', '--count', '5', '--json'));
  assert.equal(quiz.length, 5);
  for (const q of quiz) {
    assert.equal(q.choices.filter((c) => c.correct).length, 1);
  }

  const auditOut = run('audit');
  assert.match(auditOut, /✓ Audit passed for Design/);
});

test('scripts/cli.mjs accepts the advertised JSON aliases', () => {
  assert.deepEqual(
    JSON.parse(run('search', 'consistent', '--format', 'json')),
    JSON.parse(run('search', 'consistent', '--json')),
  );
  assert.deepEqual(JSON.parse(run('stats', '--format', 'json')), JSON.parse(run('stats', '--json')));
  assert.equal(JSON.parse(run('quiz', '--count', '2', '--format', 'json')).length, 2);

  for (const command of ['flashcards', 'cheatsheet', 'glossary']) {
    assert.deepEqual(JSON.parse(run(command, '--json')), studyData[command]);
  }
  assert.equal(run('flashcards', '--json', '--format', 'tsv'), run('anki'));
});
