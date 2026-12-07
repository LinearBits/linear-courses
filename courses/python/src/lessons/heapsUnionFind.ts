import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';

export const heapsUnionFindTopic: MicroCodingTopicSpec = {
    id: 'python-heaps-union-find',
    title: 'Heaps & Union-Find',
    summary: 'Separate min/max heap facets, priority tuples, and disjoint-set compression.',
  };

export const heapsUnionFindLessons: MicroCodingLessonSpec[] = [
  {
    id: 'python-micro-min-heap',
    topicId: 'python-heaps-union-find',
    title: 'Min heap: smallest value first',
    summary: 'Heapify a list, push priorities, and pop in ascending order.',
    estimatedMinutes: 7,
    tags: ['heap', 'priority-queue', 'min-heap'],
    facet: 'heap',
    intro:
      'Python heapq uses an ordinary list whose smallest element is always at index zero. Heap operations preserve that invariant without fully sorting after every update.',
    syntax: [
      ['`heapq.heapify(values)`', 'Transform a list into a min heap in place.'],
      ['`heapq.heappush(heap, value)`', 'Insert one priority.'],
      ['`heapq.heappop(heap)`', 'Remove and return the smallest value.'],
      ['`heap[0]`', 'Peek at the smallest value.'],
    ],
    code: `import heapq


heap = [5, 1, 3]
heapq.heapify(heap)
heapq.heappush(heap, 2)

order = []
while heap:
    order.append(heapq.heappop(heap))
print(order)
`,
    expectedStdout: '[1, 2, 3, 5]\n',
    challenge: 'Push zero and eight, then predict the complete pop order.',
    seenIn: 'Dijkstra, top-k tracking, scheduling, merging sorted streams, and best-first search',
    variations: [
      'Push `(priority, tie_breaker, value)` tuples for structured work.',
      'Use `heappushpop` when a fixed-size heap always receives and removes one value.',
      'Use `nsmallest` for a one-shot query when incremental updates are unnecessary.',
    ],
    warning:
      'The internal list is only partially ordered; only index zero is guaranteed to be globally smallest.',
    keyPoints: [
      'Heapq implements a min heap over a list.',
      'Push and pop preserve the heap invariant.',
      'A heap exposes the next priority without sorting every element.',
    ],
  },
  {
    id: 'python-micro-max-heap-negation',
    topicId: 'python-heaps-union-find',
    title: 'Max heap: negate priorities for largest first',
    summary:
      'Store negative numbers so the min-heap API returns original values in descending order.',
    estimatedMinutes: 7,
    tags: ['heap', 'priority-queue', 'max-heap'],
    facet: 'heap',
    intro:
      'Negation reverses numeric priority: the most negative stored number represents the largest original value. Negate once when pushing and once when reading or popping.',
    syntax: [
      ['`heapq.heappush(heap, -value)`', 'Insert a value with reversed numeric priority.'],
      ['`-heap[0]`', 'Peek at the largest original value.'],
      ['`-heapq.heappop(heap)`', 'Pop and restore the original sign.'],
      ['`(-priority, tie_breaker, item)`', 'Reverse only the primary tuple priority.'],
    ],
    code: `import heapq


heap: list[int] = []
for value in [5, 1, 3, 2]:
    heapq.heappush(heap, -value)

order = []
while heap:
    order.append(-heapq.heappop(heap))
print(order)
`,
    expectedStdout: '[5, 3, 2, 1]\n',
    challenge: 'Store `(priority, name)` work items and make equal priorities sort by name.',
    seenIn:
      'running medians, largest-first scheduling, top-k minima, greedy selection, and dual heaps',
    variations: [
      'Wrap values in an order-reversing class when priorities cannot be negated.',
      'Use separate min and max heaps for streaming medians.',
      'Use native max-heap helpers only when the deployed Python version guarantees them.',
    ],
    warning:
      'Negate consistently at every API boundary or stored and logical priorities become mixed.',
    keyPoints: [
      'Negation reverses numeric order.',
      'Heapq operations themselves remain unchanged.',
      'Keep stored priority and domain value conceptually separate.',
    ],
  },
  {
    id: 'python-micro-bounded-heapreplace-topk',
    topicId: 'python-heaps-union-find',
    title: 'Bounded top-K streams use heapreplace and heappushpop',
    summary: 'Keep a size-k min-heap sentinel at heap[0] to filter arbitrarily long streams in O(n log k).',
    estimatedMinutes: 8,
    tags: ['heap', 'top-k', 'streaming', 'heapq'],
    facet: 'heap',
    intro:
      'To retain the `k` largest items from a massive stream, keep them in a min-heap of size `k`. Its root `heap[0]` is the smallest survivor—the exact cutoff a newcomer must beat via `heapreplace`.',
    syntax: [
      ['`if len(heap) < k: heappush(heap, x)`', 'Fill the bounded heap until it reaches capacity `k`.'],
      ['`elif x > heap[0]: heapreplace(heap, x)`', 'Evict the weakest top-K survivor and insert `x` in one sift.'],
      ['`heapq.heappushpop(heap, x)`', 'Push `x` then pop the minimum in a single combined step.'],
      ['`heapq.nsmallest(k, iterable)`', 'Extract `k` smallest elements directly from a finite iterable.'],
    ],
    code: `import heapq


def top_k_stream(stream: list[int], k: int) -> list[int]:
    heap: list[int] = []
    for score in stream:
        if len(heap) < k:
            heapq.heappush(heap, score)
        elif score > heap[0]:
            heapq.heapreplace(heap, score)
    return sorted(heap, reverse=True)


scores = [14, 30, 8, 42, 25, 19, 50]
print(top_k_stream(scores, 3), heapq.nsmallest(2, scores))
`,
    expectedStdout: '[50, 42, 30] [8, 14]\n',
    challenge: 'Replace the `elif` branch with `heapq.heappushpop(heap, score)` and verify why both leave the same three survivors.',
    seenIn:
      'streaming leaderboards, k-th largest queries, closest-point searches, and memory-bounded log aggregation',
    variations: [
      'Negate values in a size-`k` heap when you need a streaming `k` smallest filter.',
      'Use `heappushpop(heap, x)` to skip the explicit `x > heap[0]` comparison when `len(heap) == k`.',
      'Sort the whole list instead when `k` is close to `n` and all items already fit in memory.',
    ],
    warning:
      '`heapreplace(heap, x)` pops `heap[0]` unconditionally before inserting `x`; calling it without checking `x > heap[0]` evicts a stronger item and corrupts the top-K set.',
    keyPoints: [
      'A min-heap of size `k` exposes the weakest top-K member at `heap[0]` in O(1) time.',
      '`heapreplace` performs one sift instead of separate `heappop` and `heappush` calls.',
      'Bounded heaps keep memory at O(k) and per-item work at O(log k) regardless of stream length.',
    ],
  },
  {
    id: 'python-micro-disjoint-set',
    topicId: 'python-heaps-union-find',
    title: 'Union-Find compresses paths and joins by size',
    summary: 'Represent component parents in lists and merge smaller roots into larger roots.',
    estimatedMinutes: 8,
    tags: ['union-find', 'dsu', 'components'],
    facet: 'union-find',
    intro:
      'A disjoint-set structure stores one parent and size per element. Find compresses paths to a root, and union attaches the smaller component to the larger.',
    syntax: [
      ['`parent = list(range(size))`', 'Start each element as its own root.'],
      ['`parent[node] = parent[parent[node]]`', 'Compress one path step.'],
      ['`root_left = find(left)`', 'Resolve a component representative.'],
      ['`sizes[root] += sizes[child]`', 'Update the merged component size.'],
    ],
    code: `class DisjointSet:
    def __init__(self, size: int):
        self.parent = list(range(size))
        self.sizes = [1] * size

    def find(self, node: int) -> int:
        while node != self.parent[node]:
            self.parent[node] = self.parent[self.parent[node]]
            node = self.parent[node]
        return node

    def union(self, left: int, right: int) -> bool:
        root_left = self.find(left)
        root_right = self.find(right)
        if root_left == root_right:
            return False
        if self.sizes[root_left] < self.sizes[root_right]:
            root_left, root_right = root_right, root_left
        self.parent[root_right] = root_left
        self.sizes[root_left] += self.sizes[root_right]
        return True


dsu = DisjointSet(4)
dsu.union(0, 1)
dsu.union(2, 3)
dsu.union(1, 2)
root = dsu.find(0)
print(dsu.find(0) == dsu.find(3), dsu.sizes[root])
`,
    expectedStdout: 'True 4\n',
    challenge: 'Track a component count and decrement it only when union joins two roots.',
    seenIn:
      'connectivity queries, cycle detection, Kruskal minimum spanning trees, accounts, and grouping',
    variations: [
      'Use recursive find with full path compression.',
      'Join by rank instead of stored component size.',
      'Store a dictionary parent map when elements are sparse strings or tuples.',
    ],
    warning: 'Update size only on the surviving root and only when two distinct components merge.',
    keyPoints: [
      'Every component is represented by one root.',
      'Path compression shortens future find operations.',
      'Union by size prevents tall parent chains.',
    ],
  },
];
