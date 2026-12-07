import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';

export const listsGridsTopic: MicroCodingTopicSpec = {
    id: 'python-lists-grids',
    title: 'Lists & Grids',
    summary: 'List construction, copying, mutation, matrices, and prefix accumulation.',
  };

export const listsGridsLessons: MicroCodingLessonSpec[] = [
  {
    id: 'python-micro-lists-and-grids',
    topicId: 'python-lists-grids',
    title: 'Lists and nested lists hold sequences and grids',
    summary: 'Index a list, mutate a cell, and compute dimensions before traversal.',
    estimatedMinutes: 6,
    tags: ['lists', 'grid', 'indexing'],
    facet: 'grid',
    intro:
      'A Python list is a growable indexed sequence. Nest independent row lists to represent a grid, then derive row and column counts before reading a cell.',
    syntax: [
      ['`values[index]`', 'Read or replace one list element.'],
      ['`grid[row][column]`', 'Reach one cell in a nested list.'],
      ['`rows = len(grid)`', 'Count grid rows.'],
      ['`columns = len(grid[0])`', 'Count columns after proving a row exists.'],
    ],
    code: `values = [1, 2, 3]
values[1] = 9

grid = [
    [1, 2],
    [3, 4],
]
rows = len(grid)
columns = len(grid[0])

print(values, grid[rows - 1][columns - 1] + 1)
`,
    expectedStdout: '[1, 9, 3] 5\n',
    challenge: 'Append a third independent row and print its first cell.',
    seenIn:
      'array scans, dynamic-programming tables, board search, image grids, and adjacency matrices',
    variations: [
      'Use a tuple when the sequence must remain fixed after construction.',
      'Use a flat list with `row * columns + column` when contiguous storage matters.',
      'Use a list of coordinate tuples when only sparse cells need storage.',
    ],
    warning: 'Check that a grid and its first row are non-empty before reading `grid[0]`.',
    keyPoints: [
      'Lists provide indexed mutable storage.',
      'A grid is a list whose elements are independent row lists.',
      'Dimensions are part of every safe boundary check.',
    ],
  },
  {
    id: 'python-micro-list-append-copy',
    topicId: 'python-lists-grids',
    title: 'Append, alias, and copy lists deliberately',
    summary: 'Separate two names for one list from a shallow copy with independent outer storage.',
    estimatedMinutes: 7,
    tags: ['lists', 'copy', 'aliasing'],
    intro:
      'Assignment copies a reference, not list contents. Use `.copy()` or slicing when a result needs its own outer list before later appends and pops.',
    syntax: [
      ['`values.append(item)`', 'Push one element at the end.'],
      ['`values.pop()`', 'Remove and return the last element.'],
      ['`copy = values.copy()`', 'Clone the outer list.'],
      ['`alias = values`', 'Give the same list object a second name.'],
    ],
    code: `base = [1, 2]
alias = base
snapshot = base.copy()

alias.append(3)
removed = base.pop()

print(removed, base, alias, snapshot)
`,
    expectedStdout: '3 [1, 2] [1, 2] [1, 2]\n',
    challenge: 'Put a nested list inside `base` and observe what a shallow copy still shares.',
    seenIn:
      'result snapshots, backtracking paths, stack operations, cloned inputs, and state branching',
    variations: [
      'Use `values[:]` as another shallow-copy spelling.',
      'Use `copy.deepcopy` only when nested mutable objects also need independent copies.',
      'Build a transformed copy with a comprehension when values must change.',
    ],
    warning:
      'A shallow copy duplicates only the outer list; nested mutable elements remain shared.',
    keyPoints: [
      'Assignment aliases the same list object.',
      'Append and pop mutate that shared object.',
      'A snapshot needs independent storage before future mutations.',
    ],
  },
  {
    id: 'python-micro-enumerate-mutation',
    topicId: 'python-lists-grids',
    title: 'Enumerate when mutation needs indexes',
    summary: 'Pair each list value with its index and write replacements in place.',
    estimatedMinutes: 6,
    tags: ['lists', 'enumerate', 'comprehension'],
    intro:
      '`enumerate` exposes both position and value without a manual counter. Write through the index when the original list must change; use a comprehension when a new list is clearer.',
    syntax: [
      ['`for index, value in enumerate(values):`', 'Iterate with both position and value.'],
      ['`values[index] = replacement`', 'Mutate the original position.'],
      ['`[value for value in values if keep]`', 'Build a filtered list.'],
      ['`range(len(values))`', 'Iterate indexes when values are not needed directly.'],
    ],
    code: `values = [2, 4, 6]

for index, value in enumerate(values):
    values[index] = value * 2

large = [value for value in values if value >= 8]
print(values, large)
`,
    expectedStdout: '[4, 8, 12] [8, 12]\n',
    challenge:
      'Use `enumerate(values, start=1)` to print one-based positions without changing the list.',
    seenIn:
      'in-place normalization, index maps, output placement, matrix updates, and filtered results',
    variations: [
      'Unpack structured elements directly inside the loop header.',
      'Use a generator expression when the consumer accepts an iterator.',
      'Use a comprehension instead of mutation when preserving the input contract matters.',
    ],
    warning:
      'Appending or deleting while enumerating the same list can skip work or revisit unexpected positions.',
    keyPoints: [
      'Enumerate keeps indexes and values synchronized.',
      'Indexed assignment mutates the existing list.',
      'Comprehensions express independent transformed results compactly.',
    ],
  },
  {
    id: 'python-micro-prefix-accumulation',
    topicId: 'python-lists-grids',
    title: 'Prefix sums turn ranges into subtraction',
    summary: 'Build one leading-zero prefix list and answer inclusive range sums in constant time.',
    estimatedMinutes: 7,
    tags: ['prefix-sum', 'ranges', 'lists'],
    facet: 'prefix',
    intro:
      'A leading zero makes `prefix[right + 1] - prefix[left]` work for every inclusive range, including one that starts at index zero.',
    syntax: [
      ['`prefix = [0]`', 'Reserve the sum before any values.'],
      ['`prefix.append(prefix[-1] + value)`', 'Extend the running total.'],
      ['`prefix[right + 1] - prefix[left]`', 'Subtract two boundaries.'],
      ['`itertools.accumulate(values, initial=0)`', 'Use the standard iterator form.'],
    ],
    code: `values = [3, 1, 4, 1]
prefix = [0]

for value in values:
    prefix.append(prefix[-1] + value)

left, right = 1, 3
range_sum = prefix[right + 1] - prefix[left]
print(prefix, range_sum)
`,
    expectedStdout: '[0, 3, 4, 8, 9] 6\n',
    challenge: 'Answer the range from index zero through two using the same subtraction formula.',
    seenIn:
      'range-sum queries, subarray counts, sweep-line balances, weighted sampling, and cumulative frequencies',
    variations: [
      'Use prefix XOR when the reversible operation is XOR instead of addition.',
      'Build one extra row and column for two-dimensional prefix sums.',
      'Use `accumulate` when the explicit construction loop adds no teaching value.',
    ],
    warning:
      'The right boundary needs `+ 1` because the prefix list stores sums before each original index.',
    keyPoints: [
      'A leading identity value simplifies boundary cases.',
      'Every prefix element summarizes an initial segment.',
      'Two prefix values answer a range without rescanning it.',
    ],
  },
  {
    id: 'python-micro-slice-unpack-surgery',
    topicId: 'python-lists-grids',
    title: 'Starred unpacking and slice assignment reshape sequences in place',
    summary: 'Peel head and tail elements with star unpacking and splice or rotate a list in place.',
    estimatedMinutes: 7,
    tags: ['slicing', 'unpacking', 'in-place', 'lists'],
    intro:
      'A starred target captures whatever middle items remain during unpacking, while assigning to `items[left:right]` or `items[:]` mutates the existing list object so every caller reference sees the update.',
    syntax: [
      ['`head, *middle, tail = row`', 'Bind outer slots and collect remaining items into a list.'],
      ['`row[left:right] = replacement`', 'Splice a contiguous slice to any replacement length.'],
      ['`items[:] = items[k:] + items[:k]`', 'Overwrite all slots of an existing list in place.'],
      ['`row[::-1]`', 'Build a reversed shallow copy with a negative step.'],
    ],
    code: `def rotate_in_place(items: list[int], k: int) -> None:
    if not items:
        return
    k %= len(items)
    items[:] = items[k:] + items[:k]


row = [10, 20, 30, 40, 50]
head, *middle, tail = row
row[1:4] = [99]
rotate_in_place(row, 1)
print(head, middle, tail)
print(row)
`,
    expectedStdout: '10 [20, 30, 40] 50\n[99, 50, 10]\n',
    challenge: 'Delete the middle slice cleanly with `row[1:2] = []` and verify the remaining length.',
    seenIn:
      'in-place array rotations, interval merging, deque-free buffer compaction, and sequence destructuring',
    variations: [
      'Use `first, *rest = items` when only the leading element needs special handling.',
      'Assign `items[i:i] = extra` to insert multiple items at index `i` without a loop.',
      'Reverse three slices in place when auxiliary list allocation is forbidden.',
    ],
    warning:
      'Rebinding `items = items[k:] + items[:k]` inside a function only rebinds the local parameter name and leaves the caller list unchanged; use `items[:] = ...` to mutate the shared list.',
    keyPoints: [
      'A starred unpacking target always produces a list, even when zero items remain.',
      'Contiguous slice assignment can grow, shrink, or clear a region in one C-level move.',
      '`items[:] = ...` mutates the list object in place instead of rebinding the local variable.',
    ],
  },
];
