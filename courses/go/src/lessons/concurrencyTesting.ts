import type { GoTinyLessonSpec, GoTinyTopicMeta } from './goLessonFactory.js';

export const concurrencyTestingMeta: GoTinyTopicMeta = {
  id: 'go-concurrency-testing',
  title: 'Concurrency & Testing',
  summary:
    'Channels and select, mutex-guarded state, context cancellation, and table-driven tests, all on Go 1.16.',
};

export const concurrencyTestingSpecs: GoTinyLessonSpec[] = [
  {
    id: 'go-tiny-channels-select',
    topicId: 'go-concurrency-testing',
    title: 'Channels hand off values; select waits on several',
    summary:
      'Build a pipeline that closes its channels, send without blocking through select and default, and time out with time.After.',
    estimatedMinutes: 10,
    tags: ['go', 'concurrency', 'channels', 'select', 'goroutines'],
    intro:
      'A channel is a typed pipe between goroutines. An unbuffered channel hands each value straight from sender to receiver, so both sides wait for each other; a buffered channel stores up to its capacity first. Closing a channel tells receivers that no more values are coming, and `for range` stops after the last one. `select` waits on several channel operations at once and runs whichever is ready; a `default` case makes it non-blocking.',
    syntax: [
      ['`ch := make(chan int)`', 'Unbuffered: a send waits until a receiver takes the value.'],
      ['`ch := make(chan string, 2)`', 'Buffered: two sends complete before anyone receives.'],
      ['`func produce(values []int) <-chan int`', 'Hand callers a receive-only channel.'],
      ['`defer close(out)`', 'The sending goroutine closes once, after its last send.'],
      ['`for value := range in`', 'Receive until the channel is closed and drained.'],
      ['`value, ok := <-ch`', '`ok` is false once a closed channel is empty.'],
      ['`select { case ch <- v: ... default: ... }`', 'Try a send and take `default` if it would block.'],
      ['`case <-time.After(20 * time.Millisecond):`', 'Stop waiting after a timeout.'],
    ],
    code: `package main

import (
	"fmt"
	"time"
)

func produce(values []int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for _, value := range values {
			out <- value
		}
	}()
	return out
}

func square(in <-chan int) <-chan int {
	out := make(chan int)
	go func() {
		defer close(out)
		for value := range in {
			out <- value * value
		}
	}()
	return out
}

func main() {
	total := 0
	for squared := range square(produce([]int{1, 2, 3, 4})) {
		total += squared
	}
	fmt.Println("sum of squares:", total)

	slots := make(chan string, 2)
	for _, job := range []string{"a", "b", "c"} {
		select {
		case slots <- job:
			fmt.Println("queued", job)
		default:
			fmt.Println("full, dropped", job)
		}
	}
	fmt.Println(len(slots), cap(slots))

	never := make(chan int)
	select {
	case value := <-never:
		fmt.Println("got", value)
	case <-time.After(20 * time.Millisecond):
		fmt.Println("timed out")
	}

	close(slots)
	var drained []string
	for job := range slots {
		drained = append(drained, job)
	}
	value, ok := <-slots
	fmt.Printf("%v %q %v\\n", drained, value, ok)
}
`,
    expectedStdout: 'sum of squares: 30\nqueued a\nqueued b\nfull, dropped c\n2 2\ntimed out\n[a b] "" false\n',
    challenge:
      'Make `slots` unbuffered with `make(chan string)` and predict every line the non-blocking loop and the drain print before you run it.',
    seenIn:
      'producer-consumer pipelines, worker pools, bounded queues, request timeouts, fan-in of results, and shutdown signals',
    variations: [
      'Return `<-chan T` from a producer so callers can only receive; the compiler rejects a send or a close on it.',
      'Use a buffered channel as a bounded queue or a semaphore: its capacity is how many sends complete before anyone receives.',
      'Add `case <-done:` to a long-running loop’s select so another goroutine can ask it to stop.',
      'A nil channel blocks forever, so setting a channel variable to nil switches off its select case.',
    ],
    warning:
      'Only the sender closes a channel, and only once: sending on or closing a closed channel panics. A send that no goroutine will ever receive blocks forever, and when every goroutine is stuck the runtime stops the program with a deadlock error.',
    keyPoints: [
      'An unbuffered send completes only when a receiver takes the value; a buffered send waits only when the buffer is full.',
      'Closing a channel ends `for range` loops, and later receives return the zero value with `ok` false.',
      '`select` runs one ready case, picked at random when several are ready, and `default` makes it non-blocking.',
    ],
  },
  {
    id: 'go-tiny-mutex-shared-state',
    topicId: 'go-concurrency-testing',
    title: 'A mutex guards state that goroutines share',
    summary:
      'Keep a sync.Mutex beside the map it guards, lock inside pointer-receiver methods, and hand out copies.',
    estimatedMinutes: 9,
    tags: ['go', 'concurrency', 'mutex', 'sync', 'race-conditions'],
    intro:
      'Goroutines that update the same counter or map without coordination race: increments get lost, and concurrent map writes crash the program. A `sync.Mutex` admits one goroutine at a time into the code between `Lock` and `Unlock`. Keep the mutex in the struct next to the data it guards, lock it inside methods with pointer receivers, and give callers a copy instead of the guarded map.',
    syntax: [
      ['`type HitCounter struct { mu sync.Mutex; counts map[string]int }`', 'The lock sits beside the data it guards.'],
      ['`func (c *HitCounter) Add(page string)`', 'A pointer receiver: every call shares one mutex.'],
      ['`c.mu.Lock()`', 'Wait until no other goroutine holds the lock.'],
      ['`defer c.mu.Unlock()`', 'Release the lock on every return path.'],
      ['`copied[page] = count`', 'Return a snapshot built under the lock.'],
      ['`wg.Wait()`', 'Read the totals only after every writer is done.'],
    ],
    code: `package main

import (
	"fmt"
	"sort"
	"sync"
)

type HitCounter struct {
	mu     sync.Mutex
	counts map[string]int
}

func NewHitCounter() *HitCounter {
	return &HitCounter{counts: make(map[string]int)}
}

func (c *HitCounter) Add(page string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.counts[page]++
}

func (c *HitCounter) Snapshot() map[string]int {
	c.mu.Lock()
	defer c.mu.Unlock()
	copied := make(map[string]int, len(c.counts))
	for page, count := range c.counts {
		copied[page] = count
	}
	return copied
}

func main() {
	counter := NewHitCounter()
	pages := []string{"home", "docs", "home", "blog"}

	var wg sync.WaitGroup
	for worker := 0; worker < 4; worker++ {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			for round := 0; round < 250; round++ {
				counter.Add(pages[(id+round)%len(pages)])
			}
		}(worker)
	}
	wg.Wait()

	snapshot := counter.Snapshot()
	keys := make([]string, 0, len(snapshot))
	total := 0
	for page, count := range snapshot {
		keys = append(keys, page)
		total += count
	}
	sort.Strings(keys)
	for _, page := range keys {
		fmt.Println(page, snapshot[page])
	}
	fmt.Println("total", total)
}
`,
    expectedStdout: 'blog 250\ndocs 250\nhome 500\ntotal 1000\n',
    challenge:
      'Add a `Reset(page string)` method that deletes one page under the lock, call it for "home" after `wg.Wait()`, and predict the new total.',
    seenIn:
      'request counters, in-memory caches, rate limiters, connection pools, and memo tables shared by worker goroutines',
    variations: [
      'Use `sync.RWMutex` when reads far outnumber writes: `RLock` lets readers share, while `Lock` stays exclusive.',
      'For one integer counter, `atomic.AddInt64(&total, 1)` from `sync/atomic` avoids a lock.',
      'Run your own code with `go run -race` or `go test -race`; the race detector reports unsynchronized access that output alone can hide.',
      'Share memory by communicating: one goroutine that owns the map and receives updates on a channel needs no mutex at all.',
    ],
    warning:
      'Never copy a struct that holds a mutex. A value receiver or a plain assignment copies the lock, so each copy guards nothing shared; use pointer receivers and let `go vet` (copylocks) catch slips. A Go mutex is not reentrant either: locking it twice in the same goroutine deadlocks.',
    keyPoints: [
      'Unsynchronized writes to shared state race, and concurrent map writes are a fatal error.',
      'Lock in pointer-receiver methods and `defer Unlock()` so every path releases the lock.',
      'Give callers a copy of guarded data, and read results only after `wg.Wait()`.',
    ],
  },
  {
    id: 'go-tiny-context-cancellation',
    topicId: 'go-concurrency-testing',
    title: 'context tells goroutines when to stop',
    summary:
      'Pass a context.Context first, select on ctx.Done(), return ctx.Err(), and stop work with WithCancel and WithTimeout.',
    estimatedMinutes: 10,
    tags: ['go', 'concurrency', 'context', 'cancellation', 'timeouts'],
    intro:
      'Every goroutine you start needs a way to stop. A `context.Context` carries that signal: `ctx.Done()` is a channel that closes when the work should end, and `ctx.Err()` then says why, `context.Canceled` or `context.DeadlineExceeded`. Functions take the context as their first parameter and include `case <-ctx.Done():` in every select that could otherwise wait forever. Cancelling a context also cancels every context derived from it.',
    syntax: [
      ['`func worker(ctx context.Context, jobs <-chan int, results chan<- int) error`', 'The context comes first.'],
      ['`ctx, cancel := context.WithCancel(context.Background())`', 'Derive a context you stop by calling `cancel`.'],
      ['`context.WithTimeout(parent, 20*time.Millisecond)`', 'Derive a context that cancels itself after a duration.'],
      ['`case <-ctx.Done(): return ctx.Err()`', 'Stop waiting as soon as the context ends.'],
      ['`errors.Is(err, context.Canceled)`', 'Tell a cancellation from a deadline or a real failure.'],
      ['`defer stop()`', 'Release the context’s timer when the function returns.'],
    ],
    code: `package main

import (
	"context"
	"errors"
	"fmt"
	"time"
)

func worker(ctx context.Context, jobs <-chan int, results chan<- int) error {
	for {
		select {
		case <-ctx.Done():
			return ctx.Err()
		case job, ok := <-jobs:
			if !ok {
				return nil
			}
			select {
			case results <- job * 10:
			case <-ctx.Done():
				return ctx.Err()
			}
		}
	}
}

func slowLookup(ctx context.Context) (string, error) {
	select {
	case <-time.After(time.Second):
		return "found", nil
	case <-ctx.Done():
		return "", ctx.Err()
	}
}

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	jobs := make(chan int)
	results := make(chan int)
	done := make(chan error, 1)
	go func() { done <- worker(ctx, jobs, results) }()

	for job := 1; job <= 2; job++ {
		jobs <- job
		fmt.Println("result", <-results)
	}
	cancel()
	err := <-done
	fmt.Println(err, errors.Is(err, context.Canceled))

	timed, stop := context.WithTimeout(context.Background(), 20*time.Millisecond)
	defer stop()
	_, err = slowLookup(timed)
	fmt.Println(err, errors.Is(err, context.DeadlineExceeded))
}
`,
    expectedStdout: 'result 10\nresult 20\ncontext canceled true\ncontext deadline exceeded true\n',
    challenge:
      'Raise the timeout to 2 seconds and predict the last line; then explain why the worker still returns context canceled.',
    seenIn:
      'HTTP handlers, database queries, RPC clients, worker pools, retries under a deadline, and graceful shutdown',
    variations: [
      'Check `if err := ctx.Err(); err != nil { return err }` before starting expensive work.',
      '`context.WithDeadline` takes an absolute time; `WithTimeout` is shorthand for now plus a duration.',
      'Go 1.20+ adds `context.WithCancelCause` and Go 1.21+ adds `context.AfterFunc`; neither is runnable in Linear Pad (Go 1.16 runner).',
      'Use `context.WithValue` sparingly, for request-scoped metadata such as a request ID, never for optional parameters.',
    ],
    warning:
      'Always call the cancel function, usually with `defer cancel()`, even when the work finishes first: until then the context and its timer stay alive, and `go vet` reports the lost cancel. Do not store a context in a struct for later; pass it to each call that needs it.',
    keyPoints: [
      '`ctx.Done()` closes when the context is cancelled or its deadline passes, and `ctx.Err()` then reports which.',
      'Cancellation flows from a context to every context derived from it, never up to its parent.',
      'A goroutine that waits on channels also selects on `ctx.Done()` so it can always stop.',
    ],
  },
  {
    id: 'go-tiny-table-driven-tests',
    topicId: 'go-concurrency-testing',
    title: 'Table-driven tests with the testing package',
    summary:
      'List cases as rows of a struct slice, run each with t.Run, report failures with t.Errorf, and read go test output.',
    estimatedMinutes: 10,
    tags: ['go', 'testing', 'table-driven-tests', 'subtests'],
    intro:
      'The `testing` package runs every function named `TestXxx(t *testing.T)` in a `_test.go` file. A table-driven test lists its cases as rows of a slice of structs and checks them in one loop; `t.Run` turns each row into a named subtest, so a failure says exactly which case broke and `go test -run` can rerun just that one. Linear Pad runs a `main` program, so this lab hands the test to `testing.Main`, the entry point `go test` generates for you, and prints each subtest name so you can watch the table run.',
    syntax: [
      ['`func TestClamp(t *testing.T)`', '`go test` runs every `TestXxx` in `_test.go` files.'],
      ['`tests := []struct{ name string; value, low, high, want int }{...}`', 'One row per case: a name, the inputs and the wanted result.'],
      ['`t.Run(tc.name, func(t *testing.T) { ... })`', 'Run one row as a named subtest.'],
      ['`t.Errorf("clamp(...) = %d; want %d", got, tc.want)`', 'Record a failure and keep checking.'],
      ['`t.Fatalf(...)`', 'Record a failure and stop this test or subtest now.'],
      ['`go test -run TestClamp/above -v`', 'Rerun matching subtests and print each name.'],
    ],
    code: `package main

import (
	"fmt"
	"testing"
)

func clamp(value, low, high int) int {
	if value < low {
		return low
	}
	if value > high {
		return high
	}
	return value
}

func TestClamp(t *testing.T) {
	tests := []struct {
		name             string
		value, low, high int
		want             int
	}{
		{"below range", -5, 0, 10, 0},
		{"inside range", 7, 0, 10, 7},
		{"above range", 42, 0, 10, 10},
		{"on the edge", 10, 0, 10, 10},
	}
	for _, tc := range tests {
		tc := tc
		t.Run(tc.name, func(t *testing.T) {
			got := clamp(tc.value, tc.low, tc.high)
			if got != tc.want {
				t.Errorf("clamp(%d, %d, %d) = %d; want %d", tc.value, tc.low, tc.high, got, tc.want)
			}
			fmt.Println(t.Name(), "->", got)
		})
	}
}

func main() {
	matchAll := func(pattern, name string) (bool, error) { return true, nil }
	testing.Main(matchAll, []testing.InternalTest{{Name: "TestClamp", F: TestClamp}}, nil, nil)
}
`,
    expectedStdout: 'TestClamp/below_range -> 0\nTestClamp/inside_range -> 7\nTestClamp/above_range -> 10\nTestClamp/on_the_edge -> 10\nPASS\n',
    challenge:
      'Change the want of "above range" to 42 and predict the output: which name follows --- FAIL, and what replaces PASS?',
    seenIn:
      'standard-library tests, parsers and validators, algorithm edge cases, HTTP handler tests, and regression suites',
    variations: [
      'Name every row after the case it covers; `t.Run` turns spaces into underscores, so "above range" runs as `TestClamp/above_range`.',
      'Call `t.Helper()` first in an assertion helper so a failure points at the caller’s line.',
      'Use `t.Fatalf` when the rest of a test cannot run, such as after a setup error; use `t.Errorf` to report every wrong row.',
      'Example functions with an `// Output:` comment are tests too: `go test` compares what they print.',
    ],
    warning:
      'Through Go 1.21, `for _, tc := range tests` reuses one variable, so subtests that call `t.Parallel()` can all see the last row; copy it with `tc := tc` first, which the Go 1.16 runner needs. Compare floating-point results within a tolerance, never with ==.',
    keyPoints: [
      'A table-driven test is a slice of named cases plus one loop that checks each of them.',
      '`t.Run` makes each row a subtest that `go test` reports by name and `-run` can select.',
      '`t.Errorf` records a failure and continues; `t.Fatalf` records it and stops the current test.',
    ],
    extraCode: {
      id: 'go-tiny-table-driven-tests-file',
      caption: 'The same table in `clamp_test.go`, run with `go test -v`',
      code: `package clamp

import "testing"

func TestClampTable(t *testing.T) {
	tests := []struct {
		name             string
		value, low, high int
		want             int
	}{
		{"below range", -5, 0, 10, 0},
		{"inside range", 7, 0, 10, 7},
		{"above range", 42, 0, 10, 10},
	}
	for _, tc := range tests {
		tc := tc // Go 1.21 and earlier share one loop variable
		t.Run(tc.name, func(t *testing.T) {
			t.Parallel()
			if got := clamp(tc.value, tc.low, tc.high); got != tc.want {
				t.Errorf("clamp(%d, %d, %d) = %d; want %d", tc.value, tc.low, tc.high, got, tc.want)
			}
		})
	}
}
`,
    },
  },
];
