import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';

export const functionsRecursionTopic: MicroCodingTopicSpec = {
    id: 'python-functions-recursion',
    title: 'Functions & Recursion',
    summary: 'Signatures, unpacking, closures, recursive base cases, and caching.',
  };

export const functionsRecursionLessons: MicroCodingLessonSpec[] = [
  {
    id: 'python-micro-function-contracts',
    topicId: 'python-functions-recursion',
    title: 'Function signatures, tuples, and star arguments',
    summary: 'Return several values, unpack them, and accept a variable number of arguments.',
    estimatedMinutes: 7,
    tags: ['functions', 'tuple', 'args', 'unpacking'],
    intro:
      'A Python signature can document parameter and return types, while tuples carry several return values and `*args` collects positional inputs into one sequence.',
    syntax: [
      ['`def solve(values: list[int]) -> tuple[int, int]:`', 'Document inputs and a tuple result.'],
      ['`low, high = solve(values)`', 'Unpack returned positions by structure.'],
      ['`def total(*values: int) -> int:`', 'Collect positional arguments into a tuple.'],
      ['`total(*numbers)`', 'Expand an iterable into positional arguments.'],
    ],
    code: `def min_max(values: list[int]) -> tuple[int, int]:
    return min(values), max(values)


def total(*values: int) -> int:
    return sum(values)


numbers = [9, 2, 7]
low, high = min_max(numbers)
print(low, high, total(1, 2, 3), total(*numbers))
`,
    expectedStdout: '2 9 6 18\n',
    challenge: 'Return a third boolean that reports whether the input was already sorted.',
    seenIn:
      'search results, quotient-remainder helpers, parsed records, coordinate returns, and aggregators',
    variations: [
      'Use keyword-only parameters after `*` when call sites should name important options.',
      'Return a dataclass when several values need stable field names.',
      'Use `_` when unpacking a position the caller intentionally ignores.',
    ],
    warning:
      'Tuple unpacking requires the number of target positions to match unless one target uses starred collection.',
    keyPoints: [
      'Annotations state intent without changing Python calling behavior.',
      'Tuple returns keep related results together.',
      'Star collection and expansion are inverse operations.',
    ],
  },
  {
    id: 'python-micro-closures-nonlocal',
    topicId: 'python-functions-recursion',
    title: 'Closures retain state with nonlocal',
    summary: 'Return a function that reads and updates a captured variable.',
    estimatedMinutes: 7,
    tags: ['closures', 'nonlocal', 'lambda'],
    intro:
      'An inner function remembers names from the scope where it was created. Declare a captured name nonlocal before assigning a new value to it.',
    syntax: [
      ['`def inner(...):`', 'Create a nested function.'],
      ['`nonlocal total`', 'Bind assignment to the enclosing function scope.'],
      ['`return inner`', 'Return behavior with retained state.'],
      ['`lambda value: value * factor`', 'Create one expression-sized function.'],
    ],
    code: `def make_counter(start: int):
    total = start

    def add(delta: int) -> int:
        nonlocal total
        total += delta
        return total

    return add


counter = make_counter(10)
factor = 3
scaled = list(map(lambda value: value * factor, [1, 2, 3]))
print(counter(3), counter(-2), scaled)
`,
    expectedStdout: '13 11 [3, 6, 9]\n',
    challenge: 'Return a reset function beside add and make both closures share the same total.',
    seenIn:
      'memoized helpers, callbacks, comparator keys, stateful generators, and local traversal functions',
    variations: [
      'Capture immutable configuration without nonlocal when the inner function only reads it.',
      'Use a callable class when retained state needs several named operations.',
      'Prefer a named function over lambda when logic needs statements or documentation.',
    ],
    warning:
      'Without `nonlocal`, assigning to a captured name creates a new local binding and can raise UnboundLocalError.',
    keyPoints: [
      'Closures package behavior with their defining environment.',
      'Nonlocal makes enclosing-state mutation explicit.',
      'Lambdas are small function values, not a separate execution model.',
    ],
  },
  {
    id: 'python-micro-recursion-cache',
    topicId: 'python-functions-recursion',
    title: 'Recursive functions need base cases and cache keys',
    summary: 'Stop at small inputs and memoize repeated subproblems with functools.cache.',
    estimatedMinutes: 7,
    tags: ['recursion', 'cache', 'base-case'],
    facet: 'recursion',
    intro:
      'Every recursive call must move toward a base case. When the same immutable state recurs, `cache` stores its completed result and turns an exponential tree into a compact state graph.',
    syntax: [
      ['`if n < 2: return n`', 'Terminate at directly known states.'],
      ['`return solve(n - 1) + solve(n - 2)`', 'Combine smaller subproblems.'],
      ['`@cache`', 'Memoize results by hashable arguments.'],
      ['`solve.cache_clear()`', 'Reset retained memoized state when needed.'],
    ],
    code: `from functools import cache


@cache
def fibonacci(n: int) -> int:
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)


print(fibonacci(8))
`,
    expectedStdout: '21\n',
    challenge: 'Add a guard that rejects negative inputs before recursion begins.',
    seenIn:
      'tree traversal, Fibonacci-style recurrences, word break, grid paths, and top-down dynamic programming',
    variations: [
      'Use a manual dictionary when cache lifetime or stored values need custom control.',
      'Use `lru_cache(maxsize=...)` when old states should be evicted.',
      'Switch to an explicit stack when recursion depth can exceed the interpreter limit.',
    ],
    warning:
      'Cached arguments must be hashable, and a missing base case eventually raises RecursionError.',
    keyPoints: [
      'Base cases define both termination and known answers.',
      'Each recursive edge must reduce or otherwise progress the state.',
      'Memoization reuses completed answers for identical keys.',
    ],
  },
];
