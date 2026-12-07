import type { CourseRefactorClinic } from '@linearbits/plugin-sdk/course-toolkit';

export const refactorClinics: readonly CourseRefactorClinic[] = [
    {
      id: 'python-bug-perf-clinic',
      title: 'Python Semantic Trap & Performance Refactoring Clinic',
      summary:
        'Diagnose 8 classic Python correctness traps and hidden O(N²) bottlenecks, then verify the idiomatic fix.',
      drills: [
        {
          id: 'drill-aliased-dp-grid',
          title: 'DP Table Mutates Every Row at Once',
          category: 'References & Grids',
          symptom: 'Updating `dp[0][2] = 1` sets column 2 to 1 across every single row of `dp`.',
          buggyCode: `dp = [[0] * cols] * rows
dp[0][2] = 1`,
          prompt: 'Which change gives every row its own independent list of zeros?',
          choices: [
            {
              label: 'Build rows with a list comprehension: `[[0] * cols for _ in range(rows)]`',
              correct: true,
              fixedCode: `dp = [[0] * cols for _ in range(rows)]
dp[0][2] = 1`,
              feedback:
                'Each iteration of the list comprehension allocates a fresh `[0] * cols` row list, eliminating cross-row aliasing.',
            },
            {
              label: 'Call `dp = list([[0] * cols] * rows)` to copy the outer list',
              feedback:
                '`list(...)` only shallow-copies the outer container; all row slots still reference the same inner list.',
            },
            {
              label: 'Write `dp = ([0] * cols) * rows` with parentheses',
              feedback:
                'Multiplying one flat list by `rows` produces a 1D list of length `cols * rows`, not a 2D matrix.',
            },
          ],
        },
        {
          id: 'drill-bfs-pop-zero',
          title: 'Shortest-Path BFS Times Out on 50,000 Nodes',
          category: 'Queues & Complexity',
          symptom: 'Algorithm visits each vertex once, yet runtime scales quadratically as O(V²).',
          buggyCode: `frontier = [source]
seen = {source}
while frontier:
    u = frontier.pop(0)
    for v in graph[u]:
        if v not in seen:
            seen.add(v)
            frontier.append(v)`,
          prompt: 'Why is this BFS quadratic and what is the exact fix?',
          choices: [
            {
              label: '`seen` should be a sorted list searched with `bisect_left`',
              feedback:
                'Inserting into a sorted list costs O(V) shifts; `set` already gives O(1) expected membership.',
            },
            {
              label: 'Replace `list` + `pop(0)` with `collections.deque` + `popleft()`',
              correct: true,
              fixedCode: `from collections import deque

frontier = deque([source])
seen = {source}
while frontier:
    u = frontier.popleft()
    for v in graph[u]:
        if v not in seen:
            seen.add(v)
            frontier.append(v)`,
              feedback:
                '`list.pop(0)` shifts all remaining pointers in O(V); `deque.popleft()` detaches from the front 64-item block in O(1).',
            },
            {
              label: 'Use `frontier.pop()` so it runs in O(1)',
              feedback:
                '`pop()` from the right turns FIFO breadth-first order into LIFO depth-first order, breaking unweighted shortest-path guarantees.',
            },
          ],
        },
        {
          id: 'drill-mutate-while-iterating',
          title: 'Adjacent Duplicate Evens Slip Past Removal Loop',
          category: 'Iteration & Mutation',
          symptom: 'Given `nums = [2, 4, 5]`, the loop leaves `[4, 5]` behind instead of `[5]`.',
          buggyCode: `for x in nums:
    if x % 2 == 0:
        nums.remove(x)`,
          prompt: 'How do you filter `nums` in place without skipping shifted elements?',
          choices: [
            {
              label: 'Rebuild via slice assignment: `nums[:] = [x for x in nums if x % 2 != 0]`',
              correct: true,
              fixedCode: `nums[:] = [x for x in nums if x % 2 != 0]`,
              feedback:
                'A comprehension reads every element cleanly in O(N), and `nums[:] = ...` writes the survivors back into the same list object.',
            },
            {
              label: 'Loop with `for i in range(len(nums)): del nums[i]`',
              feedback:
                'Shrinking `nums` while `i` advances to the old length raises `IndexError` and still skips shifted neighbors.',
            },
            {
              label: 'Rebind `nums = [x for x in nums if x % 2 != 0]` when callers hold a reference to `nums`',
              feedback:
                'Plain `nums = ...` only rebinds the local variable; slice assignment `nums[:] = ...` is needed when callers observe `nums` in place.',
            },
          ],
        },
        {
          id: 'drill-defaultdict-read-leak',
          title: 'Read-Only Graph Degree Check Inflates Vertex Count',
          category: 'Dictionaries',
          symptom: 'Checking isolated nodes with `len(adj[node])` unexpectedly increases `len(adj)`.',
          buggyCode: `adj = defaultdict(list)
adj[1].append(2)
isolated = sum(1 for u in range(5) if len(adj[u]) == 0)
print(len(adj))  # Prints 5 instead of 1!`,
          prompt: 'How do you inspect `adj` without mutating missing keys?',
          choices: [
            {
              label: 'Convert `adj` to a `Counter` before checking `len(adj[u])`',
              feedback:
                '`Counter` is meant for integer counts, not list-valued adjacency buckets.',
            },
            {
              label: 'Check `len(adj.get(u, ())) == 0` (or `not adj.get(u)`) instead of `adj[u]`',
              correct: true,
              fixedCode: `adj = defaultdict(list)
adj[1].append(2)
isolated = sum(1 for u in range(5) if not adj.get(u))
print(len(adj))  # Stays 1`,
              feedback:
                '`dict.get()` bypasses `__missing__`, returning `None` (or your fallback) without inserting a new empty list into `adj`.',
            },
            {
              label: 'Catch `KeyError` around `adj[u]`',
              feedback:
                '`defaultdict(list)` does not raise `KeyError` on `adj[u]` — it silently calls `list()` and inserts the key!',
            },
          ],
        },
        {
          id: 'drill-counter-subtract-truthiness',
          title: 'Zeroed Counter Still Evaluates as Truthy',
          category: 'Counter & Multisets',
          symptom: 'After removing every required character, `if remaining:` still enters the failure branch.',
          buggyCode: `remaining = Counter("ab")
remaining.subtract("ab")
if remaining:
    print("still missing items!")`,
          prompt: 'Why did `if remaining:` trigger, and what fixes the multiset deficit check?',
          choices: [
            {
              label: 'Use multiset subtraction `remaining = Counter("ab") - Counter("ab")`',
              correct: true,
              fixedCode: `remaining = Counter("ab") - Counter("ab")
if remaining:
    print("still missing items!")`,
              feedback:
                '`subtract()` keeps zero and negative counts (`Counter({"a": 0, "b": 0})`, length 2 -> truthy), whereas `-` prunes non-positive keys.',
            },
            {
              label: 'Test `if len(remaining) == 0:` after `subtract`',
              feedback:
                '`len(remaining)` is still 2 because keys `"a"` and `"b"` remain stored with value `0`.',
            },
            {
              label: 'Use `remaining.clear()` before `if remaining:`',
              feedback:
                '`clear()` wipes all counts unconditionally, even when genuine deficits remain.',
            },
          ],
        },
        {
          id: 'drill-falsy-zero-sentinel',
          title: 'Valid Zero Minimum Treated as Missing',
          category: 'Sentinels & Truthiness',
          symptom: 'For `readings = [4, 0, 2]`, `best` ends up as `2` instead of `0`.',
          buggyCode: `best: int | None = None
for val in [4, 0, 2]:
    if not best or val < best:
        best = val`,
          prompt: 'What caused `best = 0` to be overwritten by `2`?',
          choices: [
            {
              label: 'In Python, `0 < 2` evaluates to `False` when `best` is typed `int | None`',
              feedback:
                'Type annotations have zero runtime effect on integer comparisons.',
            },
            {
              label: '`not best` is `True` both when `best is None` AND when `best == 0`! Test `best is None` explicitly.',
              correct: true,
              fixedCode: `best: int | None = None
for val in [4, 0, 2]:
    if best is None or val < best:
        best = val`,
              feedback:
                '`0`, `""`, and `[]` are all falsy in Python; always test optional sentinels with `is None` / `is not None`.',
            },
            {
              label: 'Initialize `best = 0` before the loop',
              feedback:
                'Initializing `best = 0` fails whenever all inputs are positive (e.g. `[4, 7]` would falsely report `0`).',
            },
          ],
        },
        {
          id: 'drill-heapreplace-unguarded',
          title: 'Top-K Stream Loses Winners When Smaller Item Arrives',
          category: 'Heaps & Streaming',
          symptom: 'On `[30, 40, 50, 5]` with `k = 3`, the heap returns `[5, 40, 50]` instead of `[30, 40, 50]`.',
          buggyCode: `heap: list[int] = []
for x in stream:
    if len(heap) < k:
        heapq.heappush(heap, x)
    else:
        heapq.heapreplace(heap, x)`,
          prompt: 'How should the `else` case update the bounded min-heap?',
          choices: [
            {
              label: 'Guard `elif x > heap[0]: heapq.heapreplace(heap, x)` (or call `heappushpop(heap, x)`)',
              correct: true,
              fixedCode: `heap: list[int] = []
for x in stream:
    if len(heap) < k:
        heapq.heappush(heap, x)
    elif x > heap[0]:
        heapq.heapreplace(heap, x)`,
              feedback:
                '`heapreplace` unconditionally evicts `heap[0]` before inserting `x`; checking `x > heap[0]` ensures only stronger items enter.',
            },
            {
              label: 'Guard `elif x < heap[0]: heapq.heapreplace(heap, x)`',
              feedback:
                'Evicting when `x < heap[0]` keeps the `k` smallest values rather than the `k` largest.',
            },
            {
              label: 'Call `heap.sort()` after each `heapreplace`',
              feedback:
                '`30` was already evicted and lost when `heapreplace(heap, 5)` ran; sorting afterward cannot recover it.',
            },
          ],
        },
        {
          id: 'drill-unhashable-cache-arg',
          title: '@functools.cache Crashes with TypeError: unhashable type: list',
          category: 'Recursion & Caching',
          symptom: 'Decorating `solve(idx, chosen_list)` raises `TypeError` on the very first call.',
          buggyCode: `@cache
def solve(idx: int, chosen: list[int]) -> int:
    if idx == n:
        return sum(chosen)
    return max(solve(idx + 1, chosen), solve(idx + 1, chosen + [vals[idx]]))`,
          prompt: 'How do you make the cached DP signature valid and fast?',
          choices: [
            {
              label: 'Convert `chosen` to `str(chosen)` on every recursive call',
              feedback:
                'Stringifying grows linearly with path length on every transition and hides the real state invariant.',
            },
            {
              label: 'Pass immutable hashable state (`tuple` or reduced scalar state) to `@cache`',
              correct: true,
              fixedCode: `@cache
def solve(idx: int, chosen: tuple[int, ...]) -> int:
    if idx == n:
        return sum(chosen)
    return max(solve(idx + 1, chosen), solve(idx + 1, (*chosen, vals[idx])))`,
              feedback:
                '`@functools.cache` keys a dict by the argument tuple, so every parameter must be hashable (`int`, `str`, `tuple`, `frozenset`).',
            },
            {
              label: 'Use `@lru_cache(maxsize=None)` instead of `@cache`',
              feedback:
                '`@cache` is already a thin wrapper over `lru_cache(maxsize=None)`; both require hashable arguments.',
            },
          ],
        },
      ],
    },
  ];
