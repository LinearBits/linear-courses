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

const fullSet = ['reference', 'definition', 'comic', 'quiz', 'game', 'animate', 'doodles'];
const tones = new Set(['pink', 'blue', 'orange', 'green', 'purple']);
const moods = new Set(['happy', 'smug', 'worried']);
const text = (value) => typeof value === 'string' && value.trim().length > 0;

test('every lesson ships the full study set, and review assets match it', () => {
  const lessonIds = lessons.map(({ id }) => id).sort();
  assert.deepEqual(Object.keys(notebooks).sort(), lessonIds);
  assert.deepEqual(Object.keys(lessonGames).sort(), lessonIds);
  assert.deepEqual(Object.keys(lessonStudy).sort(), lessonIds);
  for (const { id, assets } of review.lessons) {
    const notebook = notebooks[id];
    const study = lessonStudy[id];
    const expected = [
      'reference',
      ...(notebook?.definition ? ['definition'] : []),
      ...(notebook?.comic ? ['comic'] : []),
      ...(notebook?.quiz ? ['quiz'] : []),
      ...(lessonGames[id] ? ['game'] : []),
      ...(study?.animation?.scene?.frames?.length >= 2 ? ['animate'] : []),
      ...(study?.doodles?.steps?.length >= 5 ? ['doodles'] : []),
    ];
    assert.deepEqual(assets, expected, id);
    assert.deepEqual(assets, fullSet, id);
  }
});

test('notebooks keep the shape Learn renders', () => {
  for (const [id, { definition, anatomy, comic, quiz, nestedCircles }] of Object.entries(notebooks)) {
    assert.ok(text(definition.keyword), id);
    assert.ok(definition.examples.length >= 1 && definition.examples.length <= 4, id);
    assert.ok(definition.examples.every(text), id);

    assert.ok(text(anatomy.title) && text(anatomy.caption), id);
    assert.ok(anatomy.lines.length >= 1 && anatomy.lines.length <= 8, id);
    assert.ok(anatomy.lines.filter(({ note }) => text(note)).length >= 2, id);
    for (const { code, note, tone } of anatomy.lines) {
      assert.ok(text(code), id);
      assert.ok(note === undefined || typeof note === 'string', id);
      assert.ok(tone === undefined || tones.has(tone), id);
    }

    assert.ok(text(comic.title), id);
    assert.deepEqual(comic.panels.map(({ speaker }) => speaker), ['a', 'b'], id);
    for (const panel of comic.panels) {
      assert.ok(moods.has(panel.mood), id);
      assert.ok(text(panel.code) && text(panel.output) && text(panel.bubble), id);
    }
    assert.notEqual(comic.panels[0].bubble.trim(), comic.panels[1].bubble.trim(), id);

    assert.equal(quiz.questions.length, 3, id);
    for (const { prompt, choices, answerIndex, explanation } of quiz.questions) {
      assert.ok(text(prompt) && text(explanation), `${id}: ${prompt}`);
      assert.equal(choices.length, 4, `${id}: ${prompt}`);
      assert.ok(choices.every(text), `${id}: ${prompt}`);
      assert.equal(new Set(choices.map((choice) => choice.trim())).size, 4, `${id}: ${prompt}`);
      assert.ok(Number.isInteger(answerIndex) && answerIndex >= 0 && answerIndex < 4, `${id}: ${prompt}`);
    }
    assert.ok(new Set(quiz.questions.map(({ answerIndex }) => answerIndex)).size > 1, id);

    if (nestedCircles) assert.equal(nestedCircles.chain.length, 2, id);
  }
});

test('every checkpoint asks at least six questions with exactly one correct choice', () => {
  for (const { id, questions } of checkpoints) {
    assert.ok(questions.length >= 6, `${id} has ${questions.length} questions`);
    assert.equal(new Set(questions.map((question) => question.id)).size, questions.length, id);
    for (const question of questions) {
      assert.ok(text(question.prompt) && text(question.explain), question.id);
      assert.ok(question.choices.length >= 3, question.id);
      assert.equal(question.choices.filter(({ correct }) => correct === true).length, 1, question.id);
    }
  }
});
