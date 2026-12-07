import type { CourseDecisionTree } from '@linearbits/plugin-sdk/course-toolkit';

export const decisionTree: CourseDecisionTree = {
    id: 'python-stdlib-selector',
    title: 'Python Container & Stdlib Selector',
    summary:
      'Answer 2–4 questions about your access pattern, mutability, and ordering invariant to pick the exact CPython container or stdlib helper.',
    rootId: 'root',
    nodes: {
      root: {
        prompt: 'What is the primary operation driving your algorithm?',
        context:
          'Choose the dominant access or update invariant so CPython works with your data layout instead of fighting it.',
        options: [
          { label: 'Sequential ends, FIFO queues, or sliding-window indices', nextId: 'seq-ends' },
          { label: 'Key lookup, frequency counting, or membership testing', nextId: 'hash-family' },
          { label: 'Dynamic min/max priority extraction or sorted-array bounds', nextId: 'order-family' },
          { label: 'Recursive DP memoization or lazy streaming transformations', nextId: 'compute-family' },
        ],
      },
      'seq-ends': {
        prompt: 'Which ends of the sequence mutate during execution?',
        context: 'CPython list is an over-allocated PyObject* array; collections.deque is a doubly-linked chain of 64-item blocks.',
        options: [
          {
            label: 'Only the right end mutates (LIFO stack, append, random indexing)',
            result: {
              title: 'Built-in list (append / pop)',
              complexity: 'O(1) amortized end · O(1) index',
              recommendation:
                'Use a plain list for stacks, dynamic buffers, and random index reads. Avoid pop(0) or insert(0, x), which shift every pointer via memmove.',
              snippet: 'stack: list[int] = []\nstack.append(x)\ntop = stack.pop()',
              itemIds: ['python-micro-list-stack', 'python-micro-list-append-copy', 'ext-python-undo-redo'],
            },
          },
          { label: 'Both ends mutate (BFS frontier, FIFO queue, monotonic window)', nextId: 'deque-role' },
          { label: 'Fixed-shape record or hashable composite key that never mutates', nextId: 'tuple-or-slice' },
        ],
      },
      'deque-role': {
        prompt: 'Do you also need a bounded ring buffer or monotonic invariant?',
        options: [
          {
            label: 'Standard FIFO frontier or level-order BFS queue',
            result: {
              title: 'collections.deque',
              complexity: 'O(1) append / popleft',
              recommendation:
                'Use deque whenever items enter on one side and leave from the other. Never index the middle of a large deque in a tight loop (O(N) walk).',
              snippet: 'from collections import deque\nqueue = deque([start])\nnode = queue.popleft()',
              itemIds: ['python-micro-conditional-deque', 'python-micro-multi-source-bfs', 'ext-python-metro-route'],
            },
          },
          {
            label: 'Sliding-window min/max or fixed-history ring buffer',
            result: {
              title: 'Monotonic deque of indices (or deque(maxlen=k))',
              complexity: 'O(N) total across window',
              recommendation:
                'Store indices in a deque, pop expired front indices outside [i - k + 1, i], and pop dominated back values before appending i.',
              snippet:
                'while dq and dq[0] <= i - k:\n    dq.popleft()\nwhile dq and nums[dq[-1]] >= nums[i]:\n    dq.pop()\ndq.append(i)',
              itemIds: ['python-micro-monotonic-deque', 'ext-python-window-coolest'],
            },
          },
        ],
      },
      'tuple-or-slice': {
        prompt: 'Are you storing an immutable composite key or reshaping a mutable list in place?',
        options: [
          {
            label: 'Immutable coordinate, DP cache key, or lexicographic sort key',
            result: {
              title: 'tuple (or @dataclass(frozen=True, slots=True))',
              complexity: 'O(k) hash · compact fixed slots',
              recommendation:
                'Tuples are immutable and hashable whenever their elements are hashable, making them ideal dict/set keys and heapq priority wrappers.',
              snippet: 'visited: set[tuple[int, int]] = {(0, 0)}\nkey = (-score, name)',
              itemIds: ['python-micro-function-contracts', 'python-micro-sorting-keys', 'ext-python-leaderboard-ranks'],
            },
          },
          {
            label: 'Splicing or rotating an existing caller-visible list in place',
            result: {
              title: 'Slice assignment (items[l:r] = ... / items[:] = ...)',
              complexity: 'O(N) C-level pointer shift',
              recommendation:
                'Assign to items[:] or items[l:r] to mutate the existing list object in place rather than rebinding a local variable.',
              snippet: 'items[:] = items[k:] + items[:k]\nhead, *middle, tail = items',
              itemIds: ['python-micro-slice-unpack-surgery', 'ext-python-splice-commands'],
            },
          },
        ],
      },
      'hash-family': {
        prompt: 'Do keys map to associated values, integer counts, or pure presence?',
        options: [
          { label: 'Pure membership / deduplication / set algebra', nextId: 'set-mutability' },
          { label: 'Frequency counting or multiset deficits', nextId: 'counter-kind' },
          { label: 'Key -> single value or key -> grouped collection', nextId: 'dict-grouping' },
        ],
      },
      'set-mutability': {
        prompt: 'Does the set itself need to be stored inside another set or used as a dict key?',
        options: [
          {
            label: 'No — ordinary mutable visited or seen collection',
            result: {
              title: 'set',
              complexity: 'O(1) expected add / remove / in',
              recommendation:
                'Convert repeated membership targets from list to set once before looping to turn O(N*M) scans into O(N+M) hash probes.',
              snippet: 'seen: set[int] = set()\nif x not in seen:\n    seen.add(x)',
              itemIds: ['python-micro-sets-counter-grouping'],
            },
          },
          {
            label: 'Yes — canonical unordered state key for memoization or graph states',
            result: {
              title: 'frozenset',
              complexity: 'O(1) cached hash after creation',
              recommendation:
                'frozenset freezes membership so an unordered group of hashable items can serve as a dict key or @cache argument.',
              snippet: 'signature = frozenset(active_nodes)\nmemo[signature] = best',
              itemIds: ['python-micro-sets-counter-grouping', 'python-micro-recursion-cache'],
            },
          },
        ],
      },
      'counter-kind': {
        prompt: 'Do you need multiset arithmetic (& / - / most_common) or simple key tallies?',
        options: [
          {
            label: 'Multiset deficits, intersections, or top-K frequencies',
            result: {
              title: 'collections.Counter',
              complexity: 'O(N) build · O(N log k) most_common(k)',
              recommendation:
                'Use Counter for one-line tallying, c1 - c2 positive deficit pruning, c1 & c2 intersection, and c.total() frequency sums.',
              snippet: 'from collections import Counter\ndeficit = Counter(needed) - Counter(stock)',
              itemIds: ['python-micro-counter-multiset-math', 'ext-python-badge-kits'],
            },
          },
          {
            label: 'Single-key counter inside a tight hot loop with zero import overhead',
            result: {
              title: 'dict.get(key, 0) + 1',
              complexity: 'O(1) expected read + write',
              recommendation:
                'Plain dict with counts.get(k, 0) + 1 avoids subclass method overhead and never inserts keys on read-only checks.',
              snippet: 'counts[x] = counts.get(x, 0) + 1',
              itemIds: ['python-micro-dict-crud'],
            },
          },
        ],
      },
      'dict-grouping': {
        prompt: 'Are you grouping multiple items per key or storing explicit key-value records?',
        options: [
          {
            label: 'Appending into per-key lists or sets (adjacency lists, anagram buckets)',
            result: {
              title: 'collections.defaultdict(list) (or defaultdict(set))',
              complexity: 'O(1) expected append per edge/item',
              recommendation:
                'defaultdict(list) creates missing buckets automatically on first touch. Avoid reading unknown keys after construction unless mutation is intended.',
              snippet:
                'from collections import defaultdict\ngraph: defaultdict[int, list[int]] = defaultdict(list)\ngraph[u].append(v)',
              itemIds: ['python-micro-sets-counter-grouping', 'python-micro-adjacency-indegrees'],
            },
          },
          {
            label: 'Explicit CRUD lookup where missing keys must not auto-populate',
            result: {
              title: 'dict (with .get() and in)',
              complexity: 'O(1) expected lookup, preserves insertion order',
              recommendation:
                'CPython 3.7+ dicts preserve insertion order and pack entries densely. Use `k in d` to distinguish missing keys from stored None or 0.',
              snippet: 'val = cache.get(key)\nif key in cache:\n    ...',
              itemIds: ['python-micro-dict-crud'],
            },
          },
        ],
      },
      'order-family': {
        prompt: 'Is the data static/sorted up front, or do items arrive and depart dynamically by priority?',
        options: [
          { label: 'Dynamic arrivals and priority pops (or streaming top-K)', nextId: 'heap-shape' },
          { label: 'Static sorted array or monotonic predicate search space', nextId: 'bisect-bound' },
        ],
      },
      'heap-shape': {
        prompt: 'Which priority pattern do you need from heapq?',
        options: [
          {
            label: 'Bounded top-K largest items from a long stream',
            result: {
              title: 'Size-k min-heap + heapq.heapreplace',
              complexity: 'O(N log k) time · O(k) memory',
              recommendation:
                'Keep k best items in a min-heap so heap[0] is the weakest survivor. Guard `if x > heap[0]: heapq.heapreplace(heap, x)`.',
              snippet:
                'if len(heap) < k:\n    heapq.heappush(heap, x)\nelif x > heap[0]:\n    heapq.heapreplace(heap, x)',
              itemIds: ['python-micro-bounded-heapreplace-topk', 'ext-python-topk-rolling-floor'],
            },
          },
          {
            label: 'Max-heap or objects that can tie on priority',
            result: {
              title: 'Priority tuple (-priority, tie_index, payload)',
              complexity: 'O(log N) push / pop · crash-proof ties',
              recommendation:
                'Negate numeric priorities for max-heap order and place a monotonic tie_index before non-comparable payloads so tuple comparison never hits payload.__lt__.',
              snippet: 'heapq.heappush(heap, (-priority, step_id, task))',
              itemIds: ['python-micro-max-heap-negation', 'python-micro-min-heap'],
            },
          },
        ],
      },
      'bisect-bound': {
        prompt: 'How should duplicate target values be handled in the sorted sequence?',
        options: [
          {
            label: 'First index >= target (lower bound / leftmost insertion slot)',
            result: {
              title: 'bisect.bisect_left(arr, target)',
              complexity: 'O(log N) comparisons',
              recommendation:
                'bisect_left lands at the first occurrence >= target. Always check `idx < len(arr) and arr[idx] == target` to confirm exact presence.',
              snippet: 'idx = bisect_left(arr, target)\nfound = idx < len(arr) and arr[idx] == target',
              itemIds: ['python-micro-bisect-bounds'],
            },
          },
          {
            label: 'First index > target (upper bound / count of items <= target)',
            result: {
              title: 'bisect.bisect_right(arr, target)',
              complexity: 'O(log N) comparisons',
              recommendation:
                'bisect_right lands just past equal items, so `bisect_right(arr, hi) - bisect_left(arr, lo)` counts items in [lo, hi] in O(log N).',
              snippet: 'in_window = bisect_right(times, hi) - bisect_left(times, lo)',
              itemIds: ['python-micro-bisect-bounds', 'ext-python-delivery-window'],
            },
          },
        ],
      },
      'compute-family': {
        prompt: 'Are you caching overlapping recursive subproblems or streaming an iterable?',
        options: [
          { label: 'Overlapping subproblems in DP / DAG search', nextId: 'dp-style' },
          { label: 'Single-pass run grouping, prefix folds, or memory-frugal pipelines', nextId: 'stream-style' },
        ],
      },
      'dp-style': {
        prompt: 'Is the state space sparse/irregular or a dense 1D/2D grid?',
        options: [
          {
            label: 'Sparse states or top-down tree/DAG transitions within recursion limits',
            result: {
              title: '@functools.cache on hashable arguments',
              complexity: 'O(states × transitions) · dict-backed memo',
              recommendation:
                'Decorate a nested helper whose parameters are ints, strs, tuples, or frozensets. Watch CPython’s default 1000-frame recursion limit on deep linear chains.',
              snippet:
                'from functools import cache\n\n@cache\ndef dfs(i: int, rem: int) -> int:\n    ...',
              itemIds: ['python-micro-recursion-cache', 'python-micro-grid-dp-memo', 'ext-python-assembly-costs'],
            },
          },
          {
            label: 'Dense sequential states where each row only reads the previous row',
            result: {
              title: 'Bottom-up rolling list DP',
              complexity: 'O(R × C) time · O(C) space, zero recursion risk',
              recommendation:
                'Iterate iteratively over a 1D list or pair of scalars to avoid Python function-call overhead, dict hashing, and RecursionError.',
              snippet: 'prev, curr = 0, 1\nfor x in nums:\n    prev, curr = curr, max(curr, prev + x)',
              itemIds: ['python-micro-rolling-dp', 'ext-python-garden-paths'],
            },
          },
        ],
      },
      'stream-style': {
        prompt: 'Do you need random-access reuse of the result or one-pass lazy consumption?',
        options: [
          {
            label: 'One-pass sum/any/all, consecutive runs, or running prefix folds',
            result: {
              title: 'Generator expression + itertools (groupby / accumulate)',
              complexity: 'O(1) auxiliary stream memory',
              recommendation:
                'Feed generator expressions directly into sum(), min(), max(), any(), or all(), and use itertools.groupby / accumulate to avoid intermediate list allocations.',
              snippet:
                'from itertools import groupby\nruns = [(k, sum(1 for _ in g)) for k, g in groupby(data)]',
              itemIds: ['python-micro-itertools-groupby-accumulate', 'ext-python-longest-flat-stretch'],
            },
          },
          {
            label: 'Materialized sequence indexed multiple times or mutated later',
            result: {
              title: 'List comprehension',
              complexity: 'O(N) C-loop build · faster than manual append',
              recommendation:
                'List comprehensions use CPython’s dedicated LIST_APPEND bytecode without method-lookup overhead on every iteration.',
              snippet: 'squares = [x * x for x in values if x > 0]',
              itemIds: ['python-micro-loop-forms', 'python-micro-enumerate-mutation'],
            },
          },
        ],
      },
    },
  };
