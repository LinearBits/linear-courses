import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';

export const foundationBPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-go-battery-ledger": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	var charge int64
	fmt.Fscan(in, &n, &charge)
	accepted := 0
	for ; accepted < n; accepted++ {
		var change int64
		fmt.Fscan(in, &change)
		if charge+change < 0 {
			break
		}
		charge += change
	}
	fmt.Println(accepted)
}
`,
    cases: [
      { stdin: "3 0\n0 2 -2\n", stdout: "3\n" },
      { stdin: "2 0\n-1 20\n", stdout: "0\n" },
    ],
  },
  "ext-go-quiet-hours": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	var limit int64
	fmt.Fscan(in, &n, &limit)
	noise := make([]int64, n)
	for i := range noise {
		fmt.Fscan(in, &noise[i])
	}
	left, best := 0, 0
	var total int64
	for right, level := range noise {
		total += level
		for total > limit {
			total -= noise[left]
			left++
		}
		if width := right - left + 1; width > best {
			best = width
		}
	}
	fmt.Println(best)
}
`,
    cases: [
      { stdin: "3 0\n0 0 0\n", stdout: "3\n" },
      { stdin: "2 5\n6 9\n", stdout: "0\n" },
      { stdin: "4 100\n1 2 3 4\n", stdout: "4\n" },
      { stdin: "1 4\n5\n", stdout: "0\n" },
    ],
  },
  "ext-go-packet-halves": {
    code: `package main

import "fmt"

func cuts(size, limit int) int {
	if size <= limit {
		return 0
	}
	return 1 + cuts(size/2, limit)
}

func main() {
	var size, limit int
	fmt.Scan(&size, &limit)
	fmt.Println(cuts(size, limit))
}
`,
    cases: [
      { stdin: "2 2\n", stdout: "0\n" },
      { stdin: "31 1\n", stdout: "4\n" },
    ],
  },
  "ext-go-amplifier-chain": {
    code: `package main

import "fmt"

func power(base, exp, mod int64) int64 {
	if exp == 0 {
		return 1 % mod
	}
	half := power(base, exp/2, mod)
	result := half * half % mod
	if exp%2 == 1 {
		result = result * base % mod
	}
	return result
}

func main() {
	var base, exp, mod int64
	fmt.Scan(&base, &exp, &mod)
	fmt.Println(power(base%mod, exp, mod))
}
`,
    cases: [
      { stdin: "5 0 1\n", stdout: "0\n" },
      { stdin: "0 0 7\n", stdout: "1\n" },
      { stdin: "2 10 1024\n", stdout: "0\n" },
      { stdin: "123456789 1000000000000000000 1000000007\n", stdout: "228100152\n" },
      { stdin: "1000000000000000000 3 7\n", stdout: "1\n" },
    ],
  },
  "ext-go-cancel-first-stop": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

type stop struct {
	code int
	next *stop
}

func main() {
	in, out := bufio.NewReader(os.Stdin), bufio.NewWriter(os.Stdout)
	defer out.Flush()
	var n, canceled int
	fmt.Fscan(in, &n, &canceled)
	dummy := &stop{}
	tail := dummy
	for i := 0; i < n; i++ {
		var code int
		fmt.Fscan(in, &code)
		tail.next = &stop{code: code}
		tail = tail.next
	}
	for prev := dummy; prev.next != nil; prev = prev.next {
		if prev.next.code == canceled {
			prev.next = prev.next.next
			break
		}
	}
	if dummy.next == nil {
		fmt.Fprintln(out, "empty")
		return
	}
	for node := dummy.next; node != nil; node = node.next {
		if node != dummy.next {
			fmt.Fprint(out, " ")
		}
		fmt.Fprint(out, node.code)
	}
	fmt.Fprintln(out)
}
`,
    cases: [
      { stdin: "1 8\n8\n", stdout: "empty\n" },
      { stdin: "3 8\n3 5 4\n", stdout: "3 5 4\n" },
      { stdin: "4 8\n8 8 1 2\n", stdout: "8 1 2\n" },
    ],
  },
  "ext-go-prefix-directory": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

type trieNode struct {
	children map[rune]*trieNode
	count    int
}

func newTrieNode() *trieNode {
	return &trieNode{children: make(map[rune]*trieNode)}
}

func insert(root *trieNode, word string) {
	node := root
	for _, letter := range word {
		child, ok := node.children[letter]
		if !ok {
			child = newTrieNode()
			node.children[letter] = child
		}
		child.count++
		node = child
	}
}

func countPrefix(root *trieNode, prefix string) int {
	node := root
	for _, letter := range prefix {
		child, ok := node.children[letter]
		if !ok {
			return 0
		}
		node = child
	}
	return node.count
}

func main() {
	in, out := bufio.NewReader(os.Stdin), bufio.NewWriter(os.Stdout)
	defer out.Flush()
	var n, q int
	fmt.Fscan(in, &n, &q)
	root := newTrieNode()
	for i := 0; i < n; i++ {
		var word string
		fmt.Fscan(in, &word)
		insert(root, word)
	}
	for i := 0; i < q; i++ {
		var prefix string
		fmt.Fscan(in, &prefix)
		fmt.Fprintln(out, countPrefix(root, prefix))
	}
}
`,
    cases: [
      { stdin: "2 2\ngo go\ngo gone\n", stdout: "2\n0\n" },
      { stdin: "1 1\nab\nabc\n", stdout: "0\n" },
      { stdin: "3 2\nA a ab\na A\n", stdout: "2\n1\n" },
      { stdin: "2 1\nçà ça\nç\n", stdout: "2\n" },
    ],
  },
  "ext-go-batch-checksums": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
	"sync"
)

func checksum(values []int64) int64 {
	var total int64
	for i, v := range values {
		total += int64(i+1) * v
	}
	return total
}

func main() {
	in, out := bufio.NewReader(os.Stdin), bufio.NewWriter(os.Stdout)
	defer out.Flush()

	var b int
	fmt.Fscan(in, &b)
	batches := make([][]int64, b)
	for i := 0; i < b; i++ {
		var m int
		fmt.Fscan(in, &m)
		row := make([]int64, m)
		for j := 0; j < m; j++ {
			fmt.Fscan(in, &row[j])
		}
		batches[i] = row
	}

	results := make([]int64, b)
	jobs := make(chan int, b)
	for i := 0; i < b; i++ {
		jobs <- i
	}
	close(jobs)

	workers := 4
	if b < workers {
		workers = b
	}
	var wg sync.WaitGroup
	for w := 0; w < workers; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for idx := range jobs {
				results[idx] = checksum(batches[idx])
			}
		}()
	}
	wg.Wait()

	for i, sum := range results {
		if i > 0 {
			fmt.Fprint(out, " ")
		}
		fmt.Fprint(out, sum)
	}
	fmt.Fprintln(out)
}
`,
    cases: [
      { stdin: "1\n3 1000000000 1000000000 1000000000\n", stdout: "6000000000\n" },
      { stdin: "4\n0\n0\n0\n0\n", stdout: "0 0 0 0\n" },
      { stdin: "4\n2 -5 -6\n1 9\n3 1 0 -1\n2 7 8\n", stdout: "-17 9 -2 23\n" },
    ],
  },
  "ext-go-gift-card-pair": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var n, balance int
	fmt.Fscan(in, &n, &balance)
	prices := make([]int, n)
	for i := range prices {
		fmt.Fscan(in, &prices[i])
	}
	best := -1
	left, right := 0, n-1
	for left < right {
		total := prices[left] + prices[right]
		switch {
		case total > balance:
			right--
		case total == balance:
			fmt.Println(total)
			return
		default:
			if total > best {
				best = total
			}
			left++
		}
	}
	fmt.Println(best)
}
`,
    cases: [
      { stdin: "0 7\n", stdout: "-1\n" },
      { stdin: "1 10\n5\n", stdout: "-1\n" },
      { stdin: "3 5\n3 4 9\n", stdout: "-1\n" },
      { stdin: "4 20\n10 10 10 10\n", stdout: "20\n" },
      { stdin: "5 1000000000\n1 2 3 999999998 1000000000\n", stdout: "1000000000\n" },
    ],
  },
  "ext-go-parking-tariffs": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

type Tariff interface {
	Charge(hours int) int
}

type Flat struct{ rate int }

type Grace struct{ free, rate int }

type Capped struct{ rate, limit int }

func (f Flat) Charge(hours int) int { return f.rate * hours }

func (g Grace) Charge(hours int) int {
	if hours <= g.free {
		return 0
	}
	return (hours - g.free) * g.rate
}

func (c Capped) Charge(hours int) int {
	if total := c.rate * hours; total < c.limit {
		return total
	}
	return c.limit
}

type Ledger struct {
	total int
}

func (l *Ledger) Record(amount int) {
	l.total += amount
}

func main() {
	in, out := bufio.NewReader(os.Stdin), bufio.NewWriter(os.Stdout)
	defer out.Flush()
	var t, s int
	fmt.Fscan(in, &t, &s)
	tariffs := make(map[string]Tariff, t)
	for i := 0; i < t; i++ {
		var kind, name string
		fmt.Fscan(in, &kind, &name)
		switch kind {
		case "flat":
			var f Flat
			fmt.Fscan(in, &f.rate)
			tariffs[name] = f
		case "grace":
			var g Grace
			fmt.Fscan(in, &g.free, &g.rate)
			tariffs[name] = g
		case "capped":
			var c Capped
			fmt.Fscan(in, &c.rate, &c.limit)
			tariffs[name] = c
		}
	}
	var ledger Ledger
	for i := 0; i < s; i++ {
		var name string
		var hours int
		fmt.Fscan(in, &name, &hours)
		charge := tariffs[name].Charge(hours)
		ledger.Record(charge)
		fmt.Fprintln(out, charge)
	}
	fmt.Fprintln(out, ledger.total)
}
`,
    cases: [
      { stdin: "1 0\nflat a 5\n", stdout: "0\n" },
      { stdin: "1 2\ncapped tow 500 300\ntow 0\ntow 1\n", stdout: "0\n300\n300\n" },
      { stdin: "1 3\ngrace ev 2 50\nev 2\nev 3\nev 0\n", stdout: "0\n50\n0\n50\n" },
      { stdin: "2 2\nflat bus 1000000\ncapped rv 1000000 1000000\nbus 1000000\nrv 1000000\n", stdout: "1000000000000\n1000000\n1000001000000\n" },
    ],
  },
  "ext-go-price-tag-tree": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

type TreeNode struct {
	Value int
	Left  *TreeNode
	Right *TreeNode
}

func insert(root *TreeNode, value int) *TreeNode {
	if root == nil {
		return &TreeNode{Value: value}
	}
	if value < root.Value {
		root.Left = insert(root.Left, value)
	} else {
		root.Right = insert(root.Right, value)
	}
	return root
}

func floorTag(root *TreeNode, budget int) (int, int) {
	best, bestDepth := -1, -1
	for node, depth := root, 0; node != nil; depth++ {
		if node.Value <= budget {
			best, bestDepth = node.Value, depth
			node = node.Right
		} else {
			node = node.Left
		}
	}
	return best, bestDepth
}

func main() {
	in, out := bufio.NewReader(os.Stdin), bufio.NewWriter(os.Stdout)
	defer out.Flush()
	var n, q int
	fmt.Fscan(in, &n, &q)
	var root *TreeNode
	for i := 0; i < n; i++ {
		var tag int
		fmt.Fscan(in, &tag)
		root = insert(root, tag)
	}
	for i := 0; i < q; i++ {
		var budget int
		fmt.Fscan(in, &budget)
		tag, depth := floorTag(root, budget)
		if depth < 0 {
			fmt.Fprintln(out, -1)
			continue
		}
		fmt.Fprintln(out, tag, depth)
	}
}
`,
    cases: [
      { stdin: "1 2\n7\n7 6\n", stdout: "7 0\n-1\n" },
      { stdin: "4 2\n1 2 3 4\n4 3\n", stdout: "4 3\n3 2\n" },
      { stdin: "3 1\n9 5 1\n6\n", stdout: "5 1\n" },
      { stdin: "5 3\n1000000000 1 500000000 750000000 250000000\n1000000000 999999999 300000000\n", stdout: "1000000000 0\n750000000 3\n250000000 3\n" },
    ],
  },
};
