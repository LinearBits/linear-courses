import type { GoTinyLessonSpec, GoTinyTopicMeta } from './goLessonFactory.js';

export const sortingSearchingMeta: GoTinyTopicMeta = {
    id: 'go-sorting-searching',
    title: 'Sorting & Searching',
    summary: 'Standard sorting helpers, custom comparators, and monotonic binary search.',
  };

export const sortingSearchingSpecs: GoTinyLessonSpec[] = [
  {
    id: 'go-tiny-sort-apis',
    topicId: 'go-sorting-searching',
    title: 'Built-in and custom sorting',
    summary: 'Use `sort.Ints`, `sort.Strings`, or `sort.Slice` with explicit tie-breakers.',
    estimatedMinutes: 7,
    tags: ['go', 'sort', 'comparator'],
    intro:
      'Algorithm solutions usually sort in place. Primitive slices have direct helpers; structs, intervals, and pairs use a comparator that must define a consistent strict order.',
    syntax: [
      ['`sort.Ints(nums)`', 'Sort an `[]int` ascending in place.'],
      ['`sort.Strings(words)`', 'Sort strings lexicographically.'],
      ['`sort.Slice(values, func(i, j int) bool { ... })`', 'Define the order for any slice.'],
      ['`if a.x == b.x { return a.y < b.y }`', 'Make ties deterministic.'],
    ],
    code: `package main

import (
	"fmt"
	"sort"
)

type Pair struct {
	First  int
	Second int
}

func main() {
	nums := []int{4, 1, 3}
	sort.Ints(nums)

	pairs := []Pair{{2, 3}, {1, 4}, {2, 1}}
	sort.Slice(pairs, func(i, j int) bool {
		if pairs[i].First == pairs[j].First {
			return pairs[i].Second < pairs[j].Second
		}
		return pairs[i].First < pairs[j].First
	})

	fmt.Println(nums)
	fmt.Println(pairs)
}
`,
    expectedStdout: '[1 3 4]\n[{1 4} {2 1} {2 3}]\n',
    challenge: 'Sort the pairs by First ascending and Second descending.',
    seenIn:
      'interval merging, greedy scheduling, sweep lines, anagram grouping, and pre-sorted two-pointer solutions',
    variations: [
      'Sort indices instead of values when original positions must remain available.',
      'Use `sort.SliceStable` when equal elements must preserve their input order.',
      'Copy a slice before sorting when mutating the caller input would violate the function contract.',
    ],
    warning:
      'A comparator that says both `less(a,b)` and `less(b,a)` can be true is invalid. Resolve every tie consistently.',
    keyPoints: [
      'Go sorting helpers mutate the supplied slice.',
      'Custom comparators close over the slice and compare elements at indices i and j.',
      'Tie-breakers are part of the algorithm, not cosmetic formatting.',
    ],
  },
  {
    id: 'go-tiny-binary-search-bounds',
    topicId: 'go-sorting-searching',
    title: 'Lower bounds by hand and via sort.Search',
    summary: 'Find the first index where a monotonic predicate becomes true.',
    estimatedMinutes: 8,
    tags: ['go', 'binary-search', 'sort-search'],
    intro:
      'The reusable Go binary-search contract is a half-open interval `[left, right)`. Both a handwritten loop and `sort.Search` return the first true position, including `len(nums)` when no value qualifies.',
    syntax: [
      ['`left, right := 0, len(nums)`', 'Search a half-open range.'],
      ['`mid := left + (right-left)/2`', 'Compute a safe midpoint.'],
      ['`sort.Search(n, predicate)`', 'Ask the standard library for the first true index.'],
      ['`index == len(nums)`', 'No element satisfied the predicate.'],
    ],
    code: `package main

import (
	"fmt"
	"sort"
)

func lowerBound(nums []int, target int) int {
	left, right := 0, len(nums)
	for left < right {
		mid := left + (right-left)/2
		if nums[mid] >= target {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}

func main() {
	nums := []int{1, 3, 3, 7}
	firstThree := lowerBound(nums, 3)
	firstAtLeastFour := sort.Search(len(nums), func(i int) bool {
		return nums[i] >= 4
	})
	fmt.Println(firstThree, firstAtLeastFour)
}
`,
    expectedStdout: '1 3\n',
    challenge: 'Change the predicate to find the first value strictly greater than 3.',
    seenIn:
      'first and last occurrence, LIS tails, answer-space search, capacity planning, and sorted insertion',
    variations: [
      'An upper bound uses `nums[mid] > target` instead of `>=`.',
      'Answer-space search calls a feasibility helper instead of indexing a slice.',
      'Descending data needs a predicate whose false-to-true transition still remains monotonic.',
    ],
    warning:
      '`sort.Search` assumes the predicate is false and then true. If it flips more than once, the result has no useful meaning.',
    keyPoints: [
      'Half-open bounds avoid the most common off-by-one errors.',
      'The return value can equal len(nums), so validate before indexing.',
      'Binary search is about a monotonic predicate, not merely a sorted array.',
    ],
  },
];
