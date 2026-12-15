import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const navigation = JSON.parse(readFileSync(new URL('../src/navigation.json', import.meta.url), 'utf8'));

// Learner progress comes from the server; a status baked into the catalog shows
// every learner the same "in progress" or "todo" badge (gap analysis E18).
test('navigation carries no learner status', () => {
  const baked = [];
  for (const course of navigation.courses) {
    if ('status' in course) baked.push(course.id);
    for (const topic of course.topics) {
      if ('status' in topic) baked.push(topic.id);
      for (const item of topic.items) if ('status' in item) baked.push(item.id);
    }
  }
  assert.deepEqual(baked, []);
});
