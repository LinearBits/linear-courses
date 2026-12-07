import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { loadTrackReview } from '../scripts/course-pages.mjs';
import { courseTrackPages } from '@linearbits/plugin-sdk/course-track-review';

const read = (file) => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const input = loadTrackReview();
const pages = courseTrackPages(input);
const review = input.review;
const problemRows = new Map(review.problems.map((entry) => [entry.id, entry]));

test('publishes one review row for each lesson, checkpoint, and practice reference', () => {
  assert.equal(review.schema, 1);
  assert.equal(review.packId, input.track.id);
  assert.deepEqual(
    review.lessons.map(({ id }) => id).sort(),
    read('../src/lessons.json').entries.map(({ id }) => id).sort(),
  );
  assert.deepEqual(
    [...review.checkpoints].sort(),
    [...input.checkpoints, ...input.quests].map(({ id }) => id).sort(),
  );
  assert.equal(problemRows.size, review.problems.length);
  for (const { id, similarIds } of review.lessons) {
    const html = pages.get('items/' + id + '.html');
    assert.ok(html, id);
    if (similarIds.length) {
      assert.ok(html.includes('<h2>Related practice</h2>'), id);
      for (const problemId of similarIds) {
        assert.ok(problemRows.has(problemId), id + ' → ' + problemId);
      }
    }
  }
  for (const course of [...input.courses, ...input.previewCourses]) {
    for (const { items } of course.topics) {
      for (const { id, kind } of items) {
        if (kind === 'problem' && pages.has('items/' + id + '.html')) {
          assert.ok(problemRows.has(id), id);
        }
      }
    }
  }
  for (const entry of review.problems) {
    const ref = input.problems[entry.id];
    assert.equal(entry.owner, 'library', entry.id);
    assert.ok(ref?.canonicalId && ref.title, entry.id);
    assert.deepEqual(ref.animations.map(({ id }) => id), entry.animationIds, entry.id);
    assert.ok(entry.animationIds.length > 0, entry.id);
    for (const relatedId of entry.similarIds) {
      assert.ok(input.problems[relatedId]?.canonicalId, entry.id + ' → ' + relatedId);
    }
    const html = pages.get('items/' + entry.id + '.html');
    if (html) {
      for (const id of entry.animationIds) {
        assert.ok(html.includes('animv=' + encodeURIComponent(id)), entry.id + ' → ' + id);
      }
      if (entry.similarIds.length) assert.ok(html.includes('<h2>Related practice</h2>'), entry.id);
      if (input.memoryCards[ref.memoryCardId]) {
        assert.ok(entry.assets.includes('memory-card'), entry.id);
        assert.ok(html.includes('<h2>Memory card</h2>'), entry.id);
      }
    }
  }
});

test('keeps each published Memory Card family in sync with its ownership index', async () => {
  const cardIndex = read('../src/practice/memory-card-index.json');
  for (const [family, indexedCards] of Object.entries(cardIndex)) {
    const { default: cards } = await import(`@linearbits/course-algorithms/memory-cards/${family}`, {
      with: { type: 'json' },
    });
    assert.deepEqual(Object.keys(cards).sort(), [...indexedCards].sort(), family);
  }
  assert.deepEqual(
    Object.values(cardIndex).flat().sort(),
    Object.keys(input.memoryCards).sort(),
  );
  for (const [id, { recognitionCue, invariant, moves, edgeChecks }] of Object.entries(input.memoryCards)) {
    assert.ok(recognitionCue && invariant && edgeChecks.length > 0, id);
    assert.equal(moves.length, 3, id);
  }
});

test('keeps exact replay alternative indexes', () => {
  const variants = read('../src/practice/animation-variants.json');
  for (const [id, variant] of Object.entries(variants)) {
    assert.ok(variant.animations.includes(id), id);
    assert.ok(variant.animations.includes(variant.default), id);
    assert.ok(variant.animations.every((id) => variant.labels[id]), id);
    assert.equal(new Set(variant.animations).size, variant.animations.length, id);
  }
});

// Owned by the Data Structures and Design packs; Learn merges every pack's cards.
const cardsInOtherPacks = [
  'linked-list-cycle',
  'longest-substring',
  'max-subarray-sum-k',
  'minimum-window-substring-core',
  'prep-arrays-find-duplicate-number',
  'prep-arrays-find-intersection-of-two-sorted',
  'prep-arrays-merge-two-sorted-arrays',
  'prep-arrays-move-all-zeros-to-end',
  'prep-arrays-next-permutation',
  'prep-arrays-remove-duplicates-in-place',
  'prep-arrays-reverse-array',
  'prep-arrays-rotate-array',
  'prep-arrays-trap-most-water',
  'prep-design-dot-product-of-two-sparse-vectors',
  'prep-design-random-pick-with-weight',
  'prep-linked-lists-detect-loop',
  'prep-linked-lists-find-intersection-of-two-lists',
  'prep-linked-lists-merge-two-sorted-lists',
  'prep-stacks-queues-find-max-in-sliding-window',
  'prep-stacks-queues-trapping-rain-water',
  'prep-strings-find-anagram-substring-indices',
  'prep-strings-find-repeated-substrings-size-k',
  'prep-strings-longest-happy-string',
  'prep-strings-longest-palindromic-substring',
  'prep-strings-minimum-time-to-make-rope-colorful',
  'prep-strings-reverse-words',
  'prep-strings-reverse-words-in-a-string',
  'prep-strings-shortest-subarray-contains-all',
  'prep-strings-shortest-way-to-form-string',
  'prep-trees-lowest-common-ancestor-of-a-binary-tree-iii',
  'prep-trees-path-sum-to-k',
  'two-sum-sorted',
  'valid-palindrome-core',
];
// Learn library problems this course does not place.
const cardsWithoutPlacement = [
  'prep-math-find-missing-number',
  'prep-math-is-binary',
  'prep-math-multiply-string-numbers',
  'prep-sorting-top-k-frequent-elements',
  'prep-streams-io-find-median-in-stream',
];

test('links a Memory Card to every practice problem and a problem to every card', () => {
  const linked = new Set();
  for (const entry of review.problems) {
    const cardId = input.problems[entry.id].memoryCardId;
    assert.ok(cardId, entry.id);
    assert.ok(entry.assets.includes('memory-card'), entry.id);
    linked.add(cardId);
  }
  assert.deepEqual(
    [...linked].filter((id) => !input.memoryCards[id]).sort(),
    [...cardsInOtherPacks].sort(),
  );
  assert.deepEqual(
    Object.keys(input.memoryCards).filter((id) => !linked.has(id)).sort(),
    [...cardsWithoutPlacement].sort(),
  );
});
