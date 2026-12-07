import type { GoTinyLessonSpec, GoTinyTopicMeta } from './goLessonFactory.js';

export const functionsRecursionMeta: GoTinyTopicMeta = {
    id: 'go-functions-recursion',
    title: 'Functions & Recursion',
    summary:
      'Explicit signatures, multiple returns, slice parameters, closures, base cases, and memoization.',
  };

export const functionsRecursionSpecs: GoTinyLessonSpec[] = [
  {
    id: 'go-tiny-signatures-multi-return-slices',
    topicId: 'go-functions-recursion',
    title: 'Function signatures state the whole contract',
    summary:
      'Group parameter types, accept variadic values, pass slices, and return several related results.',
    estimatedMinutes: 8,
    tags: ['go', 'functions', 'multi-return', 'slices', 'variadic'],
    intro:
      'A Go signature makes inputs and outputs explicit. Adjacent parameters can share a type, a slice carries a collection, a final variadic parameter accepts zero or more values, and multiple return values avoid throwaway wrapper objects.',
    syntax: [
      ['`func divide(a, b int) (int, int)`', 'Accept two ints and return two ints.'],
      ['`func minMax(values []int)`', 'Accept one slice as the collection input.'],
      [
        '`func sumAll(values ...int) int`',
        'Accept zero or more ints as a slice inside the function.',
      ],
      ['`sumAll(values...)`', 'Expand an existing slice into variadic arguments.'],
      ['`low, high, ok := minMax(values)`', 'Capture three related return values.'],
      ['`return 0, 0, false`', 'Return every result on each reachable path.'],
    ],
    code: `package main

import "fmt"

func divideWithRemainder(dividend, divisor int) (quotient, remainder int) {
	return dividend / divisor, dividend % divisor
}

func minMax(values []int) (minimum, maximum int, ok bool) {
	if len(values) == 0 {
		return 0, 0, false
	}

	minimum, maximum = values[0], values[0]
	for _, value := range values[1:] {
		if value < minimum {
			minimum = value
		}
		if value > maximum {
			maximum = value
		}
	}
	return minimum, maximum, true
}

func sumAll(values ...int) int {
	total := 0
	for _, value := range values {
		total += value
	}
	return total
}

func main() {
	quotient, remainder := divideWithRemainder(17, 5)
	fmt.Println(quotient, remainder)

	values := []int{9, 2, 7, 4}
	minimum, maximum, ok := minMax(values)
	fmt.Println(minimum, maximum, ok)

	_, _, hasValue := minMax(nil)
	fmt.Println(hasValue)
	fmt.Println(sumAll(1, 2, 3), sumAll(values...))
}
`,
    expectedStdout: '3 2\n2 9 true\nfalse\n6 22\n',
    challenge:
      'Write `minimum(fallback int, values ...int) int` and call it once with direct arguments and once with a slice expansion.',
    seenIn:
      'search results with found flags, quotient-remainder math, min/max helpers, server-choice helpers, parsers, and APIs returning values plus errors',
    variations: [
      'Use unnamed results when explicit local variables make the implementation clearer.',
      'Accept separate parameters when the function needs a fixed number of conceptually different values.',
      'A variadic parameter must be last; callers can pass direct arguments or expand one compatible slice with `...`.',
      'Ignore an unwanted return value with `_` while keeping the remaining assignments explicit.',
    ],
    warning:
      'Dividing by zero panics, and an empty slice has length zero. Guard inputs before indexing or arithmetic.',
    keyPoints: [
      'The parameter list and result list are both part of the static function type.',
      'Multiple returns naturally pair a result with metadata such as a boolean or error.',
      'A variadic parameter is a slice inside the function and accepts a variable number of call arguments.',
    ],
  },
  {
    id: 'go-tiny-closures-captured-state',
    topicId: 'go-functions-recursion',
    title: 'Closures carry behavior and state',
    summary:
      'Define function literals, pass them as values, and deliberately retain captured variables.',
    estimatedMinutes: 8,
    tags: ['go', 'functions', 'closures', 'higher-order-functions'],
    intro:
      'Functions are ordinary values in Go. A function literal can be passed into a helper, returned to its caller, and keep using variables from the environment where it was created.',
    syntax: [
      ['`func(value int) int { ... }`', 'Create an anonymous function with a concrete type.'],
      ['`return func(delta int) int { ... }`', 'Return behavior from another function.'],
      ['`transform(value)`', 'Call a function received through a parameter.'],
      ['`total += delta`', 'Read and mutate a captured variable.'],
    ],
    code: `package main

import "fmt"

func makeCounter(start int) func(int) int {
	total := start
	return func(delta int) int {
		total += delta
		return total
	}
}

func mapValues(values []int, transform func(int) int) []int {
	result := make([]int, len(values))
	for index, value := range values {
		result[index] = transform(value)
	}
	return result
}

func main() {
	counter := makeCounter(10)
	first := counter(3)
	second := counter(-2)
	fmt.Println(first, second)

	factor := 3
	scale := func(value int) int {
		return factor * value
	}
	fmt.Println(mapValues([]int{1, 2, 3}, scale))

	factor = 4
	fmt.Println(scale(2))
}
`,
    expectedStdout: '13 11\n[3 6 9]\n8\n',
    challenge:
      'Write `makeRunningMaximum` so each call returns the largest value seen by that closure.',
    seenIn:
      'custom traversal callbacks, comparator helpers, configurable transforms, counters, and memoized inner solvers',
    variations: [
      'Use a named top-level function when no environment needs to be captured.',
      'Return several independent closures from separate factory calls to give each one private state.',
      'Accept a predicate `func(T) bool` to separate filtering policy from collection traversal.',
    ],
    warning:
      'Closures capture variables, not frozen snapshots. Later mutation is visible, and shared captured state needs synchronization when used concurrently.',
    keyPoints: [
      'A function type lists its parameters and results just like a declaration does.',
      'Each `makeCounter` call creates a distinct captured `total` variable.',
      'Passing behavior into a helper keeps traversal mechanics separate from the operation applied.',
    ],
  },
  {
    id: 'go-tiny-waitgroup-fan-in',
    topicId: 'go-functions-recursion',
    title: 'Coordinate workers with WaitGroup and buffered channels',
    summary:
      'Fan out concurrent work safely by passing loop arguments explicitly, waiting with sync.WaitGroup, and collecting indexed results.',
    estimatedMinutes: 9,
    tags: ['go', 'concurrency', 'goroutines', 'channels'],
    intro:
      'Go launches concurrent work with `go`, coordinates completion with `sync.WaitGroup`, and transfers values across goroutines through channels. Sizing a buffered channel to the job count lets every worker send without blocking, while carrying each job index preserves deterministic output order.',
    syntax: [
      ['`results := make(chan Result, len(inputs))`', 'Create a buffered channel sized for every worker send.'],
      ['`var wg sync.WaitGroup; wg.Add(1)`', 'Register one worker before launching its goroutine.'],
      ['`go func(idx, n int) { defer wg.Done(); ... }(i, v)`', 'Pass loop values as parameters so each goroutine owns a copy.'],
      ['`wg.Wait(); close(results)`', 'Close the channel only after every sender has finished.'],
    ],
    code: `package main

import (
	"fmt"
	"sync"
)

type Result struct {
	Index int
	Value int
}

func squareAll(inputs []int) []int {
	results := make(chan Result, len(inputs))
	var wg sync.WaitGroup

	for index, value := range inputs {
		wg.Add(1)
		go func(idx, n int) {
			defer wg.Done()
			results <- Result{Index: idx, Value: n * n}
		}(index, value)
	}

	wg.Wait()
	close(results)

	ordered := make([]int, len(inputs))
	for item := range results {
		ordered[item.Index] = item.Value
	}
	return ordered
}

func main() {
	fmt.Println(squareAll([]int{2, 5, 3, 7}))
}
`,
    expectedStdout: '[4 25 9 49]\n',
    challenge:
      'Replace per-item goroutines with a fixed pool of two workers reading job indexes from a `jobs` channel, and verify `[4 25 9 49]` stays unchanged.',
    seenIn:
      'parallel batch scoring, bounded worker pools, scatter-gather RPC fan-in, concurrent file hashing, and pipeline stages',
    variations: [
      'When each worker writes to a distinct slot `ordered[idx]`, no mutex is needed once `wg.Wait()` establishes happens-before.',
      'For large inputs, feed job indexes through a `jobs` channel to a small fixed worker count instead of spawning one goroutine per element.',
      'Close a channel from the coordinator after `wg.Wait()` — never from one of several competing senders.',
    ],
    warning:
      'In Go 1.21 and earlier, `for index, value := range inputs` reuses one variable pair across iterations; capturing them directly inside `go func()` races. Always pass `(index, value)` as goroutine parameters, and always call `wg.Add(1)` before `go`.',
    keyPoints: [
      'Call `wg.Add(1)` in the parent goroutine before `go` so `wg.Wait()` cannot race ahead of worker startup.',
      'Pass loop variables into the goroutine literal parameters to avoid loop-variable capture bugs.',
      'A buffered channel sized to the job count prevents sender goroutine leaks while `Result.Index` restores order.',
    ],
  },
  {
    id: 'go-tiny-recursion-memo-base-cases',
    topicId: 'go-functions-recursion',
    title: 'Recursive functions need exits and memory',
    summary: 'Establish base cases first and memoize solved states so overlapping calls run once.',
    estimatedMinutes: 9,
    tags: ['go', 'functions', 'recursion', 'memoization'],
    intro:
      'Recursion is reliable when each call moves toward a base case. When subproblems overlap, a memo map turns an exponential call tree into one computation per distinct state.',
    syntax: [
      [
        '`var solve func(int) int`',
        'Declare a function variable before a recursive literal uses itself.',
      ],
      ['`if remaining < 0 { return 0 }`', 'Stop an invalid branch immediately.'],
      ['`if cached, ok := memo[key]; ok { return cached }`', 'Reuse a completed state.'],
      ['`memo[key] = solve(a) + solve(b)`', 'Store the result before returning it.'],
    ],
    code: `package main

import "fmt"

func climbWays(steps int) int {
	memo := map[int]int{0: 1, 1: 1}

	var solve func(int) int
	solve = func(remaining int) int {
		if remaining < 0 {
			return 0
		}
		if cached, found := memo[remaining]; found {
			return cached
		}

		memo[remaining] = solve(remaining-1) + solve(remaining-2)
		return memo[remaining]
	}

	return solve(steps)
}

func main() {
	fmt.Println(climbWays(0))
	fmt.Println(climbWays(1))
	fmt.Println(climbWays(5))
	fmt.Println(climbWays(8))
}
`,
    expectedStdout: '1\n1\n8\n34\n',
    challenge:
      'Allow jumps of one, two, or three steps and determine the new answer for eight steps.',
    seenIn:
      'tree traversal, depth-first search, dynamic programming, divide and conquer, parsing, and backtracking',
    variations: [
      'Use a slice memo when states are dense nonnegative integers and a map when keys are sparse or structured.',
      'Move the recursive helper to package scope when it needs no captured state.',
      'Convert deep linear recursion to an iterative loop when call-stack depth can approach the input size.',
    ],
    warning:
      'Memoize only fully computed states. Cyclic graphs also need an in-progress marker, and very deep recursion can still exhaust the call stack.',
    keyPoints: [
      'Base cases define both termination and the mathematical meaning of the recurrence.',
      'A recursive function literal needs declaration before assignment so its body can refer to itself.',
      'Memoization changes repeated subproblems into one lookup and one computation per state.',
    ],
  },
];
