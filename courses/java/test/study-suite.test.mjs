import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { buildCoursePackNavigation } from '@linearbits/sdk/course-authoring';
import { validateCourseToolkit } from '@linearbits/sdk/course-toolkit';
import pack from '../dist/index.js';
import curriculum from '../dist/curriculum.js';
import { courseSource } from '../dist/courseSource.js';
import { presentation } from '../dist/presentation.js';
import { practice } from '../dist/practice.js';
import { practiceReferences } from '../dist/practiceReferences.js';
import { toolkit } from '../dist/toolkit.js';
import cheatsheet from '../dist/course-cheatsheet.json' with { type: 'json' };
import flashcards from '../dist/course-flashcards.json' with { type: 'json' };
import glossary from '../dist/course-glossary.json' with { type: 'json' };

const root = fileURLToPath(new URL('..', import.meta.url));
const [course] = curriculum.courses;

function javaTool(tool) {
  const home = process.env.JAVA_HOME;
  const candidates = [
    ...(home ? [join(home, 'bin', tool)] : []),
    `/opt/homebrew/opt/openjdk/bin/${tool}`,
    `/usr/local/opt/openjdk/bin/${tool}`,
  ];
  return candidates.find((candidate) => existsSync(candidate)) ?? tool;
}

test('validates the bespoke Java & JVM workbench toolkit and item links', () => {
  const result = validateCourseToolkit(toolkit);
  assert.deepEqual(result, { ok: true, errors: [] });
  assert.equal(toolkit.courseId, 'java-micro-coding');
  assert.ok(Object.keys(toolkit.decisionTree.nodes).length >= 10);
  assert.ok(toolkit.calculators.some((c) => c.preset === 'java-memory-layout'));
  assert.ok(toolkit.comparisonMatrices[0].rows.length >= 12);
  assert.ok(toolkit.idiomTranslators[0].pairs.length >= 8);
  assert.ok(toolkit.memoryInspectors[0].scenarios.length >= 4);
  assert.ok(toolkit.refactorClinics[0].drills.length >= 8);
  assert.ok(toolkit.referenceDecks[0].cards.length >= 12);
  assert.ok(toolkit.realWorldScenarios.length >= 6);

  const validIds = new Set([
    ...course.topics.flatMap((t) => t.lessons.map((l) => l.id)),
    ...course.topics.flatMap((t) => t.problems.map((p) => p.id)),
    ...course.topics.flatMap((t) => t.checkpoints.map((c) => c.id)),
  ]);

  for (const node of Object.values(toolkit.decisionTree.nodes)) {
    for (const opt of node.options) {
      for (const id of opt.result?.itemIds ?? []) assert.ok(validIds.has(id), id);
    }
  }
  for (const matrix of toolkit.comparisonMatrices) {
    for (const row of matrix.rows) {
      if (row.itemId) assert.ok(validIds.has(row.itemId), row.itemId);
    }
  }
  for (const translator of toolkit.idiomTranslators) {
    for (const pair of translator.pairs) {
      if (pair.itemId) assert.ok(validIds.has(pair.itemId), pair.itemId);
    }
  }
  for (const deck of toolkit.referenceDecks) {
    for (const card of deck.cards) {
      if (card.itemId) assert.ok(validIds.has(card.itemId), card.itemId);
    }
  }
  for (const scenario of toolkit.realWorldScenarios) {
    for (const id of scenario.itemIds ?? []) assert.ok(validIds.has(id), id);
  }
});

test('Java Workbench fixes handle extreme signed shifts and missing frequency counts', async (t) => {
  const ringIdiom = toolkit.idiomTranslators[0].pairs.find(
    (pair) => pair.id === 'math-floormod-wrap',
  );
  const drills = toolkit.refactorClinics[0].drills;
  const fixedCode = (id) => drills.find((drill) => drill.id === id).choices.find(
    (choice) => choice.correct,
  ).fixedCode;
  const dir = mkdtempSync(join(tmpdir(), 'linear-java-workbench-'));
  try {
    writeFileSync(join(dir, 'Workbench.java'), `
import java.util.Map;

public class Workbench {
    static int wrap(int index, int step, int n) {
        ${ringIdiom.afterCode}
        return prev;
    }

    static int readRing(int cursor, int steps, int[] ring) {
        ${fixedCode('drill-negative-modulo')}
        return value;
    }

    static int match(Map<Character, Integer> need, Map<Character, Integer> window, char ch) {
        int matched = 0;
        ${fixedCode('drill-boxed-equality')}
        return matched;
    }

    public static void main(String[] args) {
        if (args[0].equals("ring")) {
            System.out.println(wrap(0, Integer.MIN_VALUE, 3));
            System.out.println(wrap(0, 1, 4));
            System.out.println(readRing(0, Integer.MIN_VALUE, new int[]{10, 20, 30}));
        } else {
            System.out.println(match(Map.of('a', 128), Map.of(), 'a'));
            System.out.println(match(Map.of('a', 128), Map.of('a', 128), 'a'));
            System.out.println(match(Map.of('a', 128), Map.of('a', 127), 'a'));
        }
    }
}
`);
    const options = { cwd: dir, encoding: 'utf8', timeout: 60_000 };
    const compiled = spawnSync(javaTool('javac'), ['--release', '15', 'Workbench.java'], options);
    assert.ifError(compiled.error);
    assert.equal(compiled.status, 0, compiled.stderr);

    for (const [example, expected] of [['ring', ['2', '3', '30']], ['counts', ['0', '1', '0']]]) {
      await t.test(example, () => {
        const run = spawnSync(javaTool('java'), ['-cp', dir, 'Workbench', example], options);
        assert.ifError(run.error);
        assert.equal(run.status, 0, run.stderr);
        assert.deepEqual(run.stdout.trim().split(/\s+/), expected);
      });
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('every lesson lab and practice reference compiles cleanly under javac --release 15', () => {
  const lessons = course.topics.flatMap((topic) => topic.lessons);
  assert.equal(lessons.length, 48);
  assert.equal(practice.length, 43);

  const dir = mkdtempSync(join(tmpdir(), 'linear-java15-'));
  try {
    const sources = [];
    let unitIndex = 0;

    for (const lesson of lessons) {
      const lab = lesson.blocks.find((block) => block.kind === 'code' && block.run);
      assert.ok(lab, lesson.id);
      assert.match(lab.code, /\bpublic\s+class\s+Main\b/, lesson.id);
      assert.match(
        lab.code,
        /\bpublic\s+static\s+void\s+main\s*\(\s*String\s*\[\s*\]\s+args\s*\)/,
        lesson.id,
      );
      const pkg = `lab_${unitIndex++}`;
      const pkgDir = join(dir, pkg);
      mkdirSync(pkgDir, { recursive: true });
      const file = join(pkgDir, 'Main.java');
      writeFileSync(file, `package ${pkg};\n${lab.code}`);
      sources.push(file);
    }

    const addedProblemIds = new Set([
      'ext-java-window-distinct',
      'ext-java-shuttle-departures',
      'ext-java-dock-schedule',
      'ext-java-sensor-overlap',
      'ext-java-gauge-gap-fill',
      'ext-java-frost-spread',
      'ext-java-garage-tariff',
      'ext-java-price-rule-chain',
      'ext-java-archive-drawers',
      'ext-java-rail-yard',
      'ext-java-whiteboard-undo',
      'ext-java-carry-on-bins',
      'ext-java-build-critical-path',
      'ext-java-snowed-in-courier',
      'ext-java-greenhouse-modes',
      'ext-java-drone-zones',
      'ext-java-length-buckets',
      'ext-java-shard-sums',
      'ext-java-tag-tally',
    ]);

    for (const exercise of practice) {
      const { id } = exercise.meta;
      const ref = practiceReferences[id];
      assert.ok(ref, id);
      if (addedProblemIds.has(id)) {
        assert.ok(ref.cases.length >= 3, `${id} needs at least 3 extra test cases`);
      }
      for (const extra of ref.cases) {
        assert.notEqual(extra.stdin, exercise.sample.stdin, `${id} repeats sample.stdin`);
      }
      const pkg = `prac_${unitIndex++}`;
      const pkgDir = join(dir, pkg);
      mkdirSync(pkgDir, { recursive: true });
      const file = join(pkgDir, 'Main.java');
      writeFileSync(file, `package ${pkg};\n${ref.code}`);
      sources.push(file);
    }

    const compiled = spawnSync(
      javaTool('javac'),
      ['--release', '15', '-encoding', 'UTF-8', ...sources],
      { cwd: dir, encoding: 'utf8', timeout: 60_000 },
    );
    assert.ifError(compiled.error);
    assert.equal(compiled.status, 0, compiled.stderr);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('exports synthesized cheatsheet, flashcards, and glossary JSON artifacts', () => {
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  assert.equal(pkg.version, '2.3.2');
  for (const subpath of ['./toolkit', './cheatsheet', './flashcards', './glossary']) {
    assert.ok(pkg.exports[subpath], `Missing export ${subpath}`);
  }
  assert.equal(cheatsheet.courseId, 'java-micro-coding');
  assert.ok(cheatsheet.sections.length >= 12);
  assert.ok(cheatsheet.referenceDecks.length >= 1);
  assert.ok(Array.isArray(flashcards) && flashcards.length >= 140);
  assert.ok(Array.isArray(glossary) && glossary.length >= 50);
});

test('generates all interactive study-suite and Java workbench companion HTML pages', () => {
  const siteBuild = spawnSync(
    process.execPath,
    [join(root, 'scripts', 'course-pages.mjs'), 'site'],
    { cwd: root, encoding: 'utf8', timeout: 30_000 },
  );
  assert.equal(siteBuild.status, 0, siteBuild.stderr);

  const navigation = buildCoursePackNavigation(courseSource.course, presentation);
  assert.equal(navigation.chapters.length, 13);
  assert.equal(pack.problems.length, 43);

  for (const requiredPage of [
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
  ]) {
    assert.ok(existsSync(join(root, 'preview', requiredPage)), `Missing companion page ${requiredPage}`);
  }
  const workbenchHtml = readFileSync(join(root, 'preview', 'workbench.html'), 'utf8');
  assert.match(workbenchHtml, /Java &amp; JVM Collections Workbench/);
  const courseDataJs = readFileSync(join(root, 'preview', 'assets', 'course-data.js'), 'utf8');
  assert.match(courseDataJs, /"java-memory-layout"/);
});

const cliPath = join(root, 'scripts', 'cli.mjs');
const runCli = (args) =>
  spawnSync(process.execPath, [cliPath, ...args], {
    cwd: root,
    encoding: 'utf8',
    timeout: 30_000,
  });

test('course CLI executes stats, search, flashcards, cheatsheet, glossary, quiz, and audit', () => {
  const statsRes = runCli(['stats', '--json']);
  assert.equal(statsRes.status, 0, statsRes.stderr);
  const stats = JSON.parse(statsRes.stdout);
  assert.equal(stats.lessons, 48);
  assert.equal(stats.labs, 48);
  assert.equal(stats.problems, 43);
  assert.equal(stats.checkpoints, 14);
  assert.ok(stats.toolkitTools >= 8);

  const searchRes = runCli(['search', 'TreeMap', '--json']);
  assert.equal(searchRes.status, 0, searchRes.stderr);
  assert.ok(JSON.parse(searchRes.stdout).length >= 1);

  const ankiRes = runCli(['anki']);
  assert.equal(ankiRes.status, 0, ankiRes.stderr);
  assert.match(ankiRes.stdout, /^#separator:tab/m);

  const cheatRes = runCli(['cheatsheet']);
  assert.equal(cheatRes.status, 0, cheatRes.stderr);
  assert.match(cheatRes.stdout, /Master Cheat Sheet/);

  const glossRes = runCli(['glossary']);
  assert.equal(glossRes.status, 0, glossRes.stderr);
  assert.match(glossRes.stdout, /Glossary/);

  const quizRes = runCli(['quiz', '--count', '5', '--json']);
  assert.equal(quizRes.status, 0, quizRes.stderr);
  assert.equal(JSON.parse(quizRes.stdout).length, 5);

  const auditRes = runCli(['audit']);
  assert.equal(auditRes.status, 0, auditRes.stderr);
  assert.match(auditRes.stdout, /Audit passed/);
});

test('course CLI accepts the advertised JSON aliases', () => {
  const json = (args) => {
    const result = runCli(args);
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout);
  };
  assert.deepEqual(
    json(['search', 'TreeMap', '--format', 'json']),
    json(['search', 'TreeMap', '--json']),
  );
  assert.deepEqual(json(['stats', '--format', 'json']), json(['stats', '--json']));
  assert.equal(json(['quiz', '--count', '2', '--format', 'json']).length, 2);
  assert.deepEqual(json(['flashcards', '--json']), flashcards);
  assert.deepEqual(json(['cheatsheet', '--json']), cheatsheet);
  assert.deepEqual(json(['glossary', '--json']), glossary);

  const explicitTsv = runCli(['flashcards', '--json', '--format', 'tsv']);
  assert.equal(explicitTsv.status, 0, explicitTsv.stderr);
  assert.match(explicitTsv.stdout, /^#separator:tab/m);
});
