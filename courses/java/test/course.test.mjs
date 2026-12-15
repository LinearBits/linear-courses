import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import pack from '../dist/index.js';
import curriculum from '../dist/curriculum.js';
import navigation from '../dist/navigation.js';
import { courseSource } from '../dist/courseSource.js';
import { presentation } from '../dist/presentation.js';
import { practice } from '../dist/practice.js';
import { chapterCheckpoints } from '../dist/chapterCheckpoints.js';
import review from '../dist/course-review.json' with { type: 'json' };
import { buildCoursePackNavigation } from '@linearbits/sdk/course-authoring';

const [course] = curriculum.courses;
const chapters = course.topics.filter((topic) => topic.lessons.length);
const checkpoints = course.topics.flatMap((topic) => topic.checkpoints);
const finalTopic = course.topics.at(-1);

test('ships one complete Java course under its published identity', () => {
  assert.equal(pack.id, curriculum.packId);
  assert.equal(pack.version, curriculum.version);
  assert.equal(curriculum.courses.length, 1);
  assert.equal(course.id, 'java-micro-coding');
  const lessons = course.topics.flatMap((topic) => topic.lessons);
  assert.equal(lessons.length, courseSource.lessons.length);
  assert.equal(chapters.length, 13);
  assert.equal(checkpoints.length, chapters.length + 1);
  const itemIds = new Set([...lessons, ...checkpoints].map((item) => item.id));
  assert.equal(itemIds.size, lessons.length + checkpoints.length);
  for (const lesson of lessons) {
    assert.ok(lesson.book?.definition?.keyword, lesson.id);
    assert.ok(lesson.book?.anatomy?.lines.length, lesson.id);
    assert.ok(lesson.book?.comic?.panels.length === 2, lesson.id);
    assert.ok(lesson.book?.quiz?.length >= 3, lesson.id);
    const code = lesson.blocks.filter((block) => block.kind === 'code' && block.run);
    assert.equal(code.length, 1, lesson.id);
    assert.equal(code[0].lang, 'java', lesson.id);
    assert.equal(typeof code[0].run.expectedStdout, 'string', lesson.id);
  }
  for (const item of [...lessons, ...checkpoints]) {
    for (const prereq of item.prereqs ?? []) assert.ok(itemIds.has(prereq), prereq);
  }
});

function javaTool(tool) {
  const home = process.env.JAVA_HOME;
  const candidates = [
    ...(home ? [join(home, 'bin', tool)] : []),
    `/opt/homebrew/opt/openjdk/bin/${tool}`,
    `/usr/local/opt/openjdk/bin/${tool}`,
  ];
  return candidates.find((candidate) => existsSync(candidate)) ?? tool;
}

for (const lesson of course.topics.flatMap((topic) => topic.lessons)) {
  test(`lab for ${lesson.id} prints its expected output`, () => {
    const lab = lesson.blocks.find((block) => block.kind === 'code' && block.run);
    const dir = mkdtempSync(join(tmpdir(), 'linear-lab-'));
    try {
      writeFileSync(join(dir, 'Main.java'), lab.code);
      const options = { cwd: dir, encoding: 'utf8', timeout: 60_000 };
      const compiled = spawnSync(javaTool('javac'), ['-encoding', 'UTF-8', 'Main.java'], options);
      assert.ifError(compiled.error);
      assert.equal(compiled.status, 0, compiled.stderr);
      const ran = spawnSync(javaTool('java'), ['-cp', dir, 'Main'], options);
      assert.ifError(ran.error);
      assert.equal(ran.status, 0, ran.stderr);
      assert.equal(ran.stdout.replaceAll('\r\n', '\n'), lab.run.expectedStdout);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
}

test('every chapter ends with its own checkpoint and offers three practice problems', () => {
  assert.equal(chapterCheckpoints.length, chapters.length);
  // Linear Pad passes every checkpoint at 100% on the server, so chapter checkpoints author no passPct.
  for (const checkpoint of chapterCheckpoints) assert.equal('passPct' in checkpoint, false, checkpoint.id);
  for (const chapter of chapters) {
    assert.equal(chapter.checkpoints.length, 1, chapter.id);
    const [checkpoint] = chapter.checkpoints;
    assert.equal(checkpoint.id, `${chapter.id}-checkpoint`);
    assert.deepEqual(checkpoint.prereqs, [chapter.lessons.at(-1).id]);
    assert.equal(checkpoint.contentVersion, '1.0.0', checkpoint.id);
    assert.ok(checkpoint.questions.length >= 5, checkpoint.id);
    assert.ok(checkpoint.learningObjectives.length >= 2, checkpoint.id);
    assert.ok(chapter.problems.length >= 3, chapter.id);
    assert.equal(
      practice.filter(({ topicId }) => topicId === chapter.id).length,
      chapter.problems.length,
      chapter.id,
    );
  }
  assert.ok(practice.some(({ meta }) => meta.difficulty === 'Easy'));
  assert.ok(practice.some(({ meta }) => meta.difficulty === 'Medium'));
  assert.ok(practice.some(({ meta }) => meta.difficulty === 'Hard'));
});

test('the final checkpoint keeps its identity and spans the course', () => {
  assert.equal(finalTopic.lessons.length, 0);
  assert.equal(finalTopic.problems.length, 0);
  assert.deepEqual(finalTopic.checkpoints.map(({ id }) => id), ['java-micro-checkpoint']);
  const [final] = finalTopic.checkpoints;
  assert.equal(final.contentVersion, '1.1.0');
  // Linear Pad passes every checkpoint at 100% on the server; the authored value must agree.
  assert.equal(courseSource.checkpoint.passPct, 100);
  assert.equal(final.questions.length, 15);
  const ids = final.questions.map(({ id }) => id);
  for (const kept of ['java-micro-entrypoint', 'java-micro-map-count', 'java-micro-queue']) {
    assert.ok(ids.includes(kept), kept);
  }
  const item = courseSource.course.topics.at(-1).items[0];
  assert.equal(item.id, final.id);
  assert.equal(item.passPct, 100);
  assert.equal(item.estimatedMinutes, final.questions.length);
});

test('every checkpoint question has one correct answer and an explanation', () => {
  const questionIds = new Set();
  for (const checkpoint of checkpoints) {
    assert.ok(checkpoint.title.trim() && checkpoint.summary.trim(), checkpoint.id);
    for (const question of checkpoint.questions) {
      const where = `${checkpoint.id}/${question.id}`;
      assert.ok(!questionIds.has(question.id), `${where} repeats a question ID`);
      questionIds.add(question.id);
      assert.ok(question.prompt.trim(), where);
      assert.ok(question.explain?.trim(), `${where} needs an explanation`);
      assert.ok(question.choices.length >= 3 && question.choices.length <= 4, where);
      assert.equal(question.choices.filter((choice) => choice.correct).length, 1, where);
      const labels = question.choices.map(({ label }) => label);
      assert.equal(new Set(labels).size, labels.length, `${where} repeats a choice`);
      for (const label of labels) assert.ok(label.length <= 72, `${where}: ${label}`);
      question.choices.forEach((choice, index) => {
        assert.equal(choice.id, `${question.id}-${index + 1}`, where);
      });
    }
  }
});

test('review export and preview data list every checkpoint', () => {
  assert.deepEqual(review.checkpoints, checkpoints.map(({ id }) => id));
  assert.deepEqual(
    review.problems.map(({ id }) => id).sort(),
    practice.map(({ meta }) => meta.id).sort(),
  );
});

test('practice replays fit the Learn study sheet', () => {
  for (const { meta, trace, statement } of practice) {
    assert.ok(meta.title.length <= 40, meta.id);
    assert.ok(meta.summary.length <= 80, meta.id);
    assert.ok(statement.trim(), meta.id);
    assert.ok(trace.length >= 4 && trace.length <= 11, meta.id);
    for (const frame of trace) {
      const where = `${meta.id}: ${frame.label}`;
      assert.ok(frame.label.length <= 22, where);
      assert.ok(frame.explanation.length <= 280, where);
      assert.ok(frame.rows.length >= 1 && frame.rows.length <= 3, where);
      for (const [label, values] of frame.rows) {
        assert.ok(label.length <= 10, `${where}: ${label}`);
        assert.ok(values.length >= 1 && values.length <= (frame.rows.length === 1 ? 14 : 12), where);
        for (const value of values) {
          assert.ok(typeof value === 'number' ? Number.isFinite(value) : value.length <= 4, where);
        }
      }
    }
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
  assert.ok(next.chapters.every(({ id }) => id !== finalTopic.id));
});
