import type { ChapterCheckpoint } from './types.js';

export const algorithmsCheckpoints: ChapterCheckpoint[] = [
  {
    topicId: "go-graphs-traversal",
    id: "go-graphs-traversal-checkpoint",
    title: "Graphs & Traversal checkpoint",
    summary: "Build adjacency lists, guard grid neighbors, and trace BFS, DFS, and topological orders.",
    passPct: 100,
    contentVersion: "1.0.0",
    learningObjectives: [
      "Build directed and undirected adjacency lists and safe grid neighbor checks.",
      "Trace multi-source BFS, three-color DFS, and Kahn's algorithm.",
    ],
    questions: [
      {
        id: "go-graphs-traversal-undirected",
        prompt: "What does this print? g := make([][]int, 3); for _, e := range [][2]int{{0, 1}, {1, 2}} { g[e[0]] = append(g[e[0]], e[1]); g[e[1]] = append(g[e[1]], e[0]) }; fmt.Println(g)",
        choices: [
          { label: "[[1] [0 2] [1]]", correct: true },
          { label: "[[1] [2] []]" },
          { label: "[[1] [2 0] [1]]" },
          { label: "[[0 1] [1 2]]" },
        ],
        explain: "Each undirected edge is appended in both directions. Node 1 receives 0 from the first edge and then 2 from the second, so its list is [0 2]. Without the reverse append the result would be the directed [[1] [2] []].",
      },
      {
        id: "go-graphs-traversal-safe-neighbor",
        prompt: "Which condition is safe for any row r and column c, including negative ones?",
        choices: [
          { label: "r >= 0 && r < len(g) && c >= 0 && c < len(g[r]) && g[r][c] == 1", correct: true },
          { label: "g[r][c] == 1 && r >= 0 && r < len(g) && c >= 0 && c < len(g[r])" },
          { label: "r < len(g) && c < len(g[r]) && g[r][c] == 1" },
        ],
        explain: "&& evaluates left to right and stops at the first false operand, so every bound must be proven before an index uses it. The second form indexes first, and the third never rejects negative values.",
      },
      {
        id: "go-graphs-traversal-multi-source",
        prompt: "Nodes 0 through 5 form the path 0-1-2-3-4-5. Multi-source BFS seeds both 0 and 5 at distance 0. What distance slice results?",
        choices: [
          { label: "[0 1 2 2 1 0]", correct: true },
          { label: "[0 1 2 3 4 5]" },
          { label: "[0 1 2 3 1 0]" },
          { label: "[0 1 1 1 1 0]" },
        ],
        explain: "Both sources start in the queue, so the wave spreads from each end at the same speed. Every node ends with its distance to the nearer source: nodes 2 and 3 are each two edges from one end.",
      },
      {
        id: "go-graphs-traversal-back-edge",
        prompt: "Three-color DFS uses 0 for unseen, 1 for on the current path, and 2 for finished. Which edge proves a directed cycle?",
        choices: [
          { label: "An edge to a node with color 1", correct: true },
          { label: "An edge to a node with color 2" },
          { label: "Any edge to a node whose color is not 0" },
        ],
        explain: "Color 1 means the target is an ancestor still on the active path, so the edge closes a loop. A color 2 node is already finished, and reaching it again along another path does not form a cycle.",
      },
      {
        id: "go-graphs-traversal-kahn-order",
        prompt: "Kahn's algorithm runs on g := [][]int{{3}, {0, 2}, {3}, {}}, seeding zero-indegree nodes in index order into a FIFO queue. What order does it emit?",
        choices: [
          { label: "[1 0 2 3]", correct: true },
          { label: "[0 1 2 3]" },
          { label: "[1 2 0 3]" },
          { label: "[1 0 3 2]" },
        ],
        explain: "Only node 1 starts with indegree 0. Removing it releases 0 and then 2, in neighbor order. Node 3 waits for both 0 and 2, so it comes last.",
      },
    ],
  },
  {
    topicId: "go-dp-backtracking",
    id: "go-dp-backtracking-checkpoint",
    title: "DP & Backtracking checkpoint",
    summary: "Roll DP state safely, allocate tables, control update direction, and snapshot backtracking paths.",
    passPct: 100,
    contentVersion: "1.0.0",
    learningObjectives: [
      "Update rolling and in-place DP state in the order the recurrence requires.",
      "Undo every backtracking choice and clone paths before storing them.",
    ],
    questions: [
      {
        id: "go-dp-backtracking-rolling-assign",
        prompt: "Which loop body advances prev, cur by one step of the recurrence next = prev + cur?",
        choices: [
          { label: "prev, cur = cur, prev+cur", correct: true },
          { label: "prev = cur; cur = prev + cur" },
          { label: "cur = prev + cur; prev = cur" },
        ],
        explain: "A tuple assignment evaluates every right-hand value before assigning any, so prev+cur uses the old values. Sequential statements overwrite one variable first: the second option doubles cur, and the third leaves prev equal to the new cur.",
      },
      {
        id: "go-dp-backtracking-row-allocation",
        prompt: "What happens? dp := make([][]int, 3); dp[0][0] = 1",
        choices: [
          { label: "It panics: dp[0] is a nil row of length 0", correct: true },
          { label: "It sets one cell of a 3×3 zero grid" },
          { label: "It does not compile" },
        ],
        explain: "make([][]int, 3) allocates only the outer slice of three nil rows. Allocate each row before indexing it, for example dp[row] = make([]int, cols) inside a loop.",
      },
      {
        id: "go-dp-backtracking-zero-one-direction",
        prompt: "What does this print? dp := []int{1, 0, 0, 0}; for c := 3; c >= 1; c-- { dp[c] += dp[c-1] }; fmt.Println(dp)",
        choices: [
          { label: "[1 1 0 0]", correct: true },
          { label: "[1 1 1 1]" },
          { label: "[1 0 0 0]" },
          { label: "[1 1 1 0]" },
        ],
        explain: "Going downward, each dp[c] reads dp[c-1] before this pass changes it, so an item of size 1 is used at most once and only dp[1] becomes 1. The upward loop would reuse updated values and give [1 1 1 1], the unlimited-reuse answer.",
      },
      {
        id: "go-dp-backtracking-path-alias",
        prompt: "What does this print? path := make([]int, 0, 3); var res [][]int; for _, x := range []int{1, 2, 3} { path = append(path, x); res = append(res, path) }; path[0] = 9; fmt.Println(res)",
        choices: [
          { label: "[[9] [9 2] [9 2 3]]", correct: true },
          { label: "[[1] [1 2] [1 2 3]]" },
          { label: "[[1] [1 2] [9 2 3]]" },
          { label: "[[9 2 3] [9 2 3] [9 2 3]]" },
        ],
        explain: "With room for three elements, every append reuses one backing array, and each stored slice header points into it. Changing path[0] changes all three results. Store append([]int(nil), path...) so each result owns its array.",
      },
      {
        id: "go-dp-backtracking-missing-undo",
        prompt: "dfs(i) records a clone of path when i == len(nums); otherwise it calls dfs(i+1), appends nums[i] to path, and calls dfs(i+1) again, never undoing the append. For nums {1, 2}, what is recorded?",
        choices: [
          { label: "[[] [2] [2 1] [2 1 2]]", correct: true },
          { label: "[[] [2] [1] [1 2]]" },
          { label: "[[] [2] [1 2] [1 2]]" },
        ],
        explain: "Without path = path[:len(path)-1], the 2 chosen in the first branch is still on the path when the search returns to choose 1, and later choices pile on top. The correct subsets need an undo after each recursive call that follows a choice.",
      },
    ],
  },
  {
    topicId: "go-bits-math-strings",
    id: "go-bits-math-strings-checkpoint",
    title: "Bits, Math & Strings checkpoint",
    summary: "Apply bit operators and wide arithmetic, read bytes and runes, handle parse errors, and order deferred calls.",
    passPct: 100,
    contentVersion: "1.0.0",
    learningObjectives: [
      "Predict bit, overflow, byte, and rune results in Go.",
      "Handle parse errors and deferred cleanup explicitly.",
    ],
    questions: [
      {
        id: "go-bits-math-strings-clear-precedence",
        prompt: "What does this print? mask, bit := 15, 2; fmt.Println(mask &^ 1<<bit, mask &^ (1 << bit))",
        choices: [
          { label: "56 11", correct: true },
          { label: "11 11" },
          { label: "11 56" },
          { label: "60 11" },
        ],
        explain: "In Go, <<, & and &^ share one precedence level and group left to right, so mask &^ 1<<bit means (mask &^ 1) << bit, which is 14 << 2 = 56. Parenthesizing the shift clears bit 2 and gives 11.",
      },
      {
        id: "go-bits-math-strings-widen-first",
        prompt: "What does this print? var a, b int32 = 2000000000, 2000000000; fmt.Println(int64(a+b), int64(a)+int64(b))",
        choices: [
          { label: "-294967296 4000000000", correct: true },
          { label: "4000000000 4000000000" },
          { label: "4000000000 -294967296" },
          { label: "It panics with an integer overflow" },
        ],
        explain: "a+b is computed in int32 first and silently wraps to -294967296; converting afterward cannot restore the lost bits. Converting each operand first performs the addition in int64.",
      },
      {
        id: "go-bits-math-strings-bytes-runes",
        prompt: "What does this print? s := \"héllo\"; fmt.Println(len(s), len([]rune(s)), s[1])",
        choices: [
          { label: "6 5 195", correct: true },
          { label: "5 5 233" },
          { label: "6 5 233" },
          { label: "6 6 195" },
        ],
        explain: "é takes two bytes in UTF-8, so len(s) is 6 while the string holds 5 runes. s[1] is a single byte, the first byte of é (195), not its code point 233.",
      },
      {
        id: "go-bits-math-strings-atoi-error",
        prompt: 'What does this print? n, err := strconv.Atoi("12a"); fmt.Println(n, err != nil)',
        choices: [
          { label: "0 true", correct: true },
          { label: "12 true" },
          { label: "12 false" },
          { label: "It panics on invalid input" },
        ],
        explain: "Atoi rejects the whole string when any character is not part of an integer; it never returns a partial 12. It returns 0 with a non-nil error, so check err before using n.",
      },
      {
        id: "go-bits-math-strings-defer-order",
        prompt: 'What does calling f print? func f() { for i := 1; i <= 3; i++ { defer fmt.Print(i) }; fmt.Print("go ") }',
        choices: [
          { label: "go 321", correct: true },
          { label: "go 123" },
          { label: "123go" },
        ],
        explain: "defer evaluates fmt.Print's argument immediately but runs the call when f returns, not at the end of each loop iteration. Deferred calls run last-in-first-out, so go is printed first and then 3, 2, 1.",
      },
    ],
  },
];
