import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { line, sample } from '../dist/books/helpers.js';
import pack from '../dist/index.js';
import curriculum from '../dist/curriculum.js';
import { practice } from '../dist/practice.js';
import { presentation } from '../dist/presentation.js';

const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const prefix = `ext-${pack.id}-`;
const BLOCK_KINDS = new Set([
  'heading',
  'prose',
  'callout',
  'code',
  'list',
  'steps',
  'keyPoints',
  'divider',
  'image',
  'table',
]);

const topics = curriculum.courses.flatMap((course) => course.topics);
const items = topics.flatMap((topic) => [
  ...(topic.lessons ?? []),
  ...topic.problems,
  ...(topic.checkpoints ?? []),
]);

test('plot helpers keep rounded segments inside the requested range', () => {
  const box = { x: { min: 0, max: 2 }, y: { min: 0, max: 2 } };
  assert.deepEqual(line(-1, [1, 1], box), { from: [0, 2], to: [2, 0] });
  assert.deepEqual(line(0, [1, 1], box, 0.0004, 1.9996), {
    from: [0.0004, 1],
    to: [1.9996, 1],
  });
  assert.deepEqual(line(16_384, [1 / 16_384, 0], box), {
    from: [1 / 16_384, 0],
    to: [3 / 16_384, 2],
  });
  assert.throws(() => line(0, [1, 3], box), RangeError);
  assert.throws(() => line(1, [0, 3], box), RangeError);
  assert.throws(() => line(1, [0, 0], box, 3, 4), RangeError);
  assert.deepEqual(sample((x) => x * x, 0, 2, 2), [[0, 0], [1, 1], [2, 4]]);
  assert.throws(() => sample((x) => x, 0, 2, 0), RangeError);
  assert.throws(() => sample((x) => x, 0, 2, 1.5), RangeError);
});

test('plot sampling preserves narrow x ranges', () => {
  const points = sample((x) => x * 10_000, 0.0004, 0.0005, 2);
  assert.equal(points[0][0], 0.0004);
  assert.ok(points[0][0] < points[1][0] && points[1][0] < points[2][0]);
  assert.equal(points[2][0], 0.0005);
  assert.deepEqual(points.map(([, y]) => y), [4, 4.5, 5]);
});

test('pack, curriculum and package agree on identity and version', () => {
  assert.equal(pack.apiVersion, 1);
  assert.equal(curriculum.packId, pack.id);
  assert.equal(curriculum.version, pack.version);
  assert.equal(manifest.version, pack.version);
});

test('every ID is pack-owned and unique', () => {
  const ids = [
    ...curriculum.courses.map((course) => course.id),
    ...topics.map((topic) => topic.id),
    ...items.map((item) => item.id),
  ];
  for (const id of ids) assert.match(id, new RegExp(`^${prefix}[a-z0-9]+(-[a-z0-9]+)*$`), id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate ID');
});

test('prerequisites point at other items in this pack and form no cycle', () => {
  const prereqs = new Map(items.map((item) => [item.id, item.prereqs ?? []]));
  for (const [id, required] of prereqs) {
    for (const prereq of required) {
      assert.notEqual(prereq, id, `${id} requires itself`);
      assert.ok(prereqs.has(prereq), `${id} requires unknown ${prereq}`);
    }
  }
  const state = new Map();
  const visit = (id, path) => {
    assert.notEqual(state.get(id), 'visiting', `prerequisite cycle: ${[...path, id].join(' -> ')}`);
    if (state.get(id) === 'done') return;
    state.set(id, 'visiting');
    for (const prereq of prereqs.get(id)) visit(prereq, [...path, id]);
    state.set(id, 'done');
  };
  for (const id of prereqs.keys()) visit(id, []);
});

test('lessons and checkpoints carry the catalog metadata the language packs ship', () => {
  const [course] = curriculum.courses;
  for (const topic of course.topics) {
    for (const lesson of topic.lessons ?? []) {
      assert.ok(lesson.summary?.trim(), `${lesson.id} needs a summary`);
      assert.ok(lesson.estimatedMinutes > 0, `${lesson.id} needs estimatedMinutes`);
      assert.ok(lesson.learningObjectives?.length >= 2, `${lesson.id} needs learning objectives`);
      assert.ok(lesson.tags?.length >= 2, `${lesson.id} needs tags`);
      assert.deepEqual(lesson.skillIds?.slice(0, 2), [topic.id, course.id], `${lesson.id} skill IDs`);
      for (const tag of lesson.tags) assert.ok(lesson.skillIds.includes(tag), `${lesson.id}: ${tag}`);
    }
    for (const checkpoint of topic.checkpoints ?? []) {
      assert.ok(checkpoint.summary?.trim(), `${checkpoint.id} needs a summary`);
      assert.ok(checkpoint.learningObjectives?.length >= 2, `${checkpoint.id} needs learning objectives`);
      assert.equal(checkpoint.estimatedMinutes, checkpoint.questions.length, `${checkpoint.id} minutes`);
      assert.ok(checkpoint.skillIds?.includes(course.id), `${checkpoint.id} skill IDs`);
      assert.equal('passPct' in checkpoint, false, `${checkpoint.id}: Linear Pad passes checkpoints at 100%`);
    }
  }
});

test('lessons use only block kinds a pack may ship', () => {
  for (const lesson of topics.flatMap((topic) => topic.lessons ?? [])) {
    assert.ok(lesson.title?.trim(), `${lesson.id} needs a title`);
    assert.ok(lesson.contentVersion?.trim(), `${lesson.id} needs a contentVersion`);
    if (lesson.estimatedMinutes !== undefined) {
      assert.ok(
        Number.isInteger(lesson.estimatedMinutes) && lesson.estimatedMinutes >= 1 && lesson.estimatedMinutes <= 600,
        `${lesson.id} estimatedMinutes must be a whole number from 1 to 600`,
      );
    }
    assert.ok(lesson.blocks.length > 0, `${lesson.id} has no blocks`);
    for (const block of lesson.blocks) {
      assert.ok(BLOCK_KINDS.has(block.kind), `${lesson.id}: ${block.kind}`);
      if (block.kind === 'image') assert.match(block.src, /^https:\/\//, `${lesson.id} image must use HTTPS`);
    }
  }
});

test('prose and callouts are single paragraphs without list markers', () => {
  // Linear Pad renders each prose or callout block as one paragraph: blank lines
  // collapse and line-start bullets show as literal text. Use separate prose
  // blocks and `list` blocks instead.
  for (const lesson of topics.flatMap((topic) => topic.lessons ?? [])) {
    for (const block of lesson.blocks) {
      if (block.kind === 'list') assert.ok(block.items.length > 0, `${lesson.id}: empty list`);
      if (block.kind !== 'prose' && block.kind !== 'callout') continue;
      const where = `${lesson.id}: "${block.text.slice(0, 40)}…"`;
      assert.ok(!block.text.includes('\n\n'), `${where} has a blank-line paragraph break`);
      assert.ok(!/^(\* |- |\d+\. )/m.test(block.text), `${where} has a line-start list marker`);
    }
  }
});

test('every checkpoint question is gradable', () => {
  for (const checkpoint of topics.flatMap((topic) => topic.checkpoints ?? [])) {
    assert.ok(checkpoint.title?.trim(), `${checkpoint.id} needs a title`);
    assert.ok(checkpoint.contentVersion?.trim(), `${checkpoint.id} needs a contentVersion`);
    assert.ok(checkpoint.questions.length > 0, `${checkpoint.id} has no questions`);
    const questionIds = checkpoint.questions.map((question) => question.id);
    assert.equal(new Set(questionIds).size, questionIds.length, `${checkpoint.id} repeats a question ID`);
    for (const question of checkpoint.questions) {
      const where = `${checkpoint.id}/${question.id}`;
      assert.ok(question.prompt?.trim(), `${where} needs a prompt`);
      assert.ok(question.choices.length >= 2, `${where} needs at least two choices`);
      assert.equal(question.choices.filter((choice) => choice.correct).length, 1, where);
      assert.equal(new Set(question.choices.map((choice) => choice.id)).size, question.choices.length, where);
    }
  }
});

test('every lesson follows the lesson book standard', () => {
  const lessons = topics.flatMap((topic) => topic.lessons ?? []);
  const similarIds = new Set([...lessons, ...topics.flatMap((topic) => topic.problems)].map(({ id }) => id));
  for (const lesson of lessons) {
    const { id, blocks, book } = lesson;
    const firstProse = blocks.findIndex((block) => block.kind === 'prose');
    const firstCode = blocks.findIndex((block) => block.kind === 'code');
    assert.ok(firstProse >= 0 && firstProse < firstCode, `${id}: the text page needs prose before the first code block`);

    const [heading, lab, keyPoints] = blocks.slice(-3);
    assert.equal(heading.kind, 'heading', `${id}: the Practice heading comes third from last`);
    assert.equal(heading.level, 2, `${id}: the Practice heading is level 2`);
    assert.match(heading.text, /^Practice/, `${id}: the heading starts with "Practice"`);
    assert.equal(lab.kind, 'code', `${id}: the Practice heading is followed by the lab`);
    assert.equal(lab.lang, 'python', `${id}: the lab is Python`);
    assert.ok(lab.id && lab.caption, `${id}: the lab needs an id and a caption`);
    assert.equal(lab.run?.stdin, '', `${id}: the lab reads no input`);
    assert.ok(lab.run?.expectedStdout?.endsWith('\n'), `${id}: the lab needs its exact expectedStdout`);
    assert.ok(lab.run?.challenge?.trim(), `${id}: the lab needs a challenge`);
    assert.equal(keyPoints.kind, 'keyPoints', `${id}: keyPoints close the lesson`);

    assert.ok(book, `${id} needs a book`);
    const { keyword, examples } = book.definition;
    assert.ok(keyword.trim(), `${id}: the definition needs a keyword`);
    assert.ok(examples.length >= 1 && examples.length <= 4, `${id}: 1–4 definition examples`);
    for (const example of examples) assert.ok(example.length <= 32 && !example.includes('$'), `${id}: "${example}"`);

    assert.ok(book.quiz.length >= 3 && book.quiz.length <= 6, `${id}: 3–6 quiz questions`);
    for (const question of book.quiz) {
      assert.ok(question.prompt.trim() && question.explanation.trim(), `${id}: "${question.prompt}"`);
      assert.ok(question.choices.length >= 2 && question.choices.length <= 4, `${id}: "${question.prompt}" choices`);
      assert.ok(
        Number.isInteger(question.answerIndex) && question.answerIndex >= 0 && question.answerIndex < question.choices.length,
        `${id}: "${question.prompt}" answerIndex`,
      );
    }
    assert.ok(new Set(book.quiz.map((question) => question.answerIndex)).size > 1, `${id}: vary the answer positions`);

    const { scene } = book.animation;
    assert.equal(scene.kind, 'plot', `${id}: the animation is a plot`);
    assert.ok(scene.frames.length >= 2, `${id}: the animation needs at least two frames`);

    const steps = book.doodles.steps;
    assert.ok(steps.length >= 5 && steps.length <= 12, `${id}: 5–12 doodle steps`);
    assert.equal(new Set(steps.map((step) => step.id)).size, steps.length, `${id}: doodle step ids repeat`);
    assert.equal(steps.filter((step) => step.scene.kind === 'code').length, 1, `${id}: exactly one code step`);
    assert.equal(steps.at(-1).scene.kind, 'code', `${id}: the code step comes last`);
    assert.equal(steps.at(-1).scene.code, lab.code, `${id}: the code step shows the lab verbatim`);

    if (book.comic) {
      assert.ok(blocks.some((block) => block.kind === 'callout' && block.tone === 'warn'), `${id}: a comic needs a warn callout`);
      assert.deepEqual(book.comic.panels.map((panel) => panel.speaker), ['a', 'b'], `${id}: comic speakers`);
    }

    assert.ok(typeof book.game === 'string' && book.game.trim(), `${id}: the book names a Dojo game`);
    assert.ok(book.similar.length >= 1 && book.similar.length <= 6, `${id}: 1–6 similar items`);
    for (const similar of book.similar) {
      assert.notEqual(similar, id, `${id} lists itself as similar`);
      assert.ok(similarIds.has(similar), `${id}: similar ${similar} is outside this pack`);
    }
  }
});

test('every chapter teaches three or more lessons and ends in a six-question checkpoint', () => {
  const [course] = curriculum.courses;
  const chapters = course.topics.filter((topic) => topic.lessons?.length);
  const capstones = course.topics.filter((topic) => !topic.lessons?.length);
  assert.ok(chapters.length >= 4, 'the course needs at least four chapters');
  assert.equal(capstones.length, 1, 'the course ends in one capstone topic');
  assert.equal(course.topics.at(-1), capstones[0], 'the capstone comes last');
  for (const chapter of chapters) {
    assert.ok(chapter.lessons.length >= 3, `${chapter.id}: at least three lessons`);
    assert.equal(chapter.checkpoints?.length, 1, `${chapter.id}: exactly one checkpoint`);
    assert.ok(chapter.checkpoints[0].questions.length >= 6, `${chapter.id}: a checkpoint of six or more questions`);
    assert.ok(presentation.chapters[chapter.id]?.description, `${chapter.id}: needs a description in presentation.ts`);
  }
  const [capstone] = capstones[0].checkpoints ?? [];
  assert.ok(capstone && capstone.questions.length >= 12, 'the capstone checkpoint needs twelve or more questions');
});

test('lessons, checkpoints and chapters unlock in course order', () => {
  const [course] = curriculum.courses;
  let previousCheckpoint;
  for (const topic of course.topics) {
    const lessons = topic.lessons ?? [];
    lessons.forEach((lesson, index) => {
      const expected = index > 0 ? [lessons[index - 1].id] : previousCheckpoint ? [previousCheckpoint] : [];
      assert.deepEqual(lesson.prereqs ?? [], expected, `${lesson.id} prerequisites`);
    });
    const [checkpoint] = topic.checkpoints ?? [];
    const gate = lessons.length ? lessons.at(-1).id : previousCheckpoint;
    assert.deepEqual(checkpoint.prereqs, [gate], `${checkpoint.id} prerequisites`);
    previousCheckpoint = checkpoint.id;
  }
});

test('every lesson owns a practice problem in its chapter', () => {
  for (const topic of topics) {
    const problemIds = new Set(topic.problems.map(({ id }) => id));
    for (const lesson of topic.lessons ?? []) {
      const owned = practice.filter((exercise) => exercise.lessonId === lesson.id);
      assert.ok(owned.length >= 1, `${lesson.id} needs a practice problem`);
      for (const exercise of owned) {
        assert.equal(exercise.topicId, topic.id, `${exercise.meta.id} belongs to ${topic.id}`);
        assert.ok(problemIds.has(exercise.meta.id), `${exercise.meta.id} is placed in ${topic.id}`);
        assert.ok(lesson.book.similar.includes(exercise.meta.id), `${lesson.id} links ${exercise.meta.id} as Similar`);
      }
    }
  }
});

test('every lab prints exactly its expectedStdout', () => {
  for (const lesson of topics.flatMap((topic) => topic.lessons ?? [])) {
    const lab = lesson.blocks.find((block) => block.kind === 'code' && block.run);
    const result = spawnSync('python3', ['-I', '-c', lab.code], { input: lab.run.stdin, encoding: 'utf8', timeout: 60_000 });
    assert.ifError(result.error);
    assert.equal(result.status, 0, `${lesson.id}: ${result.stderr}`);
    assert.equal(result.stdout.replaceAll('\r\n', '\n'), lab.run.expectedStdout, `${lesson.id}: lab output`);
  }
});
