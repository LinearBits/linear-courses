import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';
import { javaProgram } from './javaProgram.js';

export const dpBacktrackingTopic: MicroCodingTopicSpec = {
    id: 'java-dp-backtracking',
    title: 'DP & Backtracking',
    summary: 'Rolling states, memoized grids, snapshots, pruning, and undo steps.',
  };

export const dpBacktrackingLessons: MicroCodingLessonSpec[] = [
  {
    id: 'java-micro-rolling-dp',
    topicId: 'java-dp-backtracking',
    title: 'Rolling DP keeps only states the next step needs',
    summary: 'Replace a full one-dimensional table with two named previous states.',
    estimatedMinutes: 8,
    tags: ['dynamic-programming', 'rolling-state'],
    intro:
      'If each transition reads only the previous one or two positions, the whole table is unnecessary. Name those states by meaning, compute the current answer, and roll them forward.',
    syntax: [
      ['`int previousTwo = 0;`', 'Store the answer two positions back.'],
      ['`int previousOne = 0;`', 'Store the answer one position back.'],
      ['`int current = Math.max(previousOne, previousTwo + value);`', 'Apply the transition.'],
      ['`previousTwo = previousOne; previousOne = current;`', 'Roll state forward.'],
    ],
    code: javaProgram(
      `
    static int maxNonAdjacent(int[] values) {
        int previousTwo = 0;
        int previousOne = 0;
        for (int value : values) {
            int current = Math.max(previousOne, previousTwo + value);
            previousTwo = previousOne;
            previousOne = current;
        }
        return previousOne;
    }

    public static void main(String[] args) {
        System.out.println(maxNonAdjacent(new int[]{2, 7, 9, 3, 1}));
    }
`,
    ),
    expectedStdout: '12\n',
    challenge:
      'Return the selected indexes as well as the maximum total, restoring enough history to reconstruct choices.',
    seenIn:
      'house robber, climbing stairs, Fibonacci-like transitions, stock states, and sequence optimization',
    variations: [
      'Use a full table when the chosen path must be reconstructed.',
      'Use long state when totals may exceed int.',
      'Track several named states when the recurrence has modes such as holding and not holding.',
    ],
    warning:
      'Update rolling variables in an order that does not overwrite a value still needed by the transition.',
    keyPoints: [
      'The recurrence determines how much history must be stored.',
      'Rolling state reduces memory without changing the transition.',
      'Names should describe temporal meaning, not arbitrary indexes.',
    ],
  },
  {
    id: 'java-micro-grid-dp-memo',
    topicId: 'java-dp-backtracking',
    title: 'Grid memoization keys each reachable cell',
    summary:
      'Return at boundaries, reuse cached cells, and combine answers from smaller coordinates.',
    estimatedMinutes: 8,
    tags: ['dynamic-programming', 'memoization', 'grid'],
    intro:
      'A grid recursion becomes dynamic programming when every coordinate stores its completed answer. Boundaries stop invalid paths, the destination supplies the base answer, and cached cells prevent repeated subtrees.',
    syntax: [
      ['`if (row == rows || column == columns) return 0;`', 'Reject an out-of-bounds path.'],
      ['`if (memo[row][column] != -1) return memo[row][column];`', 'Reuse a completed cell.'],
      ['`paths(row + 1, column) + paths(row, column + 1)`', 'Combine smaller neighbors.'],
      ['`memo[row][column] = answer`', 'Cache before returning.'],
    ],
    code: javaProgram(
      `
    static long paths(int row, int column, long[][] memo) {
        int rows = memo.length;
        int columns = memo[0].length;
        if (row == rows || column == columns) return 0;
        if (row == rows - 1 && column == columns - 1) return 1;
        if (memo[row][column] != -1) return memo[row][column];

        long answer =
            paths(row + 1, column, memo) +
            paths(row, column + 1, memo);
        memo[row][column] = answer;
        return answer;
    }

    public static void main(String[] args) {
        long[][] memo = new long[3][4];
        for (long[] row : memo) Arrays.fill(row, -1);
        System.out.println(paths(0, 0, memo));
    }
`,
      ['java.util.Arrays'],
    ),
    expectedStdout: '10\n',
    challenge:
      'Add blocked cells and make them return zero paths without caching an invalid coordinate.',
    seenIn:
      'unique paths, minimum path cost, matrix search, edit-distance tables, and coordinate-state recursion',
    variations: [
      'Fill the table bottom-up when recursion depth is a concern.',
      'Roll one row when each cell depends only on the current and previous row.',
      'Use a map memo when reachable coordinates are sparse.',
    ],
    warning:
      'Choose a sentinel distinct from every valid answer; zero is valid for many unreachable states.',
    keyPoints: [
      'The coordinate pair completely identifies this subproblem.',
      'A memo hit avoids rebuilding all paths below a cell.',
      'Boundary and destination cases must be resolved before indexing further.',
    ],
  },
  {
    id: 'java-micro-backtracking-undo',
    topicId: 'java-dp-backtracking',
    title: 'Backtracking chooses, snapshots, and undoes',
    summary:
      'Explore one choice, copy a completed path, remove the choice, and continue with the next branch.',
    estimatedMinutes: 9,
    tags: ['backtracking', 'recursion', 'snapshot'],
    intro:
      'Backtracking reuses one mutable path across a decision tree. Add a choice before recursion, copy the path when storing an answer, and remove the exact last choice before the next branch.',
    syntax: [
      ['`answer.add(new ArrayList<>(path))`', 'Snapshot the current path.'],
      ['`path.add(values[index])`', 'Choose one value.'],
      ['`search(index + 1, ...)`', 'Explore the smaller decision.'],
      ['`path.remove(path.size() - 1)`', 'Undo the choice.'],
    ],
    code: javaProgram(
      `
    static void subsets(
        int[] values,
        int index,
        List<Integer> path,
        List<List<Integer>> answer
    ) {
        if (index == values.length) {
            answer.add(new ArrayList<>(path));
            return;
        }

        subsets(values, index + 1, path, answer);
        path.add(values[index]);
        subsets(values, index + 1, path, answer);
        path.remove(path.size() - 1);
    }

    public static void main(String[] args) {
        List<List<Integer>> answer = new ArrayList<>();
        subsets(new int[]{1, 2}, 0, new ArrayList<>(), answer);
        System.out.println(answer);
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '[[], [2], [1], [1, 2]]\n',
    challenge:
      'Generate only subsets whose sum is at most two and prune a branch as soon as it exceeds the limit.',
    seenIn:
      'subsets, permutations, combination sums, word search, constraint placement, and path enumeration',
    variations: [
      'Use a used array when choices are positions that can be selected in any order.',
      'Sort first to skip duplicate sibling choices.',
      'Prune before recursion when a partial path can no longer become valid.',
    ],
    warning:
      'Storing the mutable `path` reference directly makes every saved answer change with later undo operations.',
    keyPoints: [
      'Choose and undo must be symmetric around the recursive call.',
      'Completed paths require a snapshot.',
      'Pruning is safe only when the invariant proves a branch cannot recover.',
    ],
  },
];
