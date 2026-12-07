import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';

export const stacksQueuesTopic: MicroCodingTopicSpec = {
    id: 'python-stacks-queues',
    title: 'Stacks & Queues',
    summary:
      'List-backed stacks, conditional deque operations, BFS frontiers, and monotonic deques.',
  };

export const stacksQueuesLessons: MicroCodingLessonSpec[] = [
  {
    id: 'python-micro-list-stack',
    topicId: 'python-stacks-queues',
    title: 'A stack is a list with end operations',
    summary: 'Push with append, inspect the last element, and pop from the end.',
    estimatedMinutes: 5,
    tags: ['stack', 'list', 'lifo'],
    intro:
      'Python lists provide efficient append and pop at the end, making that end the natural top of a LIFO stack.',
    syntax: [
      ['`stack: list[int] = []`', 'Start an empty typed stack.'],
      ['`stack.append(value)`', 'Push one value.'],
      ['`stack[-1]`', 'Peek at the top without removal.'],
      ['`stack.pop()`', 'Remove and return the top.'],
    ],
    code: `stack: list[int] = []
for value in [3, 1, 4]:
    stack.append(value)

top = stack[-1]
removed = stack.pop()
print(top, removed, stack)
`,
    expectedStdout: '4 4 [3, 1]\n',
    challenge: 'Push 9, pop twice, and predict the remaining top.',
    seenIn:
      'iterative DFS, bracket matching, expression parsing, monotonic scans, and tree traversal',
    variations: [
      'Store tuples when each frame needs several small fields.',
      'Store dataclass instances when fields deserve names.',
      'Use deque when operations are also required at the left end.',
    ],
    warning:
      'Indexing or popping an empty list raises IndexError, so the invariant must prove non-emptiness.',
    keyPoints: [
      'The list end is the stack top.',
      'Append and pop preserve LIFO order.',
      'A stack element can represent any algorithm state.',
    ],
  },
  {
    id: 'python-micro-conditional-deque',
    topicId: 'python-stacks-queues',
    title: 'Queue: append and popleft on conditions',
    summary: 'Pop only while work exists and append only a newly discovered BFS state.',
    estimatedMinutes: 6,
    tags: ['queue', 'deque', 'bfs', 'conditions'],
    facet: 'queue',
    intro:
      'A BFS queue needs two guarded moves. The while condition proves a front item exists before popleft; the visited condition proves a neighbor deserves one append.',
    syntax: [
      ['`queue = deque([start])`', 'Seed a FIFO frontier.'],
      ['`while queue:`', 'Enter only when a pop is safe.'],
      ['`node = queue.popleft()`', 'Remove the oldest item.'],
      ['`if next_node not in seen: queue.append(next_node)`', 'Push only new work.'],
    ],
    code: `from collections import deque


graph = [[1, 2], [3], [3], []]
queue = deque([0])
seen = {0}
order: list[int] = []

while queue:  # pop only when work exists
    node = queue.popleft()
    order.append(node)

    for next_node in graph[node]:
        if next_node in seen:
            continue
        seen.add(next_node)
        queue.append(next_node)  # push only when newly discovered

print(order)
`,
    expectedStdout: '[0, 1, 2, 3]\n',
    challenge: 'Change the push condition so only even-numbered neighbors enter the queue.',
    seenIn:
      'graph BFS, level-order trees, flood fill, shortest unweighted paths, and work-list processing',
    variations: [
      'Queue coordinate tuples for grid traversal.',
      'Queue dataclass states when each search position carries several fields.',
      'Seed every valid source first for multi-source BFS.',
    ],
    warning:
      'Mark a state seen before appending it, or several parents can enqueue the same state.',
    keyPoints: [
      'The non-empty queue condition guards every popleft.',
      'The unseen condition guards every append.',
      'Changing the state type does not change FIFO operations.',
    ],
  },
  {
    id: 'python-micro-multi-source-bfs',
    topicId: 'python-stacks-queues',
    title: 'Multi-source BFS starts with every distance-zero state',
    summary: 'Seed several sources and relax each unseen neighbor exactly once.',
    estimatedMinutes: 7,
    tags: ['bfs', 'queue', 'distance'],
    facet: 'bfs',
    intro:
      'Multi-source BFS is ordinary BFS with several initial queue entries. Their distance starts at zero, so each later discovery receives the shortest distance to any source.',
    syntax: [
      ['`queue = deque(sources)`', 'Seed every starting state.'],
      ['`distance[source] = 0`', 'Mark source states discovered.'],
      ['`distance[next_node] == -1`', 'Recognize an unseen state.'],
      ['`distance[next_node] = distance[node] + 1`', 'Relax one unweighted edge.'],
    ],
    code: `from collections import deque


graph = [[1], [0, 2], [1, 3], [2]]
sources = [0, 3]
distance = [-1] * len(graph)
queue = deque(sources)

for source in sources:
    distance[source] = 0

while queue:
    node = queue.popleft()
    for next_node in graph[node]:
        if distance[next_node] != -1:
            continue
        distance[next_node] = distance[node] + 1
        queue.append(next_node)

print(distance)
`,
    expectedStdout: '[0, 1, 1, 0]\n',
    challenge: 'Add an isolated fifth node and predict its unchanged distance.',
    seenIn:
      'nearest-source distance, spreading processes, gates and rooms, grid boundaries, and parallel starts',
    variations: [
      'Capture `level_size = len(queue)` when work must be grouped by BFS depth.',
      'Store a parent array when the nearest path itself must be reconstructed.',
      'Use one source for ordinary shortest-path BFS.',
    ],
    warning:
      'Every source must be marked before traversal so one source cannot rediscover another.',
    keyPoints: [
      'All sources share distance zero.',
      'First discovery gives the shortest unweighted distance.',
      'Each state enters the queue at most once.',
    ],
  },
  {
    id: 'python-micro-monotonic-deque',
    topicId: 'python-stacks-queues',
    title: 'A monotonic deque stores useful indexes',
    summary: 'Discard expired and dominated indexes to answer window maximums in linear time.',
    estimatedMinutes: 8,
    tags: ['deque', 'monotonic', 'sliding-window'],
    facet: 'monotonic',
    intro:
      'The deque front holds the current maximum index. Expire old fronts by position and remove smaller backs that can never win a future window.',
    syntax: [
      ['`candidates[0] <= right - size`', 'The front has left the window.'],
      ['`values[candidates[-1]] <= value`', 'The back is dominated.'],
      ['`candidates.pop()`', 'Remove a dominated back index.'],
      ['`candidates.popleft()`', 'Remove an expired front index.'],
    ],
    code: `from collections import deque


def window_maximum(values: list[int], size: int) -> list[int]:
    candidates: deque[int] = deque()
    answer: list[int] = []

    for right, value in enumerate(values):
        if candidates and candidates[0] <= right - size:
            candidates.popleft()
        while candidates and values[candidates[-1]] <= value:
            candidates.pop()
        candidates.append(right)
        if right >= size - 1:
            answer.append(values[candidates[0]])
    return answer


print(window_maximum([1, 3, -1, -3, 5, 3, 6, 7], 3))
`,
    expectedStdout: '[3, 3, 5, 5, 6, 7]\n',
    challenge: 'Reverse the comparison to produce window minimums.',
    seenIn:
      'sliding-window extrema, constrained subarrays, next-greater scans, and monotonic queues',
    variations: [
      'Keep equal values by using `<` instead of `<=` when duplicate positions matter.',
      'Use the same back operations without front expiry for a monotonic stack.',
      'Store values only when position and expiry are irrelevant.',
    ],
    warning:
      'Validate a positive window size no larger than the input before relying on the output bounds.',
    keyPoints: [
      'The front expires by position.',
      'The back is pruned by value.',
      'Each index enters and leaves at most once.',
    ],
  },
];
