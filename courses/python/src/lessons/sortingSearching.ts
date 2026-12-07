import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';

export const sortingSearchingTopic: MicroCodingTopicSpec = {
    id: 'python-sorting-searching',
    title: 'Sorting & Searching',
    summary: 'Key functions, deterministic tie-breakers, bisect helpers, and manual bounds.',
  };

export const sortingSearchingLessons: MicroCodingLessonSpec[] = [
  {
    id: 'python-micro-sorting-keys',
    topicId: 'python-sorting-searching',
    title: 'Sorting keys encode primary order and tie-breakers',
    summary: 'Sort primitives in place and records with a tuple key.',
    estimatedMinutes: 7,
    tags: ['sorting', 'key', 'tuples'],
    facet: 'sorting',
    intro:
      'List sort mutates one list, while sorted returns a new list. A tuple key compares fields left to right, making deterministic tie-breakers compact and visible.',
    syntax: [
      ['`values.sort()`', 'Sort one list ascending in place.'],
      ['`sorted(values)`', 'Return a new sorted list.'],
      ['`key=lambda item: (...)`', 'Project each record to its ordering key.'],
      ['`(item[0], -item[1])`', 'Sort the first field up and the second down.'],
    ],
    code: `numbers = [4, 1, 3]
numbers.sort()

pairs = [(2, 3), (1, 4), (2, 1)]
ordered = sorted(pairs, key=lambda pair: (pair[0], -pair[1]))

print(numbers)
print(ordered)
`,
    expectedStdout: '[1, 3, 4]\n[(1, 4), (2, 3), (2, 1)]\n',
    challenge: 'Sort the pairs by second field ascending, then first field descending.',
    seenIn:
      'interval merging, scheduling, sweep lines, grouped records, ranked results, and preprocessing',
    variations: [
      'Use `reverse=True` when every key component reverses together.',
      'Use `operator.itemgetter` or `attrgetter` for direct field projection.',
      'Sort indexes instead of values when original positions must remain available.',
    ],
    warning:
      'Negating a key reverses numeric order only; strings and mixed direction fields need another key strategy.',
    keyPoints: [
      'Sort mutates while sorted creates a new list.',
      'Key functions separate ordering from stored values.',
      'Tuple keys make tie-break priority explicit.',
    ],
  },
  {
    id: 'python-micro-bisect-bounds',
    topicId: 'python-sorting-searching',
    title: 'Lower bounds by hand and with bisect_left',
    summary: 'Find the first position whose value is at least the target.',
    estimatedMinutes: 8,
    tags: ['binary-search', 'bisect', 'bounds'],
    facet: 'binary-search',
    intro:
      'A lower bound searches the half-open range `[left, right)` and returns an insertion position, including the list length when no value qualifies.',
    syntax: [
      ['`left, right = 0, len(values)`', 'Start with a half-open search range.'],
      ['`middle = left + (right - left) // 2`', 'Choose a midpoint.'],
      ['`right = middle`', 'Keep a qualifying middle position.'],
      ['`bisect_left(values, target)`', 'Use the standard lower-bound helper.'],
    ],
    code: `from bisect import bisect_left


def lower_bound(values: list[int], target: int) -> int:
    left, right = 0, len(values)
    while left < right:
        middle = left + (right - left) // 2
        if values[middle] >= target:
            right = middle
        else:
            left = middle + 1
    return left


values = [1, 3, 3, 7]
print(lower_bound(values, 3), bisect_left(values, 4), lower_bound(values, 9))
`,
    expectedStdout: '1 3 4\n',
    challenge:
      'Change the comparison to implement an upper bound after all values equal to the target.',
    seenIn:
      'first occurrence, sorted insertion, longest-increasing-subsequence tails, and answer-space search',
    variations: [
      'Use `bisect_right` for insertion after equal values.',
      'Search a numeric answer range by replacing list access with a monotonic predicate.',
      'Pass a `key` to modern bisect helpers when records expose a sortable field.',
    ],
    warning: 'The returned position may equal len(values), so validate it before indexing.',
    keyPoints: [
      'Half-open bounds avoid repeated candidates.',
      'The predicate must transition monotonically from false to true.',
      'A lower bound is an insertion position, not automatically a found match.',
    ],
  },
];
