import type { ChapterCheckpoint } from './types.js';

export const coreStructuresCheckpoints = [
  {
    topicId: "python-stacks-queues",
    id: "python-stacks-queues-checkpoint",
    title: "Stacks & Queues checkpoint",
    summary: "Check stack underflow, deque ends, multi-source distances, and monotonic window minimums.",
    passPct: 80,
    contentVersion: "1.0.0",
    estimatedMinutes: 5,
    learningObjectives: [
      "Predict stack and deque contents after mixed end operations.",
      "Apply BFS and monotonic-deque rules to distances and window minimums.",
    ],
    questions: [
      {
        id: "python-stacks-queues-bracket-underflow",
        prompt: 'A bracket check pushes on "(" and calls stack.pop() on ")". Which input makes pop raise IndexError?',
        choices: [
          { label: "())(", correct: true },
          { label: "(()" },
          { label: "()()" },
          { label: "((" },
        ],
        explain: "In ())( the second ) arrives when the stack is already empty, and popping an empty list raises IndexError. The other inputs never close more than they have opened; (() and (( only leave items behind. Test if not stack before popping.",
      },
      {
        id: "python-stacks-queues-popleft-cost",
        prompt: "Why does a BFS queue use deque.popleft() instead of list.pop(0)?",
        choices: [
          { label: "list.pop(0) shifts every remaining item, so it costs O(n)", correct: true },
          { label: "list.pop(0) removes the newest item and breaks FIFO order" },
          { label: "A deque discards duplicate states automatically" },
          { label: "list.pop(0) raises IndexError on long lists" },
        ],
        explain: "Both calls remove the oldest item, so the order is identical. A list stores items contiguously, and removing index 0 moves every other element left. A deque removes from either end in O(1), which keeps BFS linear.",
      },
      {
        id: "python-stacks-queues-deque-ends",
        prompt: "q = deque([1, 2]); q.append(3); q.appendleft(0); q.pop(). What does print(q.popleft(), list(q)) write?",
        choices: [
          { label: "0 [1, 2]", correct: true },
          { label: "1 [2, 3]" },
          { label: "0 [1, 2, 3]" },
          { label: "3 [0, 1]" },
        ],
        explain: "append adds 3 on the right and appendleft adds 0 on the left, giving [0, 1, 2, 3]. pop removes from the right end (3) and popleft from the left end (0), leaving [1, 2].",
      },
      {
        id: "python-stacks-queues-multi-source",
        prompt: "On the path 0–1–2–3–4, multi-source BFS seeds nodes 0 and 4 with distance 0. What is the final distance list?",
        choices: [
          { label: "[0, 1, 2, 1, 0]", correct: true },
          { label: "[0, 1, 2, 3, 0]" },
          { label: "[0, 1, 2, 3, 4]" },
          { label: "[0, 1, 1, 1, 0]" },
        ],
        explain: "Both sources start in the queue, so their waves expand together and each node keeps the distance to its nearest source. Nodes 1 and 3 are one step away and node 2 is two steps from either end. Seeding only 0 would give [0, 1, 2, 3, 4].",
      },
      {
        id: "python-stacks-queues-window-minimum",
        prompt: "The window-maximum deque pops its back while values[candidates[-1]] <= value. Which test makes it report window minimums instead?",
        choices: [
          { label: "values[candidates[-1]] >= value", correct: true },
          { label: "values[candidates[0]] >= value" },
          { label: "candidates[-1] >= value" },
          { label: "values[candidates[-1]] < value" },
        ],
        explain: "For minimums, an older back value at least as large as the newcomer can never be a window minimum while the newcomer is in range, so it is discarded. The front still expires by position, and the test compares stored values, not indexes.",
      },
    ],
  },
  {
    topicId: "python-sorting-searching",
    id: "python-sorting-searching-checkpoint",
    title: "Sorting & Searching checkpoint",
    summary: "Check stable sorting, tuple keys, insertion points, and half-open binary search.",
    passPct: 80,
    contentVersion: "1.0.0",
    estimatedMinutes: 5,
    learningObjectives: [
      "Predict sorted order from stable sorts and tuple keys with tie-breakers.",
      "Use insertion points and half-open bounds without reading past the list.",
    ],
    questions: [
      {
        id: "python-sorting-searching-stable-key",
        prompt: 'words = ["bb", "a", "cc", "d"]. What does print(sorted(words, key=len)) write?',
        choices: [
          { label: "['a', 'd', 'bb', 'cc']", correct: true },
          { label: "['d', 'a', 'cc', 'bb']" },
          { label: "['a', 'd', 'cc', 'bb']" },
          { label: "['a', 'bb', 'cc', 'd']" },
        ],
        explain: "Python's sort is stable: items with equal keys keep their original relative order. The one-letter words stay a then d, and the two-letter words stay bb then cc.",
      },
      {
        id: "python-sorting-searching-mixed-direction",
        prompt: "Records are (name, score) tuples. Which call sorts by score descending, then name ascending?",
        choices: [
          { label: "sorted(records, key=lambda r: (-r[1], r[0]))", correct: true },
          { label: "sorted(records, key=lambda r: (r[1], r[0]), reverse=True)" },
          { label: "sorted(records, key=lambda r: (-r[1], -r[0]))" },
          { label: "sorted(records, key=lambda r: (r[0], -r[1]))" },
        ],
        explain: "Tuple keys compare left to right, and negating the numeric score reverses only that field. reverse=True flips every field, so tied names come out descending; a string cannot be negated, so -r[0] raises TypeError; and leading with the name makes it the primary order.",
      },
      {
        id: "python-sorting-searching-right-insertion",
        prompt: "values = [2, 4, 4, 4, 7]. What does bisect_right(values, 4) return?",
        choices: [
          { label: "4", correct: true },
          { label: "1" },
          { label: "3" },
          { label: "5" },
        ],
        explain: "The right insertion point goes after every existing 4, at index 4 where 7 sits. The left insertion point is 1, so subtracting the two counts the three 4s in O(log n).",
      },
      {
        id: "python-sorting-searching-half-open",
        prompt: "A lower-bound search starts with left, right = 0, len(values) but loops while left <= right. What happens for a target larger than every value?",
        choices: [
          { label: "It raises IndexError when middle reaches len(values)", correct: true },
          { label: "It returns len(values) as before" },
          { label: "It loops forever" },
          { label: "It returns -1" },
        ],
        explain: "The range [left, right) is half-open, so right is never a valid index. With <= the loop runs once more when left and right both equal len(values), and values[middle] reads past the end. Keep while left < right.",
      },
      {
        id: "python-sorting-searching-sorted-string",
        prompt: 'What does print(sorted("bca"), "bca") write?',
        choices: [
          { label: "['a', 'b', 'c'] bca", correct: true },
          { label: "abc bca" },
          { label: "abc abc" },
          { label: "It raises AttributeError" },
        ],
        explain: 'sorted accepts any iterable and always returns a new list, here a list of characters. Strings are immutable, so the original text is unchanged. "".join(sorted(text)) turns the result back into a string.',
      },
    ],
  },
  {
    topicId: "python-heaps-union-find",
    id: "python-heaps-union-find-checkpoint",
    title: "Heaps & Union-Find checkpoint",
    summary: "Check heap tie-breakers, bounded heaps, negated priorities, and union-find roots.",
    passPct: 80,
    contentVersion: "1.0.0",
    estimatedMinutes: 5,
    learningObjectives: [
      "Build heap entries that always compare and keep a bounded heap at its size.",
      "Trace path compression and count components from union-find roots.",
    ],
    questions: [
      {
        id: "python-heaps-union-find-tie-breaker",
        prompt: 'Tasks are pushed as (priority, task) where each task is a dict. The heap holds (2, {"id": 1}). What happens when (2, {"id": 2}) is pushed?',
        choices: [
          { label: "It raises TypeError because the two dicts are compared", correct: true },
          { label: "The newer task goes after the older one" },
          { label: "The heap keeps only one of the two tasks" },
          { label: "The newer task goes first because it was pushed last" },
        ],
        explain: "Tuples compare field by field, so equal priorities fall through to comparing the dicts, and dicts do not support <. Insert a unique counter as a tie-breaker, (priority, count, task), so comparisons never reach the payload.",
      },
      {
        id: "python-heaps-union-find-bounded-heap",
        prompt: "h is a min-heap holding the 3 largest values seen so far. A new value is larger than h[0]. Which single call keeps exactly the 3 largest?",
        choices: [
          { label: "heapq.heappushpop(h, value)", correct: true },
          { label: "heapq.heappush(h, value)" },
          { label: "h[0] = value" },
          { label: "h.append(value)" },
        ],
        explain: "heappushpop adds the value and then removes the smallest, so the heap stays at 3 items and keeps its order. heappush grows the heap to 4, and writing h[0] or appending skips the sift that restores the heap invariant.",
      },
      {
        id: "python-heaps-union-find-negated-ties",
        prompt: 'Pairs ("a", 2), ("b", 5), ("c", 2) are pushed as (-priority, name). In what order do three heappop calls return the names?',
        choices: [
          { label: "b, a, c", correct: true },
          { label: "b, c, a" },
          { label: "a, c, b" },
          { label: "a, b, c" },
        ],
        explain: "Negation stores priority 5 as -5, the smallest key, so b comes first. The two -2 entries tie and fall back to the name, which still compares ascending: a before c.",
      },
      {
        id: "python-heaps-union-find-path-halving",
        prompt: "parent = [0, 0, 1, 3]. find(2) loops while node != parent[node]: parent[node] = parent[parent[node]]; node = parent[node]. What is parent afterward?",
        choices: [
          { label: "[0, 0, 0, 3]", correct: true },
          { label: "[0, 0, 1, 3]" },
          { label: "[0, 1, 1, 3]" },
          { label: "[0, 0, 0, 0]" },
        ],
        explain: "At node 2 the loop points it at its grandparent 0 and jumps there; 0 is a root, so find returns 0 and the next find(2) takes one step. Node 3 is the root of a separate component and is never touched.",
      },
      {
        id: "python-heaps-union-find-count-components",
        prompt: "Which expression counts the components of a disjoint set dsu over n elements?",
        choices: [
          { label: "len({dsu.find(i) for i in range(n)})", correct: true },
          { label: "len(set(dsu.parent))" },
          { label: "sum(dsu.sizes)" },
          { label: "max(dsu.sizes)" },
        ],
        explain: "Each component has exactly one root, and find returns it for every member. Raw parent entries can point at non-root ancestors: parent = [0, 0, 1, 3] holds three distinct values but only two components. The sizes sum to n, and their maximum is the largest component.",
      },
    ],
  },
] satisfies readonly ChapterCheckpoint[];
