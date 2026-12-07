import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';

export const valuesTypesTopic: MicroCodingTopicSpec = {
    id: 'python-values-types',
    title: 'Values & Types',
    summary: 'Scripts, a sorted variable shelf, numeric behavior, sentinels, and type hints.',
  };

export const valuesTypesLessons: MicroCodingLessonSpec[] = [
  {
    id: 'python-micro-complete-script-output',
    topicId: 'python-values-types',
    title: 'A complete Python script has one small entry shape',
    summary: 'Name the entry function, guard direct execution, and print deterministic output.',
    estimatedMinutes: 6,
    tags: ['script', 'output', 'entry-point'],
    intro:
      'Runnable Python can begin at the top level, but a tiny `main` function and the direct-execution guard keep reusable definitions separate from the action that produces output.',
    syntax: [
      ['`def main() -> None:`', 'Name the script entry function and its no-value return.'],
      ['`if __name__ == "__main__":`', 'Run the entry function only when this file is executed.'],
      ['`print(value)`', 'Write a readable value followed by a newline.'],
      ['`f"{name}={value}"`', 'Build formatted text from named values.'],
    ],
    code: `def main() -> None:
    language = "Python"
    lessons = 1
    ready = True

    print("Micro Coding")
    print(f"{language} lessons={lessons} ready={ready}")


if __name__ == "__main__":
    main()
`,
    expectedStdout: 'Micro Coding\nPython lessons=1 ready=True\n',
    challenge: 'Add a score variable and print it to one decimal place from the same f-string.',
    seenIn:
      'standalone exercises, command-line tools, local runners, contest harnesses, and import-safe examples',
    variations: [
      'Call a solution function from `main` when the algorithm should remain independently testable.',
      'Use top-level statements for a disposable one-file experiment.',
      'Send fields as separate arguments to `print` when custom formatting is unnecessary.',
    ],
    warning:
      'Code outside the direct-execution guard runs during import, which can create output or mutate state before a test calls anything.',
    keyPoints: [
      'A main function gives a runnable snippet a clear start.',
      'The name guard separates direct execution from importing.',
      'Deterministic output makes tiny examples easy to verify.',
    ],
  },
  {
    id: 'python-micro-variable-shelf',
    topicId: 'python-values-types',
    title: 'The Python variable shelf',
    summary: 'Scan one alphabetized shelf of 27 variable shapes reused across the solution corpus.',
    estimatedMinutes: 9,
    tags: ['variables', 'types', 'facets'],
    intro:
      'Large Python solutions repeatedly combine a small vocabulary of scalar, collection, node, and state declarations. These 27 shapes are sorted by variable name and carry a clear same-line comment for quick copying.',
    syntax: [
      ['`count = 0`', 'Integer counter, index, length, or answer.'],
      ['`values: list[int] = []`', 'Typed growable sequence, stack, queue, or result.'],
      ['`counts: dict[int, int] = {}`', 'Key-value frequency lookup.'],
      ['`seen: set[int] = set()`', 'Membership-only collection.'],
      ['`root: TreeNode | None = ...`', 'Optional reference to a node-shaped object.'],
    ],
    code: `from __future__ import annotations

from collections import deque
from dataclasses import dataclass


@dataclass
class ListNode:
    value: int
    next: ListNode | None = None


@dataclass
class State:
    node: int
    distance: int


@dataclass
class TreeNode:
    value: int
    left: TreeNode | None = None
    right: TreeNode | None = None


active = False                                     # bool: found, valid, or visited flag
adjacency = [[1, 2], [2], []]                      # list[list[int]]: graph adjacency list
answer: list[int] = []                             # list[int]: growable result sequence
cell = (1, 2)                                      # tuple[int, int]: row and column pair
children: list[TreeNode] = []                      # list[TreeNode]: node frontier or children
coordinates = [(0, 0), (1, 2)]                     # list[tuple[int, int]]: grid positions
count = 0                                          # int: counter, index, length, or answer
counts: dict[int, int] = {}                        # dict[int, int]: frequency table
directions = ((-1, 0), (1, 0), (0, -1), (0, 1))    # tuple pairs: fixed grid moves
flags = [False, True]                              # list[bool]: dense state flags
frequency = [0] * 26                               # list[int]: lowercase-letter counts
grid = [[1, 0], [0, 1]]                            # list[list[int]]: matrix or grid
groups: dict[str, list[str]] = {}                  # dict[str, list[str]]: grouped values
head: ListNode | None = ListNode(1)                # optional ListNode: linked-list head
index_by_word = {"python": 0}                      # dict[str, int]: lookup table
label = "micro"                                    # str: text or dictionary key
letter = "P"                                       # str: one-character logical symbol
mask = 1 << 3                                      # int: bit mask
memo: dict[tuple[int, int], int] = {}              # dict[tuple, int]: memoized state
min_cost = float("inf")                            # float: unreachable-cost sentinel
queue = deque([State(0, 0)])                       # deque[State]: FIFO work queue
ratio = 0.5                                        # float: average or ratio
root: TreeNode | None = TreeNode(2)                # optional TreeNode: binary-tree root
seen = {0}                                         # set[int]: membership set
stack = [1, 2]                                     # list[int]: LIFO work stack
word_bytes = bytearray(b"py")                      # bytearray: mutable byte sequence
words = ["python", "micro"]                        # list[str]: ordered text values

variables = (
    active, adjacency, answer, cell, children, coordinates, count, counts,
    directions, flags, frequency, grid, groups, head, index_by_word, label,
    letter, mask, memo, min_cost, queue, ratio, root, seen, stack, word_bytes, words,
)
print(len(variables), "micro variables")
`,
    expectedStdout: '27 micro variables\n',
    challenge:
      'Add an alphabetized `priorities` min-heap list, include it in `variables`, and update the expected count.',
    seenIn:
      'the setup of array, string, map, graph, grid, linked-list, tree, heap, BFS, DFS, and dynamic-programming solutions',
    variations: [
      'Replace a broad collection annotation with a small dataclass when each position has a distinct meaning.',
      'Use `None` for a missing node and `float("inf")` for an unreachable numeric state.',
      'Rename the same list shape to `stack`, `path`, `answer`, or `heap` according to its invariant.',
    ],
    warning:
      'A collection name does not create behavior by itself; the operations and invariants decide whether a list acts as a stack, path, result, or heap.',
    keyPoints: [
      'Large Python solutions reuse a compact set of scalar and collection shapes.',
      'Clear names explain roles while annotations document intended element types.',
      'Start with one declaration facet and add only the operations the algorithm requires.',
    ],
  },
  {
    id: 'python-micro-numbers-conversions',
    topicId: 'python-values-types',
    title: 'Numbers divide and convert deliberately',
    summary: 'Distinguish integer division, remainder, true division, and explicit parsing.',
    estimatedMinutes: 6,
    tags: ['numbers', 'conversion', 'division'],
    intro:
      'Python integers grow as needed, while `/` always produces a float and `//` performs floor division. Conversions make boundaries between text, integers, and ratios explicit.',
    syntax: [
      ['`left // right`', 'Compute floor division.'],
      ['`left % right`', 'Keep the remainder.'],
      ['`left / right`', 'Compute true floating-point division.'],
      ['`int(text)`', 'Parse a base-10 integer from text.'],
    ],
    code: `left = 7
right = 2

whole = left // right
remainder = left % right
ratio = left / right
parsed = int("42")

print(whole, remainder, ratio, parsed)
`,
    expectedStdout: '3 1 3.5 42\n',
    challenge: 'Try `left = -7`, predict both `//` and `%`, and explain their relationship.',
    seenIn:
      'binary search midpoints, bucket arithmetic, digit extraction, averages, parsers, and modular algorithms',
    variations: [
      'Use `divmod(left, right)` when quotient and remainder are both needed.',
      'Pass a base such as `int(text, 2)` when parsing non-decimal digits.',
      'Use `fractions.Fraction` when exact rational arithmetic is part of the contract.',
    ],
    warning:
      'Floor division rounds toward negative infinity, so negative operands can differ from truncation toward zero.',
    keyPoints: [
      'Python integers do not overflow at a fixed machine width.',
      'Slash and double slash express different division contracts.',
      'Explicit conversion makes input and arithmetic boundaries visible.',
    ],
  },
  {
    id: 'python-micro-none-sentinels-hints',
    topicId: 'python-values-types',
    title: 'None, sentinels, and type hints state missing values',
    summary: 'Represent absence explicitly and keep unreachable numeric states distinct.',
    estimatedMinutes: 6,
    tags: ['none', 'sentinel', 'type-hints'],
    intro:
      '`None` represents no object, while numeric sentinels such as infinity represent an object or path that exists but has no finite score yet. Type hints document the difference without changing runtime values.',
    syntax: [
      ['`value: int | None = None`', 'Allow either an integer or explicit absence.'],
      ['`value is None`', 'Test identity with the singleton absence marker.'],
      ['`best = float("inf")`', 'Start a minimum with an unreachable upper bound.'],
      ['`type(value).__name__`', 'Inspect a runtime type for a tiny diagnostic.'],
    ],
    code: `limit: int | None = None
best = float("inf")

status = "missing" if limit is None else "ready"
best = min(best, 7)

print(status, best, type(best).__name__)
`,
    expectedStdout: 'missing 7 int\n',
    challenge: 'Set `limit` to zero and prove that `is None` distinguishes it from absence.',
    seenIn: 'optional tree links, cache misses, unbounded distances, parsers, and search results',
    variations: [
      'Use a unique `object()` sentinel when `None` is itself a valid stored value.',
      'Use `-float("inf")` when maximizing a score that may be negative.',
      'Narrow an optional value with an early return before using it as a concrete type.',
    ],
    warning:
      'A truthiness check treats zero, empty collections, and None alike; use `is None` when absence is the actual condition.',
    keyPoints: [
      'None models absence rather than a numeric score.',
      'Infinity is a useful comparable sentinel for optimization problems.',
      'Type hints communicate intent but do not enforce values at runtime.',
    ],
  },
];
