import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadTrackReview } from '../scripts/course-pages.mjs';
import { courseTrackPages } from '@linearbits/plugin-sdk/course-track-review';
import checkpoints from '../src/checkpoints.json' with { type: 'json' };
import lessons from '../src/lessons.json' with { type: 'json' };
import navigation from '../src/navigation.json' with { type: 'json' };
import notebooks from '../src/notebooks.json' with { type: 'json' };
import lessonGames from '../src/practice/lesson-games.json' with { type: 'json' };
import lessonStudy from '../src/practice/lesson-study.json' with { type: 'json' };
import review from '../src/review.json' with { type: 'json' };

const pages = courseTrackPages(loadTrackReview());
const lessonIds = lessons.entries.map(({ id }) => id);
const fullStudySet = ['reference', 'definition', 'comic', 'quiz', 'game', 'animate', 'doodles'];
const tones = new Set(['pink', 'blue', 'orange', 'green', 'purple']);
const moods = new Set(['happy', 'smug', 'worried']);
const design = navigation.courses.find(({ id }) => id === 'design');
const foundation = design.topics.find(({ id }) => id === 'design-foundation');
const text = (value) => typeof value === 'string' && value.trim().length > 0;

function checkNotebook(id, { definition, anatomy, comic, quiz }) {
  assert.ok(text(definition?.keyword), id);
  assert.ok(definition.examples.length > 0 && definition.examples.every(text), id);
  assert.ok(text(anatomy?.title) && text(anatomy.caption), id);
  assert.ok(anatomy.lines.length > 0 && anatomy.lines.length <= 8, `${id}: 1-8 anatomy lines`);
  assert.ok(anatomy.lines.filter(({ note }) => text(note)).length >= 2, `${id}: anatomy notes`);
  for (const line of anatomy.lines) {
    assert.ok(text(line.code), id);
    assert.ok(line.tone === undefined || tones.has(line.tone), `${id}: ${line.tone}`);
  }
  assert.ok(text(comic?.title), id);
  assert.deepEqual(
    comic.panels.map(({ speaker }) => speaker),
    ['a', 'b'],
    id,
  );
  for (const panel of comic.panels) {
    assert.ok(moods.has(panel.mood), id);
    assert.ok([panel.code, panel.output, panel.bubble].every(text), id);
  }
  assert.notEqual(comic.panels[0].bubble.trim(), comic.panels[1].bubble.trim(), id);
  assert.equal(quiz.questions.length, 3, id);
  assert.ok(new Set(quiz.questions.map(({ answerIndex }) => answerIndex)).size > 1, id);
  for (const question of quiz.questions) {
    assert.ok(text(question.prompt) && text(question.explanation), id);
    assert.equal(question.choices.length, 4, question.prompt);
    assert.ok(question.choices.every(text), question.prompt);
    assert.equal(new Set(question.choices).size, question.choices.length, question.prompt);
    assert.ok(Number.isInteger(question.answerIndex), question.prompt);
    assert.ok(question.answerIndex >= 0 && question.answerIndex < question.choices.length);
  }
}

test('every lesson has the full study set that the review inventory records', () => {
  assert.deepEqual(Object.keys(notebooks), lessonIds);
  assert.deepEqual(Object.keys(lessonGames), lessonIds);
  assert.deepEqual(Object.keys(lessonStudy), lessonIds);
  assert.deepEqual(
    review.lessons.map(({ id }) => id),
    lessonIds,
  );
  for (const row of review.lessons) {
    const notebook = notebooks[row.id];
    const study = lessonStudy[row.id];
    checkNotebook(row.id, notebook);
    const present = [
      'reference',
      notebook.definition && 'definition',
      notebook.comic && 'comic',
      notebook.quiz && 'quiz',
      lessonGames[row.id] && 'game',
      study?.animation?.scene?.frames?.length >= 2 && 'animate',
      study?.doodles?.steps?.length >= 5 && 'doodles',
    ].filter(Boolean);
    assert.deepEqual(row.assets, present, row.id);
    assert.deepEqual(row.assets, fullStudySet, row.id);
    const html = pages.get(`items/${row.id}.html`);
    assert.ok(html?.includes(`<h2>${notebook.definition.keyword}</h2>`), row.id);
    assert.ok(html.includes(`<summary>${notebook.comic.title}</summary>`), row.id);
    assert.ok(html.includes('<h2>Animation</h2>'), row.id);
    assert.ok(html.includes('data-scene='), row.id);
    assert.ok(html.includes(`/learn/dojo#g/${encodeURIComponent(lessonGames[row.id])}`), row.id);
    assert.equal(
      [...html.matchAll(/data-correct="true"/g)].length,
      notebook.quiz.questions.length,
      row.id,
    );
  }
});

test('lessons follow the Learn lesson contract and link existing practice', () => {
  const problemIds = new Set(review.problems.map(({ id }) => id));
  const placed = new Map(foundation.items.map((item, index) => [item.id, { item, index }]));
  assert.ok(lessonIds.length >= 18 && lessonIds.length <= 20);
  assert.deepEqual(lessons.groups.foundationTopicLessons, lessonIds);
  assert.equal(new Set(Object.values(lessons.order)).size, lessonIds.length);
  for (const lesson of lessons.entries) {
    const { id } = lesson;
    assert.match(id, /^design-[a-z0-9-]+$/);
    assert.ok([lesson.title, lesson.summary].every(text), id);
    assert.ok(lesson.tags.length > 0 && Number.isInteger(lesson.estimatedMinutes), id);
    assert.ok(Number.isInteger(lessons.order[id]), id);
    const placement = placed.get(id);
    assert.equal(placement?.item.kind, 'reading', id);
    assert.equal(placement.item.estimatedMinutes, lesson.estimatedMinutes, id);
    assert.ok(placement.item.learningObjectives.length > 0, id);
    for (const prereq of placement.item.prereqs ?? []) {
      assert.ok(placed.get(prereq)?.index < placement.index, `${id} before ${prereq}`);
    }
    for (const block of lesson.blocks) {
      if (block.kind !== 'prose' && block.kind !== 'callout') continue;
      assert.ok(!block.text.includes('\n'), `${id}: one paragraph per block`);
      assert.doesNotMatch(block.text, /^\s*([*-]|\d+\.)\s/, id);
    }
    assert.ok(lesson.blocks.some(({ kind }) => kind === 'keyPoints'), id);
    const refs = [
      ...new Set(
        lesson.blocks.filter(({ kind }) => kind === 'problemRef').map(({ itemId }) => itemId),
      ),
    ];
    assert.ok(refs.length > 0, id);
    for (const ref of refs) assert.ok(problemIds.has(ref), `${id}: ${ref}`);
    assert.deepEqual(review.lessons.find((row) => row.id === id).similarIds, refs, id);
  }
  const taught = new Set(review.lessons.flatMap(({ similarIds }) => similarIds));
  assert.deepEqual([...problemIds].filter((id) => !taught.has(id)), []);
});

test('the Design checkpoints cover the lessons with one correct answer per question', () => {
  const checkpointIds = checkpoints.entries.map(({ id }) => id);
  assert.deepEqual(checkpointIds, ['design-checkpoint', 'design-scale-checkpoint']);
  assert.deepEqual(checkpoints.groups.foundationTopicCheckpoints, checkpointIds);
  assert.deepEqual(review.checkpoints, checkpointIds);
  assert.deepEqual(
    checkpoints.entries[0].questions.slice(0, 3).map(({ id }) => id),
    ['desq-pair', 'desq-get', 'desq-invariant'],
  );
  const placements = new Map(
    navigation.courses
      .flatMap(({ topics }) => topics)
      .flatMap(({ items }) => items)
      .map((item) => [item.id, item]),
  );
  const questionIds = new Set();
  for (const checkpoint of checkpoints.entries) {
    const placement = placements.get(checkpoint.id);
    assert.equal(placement?.kind, 'quiz', checkpoint.id);
    assert.equal(placement.passPct, checkpoint.passPct, checkpoint.id);
    assert.ok(checkpoint.questions.length >= 10, checkpoint.id);
    assert.ok(text(checkpoint.contentVersion), checkpoint.id);
    for (const question of checkpoint.questions) {
      assert.ok(!questionIds.has(question.id), question.id);
      questionIds.add(question.id);
      assert.ok(text(question.prompt) && text(question.explain), question.id);
      assert.equal(question.choices.filter(({ correct }) => correct).length, 1, question.id);
      assert.equal(
        new Set(question.choices.map(({ label }) => label)).size,
        question.choices.length,
        question.id,
      );
    }
  }
});

test('lesson books fit the Linear Pad doodle limits and notebook comic rule', () => {
  for (const lesson of lessons.entries) {
    const { id } = lesson;
    const warnings = lesson.blocks.filter(({ kind, tone }) => kind === 'callout' && tone === 'warn');
    assert.equal(warnings.length, 1, `${id}: the notebook comic needs exactly one warn callout`);
    const { animation, doodles } = lessonStudy[id];
    for (const step of [animation, ...doodles.steps]) {
      const at = `${id}/${step.id}`;
      assert.ok(step.label.length <= 22 && step.title.length <= 42, at);
      assert.ok(step.body.length >= 1 && step.body.length <= 3, at);
      assert.ok(step.body.every((paragraph) => paragraph.length <= 280), at);
      assert.ok((step.note ?? '').length <= 160, `${at}: note`);
      for (const frame of step.scene.frames ?? []) {
        assert.ok(text(frame.hint) && frame.hint.length <= 90, `${at}: ${frame.hint}`);
        assert.ok((frame.say?.text ?? '').length <= 64, `${at}: ${frame.say?.text}`);
      }
      for (const node of step.scene.nodes ?? []) assert.ok(node.id.length <= 4, `${at}: ${node.id}`);
    }
    const last = doodles.steps.at(-1).scene;
    assert.equal(last.kind, 'code', id);
    assert.ok(
      lesson.blocks.some(({ kind, code }) => kind === 'code' && code.trimEnd() === last.code.trimEnd()),
      `${id}: the doodle code step repeats a lesson code block`,
    );
  }
});
