import type { ChapterCheckpoint } from './types.js';

export const foundationBCheckpoints = [
  {
    topicId: "python-control-flow",
    id: "python-control-flow-checkpoint",
    title: "Control Flow checkpoint",
    summary: "Trace range steps, branch order, loop progress, comprehensions, and window widths.",
    passPct: 80,
    contentVersion: "1.0.1",
    estimatedMinutes: 5,
    learningObjectives: [
      "Predict which branches and loop iterations run for ordered conditions and stepped ranges.",
      "Spot loops that stall or miscount, and pick the comprehension shape that matches the result.",
    ],
    questions: [
      {
        id: "python-control-flow-range-step",
        prompt: "What does print(list(range(10, 0, -3))) write?",
        choices: [
          { label: "[10, 7, 4, 1]", correct: true },
          { label: "[10, 7, 4, 1, -2]" },
          { label: "[10, 7, 4]" },
          { label: "[]" },
        ],
        explain: "A negative step counts down from the start and stops before passing the stop value. The value after 1 would be -2, which is past 0, so the range ends at 1. A range is empty when its start is already at or past the stop in the direction of the step.",
      },
      {
        id: "python-control-flow-branch-order",
        prompt: 'grade(s) tests if s >= 50: return "pass", then elif s >= 90: return "distinction", else returns "fail". What does grade(95) return?',
        choices: [
          { label: "pass", correct: true },
          { label: "distinction" },
          { label: "fail" },
        ],
        explain: "Python tests branches from top to bottom and runs only the first true one. Any score of 90 or more already satisfies s >= 50, so the distinction branch can never run. Test the narrower s >= 90 first.",
      },
      {
        id: "python-control-flow-while-progress",
        prompt: "Starting from i = 0, a loop runs while i < 5 with the body: if i == 2: continue, then print(i), then i += 1. It should print 0, 1, 3, 4. What happens?",
        choices: [
          { label: "It prints 0 and 1, then never ends", correct: true },
          { label: "It prints 0, 1, 3, 4" },
          { label: "It prints 0 and 1, then stops" },
          { label: "It prints 0 through 4" },
        ],
        explain: "continue jumps back to the condition without reaching i += 1, so i stays 2 and the loop repeats forever. Every path through a while loop must advance its state; here for i in range(5) with the same continue would work.",
      },
      {
        id: "python-control-flow-comprehension-shape",
        prompt: "nums = [3, -1, 4]. Which expression returns [3, 0, 4]?",
        choices: [
          { label: "[x if x > 0 else 0 for x in nums]", correct: true },
          { label: "[x for x in nums if x > 0]" },
          { label: "[x for x in nums if x > 0 else 0]" },
          { label: "[0 if x > 0 else x for x in nums]" },
        ],
        explain: "A conditional expression before for chooses a value for every element, so all three positions stay. An if after for filters elements out and gives [3, 4], adding else to that filter is a SyntaxError, and swapping the branches gives [0, -1, 0].",
      },
      {
        id: "python-control-flow-window-width",
        prompt: 'A longest-unique-letters window records best = max(best, right - left + 1). If the + 1 is dropped, what does the function return for "abcaef"?',
        choices: [
          { label: "4", correct: true },
          { label: "5" },
          { label: "6" },
          { label: "3" },
        ],
        explain: "With inclusive bounds, a window from left to right holds right - left + 1 letters. The longest valid window is bcaef, from left = 1 to right = 5, so the correct answer is 5 and dropping the + 1 reports 4.",
      },
    ],
  },
  {
    topicId: "python-functions-recursion",
    id: "python-functions-recursion-checkpoint",
    title: "Functions & Recursion checkpoint",
    summary: "Check star unpacking, default arguments, closures, base cases, and cached calls.",
    passPct: 80,
    contentVersion: "1.0.0",
    estimatedMinutes: 5,
    learningObjectives: [
      "Predict how arguments, defaults, and closures bind values when a function runs.",
      "Check that recursion reaches a base case and that a cache reuses finished results.",
    ],
    questions: [
      {
        id: "python-functions-recursion-star-unpack",
        prompt: "What does first, *rest = (4, 5, 6); print(first, rest) write?",
        choices: [
          { label: "4 [5, 6]", correct: true },
          { label: "4 (5, 6)" },
          { label: "It raises ValueError: too many values to unpack" },
          { label: "[4] [5, 6]" },
        ],
        explain: "A starred target collects every remaining item, and it always builds a list, even when the source is a tuple. Without the star, three values could not fit two names and unpacking would raise ValueError.",
      },
      {
        id: "python-functions-recursion-mutable-default",
        prompt: "def add(item, bucket=[]): bucket.append(item); return bucket. After add(1), what does print(add(2)) write?",
        choices: [
          { label: "[1, 2]", correct: true },
          { label: "[2]" },
          { label: "[1]" },
          { label: "[2, 1]" },
        ],
        explain: "A default value is evaluated once, when def runs, so every call that omits bucket shares one list. The second call appends to the list that already holds 1. Default to None and create a new list inside the function.",
      },
      {
        id: "python-functions-recursion-late-binding",
        prompt: "fs = [lambda: i for i in range(3)]. What does print([f() for f in fs]) write?",
        choices: [
          { label: "[2, 2, 2]", correct: true },
          { label: "[0, 1, 2]" },
          { label: "[0, 0, 0]" },
          { label: "It raises NameError for i" },
        ],
        explain: "Each lambda looks up i when it is called, not when it is created. All three closures share the comprehension's i, which ends at 2. Bind the current value as a default, lambda i=i: i, to get [0, 1, 2].",
      },
      {
        id: "python-functions-recursion-base-case",
        prompt: "countdown(n) returns [0] when n is 0 and otherwise [n] + countdown(n - 1). What does countdown(-1) do?",
        choices: [
          { label: "It raises RecursionError", correct: true },
          { label: "It returns [-1, 0]" },
          { label: "It returns [-1]" },
          { label: "It returns []" },
        ],
        explain: "Each recursive call must move toward a base case. From -1, n - 1 moves away from 0, so the base case never fires and Python stops at its recursion limit. Testing n <= 0 covers every input.",
      },
      {
        id: "python-functions-recursion-cache-hits",
        prompt: '@cache decorates def f(n): print("calc", n); return n * 2. How many lines print during f(3), f(3), f(4)?',
        choices: [
          { label: "2", correct: true },
          { label: "3" },
          { label: "1" },
          { label: "0" },
        ],
        explain: "The first f(3) runs the body and stores 6 under the argument 3. The second f(3) returns the stored result without running the body, and f(4) is a new argument, so the output is calc 3 and calc 4.",
      },
    ],
  },
  {
    topicId: "python-classes-references",
    id: "python-classes-references-checkpoint",
    title: "Classes & References checkpoint",
    summary: "Check shared attributes, dataclass defaults, relinked nodes, tree recursion, and trie walks.",
    passPct: 80,
    contentVersion: "1.0.0",
    estimatedMinutes: 5,
    learningObjectives: [
      "Predict which objects share state through attributes, aliases, and links.",
      "Choose class, dataclass, and trie shapes that keep each object's data separate.",
    ],
    questions: [
      {
        id: "python-classes-references-class-attribute",
        prompt: "class Bag: items = []. After a = Bag(); b = Bag(); a.items.append(1), what does print(b.items) write?",
        choices: [
          { label: "[1]", correct: true },
          { label: "[]" },
          { label: "It raises AttributeError" },
        ],
        explain: "items is a class attribute, so one list belongs to Bag and every instance reads it. a.items.append mutates that shared list. Create per-instance state in the initializer with self.items = [].",
      },
      {
        id: "python-classes-references-default-factory",
        prompt: "Which line inside a @dataclass class Plan gives every Plan its own empty tasks list?",
        choices: [
          { label: "tasks: list[int] = field(default_factory=list)", correct: true },
          { label: "tasks: list[int] = []" },
          { label: "tasks: list[int] = list" },
          { label: "tasks: list[int] | None = None" },
        ],
        explain: "The factory calls list() for each new object. A list default raises ValueError when the class is defined, because one list would be shared. Using list itself stores the type rather than a list, and None leaves nothing to append to.",
      },
      {
        id: "python-classes-references-relink",
        prompt: "head points to the chain 1 → 2 → 3. After head.next = head.next.next, which values does a walk from head visit?",
        choices: [
          { label: "[1, 3]", correct: true },
          { label: "[1, 2, 3]" },
          { label: "[2, 3]" },
          { label: "[1]" },
        ],
        explain: "The assignment changes one reference: node 1 now points to node 3. Nothing in the chain points to node 2 anymore, so the walk skips it even though node 2 still points to node 3.",
      },
      {
        id: "python-classes-references-tree-height",
        prompt: "height(node) returns 0 if node is None else 1 + max(height(node.left), height(node.right)). What is height(TreeNode(2, TreeNode(1)))?",
        choices: [
          { label: "2", correct: true },
          { label: "1" },
          { label: "3" },
          { label: "It raises AttributeError" },
        ],
        explain: "The None test is the base case, so a missing child counts 0 without being dereferenced. Leaf 1 has height 1 + max(0, 0) = 1, and the root adds one level: 1 + max(1, 0) = 2.",
      },
      {
        id: "python-classes-references-trie-prefix",
        prompt: "A trie search walks children.get for each character and returns node.is_end at the end. What should a prefix check return after the same walk succeeds?",
        choices: [
          { label: "True", correct: true },
          { label: "node.is_end" },
          { label: "len(node.children) > 0" },
          { label: "node is self.root" },
        ],
        explain: "Reaching the last prefix character proves some inserted word continues through that node. The terminal flag answers a different question, whether a word ends exactly there, and a complete word can have no children.",
      },
    ],
  },
] satisfies readonly ChapterCheckpoint[];
