import type { GoTinyLessonSpec, GoTinyTopicMeta } from './goLessonFactory.js';

export const arraysSlicesMeta: GoTinyTopicMeta = {
    id: 'go-arrays-slices',
    title: 'Arrays & Slices',
    summary: 'Fixed dimensions, slice growth and copying, range, indexes, and mutation.',
  };

export const arraysSlicesSpecs: GoTinyLessonSpec[] = [
  {
    id: 'go-tiny-arrays-grids',
    topicId: 'go-arrays-slices',
    title: 'Arrays and two-dimensional grids',
    summary:
      'Use fixed-length arrays and nested array types when dimensions belong to the value itself.',
    estimatedMinutes: 7,
    tags: ['go', 'arrays', 'grid'],
    intro:
      'An array type includes its length: `[4]int` and `[5]int` are different types. A two-dimensional array is an array whose elements are arrays, so both dimensions are fixed.',
    syntax: [
      ['`[4]int{2, 4, 6, 8}`', 'Construct an array with four integers.'],
      ['`var grid [2][3]int`', 'Create two rows of three zero-valued integers.'],
      ['`grid[row][col] = value`', 'Index one row and then one column.'],
      ['`len(grid)`', 'Read the first dimension.'],
      ['`len(grid[0])`', 'Read the second dimension when a row exists.'],
    ],
    code: `package main

import "fmt"

func main() {
	values := [4]int{2, 4, 6, 8}
	grid := [2][3]int{
		{1, 2, 3},
		{4, 5, 6},
	}

	grid[1][2] = 9
	rowSum := 0
	for column := 0; column < len(grid[1]); column++ {
		rowSum += grid[1][column]
	}

	fmt.Println(values)
	fmt.Println(len(grid), len(grid[0]), rowSum)
}
`,
    expectedStdout: '[2 4 6 8]\n2 3 18\n',
    challenge:
      'Compute and print the sum of the first column without hard-coding the number of rows.',
    seenIn:
      'fixed boards, small direction tables, matrices with compile-time dimensions, and comparable array keys',
    variations: [
      'Use `[...]int{2, 4, 6, 8}` to let the compiler count array elements.',
      'Use `[][3]int` when the number of rows varies but each row has exactly three entries.',
      'Use `[][]int` when both dimensions must be chosen at runtime.',
    ],
    warning:
      'Assigning or passing an array copies all its elements. Use a pointer or a slice when shared mutation is intended.',
    keyPoints: [
      'Array length is part of the static type.',
      'Nested arrays provide rectangular fixed dimensions and zero-value every cell.',
      'len works on each array dimension without scanning its elements.',
    ],
  },
  {
    id: 'go-tiny-slice-make-append-copy',
    topicId: 'go-arrays-slices',
    title: 'Build and copy slices deliberately',
    summary:
      'Control slice length and capacity with make, grow with append, and copy into independent storage.',
    estimatedMinutes: 8,
    tags: ['go', 'slices', 'append', 'copy'],
    intro:
      'A slice is a small view over an array. `make` chooses its visible length and optional capacity, `append` returns the possibly updated view, and `copy` moves elements between existing slices.',
    syntax: [
      ['`make([]int, 2, 4)`', 'Create length 2 with room for four elements.'],
      ['`values = append(values, 30)`', 'Grow the slice and keep the returned header.'],
      ['`len(values)`', 'Count visible elements.'],
      ['`cap(values)`', 'Count elements available before reallocation is required.'],
      ['`copy(destination, source)`', 'Copy up to the shorter slice length.'],
    ],
    code: `package main

import "fmt"

func main() {
	values := make([]int, 2, 4)
	values[0], values[1] = 10, 20
	values = append(values, 30, 40)

	clone := make([]int, len(values))
	copied := copy(clone, values)
	clone[0] = 99

	fmt.Printf("len=%d cap=%d copied=%d\\n", len(values), cap(values), copied)
	fmt.Println(values)
	fmt.Println(clone)
}
`,
    expectedStdout: 'len=4 cap=4 copied=4\n[10 20 30 40]\n[99 20 30 40]\n',
    challenge:
      'Append a fifth value and print only the new length; do not assume an exact new capacity.',
    seenIn:
      'dynamic result lists, reusable buffers, defensive copies, stack storage, and preallocated algorithm output',
    variations: [
      'Use `append([]int(nil), values...)` as a compact independent copy.',
      'Preallocate `make([]T, 0, expected)` when elements will be appended rather than assigned by index.',
      'Go 1.21+ adds `slices.Clone`, which is not runnable in Linear Pad (Go 1.16 runner); `append([]int(nil), values...)` or `make` plus `copy` does the same job on Go 1.16.',
    ],
    warning:
      'Appending may allocate a new backing array. Always use the slice returned by append, and never depend on an unspecified capacity-growth factor.',
    keyPoints: [
      'Length controls valid indexes; capacity controls how far append can grow before allocation.',
      'append can reuse or replace backing storage and therefore returns a new slice header.',
      'copy writes into existing destination length and is useful for independent snapshots.',
    ],
  },
  {
    id: 'go-tiny-full-slice-capacity',
    topicId: 'go-arrays-slices',
    title: 'Isolate slice capacity with s[:n:n]',
    summary:
      'Use the three-index full-slice expression to cap spare capacity so later appends cannot overwrite a shared backing array.',
    estimatedMinutes: 7,
    tags: ['go', 'slices', 'capacity', 'aliasing'],
    intro:
      'Two-index slicing `base[:n]` keeps all remaining backing-array capacity, so a single `append` into that subslice overwrites `base[n]` in place. Adding the third bound `base[:n:n]` caps `cap` equal to `len`, forcing any later `append` to allocate an independent backing array.',
    syntax: [
      ['`base[:2]`', 'Two-index slice: length 2, inherits full spare capacity.'],
      ['`base[:2:2]`', 'Full-slice expression: length 2 and capacity capped at 2.'],
      ['`s[low:high:max]`', 'Slice `[low, high)` with capacity `max - low` (`low <= high <= max`).'],
      ['`append(base[:n:n], v)`', 'Fork a new branch without mutating `base` or sibling branches.'],
    ],
    code: `package main

import "fmt"

func main() {
	base := []int{10, 20, 30, 40}
	prefix := base[:2:2]
	branchA := append(prefix, 99)
	branchB := append(prefix, 77)

	fmt.Printf("prefix len=%d cap=%d\\n", len(prefix), cap(prefix))
	fmt.Println(base)
	fmt.Println(branchA)
	fmt.Println(branchB)
}
`,
    expectedStdout: 'prefix len=2 cap=2\n[10 20 30 40]\n[10 20 99]\n[10 20 77]\n',
    challenge:
      'Replace `base[:2:2]` with `base[:2]`, predict what `base` and `branchA` print after `branchB` runs, then restore the third index.',
    seenIn:
      'persistent prefix forks, immutable API sub-views, backtracking branch prefixes, and buffer pool slices returned to callers',
    variations: [
      'Write `s[i:j:j]` whenever handing a read-only subslice to code that might call `append`.',
      'Note that `prefix[0] = 5` still mutates `base[0]` before any `append`; use `copy` when in-place element writes must also be isolated.',
      'Combine `s[:0:0]` with `append` when you want a nil-equivalent empty slice carrying the concrete element type.',
    ],
    warning:
      'A full-slice expression `s[low:high:max]` isolates future `append` growth, not direct index writes to `[low:high)`. Also, `max` may never exceed `cap(s)`.',
    keyPoints: [
      'In `s[low:high:max]`, length is `high - low` and capacity is `max - low`.',
      'Setting `max == high` zeroes spare capacity so the very next append allocates fresh storage.',
      'Capping capacity prevents silent sibling-branch corruption when forking from a shared prefix.',
    ],
  },
  {
    id: 'go-tiny-range-index-mutation',
    topicId: 'go-arrays-slices',
    title: 'Range values are copies',
    summary: 'Choose range values for reading and indexes for in-place slice mutation.',
    estimatedMinutes: 7,
    tags: ['go', 'range', 'mutation'],
    intro:
      'A range loop can expose an index, a copied value, or both. Updating the value variable does not update the slice element; index the slice when mutation is the goal.',
    syntax: [
      ['`for _, value := range values`', 'Read each element through a copied loop value.'],
      ['`for index := range values`', 'Visit every valid index.'],
      ['`values[index] *= 10`', 'Mutate the element stored in the backing array.'],
      ['`for index, value := range values`', 'Read both position and copied value.'],
      ['`_`', 'Discard an index or value that is not needed.'],
    ],
    code: `package main

import "fmt"

func main() {
	values := []int{1, 2, 3}
	sum := 0
	for _, value := range values {
		sum += value
		value *= 10
	}
	fmt.Println(values, sum)

	for index := range values {
		values[index] *= 10
	}
	fmt.Println(values)
}
`,
    expectedStdout: '[1 2 3] 6\n[10 20 30]\n',
    challenge:
      'Use index and value together to add each original value plus its index into a new result slice.',
    seenIn:
      'aggregation, in-place normalization, grid traversal, filtering, and algorithms that need both position and value',
    variations: [
      'Range over a string to receive byte indexes and decoded rune values.',
      'Range over only the indexes when values are large structs and copying them is unnecessary.',
      'Use a classic three-part for loop when the step is not one element at a time.',
    ],
    warning:
      'The range value is a copy. Mutating it does not mutate the source element, including when the element is a struct.',
    keyPoints: [
      'Range values are ideal for read-only work such as sums and comparisons.',
      'Index-based assignment changes the slice element in place.',
      'The blank identifier keeps the loop declaration focused on values that matter.',
    ],
  },
  {
    id: 'go-tiny-prefix-accumulation',
    topicId: 'go-arrays-slices',
    title: 'Prefix arrays turn ranges into subtraction',
    summary: 'Build an n+1 prefix slice so every half-open range sum has one consistent formula.',
    estimatedMinutes: 7,
    tags: ['go', 'arrays', 'prefix-sum', 'range-query'],
    intro:
      'A prefix slice stores the total before each position. Giving it one extra leading zero makes the sum of the half-open range `[left, right)` equal to `prefix[right] - prefix[left]`, including ranges that begin at index zero.',
    syntax: [
      [
        '`prefix := make([]int, len(values)+1)`',
        'Reserve one leading zero plus one total per value.',
      ],
      ['`prefix[i+1] = prefix[i] + value`', 'Carry the running total into the next boundary.'],
      ['`prefix[right] - prefix[left]`', 'Answer the half-open range `[left, right)`.'],
      [
        '`prefix[i+1] = prefix[i] + int64(value)`',
        'Accumulate into an `[]int64` prefix when totals can overflow int.',
      ],
    ],
    code: `package main

import "fmt"

func prefixSums(values []int) []int {
	prefix := make([]int, len(values)+1)
	for index, value := range values {
		prefix[index+1] = prefix[index] + value
	}
	return prefix
}

func rangeSum(prefix []int, left, right int) int {
	return prefix[right] - prefix[left]
}

func main() {
	values := []int{3, 1, 4, 1, 5}
	prefix := prefixSums(values)

	fmt.Println(prefix)
	fmt.Println(rangeSum(prefix, 0, 3))
	fmt.Println(rangeSum(prefix, 2, 5))
}
`,
    expectedStdout: '[0 3 4 8 9 14]\n8\n10\n',
    challenge:
      'Build `[]int64` prefixes for two-billion-sized values and query the sum of the full slice.',
    seenIn:
      'range-sum queries, subarray counting, weighted depth totals, cumulative frequencies, and difference-array setup',
    variations: [
      'Store prefix counts instead of sums when queries ask how often a condition occurs.',
      'For a matrix, build a padded 2-D prefix table and combine four corners.',
      'A running scalar is enough when no later query needs an earlier prefix.',
    ],
    warning:
      'Choose one interval convention and keep it. With half-open ranges, `right` may equal `len(values)` but neither boundary may be negative or exceed it.',
    keyPoints: [
      'The leading zero removes a special case for ranges beginning at index zero.',
      'Each prefix is built once in O(n), then each range sum is O(1).',
      'Half-open indexes compose cleanly with Go slice bounds.',
    ],
  },
];
