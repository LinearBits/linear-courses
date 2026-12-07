import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadTrackReview } from '../scripts/course-pages.mjs';
import { courseTrackPages } from '@linearbits/plugin-sdk/course-track-review';
import animations from '../src/practice/animations.json' with { type: 'json' };
import atlas from '../src/practice/atlas.json' with { type: 'json' };
import diagrams from '../src/practice/diagrams.json' with { type: 'json' };
import jigsaws from '../src/practice/jigsaws.json' with { type: 'json' };
import memoryCards from '../src/practice/memory-cards-design.json' with { type: 'json' };
import roomsA from '../src/practice/memory-rooms-a.json' with { type: 'json' };
import roomsB from '../src/practice/memory-rooms-b.json' with { type: 'json' };
import roomsC from '../src/practice/memory-rooms-c.json' with { type: 'json' };
import featuredRooms from '../src/practice/memory-rooms-featured.json' with { type: 'json' };
import mermaids from '../src/practice/mermaids.json' with { type: 'json' };
import review from '../src/review.json' with { type: 'json' };
import { readFileSync } from 'node:fs';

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
        assert.ok(
          html?.includes('/learn/studio?item=' + encodeURIComponent(canonicalId)),
          item.id,
        );
      }
    }
  }
});

test('all Design simulations have study assets and complete practice quizzes', () => {
  const expected = atlas.map(({ id }) => id).sort();
  const rooms = { ...roomsA, ...roomsB, ...roomsC, ...featuredRooms };
  for (const table of [animations, diagrams, jigsaws, mermaids, rooms]) {
    assert.deepEqual(Object.keys(table).sort(), expected);
  }
  const canonicalId = (id) => (id === 'prep-design-lru-cache' ? 'lru-cache-core' : id);
  assert.deepEqual(Object.keys(memoryCards).sort(), expected.map(canonicalId).sort());
  const expectedPanels = [
    'Memory card',
    'Memory Room',
    'Design diagrams',
    'Mermaid blueprints',
    'Design jigsaw',
    'Practice quiz',
  ];
  for (const id of expected) {
    const canonical = canonicalId(id);
    const questions = JSON.parse(
      readFileSync(
        new URL(`../src/practice/quizzes/${animations[id]}.json`, import.meta.url),
        'utf8',
      ),
    );
    assert.ok(questions.length >= 4, id);
    assert.equal(new Set(questions.map(({ id }) => id)).size, questions.length, id);
    for (const question of questions) {
      assert.equal(question.choices.length, 4, id);
      assert.equal(question.choices.filter(({ correct }) => correct).length, 1, id);
      assert.equal(new Set(question.choices.map(({ label }) => label)).size, 4, id);
    }
    const html = pages.get(`items/${canonical}.html`);
    for (const heading of expectedPanels) assert.ok(html?.includes(`<h2>${heading}</h2>`), id);
    assert.ok(html.includes(`anim=${encodeURIComponent(canonical)}`), id);
    assert.ok(html.includes(`memroom=${encodeURIComponent(canonical)}`), id);
    assert.equal([...html.matchAll(/data-correct="true"/g)].length, questions.length, id);
  }
});

test('review inventory matches primary placement and keeps lesson and Similar links', () => {
  const primaryIds = Object.keys(
    JSON.parse(readFileSync(new URL('../problem-references.json', import.meta.url), 'utf8')),
  );
  assert.deepEqual(review.problems.map(({ id }) => id).sort(), primaryIds.sort());
  for (const problem of review.problems) {
    assert.ok(problem.assets.includes('memory-room'), problem.id);
    assert.ok(
      roomsA[problem.animationIds[0]] ||
        roomsB[problem.animationIds[0]] ||
        roomsC[problem.animationIds[0]] ||
        featuredRooms[problem.animationIds[0]],
      problem.id,
    );
    assert.ok(problem.similarIds.length, problem.id);
    assert.equal(new Set(problem.similarIds).size, problem.similarIds.length, problem.id);
    assert.ok(!problem.similarIds.includes(problem.id), problem.id);
    const html = pages.get(`items/${problem.id}.html`);
    assert.ok(html?.includes('<h2>Similar problems</h2>'), problem.id);
  }
  assert.deepEqual(review.lessons[0].similarIds, ['lru-cache-core']);
  assert.ok(
    pages.get('items/design-constant-time-state.html')?.includes('lru-cache-core.html'),
  );
});
