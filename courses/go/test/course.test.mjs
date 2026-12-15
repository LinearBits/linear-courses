import assert from 'node:assert/strict';
import test from 'node:test';
import pack from '../dist/index.js';
import curriculum from '../dist/curriculum.js';
import navigation from '../dist/navigation.js';
import review from '../dist/course-review.json' with { type: 'json' };
import { courseSource } from '../dist/courseSource.js';
import { chapterCheckpoints } from '../dist/chapterCheckpoints.js';
import { presentation } from '../dist/presentation.js';
import { buildCoursePackNavigation } from '@linearbits/sdk/course-authoring';
import { escapeHtml, inline } from '@linearbits/sdk/course-review-content';

const FINAL_TOPIC_ID = 'golang-tiny-checkpoint-topic';
const [course] = curriculum.courses;
const lessonTopics = course.topics.filter(({ lessons }) => lessons.length);
const checkpoints = course.topics.flatMap((topic) => topic.checkpoints);

test('ships one complete Go course under its published identity', () => {
  assert.equal(pack.id, curriculum.packId);
  assert.equal(pack.version, curriculum.version);
  assert.equal(curriculum.courses.length, 1);
  assert.equal(course.id, 'golang-tiny');
  const lessons = course.topics.flatMap((topic) => topic.lessons);
  assert.equal(lessons.length, courseSource.lessons.length);
  assert.deepEqual(
    checkpoints.map(({ id }) => id),
    [...lessonTopics.map(({ id }) => `${id}-checkpoint`), 'go-micro-checkpoint'],
  );
  const itemIds = new Set([...lessons, ...checkpoints].map((item) => item.id));
  assert.equal(itemIds.size, lessons.length + checkpoints.length);
  for (const lesson of lessons) {
    assert.ok(lesson.book?.definition?.keyword, lesson.id);
    assert.ok(lesson.book?.anatomy?.lines.length, lesson.id);
    assert.ok(lesson.book?.comic?.panels.length === 2, lesson.id);
    assert.ok(lesson.book?.quiz?.length >= 3, lesson.id);
    const code = lesson.blocks.filter((block) => block.kind === 'code' && block.run);
    assert.equal(code.length, 1, lesson.id);
    assert.equal(code[0].lang, 'go', lesson.id);
    assert.equal(typeof code[0].run.expectedStdout, 'string', lesson.id);
  }
  for (const item of [...lessons, ...checkpoints]) {
    for (const prereq of item.prereqs ?? []) assert.ok(itemIds.has(prereq), prereq);
  }
});

test('closes every lesson chapter with its own graded checkpoint', () => {
  assert.equal(lessonTopics.length, 13);
  assert.equal(chapterCheckpoints.length, lessonTopics.length);
  for (const topic of lessonTopics) {
    assert.equal(topic.checkpoints.length, 1, topic.id);
    const [checkpoint] = topic.checkpoints;
    assert.equal(checkpoint.id, `${topic.id}-checkpoint`);
    assert.deepEqual(checkpoint.prereqs, [topic.lessons.at(-1).id], checkpoint.id);
    assert.match(checkpoint.contentVersion, /^\d+\.\d+\.\d+$/, checkpoint.id);
    assert.ok(checkpoint.title.trim() && checkpoint.summary.trim(), checkpoint.id);
    assert.ok(checkpoint.questions.length >= 5, checkpoint.id);
    assert.ok(checkpoint.learningObjectives.length >= 2, checkpoint.id);
    assert.ok(checkpoint.skillIds.includes(topic.id), checkpoint.id);
  }
  // Linear Pad passes every checkpoint at 100% on the server, so chapter checkpoints author no passPct.
  for (const checkpoint of chapterCheckpoints) assert.equal('passPct' in checkpoint, false, checkpoint.id);
});

test('ends with the course checkpoint spanning every chapter', () => {
  const finalTopic = course.topics.at(-1);
  assert.equal(finalTopic.id, FINAL_TOPIC_ID);
  assert.equal(finalTopic.lessons.length, 0);
  assert.deepEqual(finalTopic.checkpoints.map(({ id }) => id), [courseSource.checkpoint.id]);
  const [checkpoint] = finalTopic.checkpoints;
  assert.equal(checkpoint.id, 'go-micro-checkpoint');
  assert.equal(checkpoint.contentVersion, courseSource.checkpoint.contentVersion);
  assert.equal(courseSource.checkpoint.passPct, 100);
  assert.ok(checkpoint.questions.length >= 15);
  const questionIds = checkpoint.questions.map(({ id }) => id);
  for (const id of ['go-micro-entrypoint', 'go-micro-map-lookup', 'go-micro-slice-append']) {
    assert.ok(questionIds.includes(id), id);
  }
});

test('writes every checkpoint question as plain text with one correct choice', () => {
  const questionIds = new Set();
  for (const checkpoint of checkpoints) {
    for (const question of checkpoint.questions) {
      const where = `${checkpoint.id}/${question.id}`;
      assert.ok(!questionIds.has(question.id), `${where}: repeated question ID`);
      questionIds.add(question.id);
      assert.ok(question.choices.length >= 3 && question.choices.length <= 4, where);
      assert.equal(question.choices.filter(({ correct }) => correct).length, 1, where);
      const labels = question.choices.map(({ label }) => label);
      assert.equal(new Set(labels).size, labels.length, `${where}: repeated choice`);
      assert.ok(labels.every((label) => label.trim() && label.length <= 72), where);
      assert.ok(question.explain?.trim().length >= 40, `${where}: explain why`);
      // Learn shows checkpoint text verbatim, so the review pages must not format it either.
      for (const text of [question.prompt, question.explain, ...labels]) {
        assert.equal(inline(text), escapeHtml(text), `${where}: ${text}`);
      }
    }
  }
});

test('gives every lesson chapter at least three practice problems', () => {
  for (const topic of lessonTopics) {
    assert.ok(topic.problems.length >= 3, topic.id);
  }
});

test('exports every checkpoint in the course review', () => {
  assert.deepEqual(review.checkpoints, checkpoints.map(({ id }) => id));
  assert.equal(review.problems.length, lessonTopics.flatMap(({ problems }) => problems).length);
});

test('navigation tracks chapters derived from the installed course', () => {
  const readingTopics = courseSource.course.topics.filter(({ items }) =>
    items.some(({ kind }) => kind === 'reading'),
  );
  assert.deepEqual(navigation.chapters.map(({ id }) => id), readingTopics.map(({ id }) => id));
  assert.deepEqual(navigation.chapters.map(({ id }) => id), lessonTopics.map(({ id }) => id));
  assert.equal(navigation.courseId, courseSource.course.id);
  const chapter = {
    id: `${pack.id}-new-chapter`,
    title: 'New chapter',
    summary: 'A new topic enters the syllabus.',
    items: [{ id: `${pack.id}-new-lesson`, kind: 'reading' }],
  };
  const next = buildCoursePackNavigation({
    ...courseSource.course,
    topics: [...courseSource.course.topics, chapter],
  }, presentation);
  assert.deepEqual(next.chapters.at(-1), {
    id: chapter.id,
    title: chapter.title,
    summary: chapter.summary,
    description: '',
    icon: 'BookOpen',
  });
  assert.ok(next.chapters.every(({ id }) => id !== courseSource.checkpoint.id));
  assert.ok(next.chapters.every(({ id }) => id !== FINAL_TOPIC_ID));
});
