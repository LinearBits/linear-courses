import type { GoTinyLessonSpec, GoTinyTopicMeta } from './goLessonFactory.js';

export const valuesTypesMeta: GoTinyTopicMeta = {
    id: 'go-values-types',
    title: 'Values & Types',
    summary: 'A sorted variable shelf, zero values, numeric conversions, constants, and types.',
  };

export const valuesTypesSpecs: GoTinyLessonSpec[] = [
  {
    id: 'go-tiny-program-shape-output',
    topicId: 'go-values-types',
    title: 'A complete Go program has a small, fixed shape',
    summary:
      'Read packages, imports, entry points, exported names, comments, and formatted output before studying algorithm code.',
    estimatedMinutes: 7,
    tags: ['go', 'packages', 'imports', 'formatting'],
    intro:
      'Every runnable lesson uses the same outer shell. `package main` names an executable package, imports make other packages available, and `func main()` is where execution begins. Names that start with a capital letter are exported from their package.',
    syntax: [
      ['`package main`', 'Declare an executable package.'],
      ['`import "fmt"`', 'Make one standard-library package available.'],
      ['`import ( ... )`', 'Group several imports.'],
      ['`func main() { ... }`', 'Declare the executable entry point.'],
      ['`fmt.Println(value)`', 'Print values separated by spaces and finish the line.'],
      [
        '`fmt.Printf("%d %t %q\\n", ...)`',
        'Format an integer, boolean, quoted value, then a newline.',
      ],
      ['`// explanation`', 'Write a line comment ignored by the compiler.'],
    ],
    code: `package main

import "fmt"

func main() {
	language := "Go"
	lessons := 1
	ready := true

	fmt.Println("Micro Coding")
	fmt.Printf("%s lessons=%d ready=%t\\n", language, lessons, ready)
}
`,
    expectedStdout: 'Micro Coding\nGo lessons=1 ready=true\n',
    seenIn:
      'every standalone runner, contest harness, command-line example, and package-qualified standard-library call',
    variations: [
      'Algorithm platforms often provide the package, imports, and caller, leaving only the requested function.',
      'Use `go fmt` to normalize indentation, spacing, and grouped imports automatically.',
      'Package names are lowercase by convention; capitalization controls whether declared names are exported.',
    ],
    warning:
      '`Println` inserts spaces and a newline automatically; `Printf` follows its format string exactly and needs `\\n` when a new line is wanted.',
    keyPoints: [
      'Runnable Go code needs a package, any required imports, and an entry point.',
      'Package-qualified names such as fmt.Printf identify where a function comes from.',
      'Format verbs state how each following value should be rendered.',
    ],
  },
  {
    id: 'go-tiny-variables-zero-values',
    topicId: 'go-values-types',
    title: 'The Go variable shelf',
    summary:
      'Scan one alphabetized code shelf containing the variable shapes reused across the solution bank.',
    estimatedMinutes: 8,
    tags: ['go', 'variables', 'types', 'facets'],
    intro:
      'Most large solutions are combinations of a small set of declarations. This shelf gives each recurring shape one clear name and one comment, sorted by variable name so you can find and copy a facet quickly.',
    syntax: [
      ['`count := 0`', 'Integer counter, index, length, or answer.'],
      ['`values := []int{}`', 'Growable sequence, stack, queue, or result.'],
      ['`counts := map[int]int{}`', 'Key-value lookup or frequency table.'],
      ['`seen := map[int]bool{}`', 'Set membership with an explicit presence flag.'],
      ['`root := &TreeNode{}`', 'Pointer to a node-shaped data structure.'],
    ],
    code: `package main

import "fmt"

type ListNode struct {
	Value int
	Next  *ListNode
}

type State struct {
	Node     int
	Distance int
}

type TreeNode struct {
	Value int
	Left  *TreeNode
	Right *TreeNode
}

func main() {
	active := false                                           // bool: flag for visited, found, or valid state
	adjacency := [][]int{{1, 2}, {2}, {}}                     // [][]int: graph adjacency list
	answer := make([]int, 0)                                  // []int: growable result slice
	cell := [2]int{1, 2}                                      // [2]int: row and column pair
	children := make([]*TreeNode, 0)                          // []*TreeNode: node frontier or children
	coordinates := [][2]int{{0, 0}, {1, 2}}                   // [][2]int: list of grid positions
	count := 0                                                // int: counter, index, length, or answer
	counts := map[int]int{}                                   // map[int]int: frequency table
	directions := [4][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}} // [4][2]int: grid moves
	flags := []bool{false, true}                              // []bool: dense visited or state flags
	frequency := [26]int{}                                    // [26]int: lowercase-letter counts
	grid := [][]int{{1, 0}, {0, 1}}                           // [][]int: matrix or grid
	groups := map[string][]string{}                           // map[string][]string: grouped values
	head := &ListNode{Value: 1}                               // *ListNode: linked-list head
	indexByWord := map[string]int{"go": 0}                    // map[string]int: lookup table
	label := "micro"                                          // string: text or map key
	letter := 'G'                                             // rune: Unicode code point
	mask := uint(1) << 3                                      // uint: bit mask
	memo := map[[2]int]int{}                                  // map[[2]int]int: memoized state
	minCost := int64(1 << 60)                                 // int64: wide total or sentinel
	queue := []State{{Node: 0, Distance: 0}}                  // []State: FIFO work queue
	ratio := 0.5                                              // float64: average or ratio
	root := &TreeNode{Value: 2}                               // *TreeNode: binary-tree root
	seen := map[int]bool{0: true}                             // map[int]bool: membership set
	stack := []int{1, 2}                                      // []int: LIFO work stack
	wordBytes := []byte("go")                                 // []byte: mutable byte sequence
	words := []string{"go", "tiny"}                           // []string: ordered text values

	variables := []interface{}{
		active, adjacency, answer, cell, children, coordinates, count, counts,
		directions, flags, frequency, grid, groups, head, indexByWord, label,
		letter, mask, memo, minCost, queue, ratio, root, seen, stack, wordBytes, words,
	}
	fmt.Println(len(variables), "micro variables")
}
`,
    expectedStdout: '27 micro variables\n',
    challenge:
      'Add one alphabetized declaration for a min-heap slice and include it in `variables`.',
    seenIn:
      'the setup of array, string, map, graph, grid, linked-list, tree, heap, BFS, DFS, and dynamic-programming solutions',
    variations: [
      'Use `var count int` when you need the zero value and `count := 1` when an initializer makes the intent clearer.',
      'Change the map key and value types to match the state: `map[string]int`, `map[*TreeNode]bool`, or `map[[2]int]int`.',
      'Rename generic shapes at the point of use: a `[]int` can become `stack`, `queue`, `path`, `answer`, or `distance`.',
    ],
    warning:
      'A declaration’s shape does not give it behavior. The algorithm invariant decides whether a slice is acting as a stack, queue, path, or result.',
    keyPoints: [
      'Large Go solutions reuse a compact vocabulary of scalar, container, pointer, and state shapes.',
      'Clear variable names explain the role while the type explains the storage.',
      'Copy one declaration facet first, then add only the operations required by the algorithm.',
    ],
  },
  {
    id: 'go-tiny-numeric-widths-conversions',
    topicId: 'go-values-types',
    title: 'Numeric widths require explicit conversions',
    summary:
      'Combine fixed-width integers safely and convert deliberately before mixed-type arithmetic.',
    estimatedMinutes: 7,
    tags: ['go', 'numbers', 'conversion'],
    intro:
      'Go keeps `int8`, `int32`, `int64`, unsigned integers, and floating-point values distinct. Convert operands explicitly so the chosen range and precision are visible.',
    syntax: [
      ['`var small int8 = 12`', 'Store a signed 8-bit integer.'],
      ['`int64(small)`', 'Convert a value to signed 64-bit form.'],
      ['`float64(total)`', 'Convert before floating-point division.'],
      ['`byte`', 'Alias for `uint8`, commonly used for raw bytes.'],
      ['`rune`', 'Alias for `int32`, commonly used for Unicode code points.'],
    ],
    code: `package main

import "fmt"

func main() {
	var small int8 = 12
	var wide int64 = 1000
	total := int64(small) + wide
	average := float64(total) / 4

	var letter rune = 'λ'
	var marker byte = 255
	fmt.Printf("%d %T\\n", total, total)
	fmt.Printf("%.2f\\n", average)
	fmt.Printf("%c %d\\n", letter, marker)
}
`,
    expectedStdout: '1012 int64\n253.00\nλ 255\n',
    challenge:
      'Change wide to an `int32` and make the addition compile while keeping total as an `int64`.',
    seenIn:
      'large sums, byte processing, Unicode algorithms, bit manipulation, and ratios that must not use integer division',
    variations: [
      'Use `int` for indexes and ordinary machine-sized counters unless a format requires a fixed width.',
      'Use `uint64` for bit masks whose unsigned width is part of the algorithm.',
      'Convert after validating bounds when a wide value may not fit in a narrower type.',
    ],
    warning:
      'A conversion can truncate or wrap a value; Go requires explicit syntax but does not automatically prove that the destination range is safe.',
    keyPoints: [
      'Different numeric types do not mix implicitly in arithmetic.',
      'Convert before division when the result must preserve a fractional part.',
      'Fixed-width types communicate storage range, while int is the natural type for indexes.',
    ],
  },
  {
    id: 'go-tiny-constants-defined-types',
    topicId: 'go-values-types',
    title: 'Constants, sentinels, and defined types',
    summary:
      'Name compile-time values, build a wide numeric sentinel, and create a distinct domain type.',
    estimatedMinutes: 7,
    tags: ['go', 'constants', 'defined-types'],
    intro:
      'Constants name values that never change. Algorithm solutions use them for limits, states, and wide sentinels; a defined type such as `UserID` adds a distinct compile-time identity.',
    syntax: [
      ['`const retries = 3`', 'Declare an untyped compile-time constant.'],
      ['`const read, write = 0, 1`', 'Name a small fixed state set.'],
      ['`const infinity int64 = 1 << 60`', 'Create a safe wide sentinel for path costs.'],
      ['`type UserID int`', 'Create a new defined type with underlying type int.'],
      ['`int(id)`', 'Explicitly convert a defined value to its underlying type.'],
    ],
    code: `package main

import "fmt"

const MaxRetries = 3

const (
	Read  = 0
	Write = 1
)

const Infinity int64 = 1 << 60

type UserID int

func main() {
	var id UserID = 7
	best := Infinity
	if candidate := int64(id) + 11; candidate < best {
		best = candidate
	}

	fmt.Println(MaxRetries, Read, Write)
	fmt.Printf("%d %T\\n", id, id)
	fmt.Println(best)
}
`,
    expectedStdout: '3 0 1\n7 main.UserID\n18\n',
    challenge:
      'Add an Execute state with value 2, then sum two UserID values into an int64 total, converting each one at the boundary.',
    seenIn:
      'distance sentinels, bit limits, fixed algorithm states, domain identifiers, and named numeric units',
    variations: [
      'Give a constant an explicit type when assignments should obey that type immediately.',
      'Attach methods to a defined type to give a primitive value domain behavior.',
      'Choose a sentinel far above every valid answer but far enough below the type maximum for later arithmetic.',
    ],
    warning:
      'A defined type does not mix implicitly with its underlying type. Convert deliberately at the boundary where the representations meet.',
    keyPoints: [
      'Constants are evaluated at compile time and may remain untyped until context requires a type.',
      'Wide sentinels make unreachable or not-yet-computed states explicit without risking overflow in ordinary updates.',
      'Defined types require explicit conversion before mixing with their underlying type.',
    ],
  },
];
