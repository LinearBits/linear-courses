import assert from 'node:assert/strict';
import test from 'node:test';
import { checkCoursePractice } from '@linearbits/plugin-sdk/course-practice-checks';
import pack from '../dist/index.js';
import curriculum from '../dist/curriculum.js';
import { practice } from '../dist/practice.js';
import { practiceReferences as references } from '../dist/practiceReferences.js';

import review from '../dist/course-review.json' with { type: 'json' };

checkCoursePractice({ pack, curriculum, practice, references, review });

// Linear Pad renders each trace as a Doodles step and refuses a catalog whose
// steps overflow these layout limits.
test('practice replays fit the Doodles layout', () => {
  for (const { meta, trace, similar } of practice) {
    assert.ok(meta.title.length <= 40, `${meta.id}: title`);
    assert.ok(meta.summary.length <= 80, `${meta.id}: summary`);
    assert.ok(['Easy', 'Medium', 'Hard'].includes(meta.difficulty), `${meta.id}: difficulty`);
    assert.ok(similar.length <= 6 && new Set(similar).size === similar.length, meta.id);
    assert.ok(trace.length >= 4 && trace.length <= 11, `${meta.id}: frames`);
    for (const { label, explanation, rows } of trace) {
      const where = `${meta.id}/${label}`;
      assert.ok(label.length <= 22, `${where}: label`);
      assert.ok(explanation.length <= 280, `${where}: explanation`);
      assert.ok(!/\[\[|\]\]|\*\*/.test(explanation), `${where}: markup characters`);
      assert.ok(rows.length >= 1 && rows.length <= 3, `${where}: rows`);
      for (const [rowLabel, values] of rows) {
        assert.ok(rowLabel.length <= 10, `${where}: row label ${rowLabel}`);
        assert.ok(values.length >= 1 && values.length <= (rows.length === 1 ? 14 : 12), where);
        for (const value of values) {
          assert.ok(
            typeof value === 'string' ? value.length <= 4 : Number.isFinite(value),
            `${where}: cell ${value}`,
          );
        }
      }
    }
  }
});

test('practice references cover edge cases beyond the sample', () => {
  for (const { meta, sample } of practice) {
    const { cases } = references[meta.id];
    assert.ok(cases.length >= 3, meta.id);
    assert.ok(cases.every(({ stdin }) => stdin !== sample.stdin), meta.id);
  }
});
