import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';
import { javaProgram } from './javaProgram.js';

export const sortingSearchingTopic: MicroCodingTopicSpec = {
    id: 'java-sorting-searching',
    title: 'Sorting & Searching',
    summary: 'Array and collection sorting, safe comparators, and binary-search bounds.',
  };

export const sortingSearchingLessons: MicroCodingLessonSpec[] = [
  {
    id: 'java-micro-sort-apis-comparators',
    topicId: 'java-sorting-searching',
    title: 'Sort arrays and lists with explicit order',
    summary:
      'Use primitive array sorting and comparator composition for object collections with deterministic ties.',
    estimatedMinutes: 8,
    tags: ['sorting', 'arrays', 'comparator'],
    intro:
      '`Arrays.sort` handles primitive arrays directly, while lists accept a comparator. Comparator composition states the primary key and tie-breaker without arithmetic overflow.',
    syntax: [
      ['`Arrays.sort(values)`', 'Sort a primitive array ascending in place.'],
      ['`words.sort(comparator)`', 'Sort a mutable list in place.'],
      ['`Comparator.comparingInt(String::length)`', 'Order by a derived int key.'],
      ['`.thenComparing(Comparator.naturalOrder())`', 'Break equal-key ties.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        int[] values = {4, 1, 2};
        Arrays.sort(values);

        List<String> words = new ArrayList<>(Arrays.asList("pear", "fig", "kiwi"));
        words.sort(
            Comparator.comparingInt(String::length)
                .thenComparing(Comparator.naturalOrder())
        );

        System.out.println(Arrays.toString(values));
        System.out.println(words);
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '[1, 2, 4]\n[fig, kiwi, pear]\n',
    challenge: 'Sort the words by descending length while keeping alphabetical ties.',
    seenIn:
      'interval ordering, sweep lines, greedy selection, canonical keys, binary-search preprocessing, and heap priorities',
    variations: [
      'Use `Arrays.sort(objects, comparator)` for object arrays.',
      'Sort a copied list when the original order must remain intact.',
      'Use `Collections.reverseOrder()` for a natural descending order.',
    ],
    warning:
      'Sorting mutates the array or list passed to it; copy first when callers retain the original order.',
    keyPoints: [
      'Sorting establishes an order later algorithm steps can exploit.',
      'Primitive arrays and object collections use related but distinct APIs.',
      'A deterministic comparator includes all required tie-breakers.',
    ],
  },
  {
    id: 'java-micro-binary-search-bounds',
    topicId: 'java-sorting-searching',
    title: 'Binary search preserves a half-open answer range',
    summary:
      'Find the first value not less than a target while keeping the answer inside [left, right).',
    estimatedMinutes: 8,
    tags: ['binary-search', 'bounds', 'sorted'],
    intro:
      'A lower-bound search keeps every possible answer in the half-open interval `[left, right)`. The midpoint either cannot be the answer, moving left past it, or remains possible, moving right to it.',
    syntax: [
      ['`int left = 0, right = values.length;`', 'Initialize a half-open search interval.'],
      ['`int middle = left + (right - left) / 2;`', 'Choose an overflow-safe midpoint.'],
      ['`left = middle + 1;`', 'Discard middle and everything before it.'],
      ['`right = middle;`', 'Keep middle as a possible answer.'],
    ],
    code: javaProgram(
      `
    static int lowerBound(int[] values, int target) {
        int left = 0;
        int right = values.length;
        while (left < right) {
            int middle = left + (right - left) / 2;
            if (values[middle] < target) left = middle + 1;
            else right = middle;
        }
        return left;
    }

    public static void main(String[] args) {
        int[] values = {1, 3, 3, 7};
        System.out.println(lowerBound(values, 3));
        System.out.println(lowerBound(values, 9));
    }
`,
    ),
    expectedStdout: '1\n4\n',
    challenge:
      'Write upper bound, the first index whose value is greater than the target, and derive the duplicate count.',
    seenIn:
      'sorted lookup, insertion positions, answer-space search, interval scheduling, and longest-increasing subsequence',
    variations: [
      'Search a monotonic predicate instead of a stored array.',
      'Use `Arrays.binarySearch` when any exact match is sufficient.',
      'Search on long bounds when the numeric answer space exceeds int.',
    ],
    warning: 'The returned insertion point may equal array length; check before indexing.',
    keyPoints: [
      'The answer remains inside a shrinking half-open interval.',
      'Each branch discards a proven-impossible region.',
      'Lower bound returns the first qualifying position, not merely any match.',
    ],
  },
  {
    id: 'java-micro-safe-comparator-chaining',
    topicId: 'java-sorting-searching',
    title: 'Integer.compare and thenComparingInt prevent comparator overflow',
    summary:
      'Sort intervals and multi-field records across signed 32-bit extremes without subtraction wraparound.',
    estimatedMinutes: 8,
    tags: ['comparator', 'sorting', 'overflow', 'intervals'],
    intro:
      'Writing `(a, b) -> a - b` fails whenever signed extremes meet: `2_000_000_000 - (-2_000_000_000)` wraps negative and violates TimSort transitivity. `Integer.compare`, `Comparator.comparingInt`, and `thenComparingInt` compare primitives directly without boxing or arithmetic overflow.',
    syntax: [
      ['`Integer.compare(left, right)`', 'Compare two ints without subtraction overflow.'],
      ['`Comparator.comparingInt((int[] s) -> s[0])`', 'Extract a primitive int sort key.'],
      ['`.thenComparingInt(s -> s[1])`', 'Chain a primitive tie-breaker without boxing.'],
      ['`(l, r) -> Integer.compare(r.weight, l.weight)`', 'Reverse one numeric key safely.'],
    ],
    code: javaProgram(
      `
    static final class Job {
        final String id;
        final int deadline;
        final int weight;

        Job(String id, int deadline, int weight) {
            this.id = id;
            this.deadline = deadline;
            this.weight = weight;
        }
    }

    public static void main(String[] args) {
        int[][] intervals = {
            {2_000_000_000, 2_000_000_010},
            {-2_000_000_000, -1_999_999_990},
            {2_000_000_000, 2_000_000_005}
        };
        Arrays.sort(
            intervals,
            Comparator.comparingInt((int[] span) -> span[0])
                .thenComparingInt(span -> span[1])
        );

        List<Job> jobs = new ArrayList<>(Arrays.asList(
            new Job("b", 10, 5),
            new Job("a", 10, 9),
            new Job("c", 4, 2)
        ));
        jobs.sort(
            Comparator.comparingInt((Job job) -> job.deadline)
                .thenComparing((left, right) -> Integer.compare(right.weight, left.weight))
                .thenComparing(job -> job.id)
        );

        System.out.println(intervals[0][0] + " " + intervals[1][1]);
        System.out.println(jobs.get(0).id + " " + jobs.get(1).id + " " + jobs.get(2).id);
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '-2000000000 2000000005\nc a b\n',
    challenge:
      'Sort intervals by ascending end time first, then descending start time using `Integer.compare`.',
    seenIn:
      'interval merging, sweep-line events, custom heap comparators, Kruskal edges, and ranked leaderboards',
    variations: [
      'Use `Long.compare(left, right)` for 64-bit timestamps or products.',
      'Use `Double.compare(left, right)` so `-0.0` and `NaN` obey total ordering.',
      'Supply an explicit parameter type on the first chained lambda so Java infers downstream stages.',
    ],
    warning:
      'Never write `(a, b) -> a - b` in comparators or PriorityQueues; signed wraparound corrupts order and can trigger `IllegalArgumentException: Comparison method violates its general contract!`.',
    keyPoints: [
      'Integer.compare and Long.compare never overflow at MIN_VALUE or MAX_VALUE.',
      'comparingInt and thenComparingInt avoid boxing primitives on every comparison.',
      'Reverse a single numeric field by swapping arguments in Integer.compare(right, left).',
    ],
  },
];
