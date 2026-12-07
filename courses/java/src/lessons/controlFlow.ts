import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';
import { javaProgram } from './javaProgram.js';

export const controlFlowTopic: MicroCodingTopicSpec = {
    id: 'java-control-flow',
    title: 'Control Flow',
    summary: 'Branches, switch expressions, loop forms, two pointers, and sliding windows.',
  };

export const controlFlowLessons: MicroCodingLessonSpec[] = [
  {
    id: 'java-micro-if-switch-ternary',
    topicId: 'java-control-flow',
    title: 'Branches choose one valid next step',
    summary:
      'Use guard clauses, ordered if branches, switch expressions, and small ternary selections.',
    estimatedMinutes: 7,
    tags: ['control-flow', 'if', 'switch'],
    intro:
      'Branch order encodes priority. Guard clauses remove invalid cases early, an `if` chain handles predicates, and a switch expression maps one value to one result without mutable fall-through state.',
    syntax: [
      ['`if (condition) return value;`', 'Exit immediately for a completed case.'],
      ['`else if (condition) { ... }`', 'Continue one mutually exclusive chain.'],
      ['`switch (value) { case 0 -> ... }`', 'Map a value with arrow cases.'],
      ['`condition ? left : right`', 'Choose one of two small expressions.'],
    ],
    code: javaProgram(
      `
    static String classify(int number) {
        if (number < 0) return "negative";
        if (number == 0) return "zero";

        String parity = number % 2 == 0 ? "even" : "odd";
        String size = switch (number / 10) {
            case 0 -> "small";
            case 1 -> "medium";
            default -> "large";
        };
        return parity + " " + size;
    }

    public static void main(String[] args) {
        System.out.println(classify(-2));
        System.out.println(classify(0));
        System.out.println(classify(7));
        System.out.println(classify(24));
    }
`,
    ),
    expectedStdout: 'negative\nzero\nodd small\neven large\n',
    challenge:
      'Add an exact switch case for the number 42 before the size calculation and predict its output.',
    seenIn:
      'input guards, comparator logic, state machines, parity checks, bucket selection, and base cases',
    variations: [
      'Use a switch statement when branches perform actions instead of producing one value.',
      'Combine adjacent cases with commas when they share one result.',
      'Return early from invalid states to keep the main algorithm path shallow.',
    ],
    warning:
      'A ternary expression is useful for one compact choice; nested ternaries quickly hide branch priority.',
    keyPoints: [
      'Guard clauses make completed and invalid states explicit.',
      'Branch order decides which overlapping condition wins.',
      'Arrow switch cases do not fall through into the next case.',
    ],
  },
  {
    id: 'java-micro-loop-forms',
    topicId: 'java-control-flow',
    title: 'Java loop forms expose different invariants',
    summary:
      'Recognize counted loops, condition loops, enhanced-for reads, and do-while execution.',
    estimatedMinutes: 7,
    tags: ['control-flow', 'loops', 'iteration'],
    intro:
      'Choose the loop whose header says what changes. Counted loops expose indexes, enhanced-for exposes values, while loops repeat until state changes, and do-while guarantees one attempt.',
    syntax: [
      ['`for (int i = 0; i < n; i++)`', 'Count through indexed positions.'],
      ['`for (int value : values)`', 'Read every value.'],
      ['`while (condition)`', 'Repeat while an invariant holds.'],
      ['`do { ... } while (condition);`', 'Run once before checking.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        int[] values = {1, 2, 3};
        int indexed = 0;
        for (int index = 0; index < values.length; index++) {
            indexed += values[index];
        }

        int ranged = 0;
        for (int value : values) ranged += value;

        int countdown = 3;
        while (countdown > 1) countdown--;

        int attempts = 0;
        do {
            attempts++;
        } while (attempts < 3);

        System.out.println(indexed + " " + ranged);
        System.out.println(countdown + " " + attempts);
    }
`,
    ),
    expectedStdout: '6 6\n1 3\n',
    challenge: 'Iterate backward through `values`, then use `continue` to skip the middle element.',
    seenIn:
      'array scans, binary search, fixed-point updates, queue processing, retries, and collection traversal',
    variations: [
      'Use `break` when the invariant proves no later iteration can help.',
      'Use `continue` to skip one candidate while keeping the loop state valid.',
      'Use an iterator when traversal also removes collection elements.',
    ],
    warning: 'Every loop must advance the state used by its condition or it may never terminate.',
    keyPoints: [
      'A counted loop is best when the index participates in the algorithm.',
      'Enhanced-for clearly communicates value-only traversal.',
      'While and do-while differ in whether zero iterations are possible.',
    ],
  },
  {
    id: 'java-micro-two-pointers-window',
    topicId: 'java-control-flow',
    title: 'Two pointers converge or maintain a window',
    summary:
      'Move sorted endpoints toward a target and shrink a contiguous window when its invariant breaks.',
    estimatedMinutes: 9,
    tags: ['two-pointers', 'sliding-window'],
    intro:
      'Two-pointer code is small because ordering tells exactly which boundary can improve. A sliding window grows one edge and advances the other only until the window becomes valid again.',
    syntax: [
      ['`while (left < right)`', 'Converge two sorted endpoints.'],
      ['`left++` / `right--`', 'Discard the endpoint that cannot lead to an answer.'],
      ['`for (int right = 0; right < n; right++)`', 'Grow a window one value at a time.'],
      ['`while (total > limit) total -= values[left++];`', 'Shrink until valid.'],
    ],
    code: javaProgram(
      `
    static int[] pairSum(int[] sorted, int target) {
        int left = 0;
        int right = sorted.length - 1;
        while (left < right) {
            long sum = (long) sorted[left] + sorted[right];
            if (sum == target) return new int[]{left, right};
            if (sum < target) left++;
            else right--;
        }
        return new int[]{-1, -1};
    }

    static int longestAtMost(int[] values, int limit) {
        if (limit < 0) return 0;
        int left = 0;
        long total = 0;
        int best = 0;
        for (int right = 0; right < values.length; right++) {
            total += values[right];
            while (total > limit) total -= values[left++];
            best = Math.max(best, right - left + 1);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(pairSum(new int[]{1, 2, 4, 7}, 9)));
        System.out.println(longestAtMost(new int[]{2, 1, 3, 1}, 5));
    }
`,
      ['java.util.Arrays'],
    ),
    expectedStdout: '[1, 3]\n3\n',
    challenge: 'Return the actual longest valid window boundaries in addition to its length.',
    seenIn:
      'sorted pair search, palindrome scans, deduplication, bounded sums, unique substrings, and minimum windows',
    variations: [
      'Move both endpoints after consuming an exact matching pair.',
      'Track frequencies instead of a sum when validity depends on repeated values.',
      'Use a fixed-width window when every candidate has the same length.',
    ],
    warning:
      'The sum-based shrinking rule assumes non-negative values. A negative limit has no valid nonempty window. Widen the pair and window sums before adding so large int values cannot overflow and reverse the comparison.',
    keyPoints: [
      'Ordering proves which endpoint can be discarded.',
      'A sliding window changes each boundary at most n times.',
      'The loop condition should state exactly when the current state is useful.',
    ],
  },
];
