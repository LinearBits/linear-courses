import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';

export const controlFlowTopic: MicroCodingTopicSpec = {
    id: 'python-control-flow',
    title: 'Control Flow',
    summary: 'Branches, loop forms, comprehensions, two pointers, and sliding windows.',
  };

export const controlFlowLessons: MicroCodingLessonSpec[] = [
  {
    id: 'python-micro-branches-conditions',
    topicId: 'python-control-flow',
    title: 'Branch with ordered conditions',
    summary: 'Use if, elif, else, comparisons, and a conditional expression.',
    estimatedMinutes: 6,
    tags: ['if', 'conditions', 'branching'],
    intro:
      'Python evaluates branches from top to bottom and executes the first matching body. Order narrow cases before broad ones when conditions overlap.',
    syntax: [
      ['`if condition:`', 'Enter the first true branch.'],
      ['`elif other_condition:`', 'Test another case only after earlier failures.'],
      ['`else:`', 'Handle every remaining case.'],
      ['`left if condition else right`', 'Choose one expression value.'],
    ],
    code: `def classify(value: int) -> str:
    if value < 0:
        return "negative"
    if value == 0:
        return "zero"
    return "positive"


labels = [classify(value) for value in (-2, 0, 3)]
print(labels)
`,
    expectedStdout: "['negative', 'zero', 'positive']\n",
    challenge: 'Add an even-positive category without making zero incorrectly match it.',
    seenIn: 'guard clauses, boundary classification, greedy choices, parser states, and validation',
    variations: [
      'Return early to keep the main path shallow.',
      'Use chained comparisons such as `low <= value < high` for intervals.',
      'Use structural pattern matching when data shape, not a simple predicate, drives the branch.',
    ],
    warning:
      'Reordering overlapping conditions changes behavior because only the first matching branch runs.',
    keyPoints: [
      'Condition order is part of correctness.',
      'Early returns remove unnecessary nesting.',
      'Conditional expressions are best kept to one readable choice.',
    ],
  },
  {
    id: 'python-micro-loop-forms',
    topicId: 'python-control-flow',
    title: 'For, range, while, and comprehensions cover repetition',
    summary: 'Choose direct iteration, indexed ranges, condition loops, or a constructed result.',
    estimatedMinutes: 7,
    tags: ['loops', 'range', 'while', 'comprehension'],
    intro:
      'Iterate values directly when positions do not matter, use range for arithmetic indexes, and reserve while for state that advances by a condition.',
    syntax: [
      ['`for value in values:`', 'Visit each iterable value directly.'],
      ['`for index in range(start, stop):`', 'Generate a half-open integer sequence.'],
      ['`while condition:`', 'Repeat while mutable state satisfies a predicate.'],
      ['`[expression for value in values if keep]`', 'Construct a transformed or filtered list.'],
    ],
    code: `total = 0
for value in range(1, 6, 2):
    total += value

index = 0
while index < 3:
    index += 1

squares = [value * value for value in range(5) if value % 2 == 0]
print(total, index, squares)
`,
    expectedStdout: '9 3 [0, 4, 16]\n',
    challenge: 'Rewrite the while loop as a for loop and preserve its final value.',
    seenIn:
      'linear scans, binary search, pointer movement, generated candidates, and fixed repetitions',
    variations: [
      'Use `zip` to advance several aligned iterables together.',
      'Use `reversed` for descending traversal without copying.',
      'Use `break` and an attached loop `else` when success terminates a search.',
    ],
    warning:
      'Range excludes its stop value, and a while loop must advance every path that continues.',
    keyPoints: [
      'Direct iteration avoids unnecessary index bookkeeping.',
      'Range describes half-open integer bounds.',
      'While loops make state-driven termination explicit.',
    ],
  },
  {
    id: 'python-micro-two-pointers-window',
    topicId: 'python-control-flow',
    title: 'Two pointers maintain one sliding-window invariant',
    summary: 'Expand a right edge, shrink invalid prefixes, and update the best valid width.',
    estimatedMinutes: 8,
    tags: ['two-pointers', 'sliding-window', 'set'],
    facet: 'two-pointers',
    intro:
      'The right pointer introduces one value. The left pointer moves only enough to restore validity, so each position enters and leaves the window at most once.',
    syntax: [
      ['`for right, value in enumerate(values):`', 'Advance the expanding edge.'],
      ['`while value in window:`', 'Shrink until the invariant is valid.'],
      ['`window.remove(values[left])`', 'Discard the outgoing value.'],
      ['`best = max(best, right - left + 1)`', 'Record the current valid width.'],
    ],
    code: `def longest_unique(text: str) -> int:
    window: set[str] = set()
    left = 0
    best = 0

    for right, letter in enumerate(text):
        while letter in window:
            window.remove(text[left])
            left += 1
        window.add(letter)
        best = max(best, right - left + 1)
    return best


print(longest_unique("abcaef"))
`,
    expectedStdout: '5\n',
    challenge: 'Return the best substring itself by storing the winning left and right bounds.',
    seenIn:
      'unique substrings, bounded-frequency windows, sorted pair scans, and minimum covering ranges',
    variations: [
      'Store last-seen indexes to jump the left boundary instead of removing one value at a time.',
      'Use a frequency dictionary when duplicates are allowed up to a limit.',
      'Move both pointers inward for sorted pair-sum and palindrome scans.',
    ],
    warning:
      'Update or remove the outgoing value before advancing left, or the window state no longer matches its bounds.',
    keyPoints: [
      'The invariant defines when shrinking stops.',
      'Monotonic pointer movement keeps total work linear.',
      'Window state must describe exactly the current half-open or inclusive bounds.',
    ],
  },
  {
    id: 'python-micro-itertools-groupby-accumulate',
    topicId: 'python-control-flow',
    title: 'Streaming runs with itertools.groupby and accumulate',
    summary: 'Collapse consecutive equal runs lazily and compute running folds in one pass.',
    estimatedMinutes: 7,
    tags: ['itertools', 'groupby', 'accumulate', 'streaming'],
    intro:
      '`itertools.groupby` yields consecutive runs sharing a key without allocating sublists up front, while `itertools.accumulate` emits every intermediate fold of sums, maxima, or custom binary operators.',
    syntax: [
      ['`groupby(signal)`', 'Yield `(key, group_iter)` for each contiguous equal run.'],
      ['`sum(1 for _ in group)`', 'Consume a lazy run iterator to count its width in O(1) space.'],
      ['`accumulate(values, initial=0)`', 'Stream running sums starting with a leading zero.'],
      ['`accumulate(values, max)`', 'Stream running prefix maxima across an iterable.'],
    ],
    code: `from itertools import accumulate, groupby


signal = [2, 2, 5, 5, 5, 1, 8, 8]
runs = [(value, sum(1 for _ in group)) for value, group in groupby(signal)]
prefix = list(accumulate([length for _, length in runs], initial=0))

print(runs)
print(prefix)
`,
    expectedStdout: '[(2, 2), (5, 3), (1, 1), (8, 2)]\n[0, 2, 5, 6, 8]\n',
    challenge: 'Group words by `key=len` with `groupby` before and after sorting by length to observe adjacency.',
    seenIn:
      'run-length encoding, plateau detection, log deduplication, monotonic envelopes, and streaming prefix scans',
    variations: [
      'Sort by the same `key` first only when you want global grouping rather than contiguous runs.',
      'Materialize `list(group)` immediately inside the loop if you need random access to the run.',
      'Pass `operator.mul` or a lambda to `accumulate` for running products or custom state transitions.',
    ],
    warning:
      '`groupby` shares the underlying stream across groups: advancing to the next `(key, group)` exhausts the previous `group` iterator, and non-adjacent equal values form separate groups.',
    keyPoints: [
      '`groupby` groups contiguous runs, making it natural for run-length and plateau problems.',
      'Consume each `group` iterator before advancing the outer `groupby` loop.',
      '`accumulate` generalizes prefix sums to any binary fold with optional `initial`.',
    ],
  },
];
