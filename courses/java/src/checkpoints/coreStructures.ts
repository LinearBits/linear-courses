import type { ChapterCheckpoint } from './types.js';

export const coreStructuresCheckpoints = [
  {
    topicId: "java-stacks-queues",
    id: "java-stacks-queues-checkpoint",
    title: "Stacks & Queues checkpoint",
    summary: "Check deque ends, empty-structure guards, BFS marking, and the monotonic window invariant.",
    contentVersion: "1.0.0",
    learningObjectives: [
      "Predict which end of an ArrayDeque each operation reads or writes.",
      "Guard empty structures and mark BFS states so no work is lost or repeated.",
    ],
    questions: [
      {
        id: "java-stacks-queues-mixed-ends",
        prompt: 'What does this print? Deque<Integer> d = new ArrayDeque<>(); d.push(1); d.push(2); d.offerLast(3); System.out.println(d.pop() + " " + d.pollLast());',
        choices: [
          { label: "1 3" },
          { label: "2 3", correct: true },
          { label: "3 1" },
          { label: "2 1" },
        ],
        explain: "push adds at the front, giving [2, 1], and offerLast adds 3 at the back. pop removes the front, 2, and pollLast removes the back, 3.",
      },
      {
        id: "java-stacks-queues-bracket-guard",
        prompt: "A bracket checker reads ')' and must return false when the stack is empty or its top is not '('. Which guard never throws?",
        choices: [
          { label: "if (stack.pop() != '(' || stack.isEmpty()) return false;" },
          { label: "if (stack.peek() != '(') return false;" },
          { label: "if (stack.isEmpty() || stack.pop() != '(') return false;", correct: true },
          { label: "if (stack.pop() != '(') return false;" },
        ],
        explain: "|| stops at the first true operand, so isEmpty() protects pop(). pop() on an empty deque throws NoSuchElementException, and comparing a null peek() with '(' unboxes null and throws NullPointerException.",
      },
      {
        id: "java-stacks-queues-mark-on-enqueue",
        prompt: "A BFS marks seen[node] only after polling it and skips polled nodes already seen. On the square graph 0-1, 0-2, 1-3, 2-3 from node 0, how many times is node 3 added to the queue?",
        choices: [
          { label: "1" },
          { label: "3" },
          { label: "4" },
          { label: "2", correct: true },
        ],
        explain: "Nodes 1 and 2 are both polled before 3, and neither sees 3 marked, so each adds it. Marking a node when it is enqueued guarantees that it enters the queue once.",
      },
      {
        id: "java-stacks-queues-empty-reads",
        prompt: "Deque<Integer> d = new ArrayDeque<>(); What do d.pollFirst() and then d.removeFirst() do?",
        choices: [
          { label: "pollFirst returns null; removeFirst throws NoSuchElementException", correct: true },
          { label: "Both return null" },
          { label: "Both throw NoSuchElementException" },
          { label: "pollFirst throws; removeFirst returns null" },
        ],
        explain: "The poll and peek methods report an empty deque with null, while the remove, pop and get methods throw. Pick the family that matches whether empty is a normal case.",
      },
      {
        id: "java-stacks-queues-monotonic-state",
        prompt: "A window-maximum deque with width 2 stores indexes of {4, 2, 5}. Right after index 2 is added, what does the deque hold, front to back?",
        choices: [
          { label: "[0, 1, 2]" },
          { label: "[1, 2]" },
          { label: "[2]", correct: true },
          { label: "[0, 2]" },
        ],
        explain: "Index 0 expires because 0 <= 2 - 2. Index 1 holds 2, which the new 5 dominates, so it leaves from the back. Only index 2 remains, and it marks the window maximum.",
      },
    ],
  },
  {
    topicId: "java-sorting-searching",
    id: "java-sorting-searching-checkpoint",
    title: "Sorting & Searching checkpoint",
    summary: "Check comparator chains, primitive sort APIs, and half-open binary-search bounds.",
    contentVersion: "1.0.0",
    learningObjectives: [
      "Compose comparators whose primary key and tie-breaker give the intended order.",
      "Use lower bounds and insertion points without infinite loops or out-of-range reads.",
    ],
    questions: [
      {
        id: "java-sorting-searching-reversed-chain",
        prompt: 'What does this print? List<String> w = new ArrayList<>(Arrays.asList("kiwi", "fig", "plum", "date")); w.sort(Comparator.comparingInt(String::length).reversed().thenComparing(Comparator.naturalOrder())); System.out.println(w);',
        choices: [
          { label: "[plum, kiwi, date, fig]" },
          { label: "[date, kiwi, plum, fig]", correct: true },
          { label: "[kiwi, plum, date, fig]" },
          { label: "[fig, date, kiwi, plum]" },
        ],
        explain: "reversed() applies only to the length comparator built before it, so longer words come first. thenComparing is added afterward, so tied four-letter words still sort alphabetically.",
      },
      {
        id: "java-sorting-searching-primitive-descending",
        prompt: "Which approach sorts an int[] named values in descending order?",
        choices: [
          { label: "Arrays.sort(values, Collections.reverseOrder());" },
          { label: "Arrays.sort(values, (a, b) -> b - a);" },
          { label: "Sort ascending with Arrays.sort(values), then reverse the array", correct: true },
        ],
        explain: "Arrays.sort has no comparator overload for primitive arrays, so both comparator calls fail to compile. Sort ascending and reverse in place, or sort an Integer[] with a comparator.",
      },
      {
        id: "java-sorting-searching-count-equal",
        prompt: "lowerBound returns the first index whose value is at least the target. For values {2, 4, 4, 4, 8}, what is lowerBound(values, 5) - lowerBound(values, 4)?",
        choices: [
          { label: "1" },
          { label: "2" },
          { label: "4" },
          { label: "3", correct: true },
        ],
        explain: "lowerBound(values, 4) is 1 and lowerBound(values, 5) is 4. The half-open range [1, 4) holds exactly the three 4s.",
      },
      {
        id: "java-sorting-searching-stuck-midpoint",
        prompt: "A lower-bound loop runs while (left < right) { int mid = left + (right - left) / 2; if (values[mid] < target) left = mid; else right = mid; }. What goes wrong?",
        choices: [
          { label: "It can loop forever once right is left + 1", correct: true },
          { label: "It reads values[right] past the end" },
          { label: "Its midpoint overflows for large arrays" },
          { label: "It returns one index too far right" },
        ],
        explain: "When right is left + 1, mid equals left. If values[mid] is below the target, left = mid changes nothing and the loop never ends. left = mid + 1 discards mid, which is already known to be too small.",
      },
      {
        id: "java-sorting-searching-insertion-point",
        prompt: "i = lowerBound(values, target) on a sorted array. Which test reports whether target is present?",
        choices: [
          { label: "values[i] == target" },
          { label: "i != -1" },
          { label: "i < values.length && values[i] == target", correct: true },
          { label: "i > 0 && values[i - 1] == target" },
        ],
        explain: "lowerBound returns an insertion point from 0 to values.length, never -1. When every value is smaller than the target it returns values.length, so test the bound before reading values[i].",
      },
    ],
  },
  {
    topicId: "java-heaps-union-find",
    id: "java-heaps-union-find-checkpoint",
    title: "Heaps & Union-Find checkpoint",
    summary: "Check heap order, comparator direction, bounded heaps, and disjoint-set unions.",
    contentVersion: "1.0.0",
    learningObjectives: [
      "Choose the heap direction and comparator that remove the needed element first.",
      "Predict union-find results and keep every union between roots.",
    ],
    questions: [
      {
        id: "java-heaps-union-find-duplicate-polls",
        prompt: 'What does this print? PriorityQueue<Integer> pq = new PriorityQueue<>(); for (int x : new int[]{7, 3, 9, 3}) pq.add(x); pq.poll(); System.out.println(pq.poll() + " " + pq.size());',
        choices: [
          { label: "7 2" },
          { label: "3 3" },
          { label: "3 2", correct: true },
          { label: "9 2" },
        ],
        explain: "A heap keeps duplicates. The first poll removes one 3, the second removes the other 3, and 7 and 9 remain.",
      },
      {
        id: "java-heaps-union-find-pair-comparator",
        prompt: "Which queue of int[] pairs polls the pair with the largest second value first?",
        choices: [
          { label: "new PriorityQueue<int[]>((a, b) -> Integer.compare(b[1], a[1]))", correct: true },
          { label: "new PriorityQueue<int[]>((a, b) -> Integer.compare(a[1], b[1]))" },
          { label: "new PriorityQueue<int[]>((a, b) -> Integer.compare(b[0], a[0]))" },
          { label: "new PriorityQueue<int[]>(Comparator.reverseOrder())" },
        ],
        explain: "Swapping the arguments to Integer.compare reverses the order, so larger second values leave first. reverseOrder() needs Comparable elements, and int[] is not Comparable, so that line does not compile.",
      },
      {
        id: "java-heaps-union-find-bounded-heap",
        prompt: "What does this print? PriorityQueue<Integer> heap = new PriorityQueue<>(); for (int x : new int[]{5, 1, 8, 3, 9}) { heap.add(x); if (heap.size() > 2) heap.poll(); } System.out.println(heap.peek());",
        choices: [
          { label: "9" },
          { label: "1" },
          { label: "5" },
          { label: "8", correct: true },
        ],
        explain: "Whenever the min heap grows past two values, poll removes the smallest, so it keeps the two largest values, 8 and 9. Its top is the smaller of those: the second largest value.",
      },
      {
        id: "java-heaps-union-find-union-result",
        prompt: 'A size-based DSU of 4 separate nodes returns false from union when both nodes already share a root. What does System.out.println(union(0, 1) + " " + union(1, 0) + " " + connected(0, 2)); print?',
        choices: [
          { label: "true true false" },
          { label: "true false false", correct: true },
          { label: "true false true" },
          { label: "false false false" },
        ],
        explain: "The first union joins two roots and returns true. The second finds that 0 and 1 already share a root and returns false. Node 2 was never joined, so connected(0, 2) is false.",
      },
      {
        id: "java-heaps-union-find-link-roots",
        prompt: "A buggy union(a, b) runs only parent[a] = b, and find follows parent links to a root. After union(0, 1) and union(0, 2) on three separate nodes, what is find(1) == find(2)?",
        choices: [
          { label: "true" },
          { label: "false", correct: true },
          { label: "It loops forever" },
          { label: "It throws ArrayIndexOutOfBoundsException" },
        ],
        explain: "The second union overwrites node 0's link to 1, so 1 is left alone as a root while 0 moves under 2. Linking the roots, parent[find(a)] = find(b), keeps all three connected.",
      },
    ],
  },
] satisfies readonly ChapterCheckpoint[];
