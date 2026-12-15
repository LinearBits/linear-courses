import type { PracticeReference } from '@linearbits/sdk/course-practice';

export const concurrencyTestingPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-go-bounded-mailbox": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()

	var capacity, n int
	fmt.Fscan(in, &capacity, &n)
	mailbox := make(chan int, capacity)
	dropped := 0
	for i := 0; i < n; i++ {
		var op string
		fmt.Fscan(in, &op)
		if op == "send" {
			var letter int
			fmt.Fscan(in, &letter)
			select {
			case mailbox <- letter:
			default:
				dropped++
			}
			continue
		}
		select {
		case letter := <-mailbox:
			fmt.Fprintln(out, letter)
		default:
			fmt.Fprintln(out, "empty")
		}
	}
	fmt.Fprintln(out, "dropped", dropped)
}
`,
    cases: [
      { stdin: "0 4\nsend 1\nrecv\nsend 2\nrecv\n", stdout: "empty\nempty\ndropped 2\n" },
      { stdin: "3 2\nrecv\nrecv\n", stdout: "empty\nempty\ndropped 0\n" },
      { stdin: "1 7\nsend -4\nsend 6\nrecv\nsend 6\nrecv\nrecv\nsend 2\n", stdout: "-4\n6\nempty\ndropped 1\n" },
      { stdin: "5 6\nsend 1\nsend 2\nsend 3\nrecv\nrecv\nrecv\n", stdout: "1\n2\n3\ndropped 0\n" },
    ],
  },
  "ext-go-word-tally-workers": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
	"sort"
	"sync"
)

type tally struct {
	mu     sync.Mutex
	counts map[string]int
}

func (t *tally) add(word string) {
	t.mu.Lock()
	t.counts[word]++
	t.mu.Unlock()
}

func main() {
	in := bufio.NewReader(os.Stdin)
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()

	var n, workers, k int
	fmt.Fscan(in, &n, &workers, &k)
	words := make([]string, n)
	for i := range words {
		fmt.Fscan(in, &words[i])
	}

	jobs := make(chan string)
	shared := &tally{counts: make(map[string]int)}
	var wg sync.WaitGroup
	for w := 0; w < workers; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for word := range jobs {
				shared.add(word)
			}
		}()
	}
	for _, word := range words {
		jobs <- word
	}
	close(jobs)
	wg.Wait()

	distinct := make([]string, 0, len(shared.counts))
	for word := range shared.counts {
		distinct = append(distinct, word)
	}
	sort.Slice(distinct, func(i, j int) bool {
		a, b := distinct[i], distinct[j]
		if shared.counts[a] != shared.counts[b] {
			return shared.counts[a] > shared.counts[b]
		}
		return a < b
	})
	if k > len(distinct) {
		k = len(distinct)
	}
	for _, word := range distinct[:k] {
		fmt.Fprintln(out, word, shared.counts[word])
	}
}
`,
    cases: [
      { stdin: "3 2 5\nab ab cd\n", stdout: "ab 2\ncd 1\n" },
      { stdin: "6 1 3\nzeta alpha mid alpha zeta mid\n", stdout: "alpha 2\nmid 2\nzeta 2\n" },
      { stdin: "4 8 1\nsolo solo solo solo\n", stdout: "solo 4\n" },
      { stdin: "5 2 2\nb a c a b\n", stdout: "a 2\nb 2\n" },
    ],
  },
  "ext-go-cancel-cascade": {
    code: `package main

import (
	"bufio"
	"context"
	"fmt"
	"os"
	"strconv"
	"strings"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var n, m int
	fmt.Fscan(in, &n, &m)

	contexts := make([]context.Context, n)
	cancels := make([]context.CancelFunc, n)
	contexts[0], cancels[0] = context.WithCancel(context.Background())
	for i := 1; i < n; i++ {
		var parent int
		fmt.Fscan(in, &parent)
		contexts[i], cancels[i] = context.WithCancel(contexts[parent])
	}
	for j := 0; j < m; j++ {
		var target int
		fmt.Fscan(in, &target)
		cancels[target]()
	}

	cancelled := 0
	var active []string
	for i, ctx := range contexts {
		if ctx.Err() != nil {
			cancelled++
		} else {
			active = append(active, strconv.Itoa(i))
		}
	}
	fmt.Println(cancelled)
	if len(active) == 0 {
		fmt.Println("none")
	} else {
		fmt.Println(strings.Join(active, " "))
	}
	for _, cancel := range cancels {
		cancel()
	}
}
`,
    cases: [
      { stdin: "1 0\n\n\n", stdout: "0\n0\n" },
      { stdin: "4 1\n0 1 2\n0\n", stdout: "4\nnone\n" },
      { stdin: "5 3\n0 0 1 1\n3 3 2\n", stdout: "2\n0 1 4\n" },
      { stdin: "6 1\n0 1 2 3 4\n2\n", stdout: "4\n0 1\n" },
    ],
  },
  "ext-go-subtest-names": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
)

func main() {
	scanner := bufio.NewScanner(os.Stdin)
	out := bufio.NewWriter(os.Stdout)
	defer out.Flush()

	var parent string
	var n int
	if scanner.Scan() {
		fmt.Sscan(scanner.Text(), &parent, &n)
	}

	used := make(map[string]int)
	for i := 0; i < n && scanner.Scan(); i++ {
		full := parent + "/" + strings.ReplaceAll(scanner.Text(), " ", "_")
		if seen := used[full]; seen > 0 {
			used[full] = seen + 1
			full = fmt.Sprintf("%s#%02d", full, seen)
		} else {
			used[full] = 1
		}
		fmt.Fprintln(out, full)
	}
}
`,
    cases: [
      { stdin: "TestParse 3\nempty input\nempty input\nempty input\n", stdout: "TestParse/empty_input\nTestParse/empty_input#01\nTestParse/empty_input#02\n" },
      { stdin: "TestSort 4\na b\na_b\nab\na  b\n", stdout: "TestSort/a_b\nTestSort/a_b#01\nTestSort/ab\nTestSort/a__b\n" },
      { stdin: "TestX 12\nx\nx\nx\nx\nx\nx\nx\nx\nx\nx\nx\nx\n", stdout: "TestX/x\nTestX/x#01\nTestX/x#02\nTestX/x#03\nTestX/x#04\nTestX/x#05\nTestX/x#06\nTestX/x#07\nTestX/x#08\nTestX/x#09\nTestX/x#10\nTestX/x#11\n" },
      { stdin: "TestMix 3\nCase 1\ncase 1\nCase 1\n", stdout: "TestMix/Case_1\nTestMix/case_1\nTestMix/Case_1#01\n" },
    ],
  },
};
