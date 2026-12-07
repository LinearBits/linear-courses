import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';
import { javaProgram } from './javaProgram.js';

export const arraysListsTopic: MicroCodingTopicSpec = {
    id: 'java-arrays-lists',
    title: 'Arrays & Lists',
    summary: 'Fixed arrays, dynamic lists, grids, indexed mutation, copying, and prefixes.',
  };

export const arraysListsLessons: MicroCodingLessonSpec[] = [
  {
    id: 'java-micro-arrays-grids',
    topicId: 'java-arrays-lists',
    title: 'Arrays own fixed-size indexed storage',
    summary:
      'Create one-dimensional arrays and rectangular grids, read their dimensions, and mutate indexed cells.',
    estimatedMinutes: 7,
    tags: ['arrays', 'grid', 'mutation'],
    intro:
      'An array has a fixed length and stores elements contiguously by index. A two-dimensional array is an array of row arrays, so algorithms read each relevant row length rather than assuming every row is identical.',
    syntax: [
      ['`int[] values = {2, 4, 6};`', 'Create a fixed-length int array.'],
      ['`int[][] grid = new int[rows][columns];`', 'Allocate a rectangular grid.'],
      ['`values[index] = next;`', 'Replace one indexed element.'],
      ['`grid.length` / `grid[0].length`', 'Read row and column counts.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        int[] values = {2, 4, 6};
        int[][] grid = {
            {1, 2, 3},
            {4, 5, 6}
        };

        values[1] = grid[1][1] + 2;
        System.out.println(Arrays.toString(values));
        System.out.println(grid.length + "x" + grid[0].length);
    }
`,
      ['java.util.Arrays'],
    ),
    expectedStdout: '[2, 7, 6]\n2x3\n',
    challenge:
      'Add a third row with a different length and print every row length without indexing past an edge.',
    seenIn:
      'frequency tables, matrices, visited grids, dynamic-programming tables, direction vectors, and sorted input',
    variations: [
      'Use `boolean[]` for dense membership and `long[]` for wide accumulated values.',
      'Use `Arrays.fill` when every position begins with the same sentinel.',
      'Treat each row length independently when input can be jagged.',
    ],
    warning:
      'Array indexes run from zero through `length - 1`; equality with length is already out of bounds.',
    keyPoints: [
      'Array length is fixed after construction.',
      'A Java grid is an array whose elements are row-array references.',
      'Indexed mutation changes the original array seen by every alias.',
    ],
  },
  {
    id: 'java-micro-arraylist-operations',
    topicId: 'java-arrays-lists',
    title: 'ArrayList grows, inserts, removes, and copies',
    summary:
      'Use the small list operations that build paths, answers, stacks, and mutable work buffers.',
    estimatedMinutes: 7,
    tags: ['arraylist', 'copy', 'mutation'],
    intro:
      'An `ArrayList` supplies dynamic indexed storage. Appending is the common fast path; indexed insertion and removal shift later elements, while the copy constructor takes a stable shallow snapshot.',
    syntax: [
      ['`values.add(item)`', 'Append at the end.'],
      ['`values.set(index, item)`', 'Replace an existing position.'],
      ['`values.remove(values.size() - 1)`', 'Remove the last element.'],
      ['`new ArrayList<>(values)`', 'Copy the current sequence.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        List<Integer> values = new ArrayList<>();
        values.add(2);
        values.add(4);
        values.add(1, 3);
        values.set(0, 1);

        List<Integer> snapshot = new ArrayList<>(values);
        int removed = values.remove(values.size() - 1);

        System.out.println(values);
        System.out.println(snapshot);
        System.out.println(removed);
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '[1, 3]\n[1, 3, 4]\n4\n',
    challenge:
      'Insert a value at the front, then rewrite the operation using a deque when repeated front insertion is required.',
    seenIn:
      'growing answers, backtracking paths, adjacency lists, sorted insertion, and snapshotting mutable state',
    variations: [
      'Pre-size with `new ArrayList<>(expectedSize)` when a useful bound is known.',
      'Use `addAll` to append a whole collection.',
      'Use `List.copyOf` for an unmodifiable snapshot when later mutation should fail.',
    ],
    warning:
      '`remove(1)` removes by index, while `remove(Integer.valueOf(1))` removes the matching value.',
    keyPoints: [
      'ArrayList combines dynamic size with indexed access.',
      'Front or middle edits shift later elements.',
      'Snapshot a mutable path before storing it as a completed answer.',
    ],
  },
  {
    id: 'java-micro-indexed-foreach-mutation',
    topicId: 'java-arrays-lists',
    title: 'Choose indexed loops when elements must change',
    summary:
      'Contrast enhanced-for value reads with indexed mutation and iterator-safe structural removal.',
    estimatedMinutes: 7,
    tags: ['loops', 'arrays', 'mutation'],
    intro:
      'Enhanced-for is ideal for reading each value, but its loop variable is only a local copy for primitive elements. Use an index to replace array or list positions, and use an iterator when removing elements during traversal.',
    syntax: [
      ['`for (int value : values)`', 'Read each primitive value.'],
      ['`for (int i = 0; i < values.length; i++)`', 'Expose the index for mutation.'],
      ['`values[i] *= 2;`', 'Replace the underlying array element.'],
      ['`iterator.remove()`', 'Remove the current collection element safely.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        int[] values = {1, 2, 3};
        int before = 0;
        for (int value : values) {
            before += value;
            value *= 10;
        }

        for (int index = 0; index < values.length; index++) {
            values[index] *= 2;
        }

        List<Integer> odds = new ArrayList<>(Arrays.asList(1, 2, 3, 4));
        Iterator<Integer> iterator = odds.iterator();
        while (iterator.hasNext()) {
            if (iterator.next() % 2 == 0) iterator.remove();
        }

        System.out.println(before);
        System.out.println(Arrays.toString(values));
        System.out.println(odds);
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '6\n[2, 4, 6]\n[1, 3]\n',
    challenge:
      'Rewrite the indexed doubling loop with `Arrays.setAll` and compare which version exposes the index most clearly.',
    seenIn:
      'in-place array transforms, matrix updates, compaction passes, filtering, and value-only scans',
    variations: [
      'Use enhanced-for when only values are needed.',
      'Use `ListIterator` when replacing or inserting around the current list position.',
      'Collect removals separately when traversal order or ownership makes iterator mutation awkward.',
    ],
    warning:
      'Structurally modifying an ArrayList inside enhanced-for usually throws `ConcurrentModificationException`.',
    keyPoints: [
      'Assigning to an enhanced-for primitive variable does not mutate the array.',
      'An indexed loop exposes the exact storage position being changed.',
      'Iterator removal preserves the collection traversal contract.',
    ],
  },
  {
    id: 'java-micro-prefix-accumulation',
    topicId: 'java-arrays-lists',
    title: 'Prefix arrays turn ranges into subtraction',
    summary:
      'Accumulate one extra leading zero so every half-open range sum uses the same formula.',
    estimatedMinutes: 7,
    tags: ['prefix-sum', 'arrays', 'range'],
    intro:
      'A prefix array stores the total before each boundary. With a leading zero, the sum of `[left, right)` is always `prefix[right] - prefix[left]`, including ranges that start at zero.',
    syntax: [
      ['`long[] prefix = new long[n + 1];`', 'Reserve one leading empty prefix.'],
      ['`prefix[i + 1] = prefix[i] + values[i];`', 'Extend the running total.'],
      ['`prefix[right] - prefix[left]`', 'Answer one half-open range.'],
    ],
    code: javaProgram(
      `
    static long[] prefixSums(int[] values) {
        long[] prefix = new long[values.length + 1];
        for (int index = 0; index < values.length; index++) {
            prefix[index + 1] = prefix[index] + values[index];
        }
        return prefix;
    }

    public static void main(String[] args) {
        long[] prefix = prefixSums(new int[]{2, 5, -1, 4});
        long middle = prefix[4] - prefix[1];
        System.out.println(Arrays.toString(prefix));
        System.out.println(middle);
    }
`,
      ['java.util.Arrays'],
    ),
    expectedStdout: '[0, 2, 7, 6, 10]\n8\n',
    challenge:
      'Build a two-dimensional prefix table and derive the four-term rectangle-sum formula.',
    seenIn:
      'range sums, subarray counting, weighted sampling, interval costs, and dynamic-programming preprocessing',
    variations: [
      'Use `long` prefixes when many int values may overflow an int total.',
      'Store prefix frequencies in a map when the useful state is sparse.',
      'Use a difference array when many updates are known before one final scan.',
    ],
    warning:
      'Keep interval conventions consistent; mixing closed and half-open endpoints causes off-by-one errors.',
    keyPoints: [
      'The leading zero removes a special case at the left boundary.',
      'Every prefix value represents a boundary, not an element.',
      'Range totals become constant-time subtraction after linear preprocessing.',
    ],
  },
];
