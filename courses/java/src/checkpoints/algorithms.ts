import type { ChapterCheckpoint } from './types.js';

export const algorithmsCheckpoints = [
  {
    topicId: "java-graphs-traversal",
    id: "java-graphs-traversal-checkpoint",
    title: "Graphs & Traversal checkpoint",
    summary: "Check adjacency setup, edge direction, multi-source distances, flood fill, and DFS order.",
    contentVersion: "1.0.0",
    learningObjectives: [
      "Build adjacency lists whose edge direction matches the problem.",
      "Predict BFS distances, flood-fill counts, and DFS topological order.",
    ],
    questions: [
      {
        id: "java-graphs-traversal-capacity-is-not-size",
        prompt: "What happens when this runs? List<List<Integer>> graph = new ArrayList<>(3); graph.get(0).add(1);",
        choices: [
          { label: "graph.get(0) becomes [1]" },
          { label: "It throws NullPointerException" },
          { label: "It throws IndexOutOfBoundsException", correct: true },
          { label: "It fails to compile" },
        ],
        explain: "The constructor argument sets capacity, not size, so the outer list is still empty. Add one new ArrayList<>() per node before adding edges.",
      },
      {
        id: "java-graphs-traversal-direction",
        prompt: "Edges 0 -> 1 and 1 -> 2 are stored with graph.get(from).add(to) only. Which nodes does a BFS starting at 2 visit?",
        choices: [
          { label: "Only node 2", correct: true },
          { label: "Nodes 2 and 1" },
          { label: "Nodes 2, 1 and 0" },
          { label: "No nodes, because 2 has no outgoing edge" },
        ],
        explain: "A directed edge appears only in its source's list, so node 2 has no neighbors and the BFS stops after visiting its start. An undirected graph stores the reverse edge too.",
      },
      {
        id: "java-graphs-traversal-multi-source",
        prompt: "Multi-source BFS runs on the path 0-1-2-3-4-5 with sources 0 and 5, both at distance 0. What distance array results?",
        choices: [
          { label: "[0, 1, 2, 3, 4, 5]" },
          { label: "[0, 1, 2, 3, 1, 0]" },
          { label: "[0, 1, 2, 2, 1, 0]", correct: true },
          { label: "[5, 4, 3, 2, 1, 0]" },
        ],
        explain: "Both sources enter the queue before any expansion, so the frontier grows from both ends at once. Each node keeps the distance of its first visit, which is its distance to the nearer source.",
      },
      {
        id: "java-graphs-traversal-diagonals",
        prompt: "Four-direction flood fill counts islands in the grid {1, 0, 1}, {0, 1, 0}, {1, 0, 1}. What count results?",
        choices: [
          { label: "1" },
          { label: "4" },
          { label: "9" },
          { label: "5", correct: true },
        ],
        explain: "The moves are up, down, left and right, and no two 1s share an edge, so each 1 is its own island. Touching corners do not connect cells.",
      },
      {
        id: "java-graphs-traversal-topological",
        prompt: "topologicalOrder runs DFS from nodes 0, 1, 2 and 3 in turn, records each node after its neighbors finish, then reverses the list. What does it return for edges 0 -> 1, 1 -> 2, 3 -> 1?",
        choices: [
          { label: "[0, 1, 2, 3]" },
          { label: "[3, 0, 1, 2]", correct: true },
          { label: "[2, 1, 0, 3]" },
          { label: "[3, 2, 1, 0]" },
        ],
        explain: "DFS from 0 finishes 2, then 1, then 0. Node 3 starts later and finishes last, giving the postorder [2, 1, 0, 3]. Reversed, every node comes before the nodes it points to.",
      },
    ],
  },
  {
    topicId: "java-dp-backtracking",
    id: "java-dp-backtracking-checkpoint",
    title: "DP & Backtracking checkpoint",
    summary: "Check rolling updates, memo sentinels, answer snapshots, and symmetric undo steps.",
    contentVersion: "1.0.0",
    learningObjectives: [
      "Roll and memoize DP state without overwriting or confusing stored answers.",
      "Snapshot completed paths and undo every part of each backtracking choice.",
    ],
    questions: [
      {
        id: "java-dp-backtracking-rolling-max",
        prompt: "maxNonAdjacent rolls previousTwo and previousOne and sets current = Math.max(previousOne, previousTwo + value). What does it return for {5, 1, 1, 5}?",
        choices: [
          { label: "6" },
          { label: "10", correct: true },
          { label: "11" },
          { label: "12" },
        ],
        explain: "The rolled best totals are 5, 5, 6 and 10. The best plan takes the two 5s at indexes 0 and 3, which are not adjacent.",
      },
      {
        id: "java-dp-backtracking-roll-order",
        prompt: "ways(0) and ways(1) are 1, and ways(i) = ways(i - 1) + ways(i - 2). Starting from int a = 1, b = 1, which loop body leaves ways(i) in b?",
        choices: [
          { label: "a = b; b = a + b;" },
          { label: "b = a + b; a = b;" },
          { label: "int next = a + b; a = b; b = next;", correct: true },
          { label: "a = a + b; b = a;" },
        ],
        explain: "The new value needs both old states, so compute it before shifting them. The other bodies overwrite a or b first and only double one value, so ways(5) comes out 16 instead of 8.",
      },
      {
        id: "java-dp-backtracking-memo-sentinel",
        prompt: "Blocked cells make 0 a real answer, so every cell of a long[][] memo must start at -1. Which code does that?",
        choices: [
          { label: "for (long[] row : memo) Arrays.fill(row, -1);", correct: true },
          { label: "Arrays.fill(memo, -1);" },
          { label: "Arrays.fill(memo[0], -1);" },
          { label: "Keep the zeros that new long[rows][cols] provides" },
        ],
        explain: "Arrays.fill sets one array's elements, so fill each row. Arrays.fill(memo, -1) compiles against Object[] but throws ArrayStoreException, and memo[0] covers only the first row.",
      },
      {
        id: "java-dp-backtracking-missing-snapshot",
        prompt: "The subsets search stores answer.add(path) instead of answer.add(new ArrayList<>(path)). What does it print for {1, 2}?",
        choices: [
          { label: "[[], [2], [1], [1, 2]]" },
          { label: "[[1, 2], [1, 2], [1, 2], [1, 2]]" },
          { label: "[[], [1], [2], [1, 2]]" },
          { label: "[[], [], [], []]", correct: true },
        ],
        explain: "All four entries reference the same path list. Every choice is undone before the search returns, so that shared list ends empty and prints four times.",
      },
      {
        id: "java-dp-backtracking-undo-mark",
        prompt: "A permutation search sets used[i] = true and adds nums[i] before recursing, then removes nums[i] but never resets used[i]. How many permutations of {1, 2, 3} does it record?",
        choices: [
          { label: "6" },
          { label: "1", correct: true },
          { label: "3" },
          { label: "0" },
        ],
        explain: "The first path marks all three values and records 1, 2, 3. Every later branch finds them still marked and stops. Undo must reverse each part of the choice, including used[i] = false.",
      },
    ],
  },
  {
    topicId: "java-bits-math-strings",
    id: "java-bits-math-strings-checkpoint",
    title: "Bits, Math & Strings checkpoint",
    summary: "Check bit tests, integer range, UTF-16 text, strict parsing, and exception fallbacks.",
    contentVersion: "1.0.0",
    learningObjectives: [
      "Test bits and keep arithmetic wide enough before it runs.",
      "Parse text and turn invalid input into an explicit, handled exception.",
    ],
    questions: [
      {
        id: "java-bits-math-strings-bit-test",
        prompt: "Which expression is true exactly when bit k of the int mask is set?",
        choices: [
          { label: "mask & (1 << k) != 0" },
          { label: "(mask >> k) == 1" },
          { label: "(mask & (1 << k)) != 0", correct: true },
          { label: "(mask | (1 << k)) != 0" },
        ],
        explain: "AND with 1 << k keeps only bit k, so the result is nonzero exactly when that bit is set. Without the parentheses, != binds before & and the code does not compile. Shifting right and comparing with 1 fails whenever a higher bit is also set.",
      },
      {
        id: "java-bits-math-strings-abs-min",
        prompt: "What does Math.abs(Integer.MIN_VALUE) return?",
        choices: [
          { label: "2147483648" },
          { label: "-2147483648", correct: true },
          { label: "2147483647" },
          { label: "It throws ArithmeticException" },
        ],
        explain: "The int range is -2147483648 to 2147483647, so +2147483648 does not fit and the result wraps to the same negative value. Widen first, as in Math.abs((long) x).",
      },
      {
        id: "java-bits-math-strings-utf16-units",
        prompt: 'How many times does for (char c : "a🙂".toCharArray()) run its body?',
        choices: [
          { label: "3", correct: true },
          { label: "1" },
          { label: "2" },
          { label: "4" },
        ],
        explain: "toCharArray returns UTF-16 code units. 🙂 lies outside the Basic Multilingual Plane, so it needs two units, and a needs one. Iterate codePoints() to visit the two characters.",
      },
      {
        id: "java-bits-math-strings-strict-parse",
        prompt: 'What does Integer.parseInt(" 42") do?',
        choices: [
          { label: "Returns 42" },
          { label: "Throws NumberFormatException", correct: true },
          { label: "Returns 0" },
        ],
        explain: "parseInt accepts only an optional sign followed by digits, so the leading space makes the text invalid. Trim it first, or read tokens with Scanner, which skips whitespace.",
      },
      {
        id: "java-bits-math-strings-parse-fallback",
        prompt: 'static int parse(String s) returns Integer.parseInt(s), or -1 when it catches NumberFormatException. What does System.out.println(parse("12") + parse("x")); print?',
        choices: [
          { label: "12-1" },
          { label: "-1" },
          { label: "It throws NumberFormatException" },
          { label: "11", correct: true },
        ],
        explain: "The catch turns the invalid x into -1, so both calls return ints and + adds them: 12 + (-1) = 11. No String is involved, so nothing is concatenated.",
      },
    ],
  },
] satisfies readonly ChapterCheckpoint[];
