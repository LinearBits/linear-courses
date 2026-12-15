import assert from 'node:assert/strict';
import test from 'node:test';
import pack from '../dist/index.js';
import curriculum from '../dist/curriculum.js';
import navigation from '../dist/navigation.js';
import { courseSource } from '../dist/courseSource.js';
import { presentation } from '../dist/presentation.js';
import { chapterCheckpoints } from '../dist/chapterCheckpoints.js';
import { finalCheckpointChapters } from '../dist/checkpoint.js';
import { buildCoursePackNavigation } from '@linearbits/sdk/course-authoring';

const [course] = curriculum.courses;
const chapters = course.topics.filter((topic) => topic.lessons.length);
const finalTopic = course.topics.find((topic) => !topic.lessons.length);
const checkpoints = course.topics.flatMap((topic) => topic.checkpoints);
// Fields the Learn catalog accepts on a pack checkpoint; it rejects any other key.
const CHECKPOINT_FIELDS = new Set([
  'id',
  'title',
  'summary',
  'estimatedMinutes',
  'contentVersion',
  'prereqs',
  'skillIds',
  'learningObjectives',
  'questions',
]);

test('ships one complete Python course under its published identity', () => {
  assert.equal(pack.id, curriculum.packId);
  assert.equal(pack.version, curriculum.version);
  assert.equal(curriculum.courses.length, 1);
  assert.equal(course.id, 'python-micro-coding');
  const lessons = course.topics.flatMap((topic) => topic.lessons);
  assert.equal(lessons.length, courseSource.lessons.length);
  const itemIds = new Set([...lessons, ...checkpoints].map((item) => item.id));
  assert.equal(itemIds.size, lessons.length + checkpoints.length);
  for (const lesson of lessons) {
    assert.ok(lesson.book?.definition?.keyword, lesson.id);
    assert.ok(lesson.book?.anatomy?.lines.length, lesson.id);
    assert.ok(lesson.book?.comic?.panels.length === 2, lesson.id);
    assert.ok(lesson.book?.quiz?.length >= 3, lesson.id);
    const code = lesson.blocks.filter((block) => block.kind === 'code' && block.run);
    assert.equal(code.length, 1, lesson.id);
    assert.equal(code[0].lang, 'python', lesson.id);
    assert.equal(typeof code[0].run.expectedStdout, 'string', lesson.id);
  }
  for (const item of [...lessons, ...checkpoints]) {
    for (const prereq of item.prereqs ?? []) assert.ok(itemIds.has(prereq), prereq);
  }
});

test('every lesson chapter ends with its own graded checkpoint', () => {
  assert.equal(chapters.length, 14);
  assert.equal(chapterCheckpoints.length, chapters.length);
  for (const chapter of chapters) {
    assert.equal(chapter.checkpoints.length, 1, chapter.id);
    const [checkpoint] = chapter.checkpoints;
    assert.equal(checkpoint.id, `${chapter.id}-checkpoint`);
    assert.deepEqual(checkpoint.prereqs, [chapter.lessons.at(-1).id], checkpoint.id);
    assert.ok(checkpoint.questions.length >= 5, checkpoint.id);
    assert.ok(checkpoint.contentVersion, checkpoint.id);
    const source = chapterCheckpoints.find(({ id }) => id === checkpoint.id);
    assert.equal(source?.topicId, chapter.id, checkpoint.id);
    // Linear Pad passes every checkpoint at 100% on the server, so chapter checkpoints author no passPct.
    assert.equal('passPct' in source, false, checkpoint.id);
  }
});

test('the course checkpoint reviews the twelve original chapters', () => {
  assert.equal(finalTopic.checkpoints.length, 1);
  const [checkpoint] = finalTopic.checkpoints;
  assert.equal(checkpoint.id, courseSource.checkpoint.id);
  assert.equal(checkpoint.id, 'python-micro-checkpoint');
  assert.equal(checkpoint.contentVersion, '1.1.0');
  assert.equal(courseSource.checkpoint.passPct, 100);
  assert.equal(checkpoint.questions.length, 15);
  const questionIds = checkpoint.questions.map(({ id }) => id);
  for (const id of ['python-micro-range', 'python-micro-dict-count', 'python-micro-queue']) {
    assert.ok(questionIds.includes(id), id);
  }
  assert.deepEqual(Object.keys(finalCheckpointChapters).sort(), [...questionIds].sort());
  // The two later modern-Python chapters are assessed by their own chapter checkpoints;
  // the published final checkpoint keeps its 15 questions so learner progress stays valid.
  assert.deepEqual(
    new Set(Object.values(finalCheckpointChapters)),
    new Set(chapters.slice(0, 12).map(({ id }) => id)),
  );
});

test('every checkpoint question has one correct answer and a teaching explanation', () => {
  const questionIds = new Set();
  for (const checkpoint of checkpoints) {
    for (const key of Object.keys(checkpoint)) {
      assert.ok(CHECKPOINT_FIELDS.has(key), `${checkpoint.id}: unsupported field ${key}`);
    }
    assert.ok(checkpoint.title.trim() && checkpoint.summary.trim(), checkpoint.id);
    assert.ok(checkpoint.learningObjectives.length >= 2, checkpoint.id);
    for (const question of checkpoint.questions) {
      assert.ok(!questionIds.has(question.id), `repeated question ${question.id}`);
      questionIds.add(question.id);
      assert.ok(question.prompt.trim(), question.id);
      assert.ok(question.explain?.trim().length >= 40, `${question.id} needs an explanation`);
      assert.ok(question.choices.length >= 3 && question.choices.length <= 4, question.id);
      assert.equal(question.choices.filter((choice) => choice.correct).length, 1, question.id);
      const labels = question.choices.map(({ label }) => label);
      assert.equal(new Set(labels).size, labels.length, `${question.id} repeats a choice`);
      assert.equal(new Set(question.choices.map(({ id }) => id)).size, labels.length, question.id);
      for (const label of labels) {
        assert.ok(label === label.trim() && label.length <= 72, `${question.id}: ${label}`);
      }
    }
  }
});

test('every lesson chapter offers at least three practice problems', () => {
  for (const chapter of chapters) {
    assert.ok(chapter.problems.length >= 3, chapter.id);
  }
});

test('navigation tracks chapters derived from the installed course', () => {
  const readingTopics = courseSource.course.topics.filter(({ items }) =>
    items.some(({ kind }) => kind === 'reading'),
  );
  assert.deepEqual(navigation.chapters.map(({ id }) => id), readingTopics.map(({ id }) => id));
  assert.deepEqual(navigation.chapters.map(({ id }) => id), chapters.map(({ id }) => id));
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
});
