import type { GoTinyLessonSpec, GoTinyTopicMeta } from './goLessonFactory.js';

export const graphsTraversalMeta: GoTinyTopicMeta = {
    id: 'go-graphs-traversal',
    title: 'Graphs & Traversal',
    summary: 'Adjacency lists, BFS families, recursive DFS, and topological order.',
  };

export const graphsTraversalSpecs: GoTinyLessonSpec[] = [
  {
    id: 'go-tiny-adjacency-lists',
    topicId: 'go-graphs-traversal',
    title: 'Adjacency lists and indegrees',
    summary: 'Build directed or undirected graphs with nested slices and explicit degree counts.',
    estimatedMinutes: 7,
    tags: ['go', 'graph', 'adjacency-list'],
    intro:
      'Most Go graph solutions allocate `make([][]int, n)`. Each edge appends a neighbor; directed algorithms often update an indegree slice at the same time.',
    syntax: [
      ['`graph := make([][]int, n)`', 'Allocate one neighbor slice per node.'],
      ['`graph[from] = append(graph[from], to)`', 'Add a directed edge.'],
      ['`graph[to] = append(graph[to], from)`', 'Add the reverse edge for an undirected graph.'],
      ['`indegree[to]++`', 'Count prerequisites or incoming edges.'],
    ],
    code: `package main

import "fmt"

func main() {
	n := 4
	edges := [][2]int{{0, 1}, {0, 2}, {2, 3}}
	graph := make([][]int, n)
	indegree := make([]int, n)

	for _, edge := range edges {
		from, to := edge[0], edge[1]
		graph[from] = append(graph[from], to)
		indegree[to]++
	}

	fmt.Println(graph)
	fmt.Println(indegree)
}
`,
    expectedStdout: '[[1 2] [] [3] []]\n[0 1 1 1]\n',
    challenge: 'Make the graph undirected and remove the indegree update.',
    seenIn:
      'course scheduling, network delay, bipartite checks, tree traversals, and dependency graphs',
    variations: [
      'Use `[][]Edge` when every neighbor also has a weight.',
      'Use `map[string][]string` when node labels are sparse strings.',
      'A grid usually computes neighbors from direction offsets instead of storing an adjacency list.',
    ],
    warning:
      'Directed and undirected edge insertion differ by one reverse append. Mixing them changes the problem.',
    keyPoints: [
      'Nested slices provide compact adjacency lists for dense integer node IDs.',
      'Indegree is independent state and should be updated while ingesting edges.',
      'Weighted graphs replace an integer neighbor with a small edge struct or pair.',
    ],
  },
  {
    id: 'go-tiny-multi-source-bfs',
    topicId: 'go-graphs-traversal',
    title: 'Single-source, level, and multi-source BFS',
    summary: 'Seed one or many starting nodes and let the same queue compute nearest distances.',
    estimatedMinutes: 8,
    tags: ['go', 'bfs', 'multi-source'],
    intro:
      'Multi-source BFS is not a different algorithm. Put every distance-zero source in the initial queue, mark them all, and run the ordinary FIFO loop.',
    syntax: [
      ['`for _, source := range sources`', 'Seed every simultaneous origin.'],
      ['`distance[source] = 0`', 'Mark before enqueueing.'],
      ['`distance[next] = distance[node] + 1`', 'Advance one unweighted edge.'],
      ['`levelSize := len(queue)-head`', 'Freeze a frontier when processing by levels.'],
    ],
    code: `package main

import "fmt"

func main() {
	graph := [][]int{{1}, {0, 2}, {1, 3}, {2, 4}, {3}}
	sources := []int{0, 3}
	distance := make([]int, len(graph))
	for i := range distance {
		distance[i] = -1
	}

	queue := make([]int, 0, len(graph))
	for _, source := range sources {
		distance[source] = 0
		queue = append(queue, source)
	}

	for head := 0; head < len(queue); head++ {
		node := queue[head]
		for _, next := range graph[node] {
			if distance[next] != -1 {
				continue
			}
			distance[next] = distance[node] + 1
			queue = append(queue, next)
		}
	}

	fmt.Println(distance)
}
`,
    expectedStdout: '[0 1 1 0 1]\n',
    challenge: 'Remove source 3 and predict the new distances.',
    seenIn:
      'rotting-oranges waves, nearest-gate grids, shortest unweighted paths, and level-order traversal',
    variations: [
      'Queue coordinates as `[2]int{row, col}` for grids.',
      'Use a struct when state includes remaining eliminations, keys, direction, or another dimension.',
      'Store a parent slice in addition to distance when the actual shortest path is needed.',
    ],
    warning:
      'Every source must be marked before traversal begins, or sources can rediscover and enqueue one another.',
    keyPoints: [
      'One initial source gives ordinary BFS; many initial sources give nearest-source distance.',
      'The visited or distance write belongs at enqueue time.',
      'All edges must have equal cost; weighted edges require a priority queue.',
    ],
  },
  {
    id: 'go-tiny-grid-directions-flood-fill',
    topicId: 'go-graphs-traversal',
    title: 'Direction deltas make grid traversal ordinary graph traversal',
    summary:
      'Generate four neighbors, reject out-of-bounds cells, and mark each cell before enqueueing it.',
    estimatedMinutes: 9,
    tags: ['go', 'grid', 'bfs', 'flood-fill', 'bounds'],
    intro:
      'A grid is an implicit graph: every valid cell is a node and direction deltas generate its candidate edges. Check bounds before indexing, reject blocked or visited cells, and mark a cell at enqueue time so it enters the frontier once.',
    syntax: [
      [
        '`[4][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}`',
        'Store the four orthogonal direction deltas.',
      ],
      ['`nextRow := row + delta[0]`', 'Apply one row offset.'],
      ['`nextCol := col + delta[1]`', 'Apply one column offset.'],
      ['`col < len(grid[row])`', 'Use the actual row length after proving the row is valid.'],
      ['`grid[nextRow][nextCol] = 0`', 'Mark a discovered cell before enqueueing it.'],
    ],
    code: `package main

import "fmt"

func inBounds(grid [][]int, row, col int) bool {
	return row >= 0 && row < len(grid) && col >= 0 && col < len(grid[row])
}

func floodSize(grid [][]int, startRow, startCol int) int {
	if !inBounds(grid, startRow, startCol) || grid[startRow][startCol] != 1 {
		return 0
	}

	directions := [4][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}
	queue := [][2]int{{startRow, startCol}}
	grid[startRow][startCol] = 0
	size := 0

	for head := 0; head < len(queue); head++ {
		cell := queue[head]
		size++
		for _, delta := range directions {
			nextRow := cell[0] + delta[0]
			nextCol := cell[1] + delta[1]
			if !inBounds(grid, nextRow, nextCol) || grid[nextRow][nextCol] != 1 {
				continue
			}
			grid[nextRow][nextCol] = 0
			queue = append(queue, [2]int{nextRow, nextCol})
		}
	}
	return size
}

func main() {
	grid := [][]int{
		{1, 1, 0, 0},
		{0, 1, 1, 0},
		{1, 0, 1, 0},
	}
	fmt.Println(floodSize(grid, 0, 0))
	fmt.Println(grid)
	fmt.Println(floodSize(nil, 0, 0))
}
`,
    expectedStdout: '5\n[[0 0 0 0] [0 0 0 0] [1 0 0 0]]\n0\n',
    challenge:
      'Keep the input unchanged by cloning every row before the flood, then count the separate component starting at (2,0).',
    seenIn:
      'number-of-islands, word search, flood fill, shortest grid paths, connected regions, and multi-source distance waves',
    variations: [
      'Use eight deltas when diagonal movement is allowed.',
      'Replace the queue with a recursive closure or explicit stack when distance is irrelevant.',
      'Keep a separate `[][]bool` visited matrix when the input must remain unchanged.',
    ],
    warning:
      'Bounds checks must occur before any grid index. Mark at discovery time, not removal time, or several neighbors can enqueue the same cell.',
    keyPoints: [
      'Direction tables separate neighbor generation from traversal logic.',
      'Short-circuit bounds checks make indexing safe even for empty or uneven rows.',
      'In-place marking removes the need for a separate visited set when mutation is allowed.',
    ],
  },
  {
    id: 'go-tiny-dfs-topological-variants',
    topicId: 'go-graphs-traversal',
    title: 'DFS closures and topological variants',
    summary: 'Compare recursive post-order DFS with Kahn queue processing on the same DAG.',
    estimatedMinutes: 10,
    tags: ['go', 'dfs', 'topological-sort'],
    intro:
      'Go recursive closures use a two-step declaration: declare the function variable, then assign the literal so the body can call itself. Topological order can also be produced iteratively from indegrees.',
    syntax: [
      ['`var dfs func(int) bool`', 'Declare a recursive closure variable.'],
      ['`color[node] = 1`', 'Mark a node as active on the current DFS path.'],
      ['`color[next] == 1`', 'Detect a directed back edge and therefore a cycle.'],
      ['`order = append(order, node)`', 'Record DFS post-order after children.'],
      ['`if indegree[next] == 0`', 'Kahn BFS releases a dependency.'],
      ['`len(order) == len(graph)`', 'Prove Kahn processed every node.'],
    ],
    code: `package main

import "fmt"

func dfsOrder(graph [][]int) ([]int, bool) {
	color := make([]uint8, len(graph))
	postorder := make([]int, 0, len(graph))
	var dfs func(int) bool
	dfs = func(node int) bool {
		color[node] = 1
		for _, next := range graph[node] {
			if color[next] == 1 {
				return false
			}
			if color[next] == 0 && !dfs(next) {
				return false
			}
		}
		color[node] = 2
		postorder = append(postorder, node)
		return true
	}
	for node := range graph {
		if color[node] == 0 && !dfs(node) {
			return nil, false
		}
	}
	for left, right := 0, len(postorder)-1; left < right; left, right = left+1, right-1 {
		postorder[left], postorder[right] = postorder[right], postorder[left]
	}
	return postorder, true
}

func kahnOrder(graph [][]int) ([]int, bool) {
	indegree := make([]int, len(graph))
	for _, neighbors := range graph {
		for _, next := range neighbors {
			indegree[next]++
		}
	}
	queue := make([]int, 0)
	for node, degree := range indegree {
		if degree == 0 {
			queue = append(queue, node)
		}
	}
	order := make([]int, 0, len(graph))
	for head := 0; head < len(queue); head++ {
		node := queue[head]
		order = append(order, node)
		for _, next := range graph[node] {
			indegree[next]--
			if indegree[next] == 0 {
				queue = append(queue, next)
			}
		}
	}
	if len(order) != len(graph) {
		return nil, false
	}
	return order, true
}

func main() {
	graph := [][]int{{1, 2}, {3}, {3}, {}}
	dfsResult, dfsOK := dfsOrder(graph)
	kahnResult, kahnOK := kahnOrder(graph)
	fmt.Println(dfsResult, dfsOK)
	fmt.Println(kahnResult, kahnOK)

	cycle := [][]int{{1}, {2}, {0}}
	_, dfsCycleOK := dfsOrder(cycle)
	_, kahnCycleOK := kahnOrder(cycle)
	fmt.Println(dfsCycleOK, kahnCycleOK)
}
`,
    expectedStdout: '[0 2 1 3] true\n[0 1 2 3] true\nfalse false\n',
    challenge:
      'Remove edge 2→0 from the cyclic graph, then print and validate the order returned by each method.',
    seenIn:
      'course scheduling, dependency builds, cycle detection, island flood fill, and tree or graph post-order',
    variations: [
      'Three-color DFS uses `0 unseen, 1 visiting, 2 done`; an edge to visiting is a directed cycle.',
      'An explicit `[]Frame` stack avoids recursion-depth limits while preserving post-order state.',
      'Flood fill uses the same DFS closure but computes neighbors from a grid.',
    ],
    warning:
      'Topological order is usually not unique. Validate edge direction and order constraints, not one exact sequence.',
    keyPoints: [
      'Recursive closures require declaration before assignment.',
      'DFS emits reverse post-order; Kahn emits nodes as indegree reaches zero.',
      'DFS detects an active-path back edge; Kahn detects a cycle when it cannot process all nodes.',
    ],
  },
];
