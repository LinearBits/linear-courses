import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (file) => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const lessons = read('../src/lessons.json').entries;
const notebooks = read('../src/notebooks.json');
const lessonGames = read('../src/practice/lesson-games.json');
const lessonStudy = read('../src/practice/lesson-study.json');
const review = read('../src/review.json');
const checkpoints = read('../src/checkpoints.json').entries;

const STUDY_SET = ['reference', 'definition', 'comic', 'quiz', 'game', 'animate', 'doodles'];
const TONES = new Set(['pink', 'blue', 'orange', 'green', 'purple']);
const MOODS = new Set(['happy', 'smug', 'worried']);
const text = (value) => typeof value === 'string' && value.trim().length > 0;

function studyAssets(id) {
  const notebook = notebooks[id] ?? {};
  const study = lessonStudy[id] ?? {};
  return [
    'reference',
    ...(notebook.definition ? ['definition'] : []),
    ...(notebook.comic ? ['comic'] : []),
    ...(notebook.quiz ? ['quiz'] : []),
    ...(lessonGames[id] ? ['game'] : []),
    ...(study.animation?.scene?.frames?.length >= 2 ? ['animate'] : []),
    ...(study.doodles?.steps?.length >= 5 ? ['doodles'] : []),
  ];
}

test('review lesson assets match the notebooks and lesson games, and every lesson has the full set', () => {
  const lessonIds = lessons.map(({ id }) => id).sort();
  assert.deepEqual(Object.keys(notebooks).sort(), lessonIds);
  assert.deepEqual(Object.keys(lessonGames).sort(), lessonIds);
  assert.deepEqual(Object.keys(lessonStudy).sort(), lessonIds);
  assert.deepEqual(review.lessons.map(({ id }) => id).sort(), lessonIds);
  for (const { id, assets } of review.lessons) {
    assert.deepEqual(assets, studyAssets(id), id);
    assert.deepEqual(assets, STUDY_SET, id);
  }
});

test('every notebook is a complete, well-formed study set', () => {
  for (const [id, { definition, anatomy, comic, quiz }] of Object.entries(notebooks)) {
    assert.ok(text(definition.keyword), id);
    assert.ok(definition.examples.length >= 1 && definition.examples.every(text), id);
    assert.ok(text(anatomy.title) && text(anatomy.caption), id);
    assert.ok(anatomy.lines.length >= 1, id);
    for (const line of anatomy.lines) {
      assert.ok(text(line.code), id);
      assert.ok(line.note === undefined || typeof line.note === 'string', id);
      assert.ok(line.tone === undefined || TONES.has(line.tone), `${id}: ${line.tone}`);
    }
    assert.ok(text(comic.title), id);
    assert.deepEqual(
      comic.panels.map(({ speaker }) => speaker),
      ['a', 'b'],
      id,
    );
    for (const panel of comic.panels) {
      assert.ok(MOODS.has(panel.mood), id);
      assert.ok(text(panel.code) && text(panel.output) && text(panel.bubble), id);
    }
    assert.ok(quiz.questions.length >= 3, id);
    for (const question of quiz.questions) {
      assert.ok(text(question.prompt) && text(question.explanation), id);
      assert.ok(question.choices.length >= 3 && question.choices.length <= 4, id);
      assert.ok(question.choices.every(text), id);
      assert.equal(new Set(question.choices).size, question.choices.length, id);
      assert.ok(Number.isInteger(question.answerIndex), id);
      assert.ok(question.answerIndex >= 0 && question.answerIndex < question.choices.length, id);
    }
  }
  for (const [id, game] of Object.entries(lessonGames)) {
    assert.match(game, /^[a-z]+(-[a-z]+)*$/, id);
  }
});

test('every topic checkpoint asks at least six questions with exactly one correct answer', () => {
  for (const { id, questions } of checkpoints) {
    assert.ok(questions.length >= 6, `${id} has ${questions.length} questions`);
    assert.equal(new Set(questions.map((question) => question.id)).size, questions.length, id);
    for (const question of questions) {
      assert.equal(question.choices.filter((choice) => choice.correct === true).length, 1, question.id);
      assert.ok(text(question.explain), question.id);
    }
  }
});
