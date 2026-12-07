import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';

export const dictsSetsTopic: MicroCodingTopicSpec = {
    id: 'python-dicts-sets',
    title: 'Dictionaries & Sets',
    summary: 'Lookup, counting, grouping, membership, and nested collections.',
  };

export const dictsSetsLessons: MicroCodingLessonSpec[] = [
  {
    id: 'python-micro-dict-crud',
    topicId: 'python-dicts-sets',
    title: 'Dictionary CRUD keeps lookup explicit',
    summary: 'Insert, update, read defaults, remove keys, and test membership.',
    estimatedMinutes: 6,
    tags: ['dict', 'lookup', 'membership'],
    facet: 'maps',
    intro:
      'Dictionaries connect hashable keys to values. Bracket access is strict, while `get`, `setdefault`, membership, and `pop` make missing-key behavior explicit.',
    syntax: [
      ['`values[key] = value`', 'Insert or replace one mapping.'],
      ['`values.get(key, fallback)`', 'Read with a fallback for absence.'],
      ['`values.setdefault(key, default)`', 'Insert a default only when missing.'],
      ['`values.pop(key, fallback)`', 'Remove safely and return a fallback if absent.'],
    ],
    code: `ages: dict[str, int] = {}
ages["Ada"] = 36
ages["Lin"] = 28
ages["Ada"] += 1
grace = ages.setdefault("Grace", 0)
ages.pop("Lin")

print(ages["Ada"], grace, "Lin" in ages, len(ages))
`,
    expectedStdout: '37 0 False 2\n',
    challenge:
      'Store a real zero value and show why `key in values` differs from checking truthiness.',
    seenIn: 'memo tables, frequency maps, caches, graph adjacency, grouping, and index lookup',
    variations: [
      'Use a dictionary comprehension when every key-value pair comes from one iterable.',
      'Use `collections.defaultdict` when missing keys should create collection values.',
      'Use `collections.Counter` for direct hashable-item frequencies.',
    ],
    warning:
      'Direct bracket lookup raises KeyError for an absent key; choose strict or fallback access intentionally.',
    keyPoints: [
      'Dictionary operations make key presence a first-class condition.',
      'Get and setdefault solve different missing-key jobs.',
      'Membership distinguishes absence from a stored falsey value.',
    ],
  },
  {
    id: 'python-micro-sets-counter-grouping',
    topicId: 'python-dicts-sets',
    title: 'Sets, Counter, and defaultdict cover common collections',
    summary:
      'Model membership, count repeated values, and group items without manual initialization.',
    estimatedMinutes: 7,
    tags: ['set', 'counter', 'defaultdict', 'grouping'],
    facet: 'maps',
    intro:
      'A set stores unique keys, Counter specializes integer frequencies, and defaultdict creates a missing value before the first grouped append.',
    syntax: [
      ['`seen.add(value)`', 'Insert a unique member.'],
      ['`value in seen`', 'Test expected constant-time membership.'],
      ['`Counter(values)`', 'Count each hashable value.'],
      ['`defaultdict(list)`', 'Create an empty list for a missing group key.'],
    ],
    code: `from collections import Counter, defaultdict


seen = {2, 3}
seen.add(3)
seen.add(5)

counts = Counter("python")
groups: defaultdict[str, list[int]] = defaultdict(list)
for value in [1, 2, 3]:
    groups["even" if value % 2 == 0 else "odd"].append(value)

print(len(seen), counts["o"], groups["odd"])
`,
    expectedStdout: '3 1 [1, 3]\n',
    challenge:
      'Subtract one Counter from another and inspect which non-positive counts remain visible.',
    seenIn:
      'visited tracking, duplicate detection, character counts, anagram grouping, buckets, and sparse indexes',
    variations: [
      'Use a plain dictionary when missing-key creation should remain visible in the algorithm.',
      'Use `frozenset` when a set itself must be a dictionary key.',
      'Call `groups.setdefault(key, []).append(value)` without importing defaultdict.',
    ],
    warning:
      'Reading a missing defaultdict key mutates the dictionary by creating its default value.',
    keyPoints: [
      'Sets store membership without a separate payload.',
      'Counter turns repeated updates into a named abstraction.',
      'Defaultdict removes only the initialization branch, not the grouping invariant.',
    ],
  },
  {
    id: 'python-micro-counter-multiset-math',
    topicId: 'python-dicts-sets',
    title: 'Counter multiset operators intersect, subtract, and rank',
    summary: 'Combine frequency tables with +, -, and & while dropping non-positive counts cleanly.',
    estimatedMinutes: 7,
    tags: ['counter', 'multiset', 'frequency'],
    facet: 'maps',
    intro:
      '`collections.Counter` supports true multiset arithmetic: `&` keeps per-key minima, `|` keeps maxima, `-` subtracts and discards zero or negative counts, and `most_common(k)` ranks top frequencies.',
    syntax: [
      ['`needed & pantry`', 'Multiset intersection: `min(needed[k], pantry[k])` (> 0).'],
      ['`needed - pantry`', 'Multiset difference keeping strictly positive deficits.'],
      ['`missing.total()`', 'Sum every count in the Counter (Python 3.10+).'],
      ['`counts.most_common(2)`', 'Return the top two `(item, count)` pairs in descending order.'],
    ],
    code: `from collections import Counter


needed = Counter("aaabbc")
pantry = Counter("abcccc")

shared = needed & pantry
missing = needed - pantry
top_two = (needed + pantry).most_common(2)

print(sorted(shared.elements()), dict(missing), missing.total(), top_two)
`,
    expectedStdout: "['a', 'b', 'c'] {'a': 2, 'b': 1} 3 [('c', 5), ('a', 4)]\n",
    challenge: 'Check whether `pantry >= needed` holds before and after adding `Counter("aab")` to `pantry`.',
    seenIn:
      'anagram window matching, recipe and inventory deficits, Ransom Note checks, and top-K token tallies',
    variations: [
      'Use `pantry >= needed` (Python 3.10+) to test multiset containment directly.',
      'Use `counts.subtract(other)` only when negative balances are intentionally tracked.',
      'Pass `most_common(k)` when `k` is small so Python uses `heapq.nlargest` instead of a full sort.',
    ],
    warning:
      '`c1.subtract(c2)` mutates in place and preserves `0` and negative counts, so `bool(c1)` stays `True`; `c1 - c2` returns a new Counter with strictly positive counts.',
    keyPoints: [
      'Multiset operators (`+`, `-`, `&`, `|`) drop zero and negative results automatically.',
      '`total()` sums frequencies whereas `len()` counts distinct keys.',
      '`most_common(k)` extracts top frequencies without manual key-lambda sorting.',
    ],
  },
];
