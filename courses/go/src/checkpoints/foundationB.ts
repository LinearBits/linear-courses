import type { ChapterCheckpoint } from './types.js';

export const foundationBCheckpoints: ChapterCheckpoint[] = [
  {
    topicId: "go-control-flow",
    id: "go-control-flow-checkpoint",
    title: "Control Flow checkpoint",
    summary: "Trace switch cases, scoped declarations, loop forms, and two-pointer windows.",
    passPct: 100,
    contentVersion: "1.0.0",
    learningObjectives: [
      "Predict which branch runs and where a short-declared name is visible.",
      "Choose the loop form and pointer moves that preserve a scan's invariant.",
    ],
    questions: [
      {
        id: "go-control-flow-switch-no-fallthrough",
        prompt: 'What does this print? switch x := 2; x { case 1: fmt.Print("one "); case 2: fmt.Print("two "); case 3: fmt.Print("three ") }; fmt.Println("done")',
        choices: [
          { label: "two done", correct: true },
          { label: "two three done" },
          { label: "one two three done" },
          { label: "done" },
        ],
        explain: "Go runs only the first matching case and then leaves the switch; cases never fall through unless you write fallthrough. The output is two followed by done.",
      },
      {
        id: "go-control-flow-if-scope",
        prompt: "Why does this fail to compile? if n := len(words); n > 0 { fmt.Println(n) }; fmt.Println(n)",
        choices: [
          { label: "n exists only inside the if statement", correct: true },
          { label: "The condition needs parentheses" },
          { label: "An if initializer cannot call len" },
        ],
        explain: "A name declared in an if initializer is scoped to that if and its else branches, so the final Println refers to an undefined n. Declare n before the if when later code needs it.",
      },
      {
        id: "go-control-flow-condition-loop",
        prompt: "What does this print? n, steps := 20, 0; for n > 1 { n /= 2; steps++ }; fmt.Println(n, steps)",
        choices: [
          { label: "1 4", correct: true },
          { label: "0 5" },
          { label: "1 5" },
          { label: "2 3" },
        ],
        explain: "A condition-only for is Go's while loop. n goes 20, 10, 5, 2, 1 in four steps, and the loop stops as soon as n > 1 is false.",
      },
      {
        id: "go-control-flow-pair-move",
        prompt: "A pair scan on a sorted slice starts with left, right := 0, len(s)-1. When s[left]+s[right] < target, which move keeps every possible pair?",
        choices: [
          { label: "left++", correct: true },
          { label: "right--" },
          { label: "Both left++ and right--" },
        ],
        explain: "s[right] is the largest value still in range, and even it is too small to pair with s[left]. So s[left] belongs to no remaining pair and can be discarded. Moving right could discard a value that still pairs with a larger left value.",
      },
      {
        id: "go-control-flow-window-shrink",
        prompt: "A window over nonnegative values must keep total <= limit. Which code restores that after total += values[right]?",
        choices: [
          { label: "for total > limit { total -= values[left]; left++ }", correct: true },
          { label: "if total > limit { total -= values[left]; left++ }" },
          { label: "for total > limit { left++; total -= values[left] }" },
        ],
        explain: "One removal may not be enough, so shrinking must loop until the window is valid. Subtract values[left] before advancing left so the removed value is the one leaving the window; advancing first subtracts its neighbor.",
      },
    ],
  },
  {
    topicId: "go-functions-recursion",
    id: "go-functions-recursion-checkpoint",
    title: "Functions & Recursion checkpoint",
    summary: "Call variadic functions, read multiple results, reason about closures, and give recursion an exit.",
    passPct: 100,
    contentVersion: "1.0.0",
    learningObjectives: [
      "Predict the results of multi-value, variadic, and closure calls.",
      "Give recursive functions base cases and store each memoized state once.",
    ],
    questions: [
      {
        id: "go-functions-recursion-variadic-call",
        prompt: "Given func sum(values ...int) int and nums := []int{1, 2, 3}, which call compiles?",
        choices: [
          { label: "sum(nums...)", correct: true },
          { label: "sum(nums)" },
          { label: "sum(...nums)" },
          { label: "sum([]int(nums))" },
        ],
        explain: "Inside sum, values is a []int, but a caller must pass separate ints or expand an existing slice by writing ... after it. Passing nums alone supplies one []int where an int is expected, and a leading ... is not Go syntax.",
      },
      {
        id: "go-functions-recursion-divmod",
        prompt: "What does this print? func divmod(a, b int) (q, r int) { q, r = a/b, a%b; return }; fmt.Println(divmod(-7, 2))",
        choices: [
          { label: "-3 -1", correct: true },
          { label: "-4 1" },
          { label: "-3 1" },
          { label: "-4 -1" },
        ],
        explain: "Go integer division truncates toward zero, so -7/2 is -3, and the remainder takes the sign of the dividend, so -7%2 is -1. The bare return sends both named results, and Println accepts the two values directly.",
      },
      {
        id: "go-functions-recursion-counter-closures",
        prompt: "makeCounter declares count := 0 and returns func() int { count++; return count }. What does this print? a, b := makeCounter(), makeCounter(); a(); a(); fmt.Println(a(), b())",
        choices: [
          { label: "3 1", correct: true },
          { label: "3 4" },
          { label: "1 1" },
          { label: "3 3" },
        ],
        explain: "Each makeCounter call creates a new count variable, and the closure it returns keeps that variable alive. a has been called three times and b once, so they report 3 and 1.",
      },
      {
        id: "go-functions-recursion-missing-base",
        prompt: "What happens when main calls depth(3)? func depth(n int) int { return 1 + depth(n-1) }",
        choices: [
          { label: "It recurses until the goroutine stack overflows", correct: true },
          { label: "It returns 4" },
          { label: "It returns 0 once n reaches 0" },
          { label: "The compiler rejects recursion without a base case" },
        ],
        explain: "Nothing stops the recursion: n keeps falling below zero and every call waits on the next. Go grows the stack until it reaches its limit, then the program crashes with a stack overflow. Add a base case such as if n <= 0 { return 0 }.",
      },
      {
        id: "go-functions-recursion-memo-entries",
        prompt: "fib returns n when n < 2; otherwise it returns memo[n] if present, else stores memo[n] = fib(n-1) + fib(n-2). Starting from an empty memo, what are fib(6) and len(memo)?",
        choices: [
          { label: "8 and 5", correct: true },
          { label: "8 and 7" },
          { label: "13 and 5" },
          { label: "8 and 6" },
        ],
        explain: "fib(6) is 8. The base cases return before touching the memo, so only states 2 through 6 are stored, each exactly once: five entries.",
      },
    ],
  },
  {
    topicId: "go-structs-pointers",
    id: "go-structs-pointers-checkpoint",
    title: "Structs & Pointers checkpoint",
    summary: "Trace struct copies, pointer aliases, nil checks, list rewiring, tries, and receivers.",
    passPct: 100,
    contentVersion: "1.0.0",
    learningObjectives: [
      "Predict when a struct is copied and when a pointer shares it.",
      "Rewire linked nodes safely and choose receivers that mutate the original.",
    ],
    questions: [
      {
        id: "go-structs-pointers-copy-alias",
        prompt: "What does this print? a := Node{Value: 1}; b := a; p := &a; b.Value = 2; p.Value = 3; fmt.Println(a.Value, b.Value)",
        choices: [
          { label: "3 2", correct: true },
          { label: "2 2" },
          { label: "3 3" },
          { label: "1 2" },
        ],
        explain: "b := a copies the struct, so b changes independently. p holds the address of a, so p.Value = 3 writes through the pointer into a itself.",
      },
      {
        id: "go-structs-pointers-nil-field",
        prompt: "What happens? var root *TreeNode; fmt.Println(root == nil); fmt.Println(root.Value)",
        choices: [
          { label: "It prints true, then panics with a nil pointer dereference", correct: true },
          { label: "It prints true, then 0" },
          { label: "It does not compile: root is never initialized" },
          { label: "It prints false, then 0" },
        ],
        explain: "A pointer's zero value is nil, so the first line prints true. Selecting a field through a nil pointer has no struct to read and panics at run time. Check root != nil before reading root.Value.",
      },
      {
        id: "go-structs-pointers-reverse-body",
        prompt: "With p as the reversed prefix (initially nil) and c as the current node, which loop body reverses a singly linked list in place?",
        choices: [
          { label: "n := c.Next; c.Next = p; p, c = c, n", correct: true },
          { label: "c.Next = p; n := c.Next; p, c = c, n" },
          { label: "n := c.Next; p.Next = c; p, c = c, n" },
        ],
        explain: "Reversal must save, rewire, then advance. Saving c.Next after rewiring reads the new backward link and loses the rest of the list. p is nil on the first step, so writing p.Next panics.",
      },
      {
        id: "go-structs-pointers-trie-nodes",
        prompt: "Using the lesson's trie, you insert go and then gopher into a new root. How many nodes exist, counting the root?",
        choices: [
          { label: "7", correct: true },
          { label: "9" },
          { label: "8" },
          { label: "6" },
        ],
        explain: "go creates nodes for g and o. gopher follows those same two edges and creates only p, h, e and r. That is six letter nodes plus the root, which holds no letter.",
      },
      {
        id: "go-structs-pointers-value-receiver",
        prompt: "What does this print? func (c Counter) Inc() { c.n++ }; c := Counter{}; c.Inc(); c.Inc(); fmt.Println(c.n)",
        choices: [
          { label: "0", correct: true },
          { label: "2" },
          { label: "1" },
          { label: "It does not compile" },
        ],
        explain: "A value receiver gets a copy of c on every call, so each Inc increments a copy that is then discarded. Declare func (c *Counter) Inc() to mutate the caller's Counter.",
      },
    ],
  },
];
