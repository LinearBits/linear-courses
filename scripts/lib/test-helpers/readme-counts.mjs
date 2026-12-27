import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

// The README's numbers are claims about the data (gap analysis E17). Every
// templated phrase below is rendered from the pack's source files and the CLI's
// own stats, and the README must contain it verbatim, so a content change that
// moves a count fails here until the README says the same thing.
// To refresh after a content change: node test/readme-counts.test.mjs --write

const CLAIMS = {
  algorithms: [
    '![{topics} topics](https://img.shields.io/badge/topics-{topics}-0ea5e9)',
    '![{lessons} lessons](https://img.shields.io/badge/lessons-{lessons}-f59e0b)',
    '![{problems} practice problems](https://img.shields.io/badge/practice%20problems-{problems}-7c3aed)',
    '![{checkpoints} checkpoints](https://img.shields.io/badge/checkpoints-{checkpoints}-16a34a)',
    '![{quests} pattern quests](https://img.shields.io/badge/pattern%20quests-{quests}-db2777)',
    '| **{lessons} lessons** |',
    'across {topics} topics and {sections} sections',
    'with {runnableLabs} runnable labs',
    '({quizQuestions} questions in all)',
    '({frames} frames)',
    '({doodleSteps} steps)',
    '({games} different games)',
    '| **{problems} practice problems** |',
    '| **{checkpoints} graded checkpoints** | {checkpointQuestions} questions',
    '| **{quests} Pattern Quests** | {questQuestions} recognition questions',
    '{flashcards} spaced-repetition flashcards, {glossaryTerms} glossary terms, {examQuestions} mock-exam items',
    'Drill **{flashcards} active-recall cards**',
    'from **{examQuestions} checkpoint, quest, and lesson questions**',
    'Live-filter **{glossaryTerms} indexed algorithm terms**',
    'Diagnose **{bugDrills} real off-by-one and invariant bugs**',
    'Trace **{programs} runnable Go programs**',
    'Export all {flashcards} flashcards',
    'Compiled {flashcards}-card active-recall flashcard deck',
    'Compiled {glossaryTerms}-term searchable',
  ],
  'data-structures': [
    '![{topics} topics](https://img.shields.io/badge/topics-{topics}-0ea5e9)',
    '![{lessons} lessons](https://img.shields.io/badge/lessons-{lessons}-f59e0b)',
    '![{problems} practice problems](https://img.shields.io/badge/practice%20problems-{problems}-7c3aed)',
    '![{checkpoints} checkpoints](https://img.shields.io/badge/checkpoints-{checkpoints}-16a34a)',
    '![{quests} pattern quests](https://img.shields.io/badge/pattern%20quests-{quests}-db2777)',
    '| **{lessons} lessons** |',
    'across {topics} topics and {sections} sections',
    'with {runnableLabs} runnable labs',
    '({quizQuestions} questions in all)',
    '({frames} frames)',
    '({doodleSteps} steps)',
    '({games} different games)',
    '| **{problems} practice problems** |',
    '| **{checkpoints} graded checkpoints** | {checkpointQuestions} questions',
    '| **{quests} Pattern Quests** | {questQuestions} recognition questions',
    '{flashcards} active-recall cards',
    'exams from {examQuestions} graded items',
    'glossary of {glossaryTerms} core Data Structures',
    '{bugDrills} interactive pitfall drills',
    'Hand-trace {programs} runnable Go and SQL programs',
    'Compiled {flashcards}-card active-recall flashcard deck',
  ],
  design: [
    '![{lessons} lessons](https://img.shields.io/badge/lessons-{lessons}-f59e0b)',
    '![{checkpoints} checkpoints, {checkpointQuestions} questions]',
    '| **{lessons} lessons** |',
    'with {runnableLabs} runnable Go labs',
    '({quizQuestions} questions in all, {frames} animation frames, {doodleSteps} doodle steps)',
    '| **{checkpoints} graded checkpoints** | {checkpointQuestions} questions',
    '{flashcards} active-recall flashcards',
    '{examQuestions}-item timed mock exam, {glossaryTerms}-term A–Z glossary, {bugDrills}-case bug clinic',
    '{flashcards} active-recall cards',
    'drawn from the {examQuestions}-question bank',
    'across {glossaryTerms} core OOD invariants',
    'Diagnose {bugDrills} classic',
  ],
};

const render = (template, stats) => template.replace(/\{(\w+)\}/g, (_, key) => String(stats[key]));

export function registerReadmeCountsTests(courseTestUrl) {
  const root = fileURLToPath(new URL('..', courseTestUrl));
  const read = (file) => JSON.parse(readFileSync(new URL(`../${file}`, courseTestUrl), 'utf8'));
  const readmeUrl = new URL('../README.md', courseTestUrl);
  const pack = read('package.json').name.replace('@linearbits/course-', '');

  function readmeStats() {
    const lessons = read('src/lessons.json').entries;
    const navigation = read('src/navigation.json');
    const notebooks = Object.values(read('src/notebooks.json'));
    const study = Object.values(read('src/practice/lesson-study.json'));
    const checkpoints = read('src/checkpoints.json').entries;
    const quests = read('src/quests.json').entries;
    const cli = JSON.parse(
      execFileSync(process.execPath, ['scripts/cli.mjs', 'stats', '--json'], { cwd: root, encoding: 'utf8' }),
    );
    return {
      lessons: lessons.length,
      topics: navigation.courses.length,
      sections: navigation.courses.reduce((sum, { topics }) => sum + topics.length, 0),
      runnableLabs: lessons.reduce((sum, { blocks }) => sum + blocks.filter((b) => b.kind === 'code' && b.run).length, 0),
      quizQuestions: notebooks.reduce((sum, { quiz }) => sum + quiz.questions.length, 0),
      frames: study.reduce((sum, { animation }) => sum + animation.scene.frames.length, 0),
      doodleSteps: study.reduce((sum, { doodles }) => sum + doodles.steps.length, 0),
      games: new Set(Object.values(read('src/practice/lesson-games.json'))).size,
      checkpoints: checkpoints.length,
      checkpointQuestions: checkpoints.reduce((sum, { questions }) => sum + questions.length, 0),
      quests: quests.length,
      questQuestions: quests.reduce((sum, { questions }) => sum + questions.length, 0),
      problems: cli.problems,
      flashcards: cli.flashcards,
      glossaryTerms: cli.glossaryTerms,
      examQuestions: cli.examQuestions,
      bugDrills: cli.bugDrills,
      programs: cli.labs,
    };
  }

  test('README counts match the pack data', () => {
    const claims = CLAIMS[pack];
    assert.ok(claims, `no README claims registered for ${pack}`);
    const readme = readFileSync(readmeUrl, 'utf8');
    const stats = readmeStats();
    const missing = claims.map((t) => render(t, stats)).filter((phrase) => !readme.includes(phrase));
    assert.deepEqual(missing, [], 'README.md is out of date; run: node test/readme-counts.test.mjs --write');
  });

  if (
    process.argv.includes('--write') &&
    process.argv[1] &&
    resolve(process.argv[1]) === fileURLToPath(courseTestUrl)
  ) {
    const stats = readmeStats();
    let readme = readFileSync(readmeUrl, 'utf8');
    for (const template of CLAIMS[pack]) {
      const escaped = template.replace(/[.*+?^$()|[\]\\]/g, '\\$&');
      const pattern = new RegExp(escaped.replace(/\\?\{(\w+)\\?\}/g, '[0-9][0-9,]*'), 'g');
      readme = readme.replace(pattern, render(template, stats));
    }
    writeFileSync(readmeUrl, readme);
  }

  return readmeStats;
}
