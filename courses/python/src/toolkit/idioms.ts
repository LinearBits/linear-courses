import type { CourseIdiomTranslator } from '@linearbits/plugin-sdk/course-toolkit';

export const idiomTranslators: readonly CourseIdiomTranslator[] = [
    {
      id: 'python-pitfall-to-idiom',
      title: 'Unpythonic Pitfalls → Idiomatic Optimal Python',
      summary:
        'Side-by-side translations of the 9 highest-impact CPython bugs and asymptotic bottlenecks in interviews and production code.',
      beforeLabel: 'Slow / Bug-Prone Python',
      afterLabel: 'Idiomatic Optimal Python',
      pairs: [
        {
          id: 'idiom-grid-aliasing',
          title: '2D Grid Initialization Without Row Aliasing',
          category: 'References & Grids',
          metric: 'Prevents shared-row corruption',
          beforeCode: `grid = [[0] * cols] * rows
grid[0][1] = 7
# BUG: every row now has 7 at col 1!`,
          afterCode: `grid = [[0] * cols for _ in range(rows)]
grid[0][1] = 7
# Only row 0 changes; each row is distinct.`,
          whyItMatters:
            'Outer list multiplication copies the SAME inner list reference `rows` times; a list comprehension evaluates `[0] * cols` freshly per row.',
          itemId: 'python-micro-lists-and-grids',
        },
        {
          id: 'idiom-mutable-default',
          title: 'Mutable Default Argument Sentinel',
          category: 'Functions & Scope',
          metric: 'Eliminates cross-call state leak',
          beforeCode: `def add_tag(tag: str, bag: list[str] = []) -> list[str]:
    bag.append(tag)
    return bag`,
          afterCode: `def add_tag(tag: str, bag: list[str] | None = None) -> list[str]:
    if bag is None:
        bag = []
    bag.append(tag)
    return bag`,
          whyItMatters:
            'Python evaluates default arguments ONCE at `def` time and stores them on `fn.__defaults__`, so mutating `bag` leaks across future calls.',
          itemId: 'python-micro-none-sentinels-hints',
        },
        {
          id: 'idiom-bfs-deque',
          title: 'FIFO Queue Pop in Breadth-First Search',
          category: 'Queues & Graphs',
          metric: 'O(V²) -> O(V + E)',
          beforeCode: `queue = [start]
while queue:
    node = queue.pop(0)  # O(N) memmove!`,
          afterCode: `from collections import deque

queue = deque([start])
while queue:
    node = queue.popleft()  # O(1) block step`,
          whyItMatters:
            'Calling `list.pop(0)` inside a V-step BFS shifts all remaining pointers each pop, silently turning linear graph search into quadratic TLE.',
          itemId: 'python-micro-conditional-deque',
        },
        {
          id: 'idiom-string-join',
          title: 'Linear String Assembly with "".join',
          category: 'Strings & Memory',
          metric: 'O(N²) risk -> strict O(N)',
          beforeCode: `out = ""
for token in tokens:
    out = out + f"{token},"`,
          afterCode: `parts: list[str] = [f"{token}," for token in tokens]
out = "".join(parts)`,
          whyItMatters:
            '`"".join(parts)` pre-computes the exact output byte length and copies every fragment once, avoiding repeated intermediate string allocations.',
          itemId: 'python-micro-strings-bytes-parsing',
        },
        {
          id: 'idiom-late-binding-closure',
          title: 'Loop Variable Capture in Lambdas & Closures',
          category: 'Closures',
          metric: 'Fixes late-binding bug',
          beforeCode: `adders = [lambda x: x + i for i in range(3)]
# [fn(10) for fn in adders] -> [12, 12, 12]!`,
          afterCode: `adders = [lambda x, i=i: x + i for i in range(3)]
# [fn(10) for fn in adders] -> [10, 11, 12]`,
          whyItMatters:
            'Closures capture variable NAMES rather than snapshots; binding `i=i` as a default parameter snapshots each iteration’s value when the lambda is created.',
          itemId: 'python-micro-closures-nonlocal',
        },
        {
          id: 'idiom-dict-counting-grouping',
          title: 'Clean Tallying & Grouping Without Branch Boilerplate',
          category: 'Dictionaries',
          metric: '1 lookup instead of 2–3',
          beforeCode: `if key not in groups:
    groups[key] = []
groups[key].append(item)`,
          afterCode: `from collections import defaultdict

groups: defaultdict[str, list[int]] = defaultdict(list)
groups[key].append(item)
# Or for counts: counts[k] = counts.get(k, 0) + 1`,
          whyItMatters:
            '`defaultdict(list)` and `dict.get(k, 0) + 1` remove repetitive key-initialization branches so the core loop invariant stands out.',
          itemId: 'python-micro-sets-counter-grouping',
        },
        {
          id: 'idiom-set-membership',
          title: 'Hoist Repeated Membership Checks into a Set',
          category: 'Sets & Complexity',
          metric: 'O(N × M) -> O(N + M)',
          beforeCode: `hits = [x for x in stream if x in blocked_list]`,
          afterCode: `blocked = set(blocked_list)
hits = [x for x in stream if x in blocked]`,
          whyItMatters:
            '`x in list` scans linearly on every iteration; building `set(blocked_list)` once pays O(M) up front and makes every check O(1) expected.',
          itemId: 'python-micro-sets-counter-grouping',
        },
        {
          id: 'idiom-heap-tie-breaker',
          title: 'Crash-Proof Max-Heap & Tie-Breaking Tuples',
          category: 'Heaps',
          metric: 'Prevents TypeError on ties',
          beforeCode: `heapq.heappush(heap, (-priority, task_dict))
# Crashes with TypeError when two priorities tie!`,
          afterCode: `for idx, (priority, task_dict) in enumerate(tasks):
    heapq.heappush(heap, (-priority, idx, task_dict))`,
          whyItMatters:
            'Tuples compare left-to-right; a unique monotonic `idx` resolves ties before Python ever tries `<` on non-comparable payloads like `dict` or custom nodes.',
          itemId: 'python-micro-max-heap-negation',
        },
        {
          id: 'idiom-in-place-slice',
          title: 'Mutate Caller List in Place via Slice Assignment',
          category: 'Lists & References',
          metric: 'Preserves caller identity',
          beforeCode: `def drop_negatives(nums: list[int]) -> None:
    nums = [x for x in nums if x >= 0]  # Caller unchanged!`,
          afterCode: `def drop_negatives(nums: list[int]) -> None:
    nums[:] = [x for x in nums if x >= 0]`,
          whyItMatters:
            'Rebinding `nums = ...` only updates the local parameter variable; assigning to `nums[:]` replaces the slots inside the caller’s list object.',
          itemId: 'python-micro-slice-unpack-surgery',
        },
      ],
    },
  ];
