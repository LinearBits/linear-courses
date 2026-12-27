import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { test } from 'node:test';

// Assessment-quality lint shared by the JSON packs (gap analysis E1, E2, E3):
// Pattern Quests hold 48 distinct questions, every question has a same-topic
// distractor, choice length never gives the answer away, and graded content
// cannot change without a contentVersion bump.

const ICONS = new Set([
  'bfs', 'dfs', 'binary-search', 'two-pointers', 'sliding-window', 'sorting', 'dp', 'greedy',
  'backtracking', 'union-find', 'heap', 'stack', 'queue', 'hash-map', 'trie', 'tree', 'bitmask',
  'prefix-sum', 'math', 'intervals', 'topo', 'dijkstra', 'combo', 'recursion', 'linked-list',
  'matrix', 'stream',
]);
const MAX_LONGEST_SHARE = 0.3;
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const words = (s) => new Set(norm(s).split(' ').filter((w) => w.length > 2));
const jaccard = (a, b) => {
  let shared = 0;
  for (const w of a) if (b.has(w)) shared++;
  return shared / (a.size + b.size - shared || 1);
};
const semver = (v) => {
  const m = /^(\d+)(?:\.(\d+))?(?:\.(\d+))?$/.exec(v.trim());
  return m ? `${Number(m[1])}.${Number(m[2] ?? 0)}.${Number(m[3] ?? 0)}` : v.trim();
};

/** Answer is the single longest label; answer far longer than any distractor. */
function lengthTells(choices, label = (c) => c.label) {
  const right = choices.find((c) => c.correct === true);
  const wrong = choices.filter((c) => c !== right).map((c) => label(c).length);
  const answer = label(right).length;
  return { uniquelyLongest: answer > Math.max(...wrong), excessive: answer > Math.max(...wrong) * 1.25 + 4 };
}

export function registerAssessmentQualityTests(courseTestUrl) {
  const read = (file) => JSON.parse(readFileSync(new URL(file, courseTestUrl), 'utf8'));
  const checkpoints = read('../src/checkpoints.json').entries;
  const quests = read('../src/quests.json').entries;
  const navigation = read('../src/navigation.json');
  const baselineUrl = new URL('./assessment-versions.json', courseTestUrl);

  test('every Pattern Quest holds 48 distinct questions in the server draw layout', () => {
    const seen = new Map();
    const all = [];
    for (const quest of quests) {
      assert.equal(quest.questions.length, 48, quest.id);
      quest.questions.forEach((q, i) => {
        const ordinal = String(i + 1).padStart(2, '0');
        assert.equal(q.id, `${quest.topicId}-pq-${ordinal}`, `${quest.id}: ids 01..48 are three variants of 16 shapes`);
        assert.doesNotMatch(q.prompt, /^(interview cue|pattern check)\s*:/i, q.id);
        assert.ok(q.prompt.length <= 200, `${q.id}: prompt over 200 characters`);
        const key = norm(q.prompt);
        assert.ok(!seen.has(key), `${q.id} repeats the prompt of ${seen.get(key)}`);
        seen.set(key, q.id);
        all.push({ id: q.id, quest: quest.id, words: words(q.prompt) });
      });
    }
    for (let a = 0; a < all.length; a++) {
      for (let b = a + 1; b < all.length; b++) {
        const limit = all[a].quest === all[b].quest ? 0.6 : 0.75;
        const s = jaccard(all[a].words, all[b].words);
        assert.ok(s < limit, `${all[a].id} and ${all[b].id} are near-duplicate prompts (${s.toFixed(2)})`);
      }
    }
  });

  test('every quest question is well formed and offers a same-topic distractor', () => {
    for (const quest of quests) {
      assert.ok(
        quest.questions.some(({ choices }) => choices.some(({ icon, label }) => icon === 'combo' || label.includes(' + '))),
        `${quest.id}: Learn requires at least one combo-style choice`,
      );
      for (const q of quest.questions) {
        assert.ok(q.explain.trim().length >= 40, `${q.id}: explain why the answer fits`);
        assert.ok(q.highlights.length >= 1, q.id);
        for (const cue of q.highlights) {
          assert.ok(q.prompt.toLowerCase().includes(cue.toLowerCase()), `${q.id}: highlight "${cue}" is not in the prompt`);
        }
        assert.equal(q.choices.length, 4, q.id);
        const right = q.choices.filter((c) => c.correct === true);
        assert.equal(right.length, 1, q.id);
        assert.equal(new Set(q.choices.map((c) => c.label.trim().toLowerCase())).size, 4, `${q.id}: duplicate labels`);
        for (const choice of q.choices) {
          assert.ok(ICONS.has(choice.icon), `${q.id}: unknown icon ${choice.icon}`);
          assert.ok(choice.label.length <= 60, `${q.id}: label over 60 characters`);
        }
        // E2: the answer's technique glyph must not be unique, or the icon answers the question.
        assert.ok(
          q.choices.some((c) => c !== right[0] && c.icon === right[0].icon),
          `${q.id}: no distractor shares the answer's icon "${right[0].icon}"`,
        );
      }
    }
  });

  test('choice length and position never give a quest answer away', () => {
    for (const quest of quests) {
      let longest = 0;
      const positions = [0, 0, 0, 0];
      for (const q of quest.questions) {
        const { uniquelyLongest, excessive } = lengthTells(q.choices);
        assert.ok(!excessive, `${q.id}: answer label is far longer than every distractor`);
        if (uniquelyLongest) longest++;
        positions[q.choices.findIndex((c) => c.correct === true)]++;
      }
      assert.ok(longest / quest.questions.length <= MAX_LONGEST_SHARE, `${quest.id}: answer is the longest choice in ${longest} questions`);
      assert.ok(Math.max(...positions) <= quest.questions.length * 0.4, `${quest.id}: answers bunch at one position ${positions}`);
    }
  });

  test('choice length and position never give a checkpoint answer away', () => {
    let total = 0;
    let longest = 0;
    const positions = [0, 0, 0, 0];
    for (const checkpoint of checkpoints) {
      for (const q of checkpoint.questions) {
        const right = q.choices.find((c) => c.correct === true);
        const { uniquelyLongest, excessive } = lengthTells(q.choices);
        assert.ok(!excessive, `${q.id}: answer is far longer than every distractor`);
        const shortest = Math.min(...q.choices.filter((c) => c !== right).map((c) => c.label.length));
        assert.ok(shortest * 2.2 >= right.label.length, `${q.id}: a distractor is too short to be taken seriously`);
        total++;
        if (uniquelyLongest) longest++;
        positions[q.choices.indexOf(right)]++;
      }
    }
    assert.ok(longest / total <= MAX_LONGEST_SHARE, `answer is the longest choice in ${longest} of ${total} checkpoint questions`);
    assert.ok(Math.max(...positions) <= total * 0.5, `checkpoint answers bunch at one position ${positions}`);
  });

  test('each checkpoint is served under the version it is authored with', () => {
    const placed = new Map(
      navigation.courses.flatMap(({ topics }) => topics.flatMap(({ items }) => items)).map((item) => [item.id, item]),
    );
    for (const checkpoint of checkpoints) {
      const item = placed.get(checkpoint.id);
      assert.equal(item?.kind, 'quiz', checkpoint.id);
      // The catalog serves the navigation item's contentVersion; a bump that stops
      // at checkpoints.json never reaches the API, so the two must agree.
      assert.equal(semver(item.contentVersion ?? '1'), semver(checkpoint.contentVersion), checkpoint.id);
    }
  });

  test('graded content never changes without a contentVersion bump', () => {
    const digest = (questions) => createHash('sha256').update(JSON.stringify(questions)).digest('hex').slice(0, 16);
    const current = Object.fromEntries(
      [...checkpoints, ...quests].map(({ id, contentVersion, questions }) => [id, { [contentVersion]: digest(questions) }]),
    );
    if (process.env.UPDATE_ASSESSMENT_BASELINE === '1' || !existsSync(baselineUrl)) {
      const previous = existsSync(baselineUrl) ? JSON.parse(readFileSync(baselineUrl, 'utf8')) : {};
      const merged = Object.fromEntries(
        Object.entries(current).map(([id, versions]) => [id, { ...previous[id], ...versions }]),
      );
      writeFileSync(baselineUrl, JSON.stringify(merged, null, 2) + '\n');
      return;
    }
    const baseline = JSON.parse(readFileSync(baselineUrl, 'utf8'));
    for (const [id, versions] of Object.entries(current)) {
      const [[version, hash]] = Object.entries(versions);
      const recorded = baseline[id]?.[version];
      assert.ok(
        recorded === undefined || recorded === hash,
        `${id} changed its questions but kept contentVersion ${version}: bump it, then run UPDATE_ASSESSMENT_BASELINE=1 npm test`,
      );
      assert.ok(recorded !== undefined, `${id} v${version} is not recorded: run UPDATE_ASSESSMENT_BASELINE=1 npm test`);
    }
  });
}
