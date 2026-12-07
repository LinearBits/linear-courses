import assert from 'node:assert/strict';
import test from 'node:test';
import { checkCoursePractice } from '@linearbits/plugin-sdk/course-practice-checks';
import pack from '../dist/index.js';
import curriculum from '../dist/curriculum.js';
import { practice } from '../dist/practice.js';
import { practiceReferences as references } from '../dist/practiceReferences.js';

import review from '../dist/course-review.json' with { type: 'json' };

checkCoursePractice({ pack, curriculum, practice, references, review });

// Learn builds each replay into a Doodles explainer and rejects text or boxes
// that would not fit its layout, so keep the authored traces within those limits.
test('practice replays fit the Learn Doodles layout', () => {
  for (const { meta, trace } of practice) {
    assert.ok(meta.title.length <= 40, `${meta.id}: title`);
    assert.ok(meta.summary.length <= 80, `${meta.id}: summary`);
    assert.ok(trace.length >= 4 && trace.length <= 11, `${meta.id}: trace length`);
    for (const { label, explanation, rows } of trace) {
      const where = `${meta.id}/${label}`;
      assert.ok(label.length <= 22, `${where}: label`);
      assert.ok(explanation.trim() && explanation.length <= 280, `${where}: explanation`);
      assert.ok(rows.length >= 1 && rows.length <= 3, `${where}: rows`);
      assert.equal(new Set(rows.map(([name]) => name)).size, rows.length, `${where}: row names`);
      for (const [name, values] of rows) {
        assert.ok(name.length <= 10, `${where}: row ${name}`);
        assert.ok(values.length >= 1 && values.length <= (rows.length === 1 ? 14 : 12), where);
        for (const value of values) {
          assert.ok(
            typeof value === 'number' ? Number.isFinite(value) : value.length <= 4,
            `${where}: ${value}`,
          );
        }
      }
    }
  }
});
