import type { CourseRefactorClinic } from '@linearbits/plugin-sdk/course-toolkit';

export const refactorClinics: readonly CourseRefactorClinic[] = [
    {
      id: 'go-bug-hunt-clinic',
      title: 'Go Runtime & Concurrency Refactor Clinic',
      summary:
        'Diagnose 8 real-world Go bugs — slice aliasing, range copies, nil inner maps, Go 1.16 loop-closure races, WaitGroup races, UTF-8 byte splits, defer-in-loop leaks, and pointer-receiver traps.',
      drills: [
        {
          id: 'drill-slice-append-alias',
          title: 'Sibling Branch Clobbered by Subslice Append',
          category: 'Slices & Capacity',
          buggyCode: `package main

import "fmt"

func main() {
	base := []int{1, 2, 3, 4}
	prefix := base[:2]
	left := append(prefix, 90)
	right := append(prefix, 91)
	fmt.Println(left, right, base)
}
`,
          symptom: 'left prints [1 2 91] instead of [1 2 90], and base becomes [1 2 91 4].',
          prompt: 'Which minimal change isolates both appended branches while keeping prefix O(1)?',
          choices: [
            {
              label: 'Cap capacity with the full-slice expression prefix := base[:2:2]',
              correct: true,
              fixedCode: `package main

import "fmt"

func main() {
	base := []int{1, 2, 3, 4}
	prefix := base[:2:2]
	left := append(prefix, 90)
	right := append(prefix, 91)
	fmt.Println(left, right, base)
}
`,
              feedback:
                'Spot on! base[:2:2] sets cap(prefix) == 2, forcing both append calls to allocate fresh backing arrays.',
            },
            {
              label: 'Declare var prefix []int = base[0:2]',
              feedback: 'base[0:2] is identical to base[:2] and still inherits cap == 4.',
            },
            {
              label: 'Pass &prefix to append',
              feedback: 'append takes a slice header value, not a pointer to a slice.',
            },
          ],
        },
        {
          id: 'drill-range-struct-copy',
          title: 'Lost In-Place Struct Update Inside Range Loop',
          category: 'Slices & Range',
          buggyCode: `package main

import "fmt"

type Account struct {
	Balance int
}

func addBonus(accounts []Account, bonus int) {
	for _, acc := range accounts {
		acc.Balance += bonus
	}
}

func main() {
	list := []Account{{Balance: 100}, {Balance: 200}}
	addBonus(list, 25)
	fmt.Println(list[0].Balance, list[1].Balance)
}
`,
          symptom: 'Prints 100 200 — the 25 bonus completely disappears.',
          prompt: 'Why did Balance stay unchanged, and how should addBonus update the slice?',
          choices: [
            {
              label: 'Range copies each Account into acc; index accounts[i].Balance += bonus instead',
              correct: true,
              fixedCode: `package main

import "fmt"

type Account struct {
	Balance int
}

func addBonus(accounts []Account, bonus int) {
	for i := range accounts {
		accounts[i].Balance += bonus
	}
}

func main() {
	list := []Account{{Balance: 100}, {Balance: 200}}
	addBonus(list, 25)
	fmt.Println(list[0].Balance, list[1].Balance)
}
`,
              feedback:
                'Correct! Indexing accounts[i] mutates the struct stored in the backing array directly.',
            },
            {
              label: 'Slices are passed by deep copy, so addBonus must return []Account',
              feedback:
                'Slice headers point to the caller’s backing array; in-place element writes are visible without returning the slice.',
            },
            {
              label: 'Balance must be int64 for += to work inside a loop',
              feedback: 'Integer width is unrelated; the bug is mutating the range value copy.',
            },
          ],
        },
        {
          id: 'drill-nested-nil-map',
          title: 'Runtime Panic on First Nested Map Insert',
          category: 'Maps & Sets',
          buggyCode: `package main

import "fmt"

func record(graph map[string]map[string]int, from, to string) {
	graph[from][to]++
}

func main() {
	edges := make(map[string]map[string]int)
	record(edges, "api", "db")
	fmt.Println(edges["api"]["db"])
}
`,
          symptom: 'Panics immediately: assignment to entry in nil map.',
          prompt: 'How do you make record safe for the first edge out of each source node?',
          choices: [
            {
              label: 'Check if graph[from] == nil and initialize graph[from] = make(map[string]int) first',
              correct: true,
              fixedCode: `package main

import "fmt"

func record(graph map[string]map[string]int, from, to string) {
	if graph[from] == nil {
		graph[from] = make(map[string]int)
	}
	graph[from][to]++
}

func main() {
	edges := make(map[string]map[string]int)
	record(edges, "api", "db")
	fmt.Println(edges["api"]["db"])
}
`,
              feedback:
                'Exactly! Outer make initializes only the outer map; each inner map starts nil until allocated.',
            },
            {
              label: 'Use make(map[string]map[string]int, 16) in main',
              feedback: 'Size hints reserve outer bucket space only; inner map values are still nil.',
            },
            {
              label: 'Initialize graph[from][to] = 0 before ++',
              feedback: 'Assigning 0 to graph[from][to] still writes into a nil inner map and panics.',
            },
          ],
        },
        {
          id: 'drill-goroutine-loop-capture',
          title: 'Duplicate Values Printed by Worker Closure in Go 1.16',
          category: 'Concurrency',
          buggyCode: `package main

import (
	"fmt"
	"sort"
	"sync"
)

func collect(nums []int) []int {
	ch := make(chan int, len(nums))
	var wg sync.WaitGroup
	for _, v := range nums {
		wg.Add(1)
		go func() {
			defer wg.Done()
			ch <- v * 10
		}()
	}
	wg.Wait()
	close(ch)
	out := make([]int, 0, len(nums))
	for x := range ch {
		out = append(out, x)
	}
	sort.Ints(out)
	return out
}

func main() {
	fmt.Println(collect([]int{1, 2, 3}))
}
`,
          symptom: 'Under Go 1.16–1.21, often prints [30 30 30] and fails go vet / -race.',
          prompt: 'What fixes the data race across all Go versions?',
          choices: [
            {
              label: 'Pass v into go func(n int) { ... }(v) so each goroutine captures its own parameter',
              correct: true,
              fixedCode: `package main

import (
	"fmt"
	"sort"
	"sync"
)

func collect(nums []int) []int {
	ch := make(chan int, len(nums))
	var wg sync.WaitGroup
	for _, v := range nums {
		wg.Add(1)
		go func(n int) {
			defer wg.Done()
			ch <- n * 10
		}(v)
	}
	wg.Wait()
	close(ch)
	out := make([]int, 0, len(nums))
	for x := range ch {
		out = append(out, x)
	}
	sort.Ints(out)
	return out
}

func main() {
	fmt.Println(collect([]int{1, 2, 3}))
}
`,
              feedback:
                'Correct! Passing v as an argument evaluates a fresh copy at launch time in every Go release.',
            },
            {
              label: 'Make ch unbuffered with make(chan int)',
              feedback: 'An unbuffered channel deadlocks here because main waits at wg.Wait() before reading!',
            },
            {
              label: 'Move wg.Wait() after close(ch)',
              feedback: 'Closing ch before workers finish panics with send on closed channel.',
            },
          ],
        },
        {
          id: 'drill-waitgroup-late-add',
          title: 'Flaky Early Return from Misplaced wg.Add(1)',
          category: 'Concurrency',
          buggyCode: `package main

import (
	"fmt"
	"sync"
)

func runJobs(n int) int {
	ch := make(chan int, n)
	var wg sync.WaitGroup
	for i := 0; i < n; i++ {
		go func(id int) {
			wg.Add(1)
			defer wg.Done()
			ch <- id
		}(i)
	}
	wg.Wait()
	close(ch)
	count := 0
	for range ch {
		count++
	}
	return count
}

func main() {
	fmt.Println(runJobs(4))
}
`,
          symptom: 'Sometimes returns fewer than 4 items or panics with send on closed channel.',
          prompt: 'Why is wg.Wait() returning before all 4 goroutines run?',
          choices: [
            {
              label: 'wg.Add(1) is inside the goroutine; move wg.Add(1) before the go statement',
              correct: true,
              fixedCode: `package main

import (
	"fmt"
	"sync"
)

func runJobs(n int) int {
	ch := make(chan int, n)
	var wg sync.WaitGroup
	for i := 0; i < n; i++ {
		wg.Add(1)
		go func(id int) {
			defer wg.Done()
			ch <- id
		}(i)
	}
	wg.Wait()
	close(ch)
	count := 0
	for range ch {
		count++
	}
	return count
}

func main() {
	fmt.Println(runJobs(4))
}
`,
              feedback:
                'Right! wg.Add(1) must execute in the parent goroutine before go so Wait sees the full worker count.',
            },
            {
              label: 'Pass &wg as a pointer to a global variable',
              feedback: 'The closure already references the single local wg; the bug is the timing of Add(1).',
            },
            {
              label: 'Call wg.Done() before sending to ch',
              feedback: 'Signaling Done before sending allows close(ch) to race with ch <- id!',
            },
          ],
        },
        {
          id: 'drill-utf8-truncate',
          title: 'Corrupted UTF-8 Replacement Character When Truncating',
          category: 'Strings & Unicode',
          buggyCode: `package main

import "fmt"

func firstTwoChars(s string) string {
	if len(s) <= 2 {
		return s
	}
	return s[:2]
}

func main() {
	fmt.Println(firstTwoChars("élan"))
}
`,
          symptom: 'Prints "é" (1 character, 2 bytes) instead of "él" — and splits 3- or 4-byte runes mid-character!',
          prompt: 'How do you safely take the first k Unicode code points without splitting UTF-8?',
          choices: [
            {
              label: 'Walk rune boundaries via for idx := range s (or []rune(s)) and slice at a valid UTF-8 byte boundary',
              correct: true,
              fixedCode: `package main

import "fmt"

func firstTwoChars(s string) string {
	seen := 0
	for byteIdx := range s {
		if seen == 2 {
			return s[:byteIdx]
		}
		seen++
	}
	return s
}

func main() {
	fmt.Println(firstTwoChars("élan"))
}
`,
              feedback:
                'Awesome! Ranging over s yields exact rune-start byte offsets with zero []rune heap allocation.',
            },
            {
              label: 'Use strings.TrimSpace(s)[:2]',
              feedback: 'TrimSpace still leaves s[:2] slicing raw UTF-8 bytes.',
            },
            {
              label: 'Check utf8.RuneCountInString(s) <= 2 and still return s[:2]',
              feedback: 's[:2] still slices 2 bytes rather than 2 runes.',
            },
          ],
        },
        {
          id: 'drill-defer-in-loop',
          title: 'Resource Exhaustion from defer Inside a Long Loop',
          category: 'I/O & Defer',
          buggyCode: `package main

import (
	"fmt"
	"io"
	"strings"
)

func readAllChunks(inputs []string) (int64, error) {
	var total int64
	for _, raw := range inputs {
		rc := io.NopCloser(strings.NewReader(raw))
		defer rc.Close()
		n, err := io.Copy(io.Discard, rc)
		if err != nil {
			return 0, err
		}
		total += n
	}
	return total, nil
}

func main() {
	n, _ := readAllChunks([]string{"go", "tiny"})
	fmt.Println(n)
}
`,
          symptom: 'With real files or HTTP bodies, each resource stays open until readAllChunks returns.',
          prompt: 'How do you keep defer’s safety while closing each resource at the end of its own iteration?',
          choices: [
            {
              label: 'Extract one-item processing into a helper function where defer rc.Close() runs per item',
              correct: true,
              fixedCode: `package main

import (
	"fmt"
	"io"
	"strings"
)

func readOneChunk(raw string) (int64, error) {
	rc := io.NopCloser(strings.NewReader(raw))
	defer rc.Close()
	return io.Copy(io.Discard, rc)
}

func readAllChunks(inputs []string) (int64, error) {
	var total int64
	for _, raw := range inputs {
		n, err := readOneChunk(raw)
		if err != nil {
			return 0, err
		}
		total += n
	}
	return total, nil
}

func main() {
	n, _ := readAllChunks([]string{"go", "tiny"})
	fmt.Println(n)
}
`,
              feedback:
                'Exactly right! Moving per-item work into a small helper gives defer function-return scope for each item.',
            },
            {
              label: 'Put defer inside an inner { ... } block brace',
              feedback: 'In Go, defer is always scoped to the surrounding function, never a lexical { } block.',
            },
            {
              label: 'Launch go rc.Close() at the top of the loop',
              feedback: 'Closing concurrently while reading races with rc.Read(buf)!',
            },
          ],
        },
        {
          id: 'drill-pointer-receiver-mutation',
          title: 'Counter Method Increments Vanish Across Calls',
          category: 'Types & Receivers',
          buggyCode: `package main

import "fmt"

type Limiter struct {
	used int
}

func (l Limiter) Take(n int) {
	l.used += n
}

func main() {
	var lim Limiter
	lim.Take(3)
	fmt.Println(lim.used)
}
`,
          symptom: 'Prints 0 instead of 3.',
          prompt: 'What single-character fix makes Take persist its update on lim?',
          choices: [
            {
              label: 'Change the receiver to a pointer receiver: func (l *Limiter) Take(n int)',
              correct: true,
              fixedCode: `package main

import "fmt"

type Limiter struct {
	used int
}

func (l *Limiter) Take(n int) {
	l.used += n
}

func main() {
	var lim Limiter
	lim.Take(3)
	fmt.Println(lim.used)
}
`,
              feedback:
                'Spot on! Addressable lim automatically takes (&lim).Take(3) and mutates lim.used in place.',
            },
            {
              label: 'Export Used with a capital U',
              feedback: 'Field capitalization controls package export visibility, not value-vs-pointer receiver semantics.',
            },
            {
              label: 'Initialize lim := Limiter{used: 0}',
              feedback: 'var lim Limiter already starts at zero; the value receiver still mutates a copy.',
            },
          ],
        },
      ],
    },
  ];
