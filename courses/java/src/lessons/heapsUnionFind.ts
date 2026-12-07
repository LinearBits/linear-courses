import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';
import { javaProgram } from './javaProgram.js';

export const heapsUnionFindTopic: MicroCodingTopicSpec = {
    id: 'java-heaps-union-find',
    title: 'Heaps & Union-Find',
    summary: 'Separate min/max priority queues and disjoint sets with path compression.',
  };

export const heapsUnionFindLessons: MicroCodingLessonSpec[] = [
  {
    id: 'java-micro-min-priority-queue',
    topicId: 'java-heaps-union-find',
    title: 'Min heap: smallest value first',
    summary:
      'Use PriorityQueue’s default natural order to push values and poll the smallest priority.',
    estimatedMinutes: 7,
    tags: ['heap', 'priority-queue', 'min-heap'],
    intro:
      'Java `PriorityQueue` is a min heap by default. `add` pushes a value, `element` reads the minimum, and `poll` removes the current minimum while restoring heap order.',
    syntax: [
      [
        '`PriorityQueue<Integer> heap = new PriorityQueue<>();`',
        'Create a natural-order min heap.',
      ],
      ['`heap.add(value)`', 'Push one value.'],
      ['`heap.element()`', 'Read the minimum without removing it.'],
      ['`heap.poll()`', 'Remove and return the minimum.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        heap.add(5);
        heap.add(1);
        heap.add(2);

        System.out.println(heap.element());
        while (!heap.isEmpty()) {
            System.out.print(heap.poll());
            System.out.print(heap.isEmpty() ? "\\n" : " ");
        }
    }
`,
      ['java.util.PriorityQueue'],
    ),
    expectedStdout: '1\n1 2 5\n',
    challenge:
      'Store `[cost, row, column]` state objects and order first by cost, then row, then column.',
    seenIn: 'Dijkstra, event scheduling, k-way merge, smallest-k selection, and best-first search',
    variations: [
      'Supply a comparator when the element has no natural order.',
      'Store immutable state objects whose priority fields do not change while queued.',
      'Keep the heap at size k to retain only the largest or smallest k values.',
    ],
    warning:
      'Iteration over PriorityQueue is not sorted; repeated polling is what produces priority order.',
    keyPoints: [
      'Natural-order PriorityQueue exposes the smallest element first.',
      'Push and poll are logarithmic while reading the top is constant time.',
      'The comparator defines priority, not insertion order.',
    ],
  },
  {
    id: 'java-micro-max-priority-queue',
    topicId: 'java-heaps-union-find',
    title: 'Max heap: largest value first',
    summary:
      'Reverse the priority comparison while keeping the same push, peek, and poll operations.',
    estimatedMinutes: 7,
    tags: ['heap', 'priority-queue', 'max-heap'],
    intro:
      'A max heap is the same priority-queue shape with the comparison reversed. Keeping it in a separate snippet makes the one structural difference easy to memorize.',
    syntax: [
      ['`new PriorityQueue<>(Comparator.reverseOrder())`', 'Create a max heap.'],
      ['`heap.add(value)`', 'Push one value.'],
      ['`heap.element()`', 'Read the maximum.'],
      ['`heap.poll()`', 'Remove and return the maximum.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        PriorityQueue<Integer> heap =
            new PriorityQueue<>(Comparator.reverseOrder());
        heap.add(2);
        heap.add(5);
        heap.add(1);
        heap.add(3);

        System.out.println(heap.element());
        while (!heap.isEmpty()) {
            System.out.print(heap.poll());
            System.out.print(heap.isEmpty() ? "\\n" : " ");
        }
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '5\n5 3 2 1\n',
    challenge:
      'Combine a max heap for the lower half and min heap for the upper half of a running median.',
    seenIn: 'running medians, largest-first scheduling, top-k selection, and two-heap balancing',
    variations: [
      'Use `Comparator.comparingInt(...).reversed()` for object priorities.',
      'Add a stable tie-break key when equal priorities need deterministic order.',
      'Negate long values only when overflow at the minimum value is impossible.',
    ],
    warning: 'Do not implement descending order as `right - left`; subtraction can overflow.',
    keyPoints: [
      'The reverse comparator changes a min heap into a max heap.',
      'All queue operations stay the same across heap direction.',
      'Separate snippets make the priority direction immediately visible.',
    ],
  },
  {
    id: 'java-micro-disjoint-set',
    topicId: 'java-heaps-union-find',
    title: 'Union-find compresses paths and joins by size',
    summary:
      'Represent components with parent links, compress searches, and attach smaller roots under larger roots.',
    estimatedMinutes: 9,
    tags: ['union-find', 'dsu', 'components'],
    intro:
      'A disjoint-set union structure answers whether nodes share a component. `find` follows and compresses parent links; `union` joins roots and uses size to keep trees shallow.',
    syntax: [
      ['`parent[node] = node`', 'Start each node as its own root.'],
      ['`parent[node] = find(parent[node])`', 'Compress the path to the root.'],
      ['`if (size[a] < size[b]) swap`', 'Keep the larger root on top.'],
      ['`parent[rootB] = rootA`', 'Join two components.'],
    ],
    code: javaProgram(
      `
    static final class DSU {
        final int[] parent;
        final int[] size;

        DSU(int count) {
            parent = new int[count];
            size = new int[count];
            for (int node = 0; node < count; node++) {
                parent[node] = node;
                size[node] = 1;
            }
        }

        int find(int node) {
            if (parent[node] != node) parent[node] = find(parent[node]);
            return parent[node];
        }

        boolean union(int left, int right) {
            int rootLeft = find(left);
            int rootRight = find(right);
            if (rootLeft == rootRight) return false;
            if (size[rootLeft] < size[rootRight]) {
                int swap = rootLeft;
                rootLeft = rootRight;
                rootRight = swap;
            }
            parent[rootRight] = rootLeft;
            size[rootLeft] += size[rootRight];
            return true;
        }

        boolean connected(int left, int right) {
            return find(left) == find(right);
        }
    }

    public static void main(String[] args) {
        DSU dsu = new DSU(5);
        dsu.union(0, 1);
        dsu.union(1, 2);
        dsu.union(2, 3);
        System.out.println(dsu.connected(0, 3));
        System.out.println(dsu.connected(0, 4));
        System.out.println(dsu.size[dsu.find(0)]);
    }
`,
    ),
    expectedStdout: 'true\nfalse\n4\n',
    challenge:
      'Track the number of connected components and decrement it only when union joins two different roots.',
    seenIn:
      'cycle detection, Kruskal minimum spanning trees, account merging, connectivity queries, and island grouping',
    variations: [
      'Use rank instead of size as the balancing heuristic.',
      'Store metadata at roots and merge it during successful unions.',
      'Use iterative find when recursive depth must be completely controlled.',
    ],
    warning:
      'Only roots own valid component sizes; look up the root before reading aggregate metadata.',
    keyPoints: [
      'Find returns the representative root of a component.',
      'Path compression shortens future searches.',
      'Union by size prevents tall parent chains.',
    ],
  },
];
