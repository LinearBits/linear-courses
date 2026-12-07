import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for pythonMicroCoding algorithms lessons: graphs & traversal + rolling DP. */
export const PYTHON_MICRO_ALGORITHMS_1: Record<string, NotebookLessonContent> = {
  'python-micro-adjacency-indegrees': {
    definition: {
      keyword: 'EDGE LEDGER',
      examples: [
        'graph = [[] for _ in range(nodes)]',
        'graph[source].append(target)',
        'indegree[target] += 1',
      ],
    },
    anatomy: {
      title: 'Anatomy of an adjacency build',
      lines: [
        { code: 'edges = [(0, 1), (0, 2), (1, 2)]', note: 'raw directed pairs', tone: 'pink' },
        {
          code: 'graph = [[] for _ in range(nodes)]',
          note: 'independent inner lists!',
          tone: 'blue',
        },
        { code: 'indegree = [0] * nodes', note: 'ints are safe to star', tone: 'orange' },
        { code: 'for source, target in edges:', note: 'unpack each edge', tone: 'green' },
        { code: '    graph[source].append(target)', note: 'source logs outgoing', tone: 'purple' },
        { code: '    indegree[target] += 1', note: 'target counts incoming', tone: 'pink' },
      ],
      caption: 'Two parallel ledgers grow from one edge list — outgoing lists and incoming counts.',
    },
    verbFlow: {
      title: 'One edge through the ledger',
      format: 'for source, target in edges:',
      verbs: [
        { verb: 'unpack', value: '(0, 1)', render: 'source=0, target=1', tone: 'pink' },
        {
          verb: 'append',
          value: 'graph[0].append(1)',
          render: 'graph = [[1], [], []]',
          tone: 'blue',
        },
        { verb: 'count', value: 'indegree[1] += 1', render: 'indegree = [0, 1, 0]', tone: 'green' },
      ],
      output: 'after all edges: [[1, 2], [2], []] [0, 1, 2]',
      caption: 'Every edge writes twice — outgoing at the source, incoming at the target.',
    },
    comic: {
      title: 'The tidy triplets',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'graph = [[]] * 3',
          output: '[[], [], []]',
          bubble: 'Three fresh empty lists — so tidy, so fast!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'graph[0].append(1)',
          output: '[[1], [1], [1]]',
          bubble: 'One edge and EVERYONE has a neighbor — they were all the same list!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Processing directed edge (4, 7), which pair of updates is correct?',
          choices: [
            'graph[7].append(4) and indegree[4] += 1',
            'graph[4].append(7) and indegree[4] += 1',
            'graph[7].append(4) and indegree[7] += 1',
            'graph[4].append(7) and indegree[7] += 1',
          ],
          answerIndex: 3,
          explanation:
            'Direction decides the endpoints: the source records its outgoing neighbor and the target gains one incoming count.',
        },
        {
          prompt: 'What does print(rows) show after rows = [[]] * 2 and rows[0].append(5)?',
          choices: ['[[5], []]', '[[5], [5]]', '[[], [5]]', '[[], []]'],
          answerIndex: 1,
          explanation:
            'Star-multiplying a list copies the reference — both slots share one inner list, so 5 shows up twice.',
        },
        {
          prompt: 'indegree[n] == 0 tells you what about node n?',
          choices: [
            'No edge points into it — nothing must come before n',
            'It has no outgoing neighbors',
            'It is disconnected from the graph',
            'It was skipped while building graph',
          ],
          answerIndex: 0,
          explanation:
            'Zero incoming edges means no prerequisites; n may still have plenty of outgoing edges.',
        },
      ],
    },
  },
  'python-micro-graph-bfs-dfs': {
    definition: {
      keyword: 'FRONTIER DISCIPLINE',
      examples: [
        'queue = deque([0])',
        'node = queue.popleft()',
        'seen.add(next_node)',
        'visit(next_node)',
      ],
    },
    anatomy: {
      title: 'Anatomy of two traversals',
      lines: [
        { code: 'queue = deque([0])', note: 'the FIFO frontier', tone: 'pink' },
        { code: 'node = queue.popleft()', note: 'oldest work first!', tone: 'blue' },
        { code: 'if next_node not in bfs_seen:', note: 'the visited gate', tone: 'orange' },
        { code: 'bfs_seen.add(next_node)', note: 'mark before enqueue!', tone: 'green' },
        { code: 'def visit(node: int) -> None:', note: 'dfs rides the call stack', tone: 'purple' },
        { code: '        visit(next_node)', note: 'dive before siblings', tone: 'pink' },
      ],
      caption: 'Same graph, same visited gate — only the frontier discipline differs.',
    },
    nestedCircles: {
      title: 'Where DFS keeps its frontier',
      outer: 'visit(0)',
      chain: ['visit(1)', 'visit(3)'],
      aside: 'visit(2) waits its turn',
      caption: 'Each recursive call nests inside its caller — the call stack IS the frontier.',
    },
    verbFlow: {
      title: 'BFS drains one level at a time',
      format: 'graph = [[1, 2], [3], [3], []]',
      verbs: [
        { verb: 'wave 0', value: 'popleft 0', render: 'enqueue 1, 2', tone: 'pink' },
        { verb: 'wave 1', value: 'popleft 1, then 2', render: 'enqueue 3 just once', tone: 'blue' },
        { verb: 'wave 2', value: 'popleft 3', render: 'nothing new — done', tone: 'green' },
      ],
      output: 'bfs_order = [0, 1, 2, 3]',
      caption: 'FIFO discipline finishes a whole level before starting the next.',
    },
    comic: {
      title: 'The double booking',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'seen.add(node)  # right after popleft',
          output: 'chain 0→1→2: [0, 1, 2]',
          bubble: 'Marking on pop — same order, cleaner vibes!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'print(bfs_order)  # lab graph: 1 and 2 both point at 3',
          output: '[0, 1, 2, 3, 3]',
          bubble: 'Node 3 got booked and printed TWICE — cycles multiply that duplicate work!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'For graph = [[1, 2], [3], [3], []], what is the DFS order from visit(0)?',
          choices: ['[0, 1, 3, 2]', '[0, 1, 2, 3]', '[0, 2, 3, 1]', '[0, 3, 1, 2]'],
          answerIndex: 0,
          explanation: 'DFS finishes the whole 1 → 3 branch before backtracking to try neighbor 2.',
        },
        {
          prompt: 'Why mark a node seen at enqueue time instead of at pop time?',
          choices: [
            'popleft refuses to run on marked nodes',
            'It changes the printed traversal order',
            'Otherwise a node can sit in the queue twice before its first pop',
            'Sets only accept unvisited values',
          ],
          answerIndex: 2,
          explanation:
            'Marking late lets several neighbors enqueue the same node — cycles multiply that duplicate work.',
        },
        {
          prompt: 'Which change turns the BFS loop into a depth-first traversal?',
          choices: [
            'Replace the deque with a set',
            'Pop from the right end instead of the left',
            'Sort each neighbor list first',
            'Move seen.add after the for loop',
          ],
          answerIndex: 1,
          explanation:
            'Popping the newest state is LIFO — a stack, which is exactly the DFS discipline.',
        },
      ],
    },
  },
  'python-micro-grid-flood-fill': {
    definition: {
      keyword: 'GRID AS GRAPH',
      examples: [
        'directions = ((1, 0), (-1, 0), (0, 1), (0, -1))',
        '0 <= row < rows and 0 <= column < columns',
        'grid[row][column] = 0',
      ],
    },
    anatomy: {
      title: 'Anatomy of a flood fill',
      lines: [
        { code: 'rows, columns = len(grid), len(grid[0])', note: 'measure once', tone: 'pink' },
        {
          code: 'directions = ((1, 0), (-1, 0), (0, 1), (0, -1))',
          note: 'four local edges',
          tone: 'blue',
        },
        {
          code: '0 <= row < rows and 0 <= column < columns',
          note: 'chained bounds gates!',
          tone: 'orange',
        },
        { code: 'grid[row][column] = 0', note: 'sink it before spreading', tone: 'green' },
        {
          code: 'visit(row + row_delta, column + column_delta)',
          note: 'one delta = one edge',
          tone: 'purple',
        },
        { code: 'islands += 1', note: 'count each region once', tone: 'pink' },
      ],
      caption: 'Bounds, then value, then mark — the guard order is the whole algorithm.',
    },
    nestedCircles: {
      title: 'A grid is a graph in disguise',
      outer: 'grid (all cells)',
      chain: ['one island region', 'grid[row][column]'],
      aside: 'deltas are the edges',
      caption: 'Flood fill sinks one whole region — a connected subgraph of land cells.',
    },
    verbFlow: {
      title: 'Three gates inside visit',
      format: 'visit(row, column)',
      verbs: [
        { verb: 'bounds', value: 'visit(3, 0)', render: 'off the grid — return', tone: 'pink' },
        { verb: 'land?', value: 'grid[1][0] == 0', render: 'water — return', tone: 'blue' },
        {
          verb: 'mark + spread',
          value: 'grid[0][0] = 0',
          render: 'recurse four deltas',
          tone: 'green',
        },
      ],
      output: 'count_islands(grid) → 3',
      caption: 'Every call passes the same gates, so the recursion can never leave the map.',
    },
    comic: {
      title: 'The zero-row ambush',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'count_islands([[1]])',
          output: '1',
          bubble: 'One cell, one island — this function is bulletproof!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'count_islands([])',
          output: 'IndexError: list index out of range',
          bubble: 'len(grid[0]) asked row zero of NOTHING — guard the empty grid first!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'With the four lab deltas, which neighbor of (1, 1) is unreachable in one step?',
          choices: ['(0, 1)', '(1, 2)', '(2, 2)', '(2, 1)'],
          answerIndex: 2,
          explanation:
            '(2, 2) changes both row and column — a diagonal move needs its own delta pair.',
        },
        {
          prompt: 'What happens if visit recurses before setting grid[row][column] = 0?',
          choices: [
            'Every island is counted twice',
            'Water cells flip into land',
            'The bounds check rejects valid cells',
            'Two neighbors revisit each other until RecursionError',
          ],
          answerIndex: 3,
          explanation:
            'Unmarked land cells bounce visits back and forth forever — marking first breaks the cycle.',
        },
        {
          prompt:
            'Add all four diagonal deltas. How many islands in [[1, 1, 0], [0, 1, 0], [1, 0, 1]]?',
          choices: ['1', '2', '3', '4'],
          answerIndex: 0,
          explanation:
            'The corner cells at (2, 0) and (2, 2) now touch the center region diagonally — one island.',
        },
      ],
    },
  },
  'python-micro-topological-dfs': {
    definition: {
      keyword: 'FINISH ORDER',
      examples: ['state = [0] * nodes', 'state[node] = 1', 'order.append(node)', 'order.reverse()'],
    },
    anatomy: {
      title: 'Anatomy of a three-color sort',
      lines: [
        { code: 'state = [0] * len(graph)', note: 'everyone starts unseen', tone: 'pink' },
        { code: 'if state[node] == 1: return False', note: 'active again = cycle!', tone: 'blue' },
        { code: 'if state[node] == 2: return True', note: 'finished = free pass', tone: 'orange' },
        { code: 'state[node] = 1', note: 'step onto the path', tone: 'green' },
        { code: 'order.append(node)', note: 'record after the loop!', tone: 'purple' },
        { code: 'order.reverse()', note: 'postorder flips to topo', tone: 'pink' },
      ],
      caption: 'Three states, one append after the loop, one reverse at the very end.',
    },
    nestedCircles: {
      title: 'The gray path',
      outer: 'visit(0) — state 1',
      chain: ['visit(1) — state 1', 'visit(3) — state 1'],
      aside: 'finished nodes turn 2',
      caption: 'The active calls form a gray chain — any edge back into it is a directed cycle.',
    },
    verbFlow: {
      title: 'One node, three colors',
      format: 'visit(0)',
      verbs: [
        {
          verb: 'paint gray',
          value: 'state[0] = 1',
          render: '0 joins the active path',
          tone: 'pink',
        },
        {
          verb: 'finish kids',
          value: 'visit(1), visit(2)',
          render: 'order = [3, 1, 2]',
          tone: 'blue',
        },
        {
          verb: 'paint black',
          value: 'state[0] = 2',
          render: 'order = [3, 1, 2, 0]',
          tone: 'green',
        },
      ],
      output: 'reversed → [0, 2, 1, 3]',
      caption:
        'A node appends only after its whole subtree finishes — reversing lands the topo order.',
    },
    comic: {
      title: 'The false alarm',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'if node in seen: return False',
          output: 'chain 0→1→2: True',
          bubble: 'One seen set — my cycle detector never misses!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'visit(0)  # diamond: 0→1→3, 0→2→3',
          output: 'False',
          bubble: '3 was FINISHED, not active — I convicted an innocent DAG!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why does visit append a node only after its loop over neighbors?',
          choices: [
            'To keep the list numerically sorted',
            'So each node is recorded only after everything it points to has finished',
            'Because append during recursion is unsafe',
            'To make the order list start empty',
          ],
          answerIndex: 1,
          explanation:
            'Postorder puts dependents before prerequisites; one reverse turns that into dependency order.',
        },
        {
          prompt: 'During visit, state[next_node] == 1 means next_node is…',
          choices: [
            'finished — safe to skip',
            'unseen — recurse into it',
            'a leaf with no neighbors',
            'on the current recursion path — a cycle!',
          ],
          answerIndex: 3,
          explanation:
            'Gray means active; an edge back into the active path is proof of a directed cycle.',
        },
        {
          prompt: 'Add edge 3 → 0 to the lab graph. What does the run print?',
          choices: [
            'True [0, 2, 1, 3]',
            'RecursionError before any output',
            'False []',
            'True with 0 listed twice',
          ],
          answerIndex: 2,
          explanation:
            'visit(3) finds state[0] == 1 and unwinds False before any node finishes, so order stays empty.',
        },
      ],
    },
  },
  'python-micro-rolling-dp': {
    definition: {
      keyword: 'ROLLING STATE',
      examples: [
        'previous_one = 0',
        'current = max(previous_one, previous_two + value)',
        'previous_two, previous_one = previous_one, current',
      ],
    },
    anatomy: {
      title: 'Anatomy of a two-variable table',
      lines: [
        { code: 'previous_two = 0', note: 'best, two houses back', tone: 'pink' },
        { code: 'previous_one = 0', note: 'best, one house back', tone: 'blue' },
        {
          code: 'current = max(previous_one, previous_two + value)',
          note: 'skip it or rob it!',
          tone: 'orange',
        },
        {
          code: 'previous_two, previous_one = previous_one, current',
          note: 'both roll at once',
          tone: 'green',
        },
        { code: 'return previous_one', note: 'the whole street, answered', tone: 'purple' },
      ],
      caption: 'Two named variables hold exactly the history the recurrence can reach.',
    },
    verbFlow: {
      title: 'The window slides past house 9',
      format: 'current = max(previous_one, previous_two + value)',
      verbs: [
        {
          verb: 'read',
          value: 'previous_two=2, previous_one=7',
          render: 'old state only',
          tone: 'pink',
        },
        { verb: 'choose', value: 'max(7, 2 + 9)', render: 'current = 11', tone: 'blue' },
        { verb: 'roll', value: 'both move together', render: 'now 7 and 11', tone: 'green' },
      ],
      output: 'rob([2, 7, 9, 3, 1]) → 12',
      caption: 'Each step reads only finished state, then the two-value window slides one house.',
    },
    comic: {
      title: 'The eager overwrite',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'previous_two, previous_one = previous_one, current',
          output: '12',
          bubble: 'That comma is just style — two assignments in a trench coat!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'previous_one = current; previous_two = previous_one',
          output: '22',
          bubble: 'The trench coat mattered — previous_two read the NEW loot: 22, not 12!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'In current = max(previous_one, previous_two + value), what are the two options?',
          choices: [
            'Rob this house twice, or not at all',
            'Take the larger of the two previous houses',
            'Skip this house, or rob it on top of the best from two back',
            'Always rob when value is positive',
          ],
          answerIndex: 2,
          explanation:
            'previous_one is the skip branch; previous_two + value robs without touching the adjacent house.',
        },
        {
          prompt: 'What does rolling two variables change compared to keeping a full DP table?',
          choices: [
            'Space drops to O(1); the recurrence and the answer stay identical',
            'Time drops from O(n²) to O(n)',
            'The answer can differ on negative inputs',
            'The transition needs an extra max',
          ],
          answerIndex: 0,
          explanation:
            'Rolling is pure storage compression — same transitions, same result, less memory.',
        },
        {
          prompt:
            'Split the roll into previous_one = current, then previous_two = previous_one. rob([2, 7, 9, 3, 1]) returns?',
          choices: ['12', '22', '0', '9'],
          answerIndex: 1,
          explanation:
            'The second line reads the already-updated previous_one, so adjacent houses both count — 22, not 12.',
        },
      ],
    },
  },
};
