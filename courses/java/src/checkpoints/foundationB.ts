import type { ChapterCheckpoint } from './types.js';

export const foundationBCheckpoints = [
  {
    topicId: "java-control-flow",
    id: "java-control-flow-checkpoint",
    title: "Control Flow checkpoint",
    summary: "Check branch priority, switch forms, loop entry, and two-pointer boundaries.",
    contentVersion: "1.0.0",
    learningObjectives: [
      "Predict which branch, case, or loop body runs for a given input.",
      "Move two-pointer and window boundaries without losing a valid answer.",
    ],
    questions: [
      {
        id: "java-control-flow-branch-order",
        prompt: 'static String size(int n) { if (n > 10) return "big"; if (n > 100) return "huge"; return "small"; } What does size(500) return?',
        choices: [
          { label: "huge" },
          { label: "big", correct: true },
          { label: "small" },
          { label: "It fails to compile: unreachable code" },
        ],
        explain: "Guards run top to bottom and the first true one returns. 500 > 10 is true, so the n > 100 check never runs. Put the narrower condition first when conditions overlap.",
      },
      {
        id: "java-control-flow-fallthrough",
        prompt: 'What does this print? int n = 1; String s = ""; switch (n) { case 1: s += "a"; case 2: s += "b"; break; default: s += "c"; } System.out.println(s);',
        choices: [
          { label: "a" },
          { label: "abc" },
          { label: "b" },
          { label: "ab", correct: true },
        ],
        explain: "Colon-style cases fall through: after case 1 runs, execution continues into case 2 until it reaches break. Arrow cases such as case 1 -> never fall through.",
      },
      {
        id: "java-control-flow-do-while",
        prompt: 'What does this print? int k = 5; int runs = 0; while (k < 5) { runs++; k++; } do { runs++; k++; } while (k < 5); System.out.println(runs + " " + k);',
        choices: [
          { label: "1 6", correct: true },
          { label: "0 5" },
          { label: "1 5" },
          { label: "2 7" },
        ],
        explain: "The while loop tests first, finds 5 < 5 false, and runs zero times. The do-while runs its body once before testing, leaving runs at 1 and k at 6.",
      },
      {
        id: "java-control-flow-converging-pointers",
        prompt: 'What does this print? int[] a = {1, 2, 4, 7, 11}; int l = 0, r = 4; while (l < r) { int s = a[l] + a[r]; if (s == 9) break; if (s < 9) l++; else r--; } System.out.println(l + " " + r);',
        choices: [
          { label: "0 3" },
          { label: "2 3" },
          { label: "1 3", correct: true },
          { label: "1 4" },
        ],
        explain: "1 + 11 = 12 is too large, so r moves left. 1 + 7 = 8 is too small, so l moves right. 2 + 7 = 9 stops the loop. In sorted input, the pointer that moves is the one that cannot belong to an answer.",
      },
      {
        id: "java-control-flow-window-length",
        prompt: "A window spans indexes left through right, inclusive. Which update records its length in best?",
        choices: [
          { label: "best = Math.max(best, right - left);" },
          { label: "best = Math.max(best, right - left + 1);", correct: true },
          { label: "best = Math.max(best, total);" },
          { label: "best = Math.max(best, right);" },
        ],
        explain: "An inclusive range holds right - left + 1 elements; a one-element window has left equal to right and length 1. Dropping the + 1 undercounts every window by one.",
      },
    ],
  },
  {
    topicId: "java-methods-recursion",
    id: "java-methods-recursion-checkpoint",
    title: "Methods & Recursion checkpoint",
    summary: "Check argument passing, varargs, lambda capture, base cases, and memoized calls.",
    contentVersion: "1.0.0",
    learningObjectives: [
      "Predict what a method can change through the arguments it receives.",
      "Write recursion that always reaches a base case and reuses memoized answers.",
    ],
    questions: [
      {
        id: "java-methods-recursion-reference-argument",
        prompt: "static void reset(int[] a) { a[0] = 0; a = new int[]{7}; } What does int[] xs = {5, 6}; reset(xs); System.out.println(Arrays.toString(xs)); print?",
        choices: [
          { label: "[5, 6]" },
          { label: "[0, 6]", correct: true },
          { label: "[7]" },
          { label: "[7, 6]" },
        ],
        explain: "Java passes a copy of the reference. Writing a[0] changes the caller's array, but assigning a new array to a only redirects the method's own copy.",
      },
      {
        id: "java-methods-recursion-empty-varargs",
        prompt: 'static int sum(int... xs) adds every element of xs. What does System.out.println(sum() + " " + sum(4, 5)); print?',
        choices: [
          { label: "It fails to compile: sum() needs an argument" },
          { label: "It throws NullPointerException for sum()" },
          { label: "null 9" },
          { label: "0 9", correct: true },
        ],
        explain: "Varargs arrive as an array, and a call with no arguments passes an empty array, not null. The loop runs zero times and sum() returns 0.",
      },
      {
        id: "java-methods-recursion-lambda-reads-later",
        prompt: "What does this print? int[] box = {1}; IntUnaryOperator f = x -> x * box[0]; box[0] = 4; System.out.println(f.applyAsInt(10));",
        choices: [
          { label: "10" },
          { label: "4" },
          { label: "40", correct: true },
          { label: "It fails to compile because box changes" },
        ],
        explain: "The lambda captures the reference box, which is never reassigned, so it compiles. It reads box[0] when it runs, after the update to 4, so it returns 10 * 4.",
      },
      {
        id: "java-methods-recursion-unreachable-base",
        prompt: "static int countDown(int n) { if (n == 0) return 0; return 1 + countDown(n - 2); } What does countDown(5) do?",
        choices: [
          { label: "It throws StackOverflowError", correct: true },
          { label: "It returns 2" },
          { label: "It returns 3" },
          { label: "It fails to compile" },
        ],
        explain: "From 5 the calls go 3, 1, -1, -3 and never reach 0, so the calls pile up until the stack overflows. Every path must hit a base case; if (n <= 0) return 0; fixes it.",
      },
      {
        id: "java-methods-recursion-memo-calls",
        prompt: "fibonacci(n, memo) returns n when n <= 1, returns memo's value when it has n, and otherwise stores fibonacci(n - 1) + fibonacci(n - 2). With an empty memo, how many calls does fibonacci(5, memo) make, counting the first?",
        choices: [
          { label: "15" },
          { label: "6" },
          { label: "9", correct: true },
          { label: "5" },
        ],
        explain: "The calls are 5, 4, 3, 2, 1, 0, then 1 again for 3's second branch, then 2 and 3 as memo hits: 9 in all. Without the memo, the same call makes 15.",
      },
    ],
  },
  {
    topicId: "java-classes-references",
    id: "java-classes-references-checkpoint",
    title: "Classes & References checkpoint",
    summary: "Check identity versus equality, null children, link rewiring, trie sharing, and interfaces.",
    contentVersion: "1.0.0",
    learningObjectives: [
      "Distinguish object identity from value equality, and aliasing from copying.",
      "Rewire nodes and implement interfaces without losing references or access.",
    ],
    questions: [
      {
        id: "java-classes-references-identity",
        prompt: 'What does this print? String a = new String("hi"); String b = "hi"; System.out.println((a == b) + " " + a.equals(b));',
        choices: [
          { label: "true true" },
          { label: "false true", correct: true },
          { label: "false false" },
          { label: "true false" },
        ],
        explain: "new String creates a separate object, so the identity test with == is false. equals compares the characters, so it is true. Compare object values with equals.",
      },
      {
        id: "java-classes-references-tree-depth",
        prompt: "depth(n) returns n == null ? 0 : 1 + Math.max(depth(n.left), depth(n.right)). Root 2 has children 1 and 3, and node 1 has a right child 4. What is depth(root)?",
        choices: [
          { label: "2" },
          { label: "4" },
          { label: "It throws NullPointerException" },
          { label: "3", correct: true },
        ],
        explain: "The null check is the base case, so a missing child counts as 0 instead of being dereferenced. The longest root-to-leaf path is 2, 1, 4: three nodes.",
      },
      {
        id: "java-classes-references-unlink-next",
        prompt: "In a singly linked list, which statement removes the node right after prev and keeps the rest of the list?",
        choices: [
          { label: "prev = prev.next.next;" },
          { label: "prev.next = null;" },
          { label: "prev.next = prev.next.next;", correct: true },
          { label: "prev.next.next = prev;" },
        ],
        explain: "Pointing prev.next past the removed node skips it and keeps every later node reachable. Setting prev.next to null drops the whole suffix, and reassigning prev changes only a local variable.",
      },
      {
        id: "java-classes-references-trie-sharing",
        prompt: 'A trie creates nodes with computeIfAbsent as it inserts. How many nodes does it hold, counting the root, after insert("car") and insert("cart")?',
        choices: [
          { label: "5", correct: true },
          { label: "9" },
          { label: "8" },
          { label: "4" },
        ],
        explain: "car creates c, a and r below the root. cart reuses those three nodes and adds only t, so the trie holds 1 + 3 + 1 = 5 nodes.",
      },
      {
        id: "java-classes-references-interface-impl",
        prompt: "Given interface Shape { double area(); }, which class compiles?",
        choices: [
          { label: "class Square implements Shape { double area() { return 4; } }" },
          { label: "class Square extends Shape { public double area() { return 4; } }" },
          { label: "class Square implements Shape { }" },
          { label: "class Square implements Shape { public double area() { return 4; } }", correct: true },
        ],
        explain: "A class implements an interface and must supply each abstract method. Interface methods are implicitly public, so the implementation must be public too; leaving out public narrows access and fails to compile.",
      },
    ],
  },
] satisfies readonly ChapterCheckpoint[];
