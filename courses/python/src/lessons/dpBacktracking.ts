import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';

export const dpBacktrackingTopic: MicroCodingTopicSpec = {
    id: 'python-dp-backtracking',
    title: 'DP & Backtracking',
    summary: 'Rolling state, memoized grids, mutable paths, snapshots, and undo steps.',
  };

export const dpBacktrackingLessons: MicroCodingLessonSpec[] = [
  {
    id: 'python-micro-rolling-dp',
    topicId: 'python-dp-backtracking',
    title: 'Rolling DP keeps only the states the next step needs',
    summary: 'Replace a full one-dimensional table with two named running answers.',
    estimatedMinutes: 7,
    tags: ['dp', 'rolling-state', 'optimization'],
    facet: 'dp',
    intro:
      'House robber depends only on the best answer before the previous position and at the previous position. Two variables preserve exactly that recurrence state.',
    syntax: [
      ['`previous_two = 0`', 'Store the answer two positions back.'],
      ['`previous_one = 0`', 'Store the answer one position back.'],
      ['`current = max(previous_one, previous_two + value)`', 'Apply the transition.'],
      ['`previous_two, previous_one = previous_one, current`', 'Roll state forward together.'],
    ],
    code: `def rob(values: list[int]) -> int:
    previous_two = 0
    previous_one = 0

    for value in values:
        current = max(previous_one, previous_two + value)
        previous_two, previous_one = previous_one, current
    return previous_one


print(rob([2, 7, 9, 3, 1]))
`,
    expectedStdout: '12\n',
    challenge: 'Return both the maximum score and the chosen indexes.',
    seenIn:
      'house robber, Fibonacci recurrences, climbing stairs, stock states, and space-compressed tables',
    variations: [
      'Keep a full table when reconstruction needs every earlier choice.',
      'Use several named states for buy, sell, hold, or cooldown transitions.',
      'Roll rows instead of scalars for two-dimensional recurrences.',
    ],
    warning:
      'Parallel assignment uses old right-hand values; splitting updates in the wrong order can overwrite needed state.',
    keyPoints: [
      'The state definition determines how much history is required.',
      'Each transition reads only completed prior states.',
      'Rolling storage changes space, not the recurrence.',
    ],
  },
  {
    id: 'python-micro-grid-dp-memo',
    topicId: 'python-dp-backtracking',
    title: 'Grid DP agrees in tabulated and memoized forms',
    summary: 'Compute the same path recurrence bottom-up and top-down with cached coordinates.',
    estimatedMinutes: 8,
    tags: ['dp', 'memoization', 'grid'],
    facet: 'dp',
    intro:
      'Both implementations define state as paths to one row-column coordinate. The tabulation fills known predecessors first, while memoized recursion computes only requested states.',
    syntax: [
      ['`table = [[0] * columns for _ in range(rows)]`', 'Allocate independent DP rows.'],
      ['`table[row][column] = ...`', 'Combine completed predecessor states.'],
      ['`@cache`', 'Memoize coordinate arguments.'],
      ['`solve(row - 1, column)`', 'Request a smaller subproblem.'],
    ],
    code: `from functools import cache


def tabulated_paths(rows: int, columns: int) -> int:
    table = [[0] * columns for _ in range(rows)]
    for row in range(rows):
        table[row][0] = 1
    for column in range(columns):
        table[0][column] = 1
    for row in range(1, rows):
        for column in range(1, columns):
            table[row][column] = table[row - 1][column] + table[row][column - 1]
    return table[-1][-1]


def memoized_paths(rows: int, columns: int) -> int:
    @cache
    def solve(row: int, column: int) -> int:
        if row == 0 or column == 0:
            return 1
        return solve(row - 1, column) + solve(row, column - 1)

    return solve(rows - 1, columns - 1)


print(tabulated_paths(3, 4), memoized_paths(3, 4))
`,
    expectedStdout: '10 10\n',
    challenge: 'Block coordinate `(1, 1)` and make both variants skip it.',
    seenIn:
      'grid paths, edit distance, longest common subsequence, interval DP, and top-down alternatives',
    variations: [
      'Use a dictionary memo for sparse or non-rectangular states.',
      'Roll one row when only the previous row is required.',
      'Store a separate choice table when an optimal path must be reconstructed.',
    ],
    warning: 'Guard zero dimensions before allocating or indexing in a reusable version.',
    keyPoints: [
      'Top-down and bottom-up code must share one state definition.',
      'Independent rows avoid accidental aliasing.',
      'Memoization computes reachable states while tabulation often fills all states.',
    ],
  },
  {
    id: 'python-micro-backtracking-undo',
    topicId: 'python-dp-backtracking',
    title: 'Choose, explore, undo, and copy results',
    summary: 'Reuse one mutable path, pop every choice, and snapshot accepted answers.',
    estimatedMinutes: 8,
    tags: ['backtracking', 'recursion', 'copy'],
    facet: 'backtracking',
    intro:
      'Backtracking mutates one path along a branch. Every append needs a matching pop, and every stored answer needs a copy that later branches cannot modify.',
    syntax: [
      ['`path.append(choice)`', 'Choose one candidate.'],
      ['`search(next_index)`', 'Explore the resulting state.'],
      ['`path.pop()`', 'Undo the choice.'],
      ['`answer.append(path.copy())`', 'Store an independent snapshot.'],
    ],
    code: `def subsets(values: list[int]) -> list[list[int]]:
    answer: list[list[int]] = []
    path: list[int] = []

    def search(index: int) -> None:
        if index == len(values):
            answer.append(path.copy())
            return

        search(index + 1)
        path.append(values[index])
        search(index + 1)
        path.pop()

    search(0)
    return answer


print(subsets([1, 2]))
`,
    expectedStdout: '[[], [2], [1], [1, 2]]\n',
    challenge: 'Swap the include and exclude branches and predict the new result order.',
    seenIn: 'subsets, permutations, combination sum, N-Queens, word search, and partitioning',
    variations: [
      'Use a boolean used list when each branch can choose any remaining index.',
      'Sort candidates first to skip duplicate branches consistently.',
      'Prune immediately when a partial state cannot reach a valid answer.',
    ],
    warning:
      'Appending `path` itself stores the same list reference; later mutations would corrupt every recorded result.',
    keyPoints: [
      'One mutable path avoids allocation at every recursive edge.',
      'Every choice mutation needs a matching undo.',
      'Accepted results need independent snapshots.',
    ],
  },
];
