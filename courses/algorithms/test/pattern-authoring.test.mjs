import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { buildPatternLesson } from '../scripts/authoring/patternStudioLessons.mjs';

const { entries } = JSON.parse(readFileSync(new URL('../src/lessons.json', import.meta.url)));

test('the authoring factory reproduces a published Pattern lesson without sharing editable arrays', () => {
  const lesson = entries.find(({ id }) => id === 'pattern-two-pointers');
  const expected = structuredClone(lesson);
  const { id, title, summary, estimatedMinutes, tags, blocks } = lesson;
  const [intro, invariant, , shape, , program, seenIn, , variations, warning, interviewTip, taughtIn, keyPoints, practice] =
    blocks;

  const spec = {
    id,
    title,
    summary,
    estimatedMinutes,
    tags,
    intro: intro.text,
    invariant: invariant.text,
    shapeRows: shape.rows.slice(1),
    code: program.code,
    expectedStdout: program.run.expectedStdout,
    challenge: program.run.challenge,
    seenIn: seenIn.text,
    variations: variations.items,
    warning: warning.text,
    interviewTip: interviewTip.text,
    keyPoints: keyPoints.points,
    taughtIn: taughtIn.text,
    practice: { itemId: practice.itemId, note: practice.note },
  };
  const rebuilt = buildPatternLesson(spec);
  assert.deepEqual(rebuilt, expected);

  rebuilt.tags.push('edited');
  rebuilt.blocks[3].rows[1][0] = 'edited';
  rebuilt.blocks[8].items.length = 0;
  rebuilt.blocks[12].points.length = 0;
  assert.deepEqual(buildPatternLesson(spec), expected);
});

test('every Pattern lesson links its topic lessons and one existing library problem', () => {
  const library = JSON.parse(readFileSync(new URL('../src/practice/library-references.json', import.meta.url)));
  const titles = new Set(
    ['../src/lessons.json', '../../data-structures/src/lessons.json'].flatMap(
      (file) => JSON.parse(readFileSync(new URL(file, import.meta.url))).entries.map(({ title }) => title),
    ),
  );
  const patterns = entries.filter(({ id }) => id.startsWith('pattern-'));
  assert.equal(patterns.length, 24);
  for (const { id, blocks } of patterns) {
    const taught = blocks.find(({ kind, title }) => kind === 'callout' && title === 'Taught step by step');
    assert.ok(taught, `${id}: cross-link the topic lessons that teach this pattern`);
    const linked = [...taught.text.matchAll(/\*\*([^*]+)\*\*/g)].map(([, title]) => title);
    assert.ok(linked.length > 0, id);
    for (const title of linked) assert.ok(titles.has(title), `${id}: no lesson is titled ${title}`);
    const refs = blocks.filter(({ kind }) => kind === 'problemRef');
    assert.equal(refs.length, 1, `${id}: one practice problem`);
    assert.equal(library[refs[0].itemId]?.canonicalId, refs[0].itemId, `${id}: ${refs[0].itemId} is not a library problem`);
  }
});
