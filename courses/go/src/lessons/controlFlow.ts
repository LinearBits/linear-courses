import type { GoTinyLessonSpec, GoTinyTopicMeta } from './goLessonFactory.js';

export const controlFlowMeta: GoTinyTopicMeta = {
    id: 'go-control-flow',
    title: 'Control Flow',
    summary: 'Scoped branches, every form of for, two pointers, and sliding windows.',
  };

export const controlFlowSpecs: GoTinyLessonSpec[] = [
  {
    id: 'go-tiny-if-switch-scope',
    topicId: 'go-control-flow',
    title: 'Branch with scoped if and switch values',
    summary:
      'Use short declarations in conditions, chained branches, and value switches without leaking temporary names.',
    estimatedMinutes: 7,
    tags: ['go', 'control-flow', 'if', 'switch'],
    intro:
      'Go keeps branching deliberately small: conditions have no parentheses, braces are required, and an initializer can create a temporary value whose scope ends with the `if` or `switch`.',
    syntax: [
      ['`if value := compute(); value < 0 { ... }`', 'Create and test a branch-local value.'],
      ['`} else if condition {`', 'Continue one mutually exclusive decision chain.'],
      ['`switch value := expression; value {`', 'Initialize once, then compare against cases.'],
      ['`case 1, 2:`', 'Share one branch across several matching values.'],
    ],
    code: `package main

import "fmt"

func classify(number int) string {
	if doubled := number * 2; doubled <= 0 {
		if doubled == 0 {
			return "zero"
		}
		return "negative"
	}

	switch remainder := number % 3; remainder {
	case 0:
		return "multiple of three"
	case 1, 2:
		return "positive remainder"
	default:
		return "unreachable"
	}
}

func main() {
	fmt.Println(classify(-2))
	fmt.Println(classify(0))
	fmt.Println(classify(5))
	fmt.Println(classify(6))
}
`,
    expectedStdout: 'negative\nzero\npositive remainder\nmultiple of three\n',
    challenge:
      'Add a branch for positive even numbers before the switch, then predict how `classify(6)` changes.',
    seenIn:
      'guard clauses, input validation, state machines, parity checks, bucket selection, and comparator logic',
    variations: [
      'Use `switch { case condition: ... }` as a readable alternative to a long `if`/`else if` chain.',
      'Add `fallthrough` only when execution truly must enter the next case; Go cases do not fall through by default.',
      'Return early from invalid or completed cases to keep the main algorithm path shallow.',
    ],
    warning:
      'A name declared in an `if` or `switch` initializer is scoped to that statement. Declare it earlier only when later code genuinely needs it.',
    keyPoints: [
      'Short declarations can compute and test a temporary value in one statement.',
      'Switch cases stop automatically, and comma-separated values can share a case.',
      'Early returns make exhaustive branches easy to read and eliminate unnecessary `else` blocks.',
    ],
  },
  {
    id: 'go-tiny-for-range-forms',
    topicId: 'go-control-flow',
    title: 'One for keyword covers every loop',
    summary: 'Recognize classic counters, condition-only loops, and index-value range iteration.',
    estimatedMinutes: 7,
    tags: ['go', 'control-flow', 'for', 'range'],
    intro:
      'Go has one loop keyword. A three-clause `for` counts, a condition-only `for` behaves like a while loop, and `range` produces indices and values from a collection.',
    syntax: [
      ['`for i := 0; i < n; i++ { ... }`', 'Run a classic counted loop.'],
      ['`for condition { ... }`', 'Repeat while a condition remains true.'],
      [
        '`for index, value := range values { ... }`',
        'Read each slice position and its copied value.',
      ],
      [
        '`for _, value := range values { ... }`',
        'Discard an index that the algorithm does not need.',
      ],
    ],
    code: `package main

import "fmt"

func main() {
	values := []int{2, 4, 6}
	sum := 0
	for index := 0; index < len(values); index++ {
		sum += values[index]
	}

	countdown := 3
	for countdown > 0 {
		fmt.Print(countdown, " ")
		countdown--
	}
	fmt.Println("go")

	for index, value := range values {
		fmt.Printf("%d:%d", index, value)
		if index < len(values)-1 {
			fmt.Print(" ")
		}
	}
	fmt.Println()
	fmt.Println(sum)
}
`,
    expectedStdout: '3 2 1 go\n0:2 1:4 2:6\n12\n',
    challenge: 'Rewrite the sum loop with `range`, then iterate backward with a three-clause loop.',
    seenIn:
      'array scans, prefix sums, binary search, fixed-point iteration, queue processing, and collection traversal',
    variations: [
      'Use `for { ... }` for an intentional infinite loop and make its exit visible with `break`, `return`, or cancellation.',
      'Range over a map when order does not matter; sort its keys first when output must be deterministic.',
      'Range over a string to receive byte offsets and decoded runes rather than byte-by-byte characters.',
    ],
    warning:
      'The value produced by ranging over a slice is a copy. Update `values[index]` when the underlying element must change.',
    keyPoints: [
      'Every Go loop is a form of `for`; there is no separate while keyword.',
      'Range makes the index and copied value explicit, and `_` discards either one.',
      'Choose the loop form that exposes the invariant the algorithm depends on.',
    ],
  },
  {
    id: 'go-tiny-two-pointers-window',
    topicId: 'go-control-flow',
    title: 'Direct scans with two pointers and windows',
    summary: 'Converge two sorted endpoints and maintain a shrinking contiguous window.',
    estimatedMinutes: 10,
    tags: ['go', 'control-flow', 'two-pointers', 'sliding-window'],
    intro:
      'Many linear scans move two endpoints toward each other or grow a right edge while shrinking the left edge to restore an invariant. The loop condition should state exactly when useful work remains.',
    syntax: [
      ['`for left < right { ... }`', 'Converge two endpoints while an ordered invariant holds.'],
      ['`left++`', 'Discard the current left candidate.'],
      ['`right--`', 'Discard the current right candidate.'],
      ['`for total > limit { left++ }`', 'Shrink a window until it becomes valid again.'],
    ],
    code: `package main

import "fmt"

func pairSum(sorted []int, target int) (int, int, bool) {
	left, right := 0, len(sorted)-1
	for left < right {
		sum := sorted[left] + sorted[right]
		switch {
		case sum < target:
			left++
		case sum > target:
			right--
		default:
			return left, right, true
		}
	}
	return -1, -1, false
}

func longestAtMost(values []int, limit int) int {
	if limit < 0 {
		return 0
	}
	left, total, best := 0, 0, 0
	for right, value := range values {
		total += value
		for total > limit {
			total -= values[left]
			left++
		}
		if width := right - left + 1; width > best {
			best = width
		}
	}
	return best
}

func main() {
	left, right, found := pairSum([]int{1, 2, 4, 7, 11}, 9)
	fmt.Println(left, right, found)
	fmt.Println(longestAtMost([]int{2, 1, 3, 2, 1}, 6))
}
`,
    expectedStdout: '1 3 true\n3\n',
    challenge: 'Change the window helper to return both the best length and its starting index.',
    seenIn:
      'sorted pair problems, palindrome scans, deduplication, and contiguous subarray constraints',
    variations: [
      'Move both pointers after a match when collecting unique pairs from a sorted slice.',
      'Track counts in a map when window validity depends on distinct values rather than a numeric sum.',
      'Keep a best range as two indexes when the answer needs the window itself rather than only its length.',
    ],
    warning:
      'The pair scan requires sorted input, and this sum-based shrinking rule requires nonnegative values. A negative limit has no valid nonempty window, so return zero before shrinking. Different invariants need different pointer movement.',
    keyPoints: [
      'Two pointers are correct only when ordering tells which endpoint can move.',
      'A sliding window grows once and shrinks only as needed, so each boundary advances at most n times.',
      'State the validity invariant before choosing which boundary changes.',
    ],
  },
];
