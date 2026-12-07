import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';
import { javaProgram } from './javaProgram.js';

export const graphsTraversalTopic: MicroCodingTopicSpec = {
    id: 'java-graphs-traversal',
    title: 'Graphs & Traversal',
    summary: 'Adjacency lists, BFS families, grid flood fill, DFS, and topological order.',
  };

export const graphsTraversalLessons: MicroCodingLessonSpec[] = [
  {
    id: 'java-micro-adjacency-lists',
    topicId: 'java-graphs-traversal',
    title: 'Adjacency lists store only existing edges',
    summary: 'Allocate one neighbor list per node and add both directions for an undirected graph.',
    estimatedMinutes: 7,
    tags: ['graph', 'adjacency-list'],
    intro:
      'An adjacency list represents a graph as one neighbor collection per node. Add one directed edge once or an undirected edge in both directions, then traversal can iterate only the neighbors that exist.',
    syntax: [
      ['`List<List<Integer>> graph = new ArrayList<>();`', 'Create the outer node table.'],
      ['`graph.add(new ArrayList<>());`', 'Allocate one mutable neighbor list.'],
      ['`graph.get(from).add(to);`', 'Add a directed edge.'],
      ['`graph.get(to).add(from);`', 'Add the reverse undirected edge.'],
    ],
    code: javaProgram(
      `
    static List<List<Integer>> undirectedGraph(int nodeCount, int[][] edges) {
        List<List<Integer>> graph = new ArrayList<>();
        for (int node = 0; node < nodeCount; node++) {
            graph.add(new ArrayList<>());
        }
        for (int[] edge : edges) {
            int left = edge[0];
            int right = edge[1];
            graph.get(left).add(right);
            graph.get(right).add(left);
        }
        return graph;
    }

    public static void main(String[] args) {
        List<List<Integer>> graph = undirectedGraph(
            4,
            new int[][]{{0, 1}, {0, 2}, {2, 3}}
        );
        System.out.println(graph);
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '[[1, 2], [0], [0, 3], [2]]\n',
    challenge: 'Store weighted neighbors as a small `Edge` class containing `to` and `weight`.',
    seenIn:
      'BFS, DFS, shortest paths, topological order, connected components, and dependency graphs',
    variations: [
      'Use arrays of lists when node ids are dense integers.',
      'Use a map of lists when node labels are sparse strings or objects.',
      'Sort each neighbor list when traversal order must be deterministic.',
    ],
    warning: 'Adding both directions to an already-directed graph changes its reachability.',
    keyPoints: [
      'The outer index identifies a node.',
      'Each inner list contains only that node’s existing outgoing neighbors.',
      'Edge direction is determined by which neighbor lists receive an entry.',
    ],
  },
  {
    id: 'java-micro-multi-source-bfs',
    topicId: 'java-graphs-traversal',
    title: 'Multi-source BFS begins with every distance-zero state',
    summary:
      'Seed one queue with all sources, then relax unseen neighbors in increasing edge distance.',
    estimatedMinutes: 8,
    tags: ['graph', 'bfs', 'distance'],
    intro:
      'Multi-source BFS is ordinary BFS with several initial states. Give every source distance zero and enqueue all of them before traversal; the first visit to any node is then its distance from the nearest source.',
    syntax: [
      ['`Arrays.fill(distance, -1)`', 'Mark every node unseen.'],
      ['`distance[source] = 0`', 'Initialize each source.'],
      ['`queue.add(source)`', 'Seed the shared frontier.'],
      ['`distance[next] = distance[node] + 1`', 'Relax an unseen neighbor.'],
    ],
    code: javaProgram(
      `
    static int[] nearestSource(List<List<Integer>> graph, int[] sources) {
        int[] distance = new int[graph.size()];
        Arrays.fill(distance, -1);
        Deque<Integer> queue = new ArrayDeque<>();

        for (int source : sources) {
            distance[source] = 0;
            queue.add(source);
        }

        while (!queue.isEmpty()) {
            int node = queue.poll();
            for (int neighbor : graph.get(node)) {
                if (distance[neighbor] != -1) continue;
                distance[neighbor] = distance[node] + 1;
                queue.add(neighbor);
            }
        }
        return distance;
    }

    public static void main(String[] args) {
        List<List<Integer>> line = Arrays.asList(
            Arrays.asList(1),
            Arrays.asList(0, 2),
            Arrays.asList(1, 3),
            Arrays.asList(2, 4),
            Arrays.asList(3)
        );
        System.out.println(Arrays.toString(nearestSource(line, new int[]{0, 4})));
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '[0, 1, 2, 1, 0]\n',
    challenge: 'Track which source owns each node when two waves arrive at different distances.',
    seenIn:
      'nearest facility, rotting oranges, distance-to-zero grids, fire spread, and simultaneous graph waves',
    variations: [
      'Store coordinates instead of node ids for a grid.',
      'Process one queue level at a time when the elapsed step itself is needed.',
      'Use Dijkstra instead when edge costs are not all equal.',
    ],
    warning:
      'Deduplicate sources or guard initialization when the input can repeat the same source.',
    keyPoints: [
      'All sources enter the initial frontier at distance zero.',
      'FIFO order expands states by nondecreasing edge distance.',
      'The first visit gives the nearest-source distance in an unweighted graph.',
    ],
  },
  {
    id: 'java-micro-grid-directions-flood-fill',
    topicId: 'java-graphs-traversal',
    title: 'Grid flood fill combines bounds, directions, and marking',
    summary:
      'Centralize four moves, reject invalid cells, mark immediately, and recurse through one component.',
    estimatedMinutes: 9,
    tags: ['grid', 'dfs', 'flood-fill'],
    intro:
      'A grid traversal is a graph traversal whose neighbors are computed from coordinates. One direction table, one bounds guard, and immediate marking form the reusable micro shape.',
    syntax: [
      ['`int[][] directions = {{-1,0},{1,0},{0,-1},{0,1}};`', 'List four orthogonal moves.'],
      ['`row < 0 || row >= grid.length`', 'Reject an invalid row.'],
      ['`grid[row][column] = 0`', 'Mark before exploring neighbors.'],
      ['`flood(grid, row + move[0], column + move[1])`', 'Visit one computed neighbor.'],
    ],
    code: javaProgram(
      `
    static final int[][] DIRECTIONS = {
        {-1, 0}, {1, 0}, {0, -1}, {0, 1}
    };

    static void flood(int[][] grid, int row, int column) {
        if (
            row < 0 || row >= grid.length ||
            column < 0 || column >= grid[row].length ||
            grid[row][column] == 0
        ) {
            return;
        }

        grid[row][column] = 0;
        for (int[] move : DIRECTIONS) {
            flood(grid, row + move[0], column + move[1]);
        }
    }

    static int countIslands(int[][] grid) {
        int islands = 0;
        for (int row = 0; row < grid.length; row++) {
            for (int column = 0; column < grid[row].length; column++) {
                if (grid[row][column] == 0) continue;
                islands++;
                flood(grid, row, column);
            }
        }
        return islands;
    }

    public static void main(String[] args) {
        int[][] grid = {
            {1, 1, 0, 0},
            {0, 1, 0, 1},
            {1, 1, 0, 1}
        };
        System.out.println(countIslands(grid));
    }
`,
    ),
    expectedStdout: '2\n',
    challenge:
      'Preserve the input by using a separate boolean visited grid instead of overwriting cells.',
    seenIn:
      'island counting, region recoloring, word search, maze reachability, and matrix components',
    variations: [
      'Add diagonal direction pairs when diagonal adjacency is allowed.',
      'Use an explicit queue to compute shortest grid distances.',
      'Store a separate visited matrix when input mutation is forbidden.',
    ],
    warning: 'Check the selected row length before indexing a column in a potentially jagged grid.',
    keyPoints: [
      'Direction vectors remove repeated neighbor code.',
      'Bounds and blocked-state checks belong before any cell read that could fail.',
      'Marking before recursion prevents cycles from revisiting the same cell.',
    ],
  },
  {
    id: 'java-micro-dfs-topological-order',
    topicId: 'java-graphs-traversal',
    title: 'DFS postorder becomes topological order when reversed',
    summary:
      'Record a node only after everything it points to has finished, then reverse the sequence.',
    estimatedMinutes: 9,
    tags: ['graph', 'dfs', 'topological-sort'],
    intro:
      'In a directed acyclic graph, DFS records a node only after every node it points to has finished. Reversing that postorder places every node before the nodes reached from it.',
    syntax: [
      ['`seen[node] = true`', 'Mark before descending.'],
      ['`for (int next : graph.get(node))`', 'Explore outgoing edges.'],
      ['`order.add(node)`', 'Record after all descendants finish.'],
      ['`Collections.reverse(order)`', 'Convert postorder to topological order.'],
    ],
    code: javaProgram(
      `
    static void dfs(
        int node,
        List<List<Integer>> graph,
        boolean[] seen,
        List<Integer> order
    ) {
        seen[node] = true;
        for (int next : graph.get(node)) {
            if (!seen[next]) dfs(next, graph, seen, order);
        }
        order.add(node);
    }

    static List<Integer> topologicalOrder(List<List<Integer>> graph) {
        boolean[] seen = new boolean[graph.size()];
        List<Integer> order = new ArrayList<>();
        for (int node = 0; node < graph.size(); node++) {
            if (!seen[node]) dfs(node, graph, seen, order);
        }
        Collections.reverse(order);
        return order;
    }

    public static void main(String[] args) {
        List<List<Integer>> graph = Arrays.asList(
            Arrays.asList(1, 2),
            Arrays.asList(3),
            Arrays.asList(3),
            Collections.emptyList()
        );
        System.out.println(topologicalOrder(graph));
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '[0, 2, 1, 3]\n',
    challenge: 'Add three-color state so a back edge reports that no topological order exists.',
    seenIn:
      'course scheduling, build dependencies, prerequisite expansion, DAG dynamic programming, and cycle detection',
    variations: [
      'Use indegrees and a queue for Kahn’s topological algorithm.',
      'Keep three DFS colors when cycle detection is required.',
      'Avoid reversing by filling an output array from the back.',
    ],
    warning:
      'Plain seen-state DFS does not detect a directed cycle; add active-path state when the graph may be cyclic.',
    keyPoints: [
      'Postorder records a node after everything it points to.',
      'Reversing postorder yields a valid order for a DAG.',
      'Cycle detection requires distinguishing active from fully-finished nodes.',
    ],
  },
];
