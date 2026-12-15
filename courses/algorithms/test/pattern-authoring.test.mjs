import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { buildPatternLesson } from '../scripts/authoring/patternStudioLessons.mjs';

const { entries } = JSON.parse(readFileSync(new URL('../src/lessons.json', import.meta.url)));

test('the authoring factory reproduces a published Pattern lesson without sharing editable arrays', () => {
  const lesson = entries.find(({ id }) => id === 'pattern-two-pointers');
  const expected = structuredClone(lesson);
  const { id, title, summary, estimatedMinutes, tags, blocks } = lesson;
  const [intro, invariant, , shape, , program, seenIn, , variations, warning, interviewTip, keyPoints] =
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
  };
  const rebuilt = buildPatternLesson(spec);
  assert.deepEqual(rebuilt, expected);

  rebuilt.tags.push('edited');
  rebuilt.blocks[3].rows[1][0] = 'edited';
  rebuilt.blocks[8].items.length = 0;
  rebuilt.blocks[11].points.length = 0;
  assert.deepEqual(buildPatternLesson(spec), expected);
});
