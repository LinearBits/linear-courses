import type { ChapterCheckpoint } from './types.js';

export const algorithmsCheckpoints = [
  {
    topicId: "python-graphs-traversal",
    id: "python-graphs-traversal-checkpoint",
    title: "Graphs & Traversal checkpoint",
    summary: "Check adjacency building, DFS order, grid bounds, node states, and indegrees.",
    passPct: 80,
    contentVersion: "1.0.0",
    estimatedMinutes: 5,
    learningObjectives: [
      "Build adjacency and indegree lists that match each edge's direction.",
      "Trace DFS order, three-state topological search, and bounds-checked grid moves.",
    ],
    questions: [
      {
        id: "python-graphs-traversal-undirected-edges",
        prompt: "Edges are undirected pairs (u, v). Which loop body builds the adjacency list?",
        choices: [
          { label: "graph[u].append(v); graph[v].append(u)", correct: true },
          { label: "graph[u].append(v)" },
          { label: "graph[u] = [v]; graph[v] = [u]" },
          { label: "graph[v].append(u); indegree[u] += 1" },
        ],
        explain: "An undirected edge can be walked both ways, so each endpoint lists the other. One append stores a directed edge, assignment replaces earlier neighbors, and indegrees describe directed dependencies rather than undirected links.",
      },
      {
        id: "python-graphs-traversal-dfs-order",
        prompt: "graph = [[2, 1], [3], [3], []]. In what order does recursive DFS with a seen set visit the nodes from 0?",
        choices: [
          { label: "[0, 2, 3, 1]", correct: true },
          { label: "[0, 2, 1, 3]" },
          { label: "[0, 1, 3, 2]" },
          { label: "[0, 1, 2, 3]" },
        ],
        explain: "DFS follows each neighbor list in stored order and finishes a branch before trying the next one. graph[0] lists 2 first, and 3 is reached from 2 before the search returns to try 1. [0, 2, 1, 3] is the BFS order for the same lists.",
      },
      {
        id: "python-graphs-traversal-negative-column",
        prompt: "A flood fill checks 0 <= row < rows but forgets the column bounds. What happens when it visits column -1?",
        choices: [
          { label: "It reads the row's last cell, joining the left and right edges", correct: true },
          { label: "It raises IndexError" },
          { label: "Python skips the move automatically" },
          { label: "It reads the first cell of the next row" },
        ],
        explain: "Negative indexes count from the end of a Python list, so grid[row][-1] is a valid read of the last column and the fill silently wraps across the grid. Stepping past the right edge raises IndexError but stepping past the left edge does not, so both ends need an explicit check.",
      },
      {
        id: "python-graphs-traversal-finished-state",
        prompt: "In three-state topological DFS, an edge leads to a node whose state is 2. What should the search do?",
        choices: [
          { label: "Skip it, because that node already finished", correct: true },
          { label: "Report a cycle" },
          { label: "Visit it again to refresh the order" },
          { label: "Reset its state to 0" },
        ],
        explain: "State 2 means the node and everything it reaches are already in the postorder, so visiting again would add it twice. Only state 1, a node still on the current recursion path, proves a directed cycle.",
      },
      {
        id: "python-graphs-traversal-indegree-count",
        prompt: "Directed edges (0, 1), (2, 1), (1, 3), (2, 3) on nodes 0 to 3 are processed with indegree[target] += 1. What is indegree?",
        choices: [
          { label: "[0, 2, 0, 2]", correct: true },
          { label: "[1, 1, 2, 0]" },
          { label: "[0, 1, 0, 1]" },
          { label: "[2, 0, 2, 0]" },
        ],
        explain: "Each edge adds one to the node it points to: node 1 receives edges from 0 and 2, and node 3 from 1 and 2. [1, 1, 2, 0] counts outgoing edges instead. Nodes 0 and 2 have indegree 0, so a topological order can start with either.",
      },
    ],
  },
  {
    topicId: "python-dp-backtracking",
    id: "python-dp-backtracking-checkpoint",
    title: "DP & Backtracking checkpoint",
    summary: "Check rolling state, row-by-row grids, memoized states, and undo steps in backtracking.",
    passPct: 80,
    contentVersion: "1.0.0",
    estimatedMinutes: 5,
    learningObjectives: [
      "Trace rolling and memoized dynamic programs and size the state they keep.",
      "Spot a missing undo in backtracking from the results it records.",
    ],
    questions: [
      {
        id: "python-dp-backtracking-rob-trace",
        prompt: "The rolling house-robber DP either skips a house or robs it on top of the best answer from two houses back. What does rob([2, 1, 1, 2]) return?",
        choices: [
          { label: "4", correct: true },
          { label: "3" },
          { label: "6" },
          { label: "5" },
        ],
        explain: "Robbing the first and last houses gives 2 + 2 = 4 without taking neighbors. The rolling answers after each house are 2, 2, 3, 4. Taking all four would be 6, but adjacent houses cannot both be robbed.",
      },
      {
        id: "python-dp-backtracking-rolling-history",
        prompt: "dp[i] = dp[i - 1] + dp[i - 3]. How many earlier answers must a rolling version keep between steps?",
        choices: [
          { label: "3", correct: true },
          { label: "2" },
          { label: "1" },
          { label: "All of them" },
        ],
        explain: "The step reads i - 1 and i - 3, and today's i - 2 becomes the i - 3 term of the next step. Rolling three variables forward together keeps exactly that window of history.",
      },
      {
        id: "python-dp-backtracking-row-roll",
        prompt: "dp = [1] * 3; then for row in range(1, 3): for c in range(1, 3): dp[c] += dp[c - 1]. What is dp afterward?",
        choices: [
          { label: "[1, 3, 6]", correct: true },
          { label: "[1, 2, 3]" },
          { label: "[1, 3, 5]" },
          { label: "[3, 3, 6]" },
        ],
        explain: "Before its update dp[c] holds the paths from the row above, and dp[c - 1] already holds the current row's left neighbor. Row 1 becomes [1, 2, 3] and row 2 becomes [1, 3, 6]: six right-and-down paths across a 3-by-3 grid.",
      },
      {
        id: "python-dp-backtracking-missing-pop",
        prompt: "A subsets search records path.copy() at the end, explores without values[index], then appends it and explores again, but the path.pop() line is missing. What does subsets([1, 2]) return?",
        choices: [
          { label: "[[], [2], [2, 1], [2, 1, 2]]", correct: true },
          { label: "[[], [2], [1], [1, 2]]" },
          { label: "[[], [], [], []]" },
          { label: "[[1, 2], [1, 2], [1, 2], [1, 2]]" },
        ],
        explain: "Without the undo, every choice stays in the path for later branches. After [2] is recorded, the 2 is still there when 1 is chosen, so the later records are [2, 1] and [2, 1, 2]. Every append needs a matching pop.",
      },
      {
        id: "python-dp-backtracking-memo-reach",
        prompt: "A memoized solve(row, column) returns 1 on the top row or left column, otherwise solve(row - 1, column) + solve(row, column - 1). How many distinct states does solve(2, 2) compute?",
        choices: [
          { label: "8", correct: true },
          { label: "9" },
          { label: "6" },
          { label: "4" },
        ],
        explain: "Memoization computes only the states the recursion reaches. Starting from (2, 2), every cell of the 3-by-3 grid is requested except (0, 0), because (0, 1) and (1, 0) are base cases that never recurse. Tabulation would fill all 9.",
      },
    ],
  },
  {
    topicId: "python-bits-math-strings",
    id: "python-bits-math-strings-checkpoint",
    title: "Bits, Math & Strings checkpoint",
    summary: "Check bit tests, lowest set bits, immutable strings, bytes, and cleanup around a return.",
    passPct: 80,
    contentVersion: "1.0.0",
    estimatedMinutes: 5,
    learningObjectives: [
      "Predict bit tests, lowest-bit masks, and byte values in compact expressions.",
      "Rebuild immutable strings correctly and trace try and finally around a return.",
    ],
    questions: [
      {
        id: "python-bits-math-strings-test-bits",
        prompt: "mask = 0b1010. What does print(bool(mask & (1 << 1)), bool(mask & (1 << 2))) write?",
        choices: [
          { label: "True False", correct: true },
          { label: "False True" },
          { label: "True True" },
          { label: "False False" },
        ],
        explain: "0b1010 has bits 1 and 3 set, counting from bit 0 on the right. 1 << 1 selects bit 1, which is on, and 1 << 2 selects bit 2, which is off.",
      },
      {
        id: "python-bits-math-strings-lowest-bit",
        prompt: "What does print(40 & -40, (40).bit_count()) write?",
        choices: [
          { label: "8 2", correct: true },
          { label: "32 2" },
          { label: "8 3" },
          { label: "0 2" },
        ],
        explain: "40 is 0b101000, which is 32 + 8. In two's complement, x & -x keeps only the lowest set bit, 8, and the bit count is the two set bits.",
      },
      {
        id: "python-bits-math-strings-immutable-text",
        prompt: 'word = "code". Which line makes word equal "Code"?',
        choices: [
          { label: 'word = "C" + word[1:]', correct: true },
          { label: 'word[0] = "C"' },
          { label: 'word.replace(0, "C")' },
          { label: "word[0].upper()" },
        ],
        explain: 'Strings are immutable, so build a new string and rebind the name. Item assignment raises TypeError, replace needs string arguments and returns a new string anyway, and word[0].upper() computes "C" without changing word.',
      },
      {
        id: "python-bits-math-strings-bytes-index",
        prompt: 'b = "hi".encode(). What does print(b[0], b[:1]) write?',
        choices: [
          { label: "104 b'h'", correct: true },
          { label: "h h" },
          { label: "b'h' b'h'" },
          { label: "104 104" },
        ],
        explain: "Indexing a bytes object returns one byte as an int, and h is code 104. Slicing returns another bytes object, b'h'. Decode back to str when the problem is about characters.",
      },
      {
        id: "python-bits-math-strings-finally-return",
        prompt: 'def f(): try: return "try" finally: print("cleanup"). What does print(f()) write?',
        choices: [
          { label: "cleanup, then try", correct: true },
          { label: "try, then cleanup" },
          { label: "try only" },
          { label: "cleanup only" },
        ],
        explain: "The return value is computed first, but finally runs before control leaves the function, so cleanup prints. Then the caller's print writes the returned try.",
      },
    ],
  },
] satisfies readonly ChapterCheckpoint[];
