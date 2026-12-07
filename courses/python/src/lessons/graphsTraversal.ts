import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';

export const graphsTraversalTopic: MicroCodingTopicSpec = {
    id: 'python-graphs-traversal',
    title: 'Graphs & Traversal',
    summary: 'Adjacency lists, BFS, DFS, grid movement, indegrees, and topological order.',
  };

export const graphsTraversalLessons: MicroCodingLessonSpec[] = [
  {
    id: 'python-micro-adjacency-indegrees',
    topicId: 'python-graphs-traversal',
    title: 'Adjacency lists and indegrees build from edges',
    summary: 'Translate directed edge pairs into outgoing neighbors and incoming counts.',
    estimatedMinutes: 6,
    tags: ['graph', 'adjacency', 'indegree'],
    intro:
      'An adjacency list stores only existing edges, while an indegree list counts how many prerequisites point into each node.',
    syntax: [
      ['`graph = [[] for _ in range(nodes)]`', 'Allocate one independent neighbor list per node.'],
      ['`graph[source].append(target)`', 'Store one directed edge.'],
      ['`indegree[target] += 1`', 'Count one incoming dependency.'],
      ['`for neighbor in graph[node]:`', 'Visit outgoing neighbors.'],
    ],
    code: `nodes = 3
edges = [(0, 1), (0, 2), (1, 2)]
graph = [[] for _ in range(nodes)]
indegree = [0] * nodes

for source, target in edges:
    graph[source].append(target)
    indegree[target] += 1

print(graph, indegree)
`,
    expectedStdout: '[[1, 2], [2], []] [0, 1, 2]\n',
    challenge: 'Treat every edge as undirected and remove the indegree updates.',
    seenIn:
      'BFS, DFS, dependency resolution, course scheduling, shortest paths, and component discovery',
    variations: [
      'Use a dictionary of lists when node labels are sparse or textual.',
      'Store `(neighbor, weight)` tuples for weighted edges.',
      'Use sets when duplicate edges must collapse.',
    ],
    warning:
      '`[[]] * nodes` aliases one inner list; use a comprehension to create independent neighbor lists.',
    keyPoints: [
      'Adjacency lists represent outgoing connectivity.',
      'Indegrees summarize incoming dependencies.',
      'Graph direction determines which endpoint receives each update.',
    ],
  },
  {
    id: 'python-micro-graph-bfs-dfs',
    topicId: 'python-graphs-traversal',
    title: 'BFS and DFS differ only in frontier discipline',
    summary: 'Traverse one graph with a FIFO deque and a recursive depth-first helper.',
    estimatedMinutes: 8,
    tags: ['graph', 'bfs', 'dfs', 'visited'],
    facet: 'bfs',
    intro:
      'BFS consumes oldest work for level order, while DFS follows one branch before returning. Both need the same adjacency data and a visited invariant.',
    syntax: [
      ['`queue.popleft()`', 'Consume the oldest BFS state.'],
      ['`seen.add(next_node)`', 'Mark before enqueuing.'],
      ['`def visit(node):`', 'Define a recursive DFS helper.'],
      ['`visit(next_node)`', 'Descend one unvisited edge.'],
    ],
    code: `from collections import deque


graph = [[1, 2], [3], [3], []]

queue = deque([0])
bfs_seen = {0}
bfs_order = []
while queue:
    node = queue.popleft()
    bfs_order.append(node)
    for next_node in graph[node]:
        if next_node not in bfs_seen:
            bfs_seen.add(next_node)
            queue.append(next_node)

dfs_seen: set[int] = set()
dfs_order: list[int] = []


def visit(node: int) -> None:
    dfs_seen.add(node)
    dfs_order.append(node)
    for next_node in graph[node]:
        if next_node not in dfs_seen:
            visit(next_node)


visit(0)
print(bfs_order, dfs_order)
`,
    expectedStdout: '[0, 1, 2, 3] [0, 1, 3, 2]\n',
    challenge: 'Reverse each neighbor list and predict both traversal orders.',
    seenIn:
      'connectivity, reachability, level distance, component enumeration, and dependency exploration',
    variations: [
      'Use an explicit list stack for iterative DFS.',
      'Store distances instead of a boolean seen set for unweighted shortest paths.',
      'Restart from each unseen node to cover disconnected graphs.',
    ],
    warning: 'Marking only after pop or recursive return can add the same cyclic state many times.',
    keyPoints: [
      'BFS uses FIFO order.',
      'DFS commits to one branch before backtracking.',
      'Visited state prevents cycles from repeating work.',
    ],
  },
  {
    id: 'python-micro-grid-flood-fill',
    topicId: 'python-graphs-traversal',
    title: 'Direction pairs make a grid an ordinary graph',
    summary: 'Check bounds, mark a cell, and visit four neighboring coordinates.',
    estimatedMinutes: 8,
    tags: ['grid', 'dfs', 'flood-fill'],
    facet: 'grid',
    intro:
      'Each grid cell is a node and each valid direction pair is an edge. Mark a land cell before descending so cycles through neighboring cells cannot revisit it.',
    syntax: [
      ['`directions = ((1, 0), ...)`', 'Store reusable row-column deltas.'],
      ['`0 <= row < rows`', 'Check one row boundary.'],
      ['`grid[row][column] = 0`', 'Mark the state consumed.'],
      ['`visit(row + dr, column + dc)`', 'Traverse one neighboring edge.'],
    ],
    code: `def count_islands(grid: list[list[int]]) -> int:
    rows, columns = len(grid), len(grid[0])
    directions = ((1, 0), (-1, 0), (0, 1), (0, -1))

    def visit(row: int, column: int) -> None:
        if not (0 <= row < rows and 0 <= column < columns):
            return
        if grid[row][column] == 0:
            return
        grid[row][column] = 0
        for row_delta, column_delta in directions:
            visit(row + row_delta, column + column_delta)

    islands = 0
    for row in range(rows):
        for column in range(columns):
            if grid[row][column] == 1:
                islands += 1
                visit(row, column)
    return islands


grid = [[1, 1, 0], [0, 1, 0], [1, 0, 1]]
print(count_islands(grid))
`,
    expectedStdout: '3\n',
    challenge: 'Add diagonal direction pairs and predict the new island count.',
    seenIn:
      'island counting, maze reachability, image filling, board search, and connected regions',
    variations: [
      'Use a separate seen set when the input grid must remain unchanged.',
      'Use a deque for breadth-first flood fill and shortest grid distance.',
      'Use eight direction pairs when diagonal adjacency is part of the model.',
    ],
    warning: 'Guard an empty grid before reading its first row in reusable production code.',
    keyPoints: [
      'Coordinates become graph nodes.',
      'Direction deltas enumerate local edges.',
      'Marking before traversal prevents repeated cyclic visits.',
    ],
  },
  {
    id: 'python-micro-topological-dfs',
    topicId: 'python-graphs-traversal',
    title: 'DFS postorder reverses into topological order',
    summary: 'Append a node after its dependencies, then reverse the completed list.',
    estimatedMinutes: 8,
    tags: ['graph', 'dfs', 'topological-sort'],
    facet: 'recursion',
    intro:
      'A node finishes only after every outgoing dependency finishes. Postorder therefore stores dependents before prerequisites, and reversing produces a valid topological order.',
    syntax: [
      ['`state = [0] * nodes`', 'Track unseen, visiting, and finished states.'],
      ['`state[node] = 1`', 'Mark the active recursion path.'],
      ['`order.append(node)`', 'Record a node after descendants finish.'],
      ['`order.reverse()`', 'Convert postorder to dependency order.'],
    ],
    code: `graph = [[1, 2], [3], [3], []]
state = [0] * len(graph)
order: list[int] = []


def visit(node: int) -> bool:
    if state[node] == 1:
        return False
    if state[node] == 2:
        return True
    state[node] = 1
    for next_node in graph[node]:
        if not visit(next_node):
            return False
    state[node] = 2
    order.append(node)
    return True


possible = all(visit(node) for node in range(len(graph)))
order.reverse()
print(possible, order)
`,
    expectedStdout: 'True [0, 2, 1, 3]\n',
    challenge: 'Add an edge from 3 to 0 and return an empty order when the cycle is detected.',
    seenIn:
      'course scheduling, build systems, dependency planning, cycle detection, and DAG evaluation',
    variations: [
      'Use Kahn BFS with indegrees for an iterative topological order.',
      'Store parent links to reconstruct one detected cycle.',
      'Run the helper from every unseen node for disconnected DAGs.',
    ],
    warning:
      'A simple visited boolean cannot distinguish a finished node from one active on the current recursion path.',
    keyPoints: [
      'Three colors distinguish unseen, active, and finished nodes.',
      'Postorder records a node after its dependencies.',
      'An edge to an active node proves a directed cycle.',
    ],
  },
];
