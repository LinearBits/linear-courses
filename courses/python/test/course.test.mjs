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

test('entry-shape animation distinguishes Python top-level execution from output in this script', () => {
  const lesson = course.topics
    .flatMap((topic) => topic.lessons)
    .find(({ id }) => id === 'python-micro-complete-script-output');
  assert.ok(lesson?.book?.animation, 'missing entry-shape animation');
  const { animation, quiz } = lesson.book;
  const [intro] = animation.body;
  const [move1, move2] = animation.scene.frames;
  const q3 = quiz[2];

  assert.match(q3.explanation, /top-level statement/i);

  // Guard against Go/Java-style claims that nothing executes or can print above main.
  const combined = [intro, animation.note, move1.hint, move1.say?.text ?? ''].join('\n');
  assert.doesNotMatch(combined, /nothing runs or prints yet/i);
  assert.doesNotMatch(combined, /nothing above the entry point prints/i);
  assert.doesNotMatch(combined, /output only happens when a line inside it runs/i);
  assert.doesNotMatch(combined, /the top of the file only \*\*declares\*\*/i);

  // Scoped accurately to this script while explaining Python top-level execution vs output.
  assert.match(intro, /executes top-level statements/i);
  assert.match(intro, /in this script/i);
  assert.match(animation.note, /executes top-level statements/i);
  assert.match(animation.note, /in this script/i);
  assert.match(animation.note, /nothing prints until `main\(\)` runs/i);
  assert.match(move1.hint, /runs top-level def/i);
  assert.match(move1.hint, /imports run too/i);
  assert.match(move1.hint, /nothing prints yet/i);
  assert.match(move2.hint, /__name__ guard/i);

  // Stay within the host Scribble/Doodles character budgets.
  assert.ok(intro.length <= 280, `body[0] length ${intro.length} > 280`);
  assert.ok(animation.note.length <= 160, `note length ${animation.note.length} > 160`);
  assert.ok(move1.hint.length <= 90, `move1.hint length ${move1.hint.length} > 90`);
  assert.ok((move1.say?.text.length ?? 0) <= 64, `move1.say length > 64`);
  assert.ok(move2.hint.length <= 90, `move2.hint length ${move2.hint.length} > 90`);
});

test('sentinels animation describes float("inf") as a special float and None as a bound object', () => {
  const lesson = course.topics
    .flatMap((topic) => topic.lessons)
    .find(({ id }) => id === 'python-micro-none-sentinels-hints');
  assert.ok(lesson?.book?.animation, 'missing sentinels animation');
  const { animation } = lesson.book;
  const [intro] = animation.body;
  const move1 = animation.scene.frames[0];
  const lastMove = animation.scene.frames.at(-1);

  assert.doesNotMatch(intro, /\bis a real number\b/i);
  assert.match(intro, /special floating-point value/i);
  assert.match(intro, /singleton object/i);

  assert.doesNotMatch(move1.hint, /nothing is stored yet/i);
  assert.match(move1.hint, /binds limit to the None object/i);

  assert.ok(intro.length <= 280, `body[0] length ${intro.length} > 280`);
  assert.ok(move1.hint.length <= 90, `move1.hint length ${move1.hint.length} > 90`);
  assert.ok((lastMove?.say?.text.length ?? 0) <= 64, `lastMove.say length > 64`);
});

test('enumerate quiz Q2 specifies in-place slot replacement and distinguishes append mutation', () => {
  const lesson = course.topics
    .flatMap((topic) => topic.lessons)
    .find(({ id }) => id === 'python-micro-enumerate-mutation');
  assert.ok(lesson?.book?.quiz?.[1], 'missing enumerate quiz Q2');
  const q2 = lesson.book.quiz[1];

  assert.equal(q2.choices[q2.answerIndex], 'values[index] = value * 2');
  assert.match(q2.prompt, /in place/i);
  assert.match(q2.prompt, /length/i);
  assert.doesNotMatch(q2.explanation, /only indexed assignment writes back/i);
  assert.match(q2.explanation, /append mutates/i);
  assert.match(q2.explanation, /replaces values\[index\] in place/i);
});

test('sets/Counter/defaultdict animation move 4 matches both count and group g updates', () => {
  const lesson = course.topics
    .flatMap((topic) => topic.lessons)
    .find(({ id }) => id === 'python-micro-sets-counter-grouping');
  assert.ok(lesson?.book?.animation, 'missing sets/Counter/defaultdict animation');
  const { animation } = lesson.book;
  const move4 = animation.scene.frames[3];
  assert.ok(move4, 'missing move 4 frame');

  assert.doesNotMatch(move4.hint, /only its count moves/i);
  assert.match(move4.hint, /set stays at 2/i);
  assert.match(move4.hint, /count rises to 2/i);
  assert.match(move4.hint, /group g appends go/i);
  assert.match(move4.say?.text ?? '', /count and group g both update/i);
  assert.match(animation.body[1] ?? '', /group g appends a second go/i);

  assert.ok((animation.body[1]?.length ?? 0) <= 280);
  assert.ok(move4.hint.length <= 90, `move4.hint length ${move4.hint.length} > 90`);
  assert.ok((move4.say?.text.length ?? 0) <= 64, `move4.say length > 64`);
});

test('dict CRUD quiz Q2 feedback states both missing-key insert and existing-key unchanged behavior', () => {
  const lesson = course.topics
    .flatMap((topic) => topic.lessons)
    .find(({ id }) => id === 'python-micro-dict-crud');
  assert.ok(lesson?.book?.quiz?.[1], 'missing dict CRUD quiz Q2');
  const q2 = lesson.book.quiz[1];

  assert.equal(
    q2.choices[q2.answerIndex],
    'setdefault also inserts the default when the key is missing',
  );
  assert.match(q2.explanation, /when the key is missing/i);
  assert.match(q2.explanation, /when the key already exists/i);
  assert.match(q2.explanation, /existing value unchanged/i);
});

test('function contracts quiz Q3 scopes return annotation question to call-time enforcement', () => {
  const lesson = course.topics
    .flatMap((topic) => topic.lessons)
    .find(({ id }) => id === 'python-micro-function-contracts');
  assert.ok(lesson?.book?.quiz?.[2], 'missing function contracts quiz Q3');
  const q3 = lesson.book.quiz[2];
  const answer = q3.choices[q3.answerIndex];

  assert.match(q3.prompt, /enforce/i);
  assert.doesNotMatch(q3.prompt, /change at runtime/i);
  assert.doesNotMatch(answer, /^nothing\b/i);
  assert.match(answer, /metadata/i);
  assert.match(answer, /not enforced/i);
  assert.match(q3.explanation, /__annotations__/);
  assert.match(q3.explanation, /does not enforce return types on calls/i);
});

test('recursion @cache animation records base-case entries and marks repeated fib(1) as a cache hit', () => {
  const lesson = course.topics
    .flatMap((topic) => topic.lessons)
    .find(({ id }) => id === 'python-micro-recursion-cache');
  assert.ok(lesson?.book?.animation, 'missing recursion-cache animation');
  const { animation } = lesson.book;
  const frames = animation.scene.frames;

  // Frame 1 caches base case 1:1; frame 2 adds 0:0 and 2:1.
  assert.deepEqual(frames[1].strip?.items, ['1:1']);
  assert.deepEqual(frames[2].strip?.items, ['1:1', '0:0', '2:1']);

  // Frame 3 marks repeated fib(1) (b1) as a cache hit alongside 3:2.
  assert.equal(frames[3].tags?.b1, 'hit');
  assert.equal(frames[3].tones?.b1, 'orange');
  assert.match(frames[3].hint, /cache hit/i);
  assert.deepEqual(frames[3].strip?.items, ['1:1', '0:0', '2:1', '3:2']);

  // Frame 5 holds all 6 @cache entries (currsize=6) and final frame reports 6 misses, 3 hits.
  assert.deepEqual(frames[5].strip?.items, ['1:1', '0:0', '2:1', '3:2', '4:3', '5:5']);
  const last = frames[6];
  assert.equal(last.tags?.b1, 'hit');
  assert.equal(last.tags?.h2, 'hit');
  assert.equal(last.tags?.h3, 'hit');
  assert.match(last.hint, /9 calls \(6 misses, 3 hits\) instead of 15/i);
  assert.ok(last.board?.some((chip) => chip.value === '6 misses, 3 hits'));
});
