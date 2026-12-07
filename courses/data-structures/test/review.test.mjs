import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadTrackReview } from '../scripts/course-pages.mjs';
import { courseTrackPages } from '@linearbits/plugin-sdk/course-track-review';

const input = loadTrackReview();
const pages = courseTrackPages(input);

test('every topic and authored lesson is reachable in the standalone review', () => {
  const home = pages.get('index.html');
  assert.match(home, /<h1>.+<\/h1>/);
  for (const { id } of input.categories) {
    assert.ok(home.includes('topics/' + id + '.html'), id);
    assert.ok(pages.has('topics/' + id + '.html'), id);
  }
  for (const { id } of input.lessons) {
    const page = pages.get('items/' + id + '.html');
    assert.ok(page?.includes('Open in Learn'), id);
  }
});

test('review checkpoints retain every question and the published pass score', () => {
  for (const { id, passPct, questions } of [...input.checkpoints, ...input.quests]) {
    const html = pages.get('items/' + id + '.html');
    assert.ok(html, id);
    assert.ok(html.includes('data-pass="' + passPct + '"'), id);
    assert.equal([...html.matchAll(/<fieldset>/g)].length, questions.length, id);
    assert.equal([...html.matchAll(/data-correct="true"/g)].length, questions.length, id);
  }
});

test('shared practice pages keep canonical Learn links', () => {
  for (const course of input.previewCourses) {
    for (const topic of course.topics) {
      for (const item of topic.items) {
        if (item.kind !== 'problem') continue;
        const html = pages.get('items/' + item.id + '.html');
        const canonicalId = input.problems[item.id]?.canonicalId ?? item.id;
        assert.ok(html?.includes('/learn/studio?item=' + encodeURIComponent(canonicalId)), item.id);
      }
    }
  }
});
