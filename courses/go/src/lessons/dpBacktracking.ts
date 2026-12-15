import type { GoTinyLessonSpec, GoTinyTopicMeta } from './goLessonFactory.js';

export const dpBacktrackingMeta: GoTinyTopicMeta = {
    id: 'go-dp-backtracking',
    title: 'DP & Backtracking',
    summary: 'Tables, rolling states, memoized recursion, safe snapshots, and undo steps.',
  };

export const dpBacktrackingSpecs: GoTinyLessonSpec[] = [
  {
    id: 'go-tiny-rolling-dp',
    topicId: 'go-dp-backtracking',
    title: '1-D tables and rolling state',
    summary: 'Write the full recurrence first, then keep only the states the next step needs.',
    estimatedMinutes: 8,
    tags: ['go', 'dynamic-programming', 'rolling-state'],
    intro:
      'A one-dimensional DP slice makes the recurrence visible. Once dependencies are proven local, a few scalar variables can replace the table without changing the answer.',
    syntax: [
      ['`dp := make([]int, n+1)`', 'Allocate one state per prefix or index.'],
      ['`dp[i] = dp[i-1] + dp[i-2]`', 'Translate the recurrence directly.'],
      ['`previous, current = current, previous+current`', 'Roll two adjacent states forward.'],
      ['`append([]int(nil), dp...)`', 'Clone a table before preserving a snapshot.'],
    ],
    code: `package main

import "fmt"

func tableWays(n int) ([]int, int) {
	if n < 0 {
		return []int{}, 0
	}
	dp := make([]int, n+1)
	dp[0] = 1
	if n == 0 {
		return dp, dp[0]
	}
	dp[1] = 1
	for step := 2; step <= n; step++ {
		dp[step] = dp[step-1] + dp[step-2]
	}
	return dp, dp[n]
}

func rollingWays(n int) int {
	if n < 0 {
		return 0
	}
	previous, current := 1, 1
	for step := 2; step <= n; step++ {
		previous, current = current, previous+current
	}
	return current
}

func main() {
	table, answer := tableWays(5)
	fmt.Println(table, answer)
	fmt.Println(rollingWays(5))
	zeroTable, zeroAnswer := tableWays(0)
	fmt.Println(zeroTable, zeroAnswer, rollingWays(0))
}
`,
    expectedStdout: '[1 1 2 3 5 8] 8\n8\n[1] 1 1\n',
    challenge: 'Add a third transition from step-3 and update both implementations.',
    seenIn:
      'climbing stairs, house robber, stock-state compression, prefix counts, and one-dimensional knapsack',
    variations: [
      'Use `[]int64` when counts can exceed the platform `int` range.',
      'Iterate backward for 0/1 knapsack and forward for unbounded reuse.',
      'Keep the full table when reconstruction needs parent choices later.',
    ],
    warning:
      'Guard negative input and return the `n == 0` base case before writing `dp[1]`. Rolling variables are an optimization; compress only after proving which previous states are required.',
    keyPoints: [
      'A table exposes base cases, transition direction, and bounds.',
      'Rolling state reduces space when the recurrence reads only a fixed recent window.',
      'The loop direction can change the meaning of an in-place DP update.',
    ],
  },
  {
    id: 'go-tiny-grid-dp-memo',
    topicId: 'go-dp-backtracking',
    title: '2-D tabulation and memoized recursion',
    summary: 'Solve one grid recurrence bottom-up and top-down with the same state meaning.',
    estimatedMinutes: 10,
    tags: ['go', 'dynamic-programming', 'memoization', 'matrix'],
    intro:
      'Tabulation chooses an order where dependencies are ready. Memoization chooses a recursive state and caches the answer. Both should define the same value for `(row, col)`.',
    syntax: [
      ['`make([][]int, rows)`', 'Allocate the outer matrix.'],
      ['`dp[row] = make([]int, cols)`', 'Allocate every independent row.'],
      ['`memo[row][col] != -1`', 'Return a cached top-down answer.'],
      ['`var solve func(int, int) int`', 'Declare a recursive state closure.'],
    ],
    code: `package main

import "fmt"

func tabulatedPaths(rows, cols int) int {
	if rows <= 0 || cols <= 0 {
		return 0
	}
	dp := make([][]int, rows)
	for row := range dp {
		dp[row] = make([]int, cols)
		dp[row][0] = 1
	}
	for col := 0; col < cols; col++ {
		dp[0][col] = 1
	}
	for row := 1; row < rows; row++ {
		for col := 1; col < cols; col++ {
			dp[row][col] = dp[row-1][col] + dp[row][col-1]
		}
	}
	return dp[rows-1][cols-1]
}

func memoizedPaths(rows, cols int) int {
	if rows <= 0 || cols <= 0 {
		return 0
	}
	memo := make([][]int, rows)
	for row := range memo {
		memo[row] = make([]int, cols)
		for col := range memo[row] {
			memo[row][col] = -1
		}
	}
	var solve func(int, int) int
	solve = func(row, col int) int {
		if row == 0 || col == 0 {
			return 1
		}
		if memo[row][col] != -1 {
			return memo[row][col]
		}
		memo[row][col] = solve(row-1, col) + solve(row, col-1)
		return memo[row][col]
	}
	return solve(rows-1, cols-1)
}

func main() {
	fmt.Println(tabulatedPaths(3, 4))
	fmt.Println(memoizedPaths(3, 4))
	fmt.Println(tabulatedPaths(0, 4), memoizedPaths(3, 0))
}
`,
    expectedStdout: '10\n10\n0 0\n',
    challenge: 'Block cell (1,1) and make both variants skip it.',
    seenIn:
      'grid paths, edit distance, longest common subsequence, interval DP, and top-down problem variants',
    variations: [
      'A `map[[2]int]int` memo avoids allocating a dense matrix for sparse states.',
      'Use `[][][]bool` or a struct key when the state has a third dimension.',
      'A one-row rolling buffer can compress many rectangular tabulations.',
    ],
    warning:
      'Guard zero or negative dimensions before indexing row zero or the final cell. Zero is often a valid DP answer, so use a separate seen table or an impossible cache sentinel such as -1.',
    keyPoints: [
      'Top-down and bottom-up code should agree on the state definition and base cases.',
      'Every row of a Go 2-D slice must be allocated separately.',
      'Memoization computes reachable states; tabulation often computes the whole state space.',
    ],
  },
  {
    id: 'go-tiny-backtracking-undo',
    topicId: 'go-dp-backtracking',
    title: 'Choose, explore, undo—and clone results',
    summary: 'Mutate one path during search, undo the choice, and copy snapshots into the answer.',
    estimatedMinutes: 9,
    tags: ['go', 'backtracking', 'recursion'],
    intro:
      'Backtracking reuses one slice as the current path. Appending that slice directly to results aliases its backing array, so each accepted answer needs an explicit clone.',
    syntax: [
      ['`path = append(path, choice)`', 'Choose.'],
      ['`dfs(next)`', 'Explore.'],
      ['`path = path[:len(path)-1]`', 'Undo.'],
      ['`append([]int(nil), path...)`', 'Clone the current snapshot.'],
    ],
    code: `package main

import "fmt"

func subsets(nums []int) [][]int {
	answer := make([][]int, 0)
	path := make([]int, 0, len(nums))

	var dfs func(int)
	dfs = func(index int) {
		if index == len(nums) {
			answer = append(answer, append([]int(nil), path...))
			return
		}

		dfs(index + 1)
		path = append(path, nums[index])
		dfs(index + 1)
		path = path[:len(path)-1]
	}

	dfs(0)
	return answer
}

func main() {
	fmt.Println(subsets([]int{1, 2}))
}
`,
    expectedStdout: '[[] [2] [1] [1 2]]\n',
    challenge: 'Swap the include and exclude branches and predict the output order.',
    seenIn: 'subsets, permutations, combination sum, N-Queens, word search, and partitioning',
    variations: [
      'Use a `used []bool` slice when choices can come from any unused index.',
      'Sort candidates first so duplicate branches can be skipped deterministically.',
      'Return early when a constraint proves the current branch cannot succeed.',
    ],
    warning:
      'Appending `path` itself stores only a slice header. Clone it or later mutations will corrupt previously recorded answers.',
    keyPoints: [
      'One mutable path avoids allocating at every recursive edge.',
      'Every mutation before recursion needs a matching undo after recursion.',
      'Result snapshots must own their backing arrays.',
    ],
  },
];
