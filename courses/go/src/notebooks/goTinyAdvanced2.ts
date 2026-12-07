import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for goLangTinyAdvanced lessons 8-14. */
export const GO_TINY_ADVANCED_2: Record<string, NotebookLessonContent> = {
  'go-tiny-max-heap': {
    definition: {
      keyword: 'MAX-HEAP',
      examples: ['type MaxHeap []int', 'h[i] > h[j]', 'heap.Pop(h).(int)'],
    },
    anatomy: {
      title: 'Anatomy of a max-heap facet',
      lines: [
        { code: 'type MaxHeap []int', note: 'a slice wearing methods', tone: 'pink' },
        {
          code: 'func (h MaxHeap) Less(i, j int) bool {',
          note: 'the library asks: who first?',
          tone: 'blue',
        },
        { code: '  return h[i] > h[j]', note: 'flipped — largest wins!', tone: 'orange' },
        { code: '}' },
        { code: '  …' },
        { code: 'heap.Init(h)', note: 'reheapify the seed slice', tone: 'green' },
        { code: 'heap.Pop(h).(int)', note: 'assert the popped type', tone: 'purple' },
      ],
      caption: 'Same heap plumbing as a min-heap — only the comparison points the other way.',
    },
    comic: {
      title: 'The direct-Push trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'heap.Push(h, 9)',
          output: 'heap.Pop(h) → 9',
          bubble: 'heap.Push sifts it up — the biggest always pops first!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'h.Push(9) // skipped the library',
          output: 'heap.Pop(h) → 5',
          bubble: 'My Push only appended — nobody sifted, so 9 stayed buried!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What is the only code difference between a min-heap and a max-heap facet?',
          choices: [
            'The Swap method',
            'The Less comparison',
            'The Pop method',
            'The heap.Init call',
          ],
          answerIndex: 1,
          explanation: 'Reverse Less to h[i] > h[j] and the largest value takes the root.',
        },
        {
          prompt: 'Why must you call heap.Push(h, v) instead of h.Push(v)?',
          choices: [
            'heap.Push also restores heap order',
            'h.Push is unexported',
            'h.Push allocates a new slice',
            'There is no difference',
          ],
          answerIndex: 0,
          explanation: 'The type methods only manage storage; the library runs the balancing.',
        },
        {
          prompt: 'Who is responsible for keeping the heap balanced?',
          choices: [
            'The MaxHeap type methods',
            'The Go runtime',
            'The container/heap library',
            'The caller, via manual swaps',
          ],
          answerIndex: 2,
          explanation: 'The library owns balancing; your type owns storage and priority.',
        },
      ],
    },
  },
  'go-tiny-disjoint-set': {
    definition: {
      keyword: 'UNION-FIND',
      examples: ['parent[i] = i', 'parent[x] = Find(parent[x])', 'Find(a) == Find(b)'],
    },
    anatomy: {
      title: 'Anatomy of a disjoint set',
      lines: [
        { code: 'parent[i] = i', note: 'every node starts a root', tone: 'pink' },
        {
          code: 'd.parent[x] = d.Find(d.parent[x])',
          note: 'path compression!',
          tone: 'orange',
        },
        { code: '  …' },
        { code: 'if d.size[rootA] < d.size[rootB] {' },
        { code: '  rootA, rootB = rootB, rootA', note: 'smaller joins larger', tone: 'blue' },
        { code: 'd.parent[rootB] = rootA', note: 'one link merges components', tone: 'green' },
        { code: 'd.size[rootA] += d.size[rootB]', note: 'only roots carry size!', tone: 'purple' },
      ],
      caption: 'Two slices and two tricks — compression and union-by-size keep every tree flat.',
    },
    nestedCircles: {
      title: 'Where a node lives',
      outer: 'DSU forest',
      chain: ['component root', 'child nodes'],
      aside: 'size[] (roots only)',
      caption: "Each node hangs under a root; only the root's size entry means anything.",
    },
    comic: {
      title: 'The stale-size trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'dsu.size[dsu.Find(0)]',
          output: '3',
          bubble: 'Find the root first, then read size. Three nodes — correct!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'dsu.size[2]',
          output: '1',
          bubble: 'Node 2 lives in that component of 3… why does it claim 1?!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does path compression do during Find?',
          choices: [
            'Deletes visited nodes',
            'Rewrites parent links to point nearer the root',
            'Sorts the parent slice',
            'Merges two components',
          ],
          answerIndex: 1,
          explanation: 'Each Find flattens the walked path so later lookups are near-instant.',
        },
        {
          prompt: 'Which size entries are meaningful after some unions?',
          choices: [
            "Every node's entry",
            'Only leaf entries',
            'Only root entries — call Find first',
            'None once a union has run',
          ],
          answerIndex: 2,
          explanation: 'Non-root entries go stale; always read size at Find(x).',
        },
        {
          prompt: 'What question can a DSU answer?',
          choices: [
            'Whether two nodes share a component',
            'The shortest path between two nodes',
            'The exact path between two nodes',
            'The order edges were added',
          ],
          answerIndex: 0,
          explanation: 'It answers connectivity only — never the route between nodes.',
        },
      ],
    },
  },
  'go-tiny-adjacency-lists': {
    definition: {
      keyword: 'ADJACENCY LIST',
      examples: [
        'graph := make([][]int, n)',
        'graph[from] = append(graph[from], to)',
        'indegree[to]++',
      ],
    },
    anatomy: {
      title: 'Anatomy of a graph build',
      lines: [
        { code: 'graph := make([][]int, n)', note: 'one slice per node', tone: 'pink' },
        { code: 'indegree := make([]int, n)', note: 'incoming-edge counters', tone: 'blue' },
        { code: 'for _, edge := range edges {' },
        { code: '  from, to := edge[0], edge[1]', note: 'unpack the edge pair', tone: 'purple' },
        {
          code: '  graph[from] = append(graph[from], to)',
          note: 'directed: one append only',
          tone: 'orange',
        },
        { code: '  indegree[to]++', note: 'count the prerequisite', tone: 'green' },
        { code: '}' },
      ],
      caption: 'Ingest each edge once — neighbors and indegrees grow in the same pass.',
    },
    nestedCircles: {
      title: 'A graph in nested slices',
      outer: 'graph [][]int',
      chain: ['graph[node]', 'neighbor ids'],
      aside: 'indegree []int',
      caption: 'Each node owns a slice of neighbor ids; indegree counts sit alongside.',
    },
    comic: {
      title: 'The one-way street',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'graph[a] = append(graph[a], b)',
          output: 'graph[0] = [1]',
          bubble: 'One append and my "undirected" edge is in!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'fmt.Println(graph[1])',
          output: '[]',
          bubble: "Node 1 can't see node 0 — undirected needs the reverse append too!",
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What turns a directed edge insertion into an undirected one?',
          choices: [
            'Sorting each neighbor slice',
            'Doubling the indegree update',
            'Skipping the indegree slice',
            'Appending the reverse edge too',
          ],
          answerIndex: 3,
          explanation:
            'Undirected graphs append to→from as well; mixing the two changes the problem.',
        },
        {
          prompt: 'How do weighted graphs adapt this shape?',
          choices: [
            'Replace int neighbors with a small edge struct or pair',
            'Keep a second parallel graph for weights',
            'Store weights in the indegree slice',
            'Weighted graphs cannot use adjacency lists',
          ],
          answerIndex: 0,
          explanation: 'Each neighbor entry grows to carry its weight, e.g. [][]Edge.',
        },
        {
          prompt: 'When should the indegree slice be updated?',
          choices: [
            'After traversal finishes',
            'While ingesting each edge',
            'Only for undirected graphs',
            'Never — append maintains it automatically',
          ],
          answerIndex: 1,
          explanation: 'Indegree is independent state, updated in the same edge loop.',
        },
      ],
    },
  },
  'go-tiny-multi-source-bfs': {
    definition: {
      keyword: 'MULTI-SOURCE BFS',
      examples: [
        'for _, source := range sources',
        'distance[source] = 0',
        'distance[next] = distance[node] + 1',
      ],
    },
    anatomy: {
      title: 'Anatomy of multi-source BFS',
      lines: [
        { code: 'distance[i] = -1', note: '-1 means unvisited', tone: 'pink' },
        { code: 'for _, source := range sources {' },
        { code: '  distance[source] = 0', note: 'mark BEFORE enqueueing!', tone: 'orange' },
        {
          code: '  queue = append(queue, source)',
          note: 'all origins enter together',
          tone: 'blue',
        },
        {
          code: 'for head := 0; head < len(queue); head++',
          note: 'head index, no dequeue',
          tone: 'green',
        },
        {
          code: '  distance[next] = distance[node] + 1',
          note: 'one unweighted hop',
          tone: 'purple',
        },
        { code: '}' },
      ],
      caption:
        'Seed every source at distance zero and the ordinary FIFO loop finds the nearest one.',
    },
    comic: {
      title: 'The unmarked-source trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'distance[source] = 0',
          output: '[0 1 1 0 1]',
          bubble: 'Mark, enqueue, loop — every node knows its nearest source!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'queue = append(queue, 0, 3)',
          output: '[1 0 0 1 0]',
          bubble: 'I skipped the marking — source 3 got rediscovered at distance 1!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does BFS compute when many sources are seeded at once?',
          choices: [
            'The longest path from any source',
            'Distances from one random source',
            'The distance to the nearest source',
            'The number of components',
          ],
          answerIndex: 2,
          explanation: 'Every source starts at zero, so each node reports its closest origin.',
        },
        {
          prompt: 'Why must every source be marked before the loop starts?',
          choices: [
            'Sources can rediscover and enqueue one another',
            'Unmarked sources are skipped entirely',
            'The queue must stay sorted',
            'Go panics on -1 distances',
          ],
          answerIndex: 0,
          explanation:
            'An unmarked source looks unvisited and re-enters the queue with a wrong distance.',
        },
        {
          prompt: 'What does BFS require of the edges to stay correct?',
          choices: [
            'Edges sorted by weight',
            'Every edge has equal cost',
            'No more than two edges per node',
            'Edges listed in both directions',
          ],
          answerIndex: 1,
          explanation: 'Weighted edges break the FIFO guarantee; use a priority queue instead.',
        },
      ],
    },
  },
  'go-tiny-grid-directions-flood-fill': {
    definition: {
      keyword: 'DIRECTION DELTAS',
      examples: [
        '[4][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}',
        'nextRow := row + delta[0]',
        'col < len(grid[row])',
      ],
    },
    anatomy: {
      title: 'Anatomy of a flood fill',
      lines: [
        {
          code: 'directions := [4][2]int{{-1, 0}, …}',
          note: 'four orthogonal deltas',
          tone: 'pink',
        },
        { code: 'grid[startRow][startCol] = 0', note: 'mark the seed first!', tone: 'orange' },
        { code: 'for head := 0; head < len(queue); head++' },
        { code: '  nextRow := cell[0] + delta[0]', note: 'delta makes a neighbor', tone: 'green' },
        {
          code: '  if !inBounds(grid, nextRow, nextCol)',
          note: 'bounds before any index!',
          tone: 'blue',
        },
        { code: '  grid[nextRow][nextCol] = 0', note: 'mark at discovery time', tone: 'purple' },
        { code: '  queue = append(queue, …)' },
      ],
      caption:
        'Deltas generate the neighbors; bounds checks and early marking keep the queue honest.',
    },
    comic: {
      title: 'The index-first trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'inBounds(g, r, c) && g[r][c] == 1',
          output: 'floodSize → 5',
          bubble: 'Bounds first, then index — the short-circuit protects me!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'g[r][c] == 1 && inBounds(g, r, c)',
          output: 'panic: index out of range [-1]',
          bubble: "I indexed before checking… row -1 doesn't exist!",
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'When must bounds be checked in grid traversal?',
          choices: [
            'Before every grid index',
            'After reading the cell value',
            'Only for the start cell',
            'Never — Go clamps out-of-range indexes',
          ],
          answerIndex: 0,
          explanation:
            'Indexing an invalid row or column panics; short-circuit checks make it safe.',
        },
        {
          prompt:
            'What happens if cells are marked when leaving the queue instead of at discovery?',
          choices: [
            'Nothing — the result is identical',
            'The flood misses diagonal cells',
            'Several neighbors can enqueue the same cell',
            'The queue empties too early',
          ],
          answerIndex: 2,
          explanation: 'Marking at enqueue time guarantees each cell enters the frontier once.',
        },
        {
          prompt: 'Why can in-place marking (setting cells to 0) replace a visited set?',
          choices: [
            'Because grids are always tiny',
            'BFS never revisits nodes anyway',
            'It cannot; a visited set is mandatory',
            'Zeroed cells fail the == 1 check later',
          ],
          answerIndex: 3,
          explanation:
            'Mutating the grid works when allowed; otherwise keep a separate visited matrix.',
        },
      ],
    },
  },
  'go-tiny-dfs-topological-variants': {
    definition: {
      keyword: 'TOPO SORT',
      examples: ['var dfs func(int) bool', 'color[next] == 1', 'if indegree[next] == 0'],
    },
    anatomy: {
      title: 'Anatomy of a DFS closure',
      lines: [
        { code: 'var dfs func(int) bool', note: 'declare before assigning!', tone: 'pink' },
        { code: 'dfs = func(node int) bool {', note: 'now it can recurse', tone: 'blue' },
        { code: '  color[node] = 1', note: 'active on this path', tone: 'orange' },
        {
          code: '  if color[next] == 1 { return false }',
          note: 'back edge — a cycle!',
          tone: 'green',
        },
        { code: '  color[node] = 2' },
        {
          code: '  postorder = append(postorder, node)',
          note: 'record after the children',
          tone: 'purple',
        },
        { code: '}' },
      ],
      caption: 'Reverse the post-order for a topological order — or bail out on a cycle.',
    },
    comic: {
      title: 'The one-true-order trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'dfsOrder(graph)',
          output: '[0 2 1 3] true',
          bubble: 'Got my topological order. Writing the exact-match test now!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'kahnOrder(graph)',
          output: '[0 1 2 3] true',
          bubble: 'Same DAG, different valid order — my equality test just exploded!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why does a recursive closure need the two-step declaration?',
          choices: [
            'Go requires it for all closures',
            "So the literal's body can call the variable",
            'To avoid heap allocation',
            'To make dfs exported',
          ],
          answerIndex: 1,
          explanation: 'The variable must exist before the assigned body references it.',
        },
        {
          prompt: "How does Kahn's algorithm detect a cycle?",
          choices: [
            'A node is visited twice',
            'The queue grows without bound',
            'An indegree goes negative',
            'It cannot process every node',
          ],
          answerIndex: 3,
          explanation:
            'Nodes stuck in a cycle never reach indegree zero, so the order comes up short.',
        },
        {
          prompt: 'How should a topological order be validated?',
          choices: [
            'Compare with one exact expected sequence',
            'Ensure it is sorted ascending',
            'Check every edge points forward in the order',
            'Reverse it and re-run DFS',
          ],
          answerIndex: 2,
          explanation:
            'Topological order is usually not unique; validate constraints, not one sequence.',
        },
      ],
    },
  },
  'go-tiny-rolling-dp': {
    definition: {
      keyword: 'ROLLING STATE',
      examples: [
        'dp := make([]int, n+1)',
        'dp[i] = dp[i-1] + dp[i-2]',
        'append([]int(nil), dp...)',
      ],
    },
    anatomy: {
      title: 'Anatomy of a rolling DP',
      lines: [
        { code: 'dp := make([]int, n+1)', note: 'one slot per step', tone: 'pink' },
        { code: 'dp[0] = 1', note: 'seed the base case', tone: 'blue' },
        {
          code: 'if n == 0 { return dp, dp[0] }',
          note: 'guard before touching dp[1]!',
          tone: 'orange',
        },
        {
          code: 'dp[step] = dp[step-1] + dp[step-2]',
          note: 'the recurrence, visible',
          tone: 'green',
        },
        { code: '  …' },
        { code: 'previous, current =' },
        { code: '  current, previous+current', note: 'roll the window forward!', tone: 'purple' },
      ],
      caption: 'Prove the recurrence with a table, then keep only the window it actually reads.',
    },
    verbFlow: {
      title: 'Rolling rollingWays(5) forward',
      format: 'previous, current = current, previous+current',
      verbs: [
        { verb: 'step 3', value: 'prev=1, cur=2', render: 'prev=2, cur=3', tone: 'pink' },
        { verb: 'step 4', value: 'prev=2, cur=3', render: 'prev=3, cur=5', tone: 'blue' },
        { verb: 'step 5', value: 'prev=3, cur=5', render: 'prev=5, cur=8', tone: 'green' },
      ],
      output: 'rollingWays(5) = 8',
      caption:
        'Each step reads only the two newest states — the rest of the table was never needed.',
    },
    comic: {
      title: 'The dp[1] trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'tableWays(5)',
          output: '[1 1 2 3 5 8] 8',
          bubble: 'Table filled, answer popped out. What could go wrong?',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'tableWays(0) // guard removed',
          output: 'panic: index out of range [1]',
          bubble: 'Without the n==0 return, dp[1] = 1 writes past a 1-slot slice!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What must happen before the code writes dp[1]?',
          choices: [
            'The slice must be sorted',
            'The n == 0 base case must return first',
            'Nothing — dp[1] always exists',
            'The table must be cloned',
          ],
          answerIndex: 1,
          explanation: 'For n == 0 the table has one slot, so dp[1] would panic.',
        },
        {
          prompt: 'When can rolling variables safely replace the full table?',
          choices: [
            'Always — they are equivalent',
            'Only when n is even',
            'When the recurrence reads a fixed recent window',
            'When the answer fits in int32',
          ],
          answerIndex: 2,
          explanation: 'Compress only after proving which previous states are required.',
        },
        {
          prompt: 'Why can loop direction matter for an in-place DP update?',
          choices: [
            'It changes whether states are read before or after being overwritten',
            'It only affects performance',
            'Go requires forward loops',
            'Backward loops skip base cases',
          ],
          answerIndex: 0,
          explanation:
            'Backward for 0/1 knapsack, forward for unbounded reuse — direction is meaning.',
        },
      ],
    },
  },
};
