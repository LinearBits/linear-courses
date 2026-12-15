import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for javaMicroCoding graph-traversal and rolling-DP lessons. */
export const JAVA_MICRO_ALGORITHMS_1: Record<string, NotebookLessonContent> = {
  'java-micro-adjacency-lists': {
    definition: {
      keyword: 'GRAPH STORAGE',
      examples: [
        'List<List<Integer>> graph = new ArrayList<>();',
        'graph.get(from).add(to);',
        'graph.get(to).add(from);',
      ],
    },
    anatomy: {
      title: 'Anatomy of an adjacency list builder',
      lines: [
        {
          code: 'List<List<Integer>> graph = new ArrayList<>();',
          note: 'the outer node table',
          tone: 'pink',
        },
        { code: 'graph.add(new ArrayList<>());', note: 'one list per node, always!', tone: 'blue' },
        { code: 'for (int[] edge : edges) {' },
        {
          code: '  graph.get(left).add(right);',
          note: 'directed edge left → right',
          tone: 'orange',
        },
        {
          code: '  graph.get(right).add(left);',
          note: 'the mirror makes it undirected',
          tone: 'green',
        },
        { code: 'System.out.println(graph);', note: 'prints [[1, 2], [0], …]', tone: 'purple' },
      ],
      caption:
        'Allocate every inner list first — edges only ever append to lists that already exist.',
    },
    nestedCircles: {
      title: 'Where an edge lives',
      outer: 'List<List<Integer>> graph',
      chain: ['List<Integer> neighbors', 'Integer neighbor id'],
      aside: 'outer index = node id',
      caption: 'Each node owns one inner list holding only the neighbors that actually exist.',
    },
    verbFlow: {
      title: 'One undirected edge, two writes',
      format: 'edge {2, 3} inside undirectedGraph(4, edges)',
      verbs: [
        {
          verb: 'read',
          value: 'int left = 2; int right = 3;',
          render: 'left=2, right=3',
          tone: 'pink',
        },
        { verb: 'add', value: 'graph.get(2).add(3)', render: 'node 2: [0, 3]', tone: 'blue' },
        { verb: 'mirror', value: 'graph.get(3).add(2)', render: 'node 3: [2]', tone: 'green' },
      ],
      output: '[[1, 2], [0], [0, 3], [2]]',
      caption: 'An undirected edge is just a directed edge plus its mirror — two list writes.',
    },
    comic: {
      title: 'The mirror trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'undirectedGraph(2, new int[][]{{0, 1}})',
          output: '[[1], [0]]',
          bubble: 'One helper for every graph — free mirror edges with each purchase!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'graph.get(1)  // but 0 -> 1 was one-way!',
          output: '[0]',
          bubble:
            'My prerequisite arrow grew a return lane — now BFS walks BACKWARD through the syllabus!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'After undirectedGraph(4, {{0,1},{0,2},{2,3}}), what is graph.get(2)?',
          choices: ['[0]', '[0, 3]', '[3]', '[1, 3]'],
          answerIndex: 1,
          explanation:
            'Node 2 receives 0 from edge {0,2} and 3 from edge {2,3} — mirrors included.',
        },
        {
          prompt: 'You need the directed edge 5 -> 2 and nothing else. Which code?',
          choices: [
            'graph.get(5).add(2);',
            'graph.get(2).add(5);',
            'Both adds, in either order',
            'graph.add(5).add(2);',
          ],
          answerIndex: 0,
          explanation:
            'Direction comes from which list receives the entry — only the source list grows.',
        },
        {
          prompt: 'What breaks if you mirror every edge of a directed dependency graph?',
          choices: [
            'Nothing — extra edges are ignored',
            'The neighbor lists become sorted',
            'Previously unreachable nodes become reachable',
            'The original edges are removed',
          ],
          answerIndex: 2,
          explanation:
            'Reverse edges create brand-new paths, so reachability queries silently change meaning.',
        },
      ],
    },
  },
  'java-micro-multi-source-bfs': {
    definition: {
      keyword: 'SHARED FRONTIER',
      examples: ['Arrays.fill(distance, -1);', 'distance[source] = 0;', 'queue.add(source);'],
    },
    anatomy: {
      title: 'Anatomy of a multi-source seed',
      lines: [
        {
          code: 'int[] distance = new int[graph.size()];',
          note: 'one slot per node',
          tone: 'pink',
        },
        { code: 'Arrays.fill(distance, -1);', note: '-1 means unseen!', tone: 'blue' },
        {
          code: 'Deque<Integer> queue = new ArrayDeque<>();',
          note: 'the shared frontier',
          tone: 'orange',
        },
        {
          code: 'distance[source] = 0; queue.add(source);',
          note: 'every source starts at zero',
          tone: 'green',
        },
        {
          code: 'if (distance[neighbor] != -1) continue;',
          note: 'first visit wins',
          tone: 'purple',
        },
        { code: 'distance[neighbor] = distance[node] + 1;' },
      ],
      caption:
        'Seed every source before the first poll and the queue expands one edge ring at a time.',
    },
    verbFlow: {
      title: 'Two waves, one queue',
      format: 'sources {0, 4} on the 5-node line',
      verbs: [
        {
          verb: 'seed',
          value: 'distance[0] = 0; distance[4] = 0;',
          render: 'queue: [0, 4]',
          tone: 'pink',
        },
        {
          verb: 'expand',
          value: 'poll 0, then poll 4',
          render: 'distance: [0, 1, -1, 1, 0]',
          tone: 'blue',
        },
        {
          verb: 'meet',
          value: 'poll 1: neighbor 2 unseen',
          render: 'distance[2] = 2',
          tone: 'orange',
        },
      ],
      output: '[0, 1, 2, 1, 0]',
      caption: 'Whichever wave reaches a node first owns it — FIFO makes that the nearest source.',
    },
    comic: {
      title: 'The duplicate seed',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'for (int s : new int[]{0, 0, 4}) queue.add(s);',
          output: 'queue = [0, 0, 4]',
          bubble: 'Node 0 bought two tickets — extra enthusiasm never hurt a wave!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'polled++;  // once per queue.poll()',
          output: 'polled = 6, but graph.size() = 5',
          bubble: 'Node 0 went through the turnstile twice — my visit count is a lie!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'nearestSource on the 5-node line with sources {0, 4} prints what?',
          choices: ['[0, 1, 2, 3, 4]', '[0, 1, 1, 1, 0]', '[0, 1, 2, 1, 0]', '[-1, 1, 2, 1, -1]'],
          answerIndex: 2,
          explanation: 'Both waves advance together; node 2 sits two edges from either end.',
        },
        {
          prompt: 'Why does the FIRST visit to a node give its nearest-source distance?',
          choices: [
            'The queue sorts nodes by distance value',
            'FIFO order expands the frontier in nondecreasing distance',
            'Each node is enqueued once per source',
            'Sources are processed in ascending id order',
          ],
          answerIndex: 1,
          explanation:
            'Everything at distance d is polled before anything at d + 1, so no shorter path can arrive later.',
        },
        {
          prompt: 'The input repeats a source: {0, 0, 4}. What is the safe move?',
          choices: [
            'Nothing — BFS never enqueues a node twice',
            'Sort the sources first',
            'Switch to a PriorityQueue',
            'Skip a source that is already marked distance 0',
          ],
          answerIndex: 3,
          explanation:
            'A duplicate seed enqueues the node twice, so any per-poll counting or level logic double-counts it.',
        },
      ],
    },
  },
  'java-micro-grid-directions-flood-fill': {
    definition: {
      keyword: 'FLOOD FILL',
      examples: [
        '{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}',
        'grid[row][column] = 0;',
        'flood(grid, row + move[0], column + move[1]);',
      ],
    },
    anatomy: {
      title: 'Anatomy of a flood fill',
      lines: [
        {
          code: 'static final int[][] DIRECTIONS = {',
          note: 'one table, four moves',
          tone: 'pink',
        },
        { code: '  {-1, 0}, {1, 0}, {0, -1}, {0, 1}', note: 'up, down, left, right', tone: 'blue' },
        { code: 'row < 0 || row >= grid.length', note: 'reject bad rows first', tone: 'orange' },
        { code: 'column >= grid[row].length', note: "this row's length!", tone: 'green' },
        { code: 'grid[row][column] = 0;', note: 'mark before spreading', tone: 'purple' },
        {
          code: 'flood(grid, row + move[0], column + move[1]);',
          note: 'one computed neighbor',
          tone: 'pink',
        },
      ],
      caption: 'Every guard runs before the cell read that could fail — then mark, then spread.',
    },
    nestedCircles: {
      title: 'What a jagged grid contains',
      outer: 'int[][] grid',
      chain: ['int[] row', 'int cell'],
      aside: 'grid[row].length per row!',
      caption: 'A 2D array is an array of rows, and every row carries its own length.',
    },
    verbFlow: {
      title: 'One flood step',
      format: 'flood(grid, row, column)',
      verbs: [
        {
          verb: 'guard',
          value: 'bounds + grid[row][column] == 0?',
          render: 'in bounds, still land',
          tone: 'pink',
        },
        {
          verb: 'mark',
          value: 'grid[row][column] = 0',
          render: 'cell sunk for good',
          tone: 'orange',
        },
        {
          verb: 'spread',
          value: 'for (int[] move : DIRECTIONS)',
          render: 'four recursive calls',
          tone: 'green',
        },
      ],
      output: '2',
      caption: 'Guard, mark, spread — every flooded cell repeats the same three beats.',
    },
    comic: {
      title: 'The jagged grid',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'grid[0].length',
          output: '4',
          bubble: 'Row zero has four columns, so every row has four columns. Geometry!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'grid[1][3]  // row 1 has 2 cells',
          output: 'ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 2',
          bubble:
            'Jagged rows measure themselves — grid[row].length or the bounds police come knocking!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'countIslands on the lab grid {1,1,0,0}, {0,1,0,1}, {1,1,0,1} prints?',
          choices: ['2', '3', '4', '7'],
          answerIndex: 0,
          explanation:
            'The five left cells connect into one island; the two right cells form the other.',
        },
        {
          prompt: 'Move grid[row][column] = 0 to AFTER the DIRECTIONS loop. What happens?',
          choices: [
            'Same answer, slightly slower',
            'One island is counted twice',
            'ArrayIndexOutOfBoundsException',
            'Neighbors re-enter the cell forever — StackOverflowError',
          ],
          answerIndex: 3,
          explanation:
            'Unmarked cells invite their neighbors right back in; the recursion never bottoms out.',
        },
        {
          prompt: 'In a possibly jagged grid, which column guard is correct?',
          choices: [
            'column >= grid[0].length',
            'column >= grid[row].length',
            'column >= grid.length',
            'column > grid[row].length',
          ],
          answerIndex: 1,
          explanation:
            'Each row owns its own length; row zero says nothing about the row you are indexing.',
        },
      ],
    },
  },
  'java-micro-dfs-topological-order': {
    definition: {
      keyword: 'POSTORDER',
      examples: ['seen[node] = true;', 'order.add(node);', 'Collections.reverse(order);'],
    },
    anatomy: {
      title: 'Anatomy of a postorder DFS',
      lines: [
        { code: 'seen[node] = true;', note: 'mark before descending', tone: 'pink' },
        { code: 'for (int next : graph.get(node)) {', note: 'outgoing edges only', tone: 'blue' },
        {
          code: '  if (!seen[next]) dfs(next, graph, seen, order);',
          note: 'finish children first',
          tone: 'orange',
        },
        { code: '}' },
        { code: 'order.add(node);', note: 'record on the way out!', tone: 'green' },
        { code: 'Collections.reverse(order);', note: 'postorder flipped = topo', tone: 'purple' },
      ],
      caption: 'A node signs the list only after everything it points at has already signed.',
    },
    nestedCircles: {
      title: 'The call stack during dfs(0)',
      outer: 'dfs(0)',
      chain: ['dfs(1)', 'dfs(3)'],
      aside: 'order.add on the way out',
      caption:
        'Inner calls finish first, so the deepest node records itself before its parents.',
    },
    verbFlow: {
      title: 'Postorder to topological order',
      format: 'graph: 0 → {1, 2}, 1 → {3}, 2 → {3}',
      verbs: [
        {
          verb: 'descend',
          value: 'dfs(0) → dfs(1) → dfs(3)',
          render: '3 bottoms out first',
          tone: 'pink',
        },
        {
          verb: 'record',
          value: 'order.add(node) after children',
          render: 'postorder: [3, 1, 2, 0]',
          tone: 'blue',
        },
        {
          verb: 'reverse',
          value: 'Collections.reverse(order)',
          render: '[0, 2, 1, 3]',
          tone: 'purple',
        },
      ],
      output: '[0, 2, 1, 3]',
      caption:
        'Reversing "finished last" into "listed first" puts every node before its dependents.',
    },
    comic: {
      title: 'The silent cycle',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'topologicalOrder(cycle)  // 0 -> 1 -> 0',
          output: '[0, 1]',
          bubble: 'It returned a tidy order, so my graph must be a DAG. Ship it!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'if (!seen[next]) dfs(next, ...);',
          output: '[0, 1]  // edge 1 -> 0 says otherwise!',
          bubble:
            "seen can't tell 'finished' from 'still under me on the stack' — the cycle slid straight through!",
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'For graph 0 → {1, 2}, 1 → {3}, 2 → {3}, what is the postorder BEFORE reversal?',
          choices: ['[0, 1, 3, 2]', '[3, 1, 2, 0]', '[0, 2, 1, 3]', '[3, 2, 1, 0]'],
          answerIndex: 1,
          explanation: 'dfs dives 0 → 1 → 3, so 3 finishes first and 0 records itself dead last.',
        },
        {
          prompt: 'Why must order.add(node) come after the neighbor loop?',
          choices: [
            'It avoids ConcurrentModificationException',
            'Preorder would visit nodes twice',
            'The list must stay sorted',
            'A node may be recorded only once everything it points to has finished',
          ],
          answerIndex: 3,
          explanation:
            'Recording after the loop guarantees all reachable nodes already sit earlier in postorder.',
        },
        {
          prompt: 'Run topologicalOrder on a graph with the cycle 0 → 1 → 0. What happens?',
          choices: [
            'It returns an order that violates an edge',
            'It throws StackOverflowError',
            'It loops forever',
            'It returns an empty list',
          ],
          answerIndex: 0,
          explanation:
            'seen[] stops the recursion, so the cycle is silently flattened — track the active path to detect it.',
        },
      ],
    },
  },
  'java-micro-rolling-dp': {
    definition: {
      keyword: 'ROLLING STATE',
      examples: [
        'int previousTwo = 0;',
        'Math.max(previousOne, previousTwo + value)',
        'previousTwo = previousOne; previousOne = current;',
      ],
    },
    anatomy: {
      title: 'Anatomy of a rolling transition',
      lines: [
        { code: 'int previousTwo = 0;', note: 'best, two steps back', tone: 'pink' },
        { code: 'int previousOne = 0;', note: 'best, one step back', tone: 'blue' },
        { code: 'int current = Math.max(' },
        {
          code: '  previousOne, previousTwo + value);',
          note: 'skip me, or take me',
          tone: 'orange',
        },
        { code: 'previousTwo = previousOne;', note: 'oldest slides away first', tone: 'green' },
        { code: 'previousOne = current;', note: 'order matters here!', tone: 'purple' },
        { code: 'return previousOne;' },
      ],
      caption: 'Two named states replace the whole table — the transition never notices.',
    },
    verbFlow: {
      title: 'One loop turn, at value 9',
      format: 'current = max(previousOne, previousTwo + value)',
      verbs: [
        { verb: 'choose', value: 'max(7, 2 + 9)', render: 'current = 11', tone: 'pink' },
        {
          verb: 'roll',
          value: 'previousTwo = previousOne',
          render: 'previousTwo = 7',
          tone: 'blue',
        },
        {
          verb: 'advance',
          value: 'previousOne = current',
          render: 'previousOne = 11',
          tone: 'green',
        },
      ],
      output: '12',
      caption: 'Each turn slides the two named states one step forward — no table required.',
    },
    comic: {
      title: 'The eager roll',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'previousOne = current; previousTwo = previousOne;',
          output: '22',
          bubble: 'Twenty-two beats twelve — my reordering OPTIMIZED the algorithm!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'previousTwo = previousOne; previousOne = current;',
          output: '12',
          bubble:
            'My eager roll made previousTwo equal current — I was robbing adjacent houses all along!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'maxNonAdjacent(new int[]{2, 7, 9, 3, 1}) returns?',
          choices: ['11', '10', '12', '22'],
          answerIndex: 2,
          explanation:
            'The best non-adjacent pick is 2 + 9 + 1 = 12; 22 would mean taking every value.',
        },
        {
          prompt: 'Swap the roll to previousOne = current; previousTwo = previousOne;. Result?',
          choices: [
            'previousTwo becomes current, so adjacent picks sneak in',
            'The same answer, computed slower',
            'A compile error',
            'previousOne lags one step behind',
          ],
          answerIndex: 0,
          explanation:
            'The second assignment reads the already-overwritten previousOne — the lab input now returns 22.',
        },
        {
          prompt: 'The caller now wants the chosen indexes, not just the maximum. What changes?',
          choices: [
            'Nothing — the two variables already know',
            'Keep the full table (or parent pointers) to walk choices back',
            'Return previousTwo instead of previousOne',
            'Switch the state variables to long',
          ],
          answerIndex: 1,
          explanation:
            'Rolling state throws history away; reconstruction needs the table it deleted.',
        },
      ],
    },
  },
};
