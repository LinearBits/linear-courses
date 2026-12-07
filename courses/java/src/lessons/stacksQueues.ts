import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';
import { javaProgram } from './javaProgram.js';

export const stacksQueuesTopic: MicroCodingTopicSpec = {
    id: 'java-stacks-queues',
    title: 'Stacks & Queues',
    summary:
      'ArrayDeque as a stack, conditional BFS queues, both deque ends, and monotonic queues.',
  };

export const stacksQueuesLessons: MicroCodingLessonSpec[] = [
  {
    id: 'java-micro-arraydeque-stack',
    topicId: 'java-stacks-queues',
    title: 'ArrayDeque is a compact LIFO stack',
    summary:
      'Push at one end, inspect the top, and pop in reverse insertion order without the legacy Stack class.',
    estimatedMinutes: 7,
    tags: ['stack', 'arraydeque', 'lifo'],
    intro:
      'A stack needs only one active end. `ArrayDeque` supplies `push`, `peek`, and `pop`, making the last-in-first-out invariant explicit without synchronization overhead from the legacy `Stack` class.',
    syntax: [
      ['`Deque<Integer> stack = new ArrayDeque<>();`', 'Create a stack-capable deque.'],
      ['`stack.push(value)`', 'Add a new top element.'],
      ['`stack.peek()`', 'Read the top without removing it.'],
      ['`stack.pop()`', 'Remove and return the top.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        Deque<Integer> stack = new ArrayDeque<>();
        stack.push(1);
        stack.push(2);
        stack.push(3);

        System.out.println(stack.peek());
        while (!stack.isEmpty()) {
            System.out.print(stack.pop());
            System.out.print(stack.isEmpty() ? "\\n" : " ");
        }
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '3\n3 2 1\n',
    challenge:
      'Use the same stack to validate matching parentheses and reject a closing bracket with no opener.',
    seenIn:
      'iterative DFS, expression parsing, monotonic scans, undo logs, path construction, and tree traversal',
    variations: [
      'Use `addLast` and `removeLast` when end names are clearer than stack vocabulary.',
      'Store node or state objects rather than integers.',
      'Keep a second stack when an operation needs a running minimum.',
    ],
    warning:
      '`pop` throws when empty; guard with `isEmpty` or use `pollFirst` when an empty result should return null.',
    keyPoints: [
      'A stack reads and writes one end of a deque.',
      'The most recently pushed item is popped first.',
      'ArrayDeque is the standard general-purpose Java stack implementation.',
    ],
  },
  {
    id: 'java-micro-conditional-arraydeque-queue',
    topicId: 'java-stacks-queues',
    title: 'Queue: poll work and push only new states',
    summary:
      'Use the exact conditional poll-and-add shape that keeps a BFS frontier finite and duplicate-free.',
    estimatedMinutes: 8,
    tags: ['queue', 'arraydeque', 'bfs', 'visited'],
    intro:
      'A BFS queue repeats two guarded moves: poll only while work exists, and add a neighbor only when the visited condition says it is new. Mark at enqueue time so two parents cannot schedule the same state.',
    syntax: [
      ['`while (!queue.isEmpty())`', 'Process only while queued work exists.'],
      ['`int node = queue.poll();`', 'Remove the oldest state.'],
      ['`if (!seen[neighbor])`', 'Guard duplicate work.'],
      ['`seen[neighbor] = true; queue.add(neighbor);`', 'Mark, then enqueue once.'],
    ],
    code: javaProgram(
      `
    static List<Integer> bfs(List<List<Integer>> graph, int start) {
        boolean[] seen = new boolean[graph.size()];
        Deque<Integer> queue = new ArrayDeque<>();
        List<Integer> order = new ArrayList<>();

        seen[start] = true;
        queue.add(start);
        while (!queue.isEmpty()) {
            int node = queue.poll();
            order.add(node);
            for (int neighbor : graph.get(node)) {
                if (!seen[neighbor]) {
                    seen[neighbor] = true;
                    queue.add(neighbor);
                }
            }
        }
        return order;
    }

    public static void main(String[] args) {
        List<List<Integer>> graph = Arrays.asList(
            Arrays.asList(1, 2),
            Arrays.asList(0, 3),
            Arrays.asList(0, 3),
            Arrays.asList(1, 2)
        );
        System.out.println(bfs(graph, 0));
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '[0, 1, 2, 3]\n',
    challenge:
      'Track an integer distance array and print the shortest edge distance from node 0 to every node.',
    seenIn:
      'unweighted shortest paths, tree level order, word ladders, dependency waves, and grid traversal',
    variations: [
      'Store a small state object when each queue item needs coordinates or distance.',
      'Use `offer` and `poll` when non-throwing queue vocabulary is preferred.',
      'Process `queue.size()` items at a time when each BFS level needs separate work.',
    ],
    warning: 'Marking visited after polling allows multiple parents to enqueue duplicate work.',
    keyPoints: [
      'Queue polling preserves first-in-first-out order.',
      'The condition controls which states are pushed.',
      'Visited-at-enqueue guarantees each state enters the queue at most once.',
    ],
  },
  {
    id: 'java-micro-deque-both-ends',
    topicId: 'java-stacks-queues',
    title: 'A deque exposes both front and back',
    summary:
      'Add, inspect, and remove at either end while keeping the chosen vocabulary consistent.',
    estimatedMinutes: 7,
    tags: ['deque', 'queue', 'double-ended'],
    intro:
      'A double-ended queue can act as a queue, stack, or two-sided candidate buffer. Explicit first/last method names make each end visible and avoid mixing incompatible conventions.',
    syntax: [
      ['`deque.addFirst(value)`', 'Push at the front.'],
      ['`deque.addLast(value)`', 'Push at the back.'],
      ['`deque.removeFirst()`', 'Remove the front value.'],
      ['`deque.removeLast()`', 'Remove the back value.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        Deque<Integer> deque = new ArrayDeque<>();
        deque.addLast(2);
        deque.addFirst(1);
        deque.addLast(3);

        int first = deque.removeFirst();
        int middle = deque.peekFirst();
        int last = deque.removeLast();
        System.out.println(first + " " + middle + " " + last);
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '1 2 3\n',
    challenge: 'Rotate the first element to the back using only two deque operations.',
    seenIn:
      '0-1 BFS, sliding windows, palindrome checks, task scheduling, and two-ended simulations',
    variations: [
      'Use `offerFirst` and `offerLast` when capacity-aware queue semantics matter.',
      'Use `pollFirst` and `pollLast` when empty should return null instead of throwing.',
      'Store indexes when later comparisons need access to an external array.',
    ],
    warning:
      'ArrayDeque does not permit null elements because null is used as the empty result for poll and peek methods.',
    keyPoints: [
      'A deque provides constant-time operations at both ends.',
      'Explicit end names make the data-flow direction readable.',
      'One deque can implement several structures, but each algorithm should keep one consistent convention.',
    ],
  },
  {
    id: 'java-micro-monotonic-deque',
    topicId: 'java-stacks-queues',
    title: 'A monotonic deque keeps only useful indexes',
    summary:
      'Remove expired front indexes and dominated back indexes to answer every sliding-window maximum.',
    estimatedMinutes: 9,
    tags: ['monotonic', 'deque', 'sliding-window'],
    intro:
      'The deque stores indexes in decreasing value order. The front is the current maximum; expired indexes leave the front, and smaller values leave the back because the newer value dominates them in every future window.',
    syntax: [
      ['`deque.peekFirst() <= right - width`', 'Detect an expired index.'],
      ['`values[deque.peekLast()] <= values[right]`', 'Detect a dominated candidate.'],
      ['`deque.removeLast()`', 'Discard the dominated back.'],
      ['`answer.add(values[deque.peekFirst()])`', 'Read the current maximum.'],
    ],
    code: javaProgram(
      `
    static List<Integer> windowMaximums(int[] values, int width) {
        Deque<Integer> deque = new ArrayDeque<>();
        List<Integer> answer = new ArrayList<>();

        for (int right = 0; right < values.length; right++) {
            if (!deque.isEmpty() && deque.peekFirst() <= right - width) {
                deque.removeFirst();
            }
            while (!deque.isEmpty() && values[deque.peekLast()] <= values[right]) {
                deque.removeLast();
            }
            deque.addLast(right);
            if (right >= width - 1) answer.add(values[deque.peekFirst()]);
        }
        return answer;
    }

    public static void main(String[] args) {
        System.out.println(windowMaximums(new int[]{1, 3, -1, -3, 5, 3, 6, 7}, 3));
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '[3, 3, 5, 5, 6, 7]\n',
    challenge: 'Reverse the comparison to produce sliding-window minimums.',
    seenIn:
      'window extrema, shortest-subarray constraints, next-greater structures, and bounded candidate optimization',
    variations: [
      'Keep increasing values for minimum queries.',
      'Store values directly only when expiration can still be identified.',
      'Use the same dominated-back idea in a monotonic stack for next-greater questions.',
    ],
    warning:
      'Store indexes when elements expire by position; values alone cannot identify which duplicate left the window.',
    keyPoints: [
      'The front always holds the best valid candidate.',
      'Each index enters and leaves the deque at most once.',
      'Expiration and domination are separate removal conditions.',
    ],
  },
];
