import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';

export const coreStructuresPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-go-checkpoint-stack": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	stack := make([]int, 0, n)
	for i := 0; i < n; i++ {
		var command int
		fmt.Fscan(in, &command)
		switch {
		case command > 0:
			stack = append(stack, command)
		case len(stack) > 0:
			stack = stack[:len(stack)-1]
		}
	}
	if len(stack) == 0 {
		fmt.Println(0)
		return
	}
	fmt.Println(stack[len(stack)-1])
}
`,
    cases: [
      { stdin: "4\n0 0 4 0\n", stdout: "0\n" },
      { stdin: "3\n9 0 25\n", stdout: "25\n" },
    ],
  },
  "ext-go-warmer-day": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in, out := bufio.NewReader(os.Stdin), bufio.NewWriter(os.Stdout)
	defer out.Flush()
	var n int
	fmt.Fscan(in, &n)
	temps := make([]int, n)
	for i := range temps {
		fmt.Fscan(in, &temps[i])
	}
	wait := make([]int, n)
	stack := make([]int, 0, n)
	for day, temp := range temps {
		for len(stack) > 0 && temps[stack[len(stack)-1]] < temp {
			top := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			wait[top] = day - top
		}
		stack = append(stack, day)
	}
	for i, days := range wait {
		if i > 0 {
			fmt.Fprint(out, " ")
		}
		fmt.Fprint(out, days)
	}
	fmt.Fprintln(out)
}
`,
    cases: [
      { stdin: "1\n5\n", stdout: "0\n" },
      { stdin: "3\n30 30 30\n", stdout: "0 0 0\n" },
      { stdin: "4\n9 7 5 3\n", stdout: "0 0 0 0\n" },
      { stdin: "4\n-5 -3 -4 0\n", stdout: "1 2 1 0\n" },
    ],
  },
  "ext-go-first-thermostat": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
	"sort"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var n, target int
	fmt.Fscan(in, &n, &target)
	readings := make([]int, n)
	for i := range readings {
		fmt.Fscan(in, &readings[i])
	}
	index := sort.Search(len(readings), func(i int) bool {
		return readings[i] >= target
	})
	if index == len(readings) || readings[index] != target {
		fmt.Println(-1)
		return
	}
	fmt.Println(index)
}
`,
    cases: [
      { stdin: "0 12\n", stdout: "-1\n" },
      { stdin: "2 12\n6 15\n", stdout: "-1\n" },
      { stdin: "3 -1\n-1 -1 -1\n", stdout: "0\n" },
    ],
  },
  "ext-go-leaderboard": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
	"sort"
)

type entry struct {
	name  string
	score int
}

func main() {
	in, out := bufio.NewReader(os.Stdin), bufio.NewWriter(os.Stdout)
	defer out.Flush()
	var n int
	fmt.Fscan(in, &n)
	entries := make([]entry, n)
	for i := range entries {
		fmt.Fscan(in, &entries[i].name, &entries[i].score)
	}
	sort.Slice(entries, func(i, j int) bool {
		if entries[i].score != entries[j].score {
			return entries[i].score > entries[j].score
		}
		return entries[i].name < entries[j].name
	})
	for _, e := range entries {
		fmt.Fprintln(out, e.name, e.score)
	}
}
`,
    cases: [
      { stdin: "1\nsolo -3\n", stdout: "solo -3\n" },
      { stdin: "3\nb 5\nB 5\na 5\n", stdout: "B 5\na 5\nb 5\n" },
      { stdin: "3\nx -1\ny 0\nz -1\n", stdout: "y 0\nx -1\nz -1\n" },
    ],
  },
  "ext-go-paint-batches": {
    code: `package main

import (
	"bufio"
	"container/heap"
	"fmt"
	"os"
)

type batches []int64

func (b batches) Len() int            { return len(b) }
func (b batches) Less(i, j int) bool  { return b[i] < b[j] }
func (b batches) Swap(i, j int)       { b[i], b[j] = b[j], b[i] }
func (b *batches) Push(x interface{}) { *b = append(*b, x.(int64)) }
func (b *batches) Pop() interface{} {
	last := len(*b) - 1
	size := (*b)[last]
	*b = (*b)[:last]
	return size
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n int
	fmt.Fscan(in, &n)
	queue := make(batches, n)
	for i := range queue {
		fmt.Fscan(in, &queue[i])
	}
	heap.Init(&queue)
	var paid int64
	for queue.Len() > 1 {
		left := heap.Pop(&queue).(int64)
		right := heap.Pop(&queue).(int64)
		merged := left + right
		paid += merged
		heap.Push(&queue, merged)
	}
	fmt.Println(paid)
}
`,
    cases: [
      { stdin: "1\n17\n", stdout: "0\n" },
      { stdin: "3\n4 4 4\n", stdout: "20\n" },
    ],
  },
  "ext-go-ferry-network": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

type DSU struct {
	parent []int
	size   []int
}

func NewDSU(n int) *DSU {
	parent := make([]int, n)
	size := make([]int, n)
	for i := range parent {
		parent[i] = i
		size[i] = 1
	}
	return &DSU{parent: parent, size: size}
}

func (d *DSU) Find(x int) int {
	if d.parent[x] != x {
		d.parent[x] = d.Find(d.parent[x])
	}
	return d.parent[x]
}

func (d *DSU) Union(a, b int) bool {
	rootA, rootB := d.Find(a), d.Find(b)
	if rootA == rootB {
		return false
	}
	if d.size[rootA] < d.size[rootB] {
		rootA, rootB = rootB, rootA
	}
	d.parent[rootB] = rootA
	d.size[rootA] += d.size[rootB]
	return true
}

func main() {
	in := bufio.NewReader(os.Stdin)
	var n, m int
	fmt.Fscan(in, &n, &m)
	islands := NewDSU(n)
	networks, largest := n, 1
	for i := 0; i < m; i++ {
		var a, b int
		fmt.Fscan(in, &a, &b)
		if !islands.Union(a, b) {
			continue
		}
		networks--
		if size := islands.size[islands.Find(a)]; size > largest {
			largest = size
		}
	}
	fmt.Println(networks, largest)
}
`,
    cases: [
      { stdin: "1 0\n", stdout: "1 1\n" },
      { stdin: "3 2\n1 1\n2 2\n", stdout: "3 1\n" },
      { stdin: "4 3\n0 1\n2 3\n1 3\n", stdout: "1 4\n" },
      { stdin: "5 3\n0 1\n0 1\n1 0\n", stdout: "4 2\n" },
    ],
  },
  "ext-go-steady-signal": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	in := bufio.NewReader(os.Stdin)
	var n, tolerance int
	fmt.Fscan(in, &n, &tolerance)
	signal := make([]int, n)
	for i := range signal {
		fmt.Fscan(in, &signal[i])
	}
	maxQ := make([]int, 0, n)
	minQ := make([]int, 0, n)
	left, bestLen, bestStart := 0, 0, 0
	for right, value := range signal {
		for len(maxQ) > 0 && signal[maxQ[len(maxQ)-1]] <= value {
			maxQ = maxQ[:len(maxQ)-1]
		}
		maxQ = append(maxQ, right)
		for len(minQ) > 0 && signal[minQ[len(minQ)-1]] >= value {
			minQ = minQ[:len(minQ)-1]
		}
		minQ = append(minQ, right)
		for signal[maxQ[0]]-signal[minQ[0]] > tolerance {
			left++
			if maxQ[0] < left {
				maxQ = maxQ[1:]
			}
			if minQ[0] < left {
				minQ = minQ[1:]
			}
		}
		if width := right - left + 1; width > bestLen {
			bestLen, bestStart = width, left
		}
	}
	fmt.Println(bestLen, bestStart)
}
`,
    cases: [
      { stdin: "1 0\n42\n", stdout: "1 0\n" },
      { stdin: "4 0\n3 3 3 3\n", stdout: "4 0\n" },
      { stdin: "3 0\n1 3 5\n", stdout: "1 0\n" },
      { stdin: "6 1\n1 2 9 9 4 5\n", stdout: "2 0\n" },
      { stdin: "5 2000000000\n-1000000000 1000000000 0 5 -5\n", stdout: "5 0\n" },
      { stdin: "9 4\n10 1 3 5 2 6 4 9 8\n", stdout: "5 2\n" },
    ],
  },
  "ext-go-delivery-windows": {
    code: `package main

import (
	"bufio"
	"fmt"
	"os"
	"sort"
)

func main() {
	in, out := bufio.NewReader(os.Stdin), bufio.NewWriter(os.Stdout)
	defer out.Flush()
	var n, q int
	fmt.Fscan(in, &n, &q)
	times := make([]int, n)
	for i := range times {
		fmt.Fscan(in, &times[i])
	}
	sort.Ints(times)
	for i := 0; i < q; i++ {
		var from, to int
		fmt.Fscan(in, &from, &to)
		if from > to {
			fmt.Fprintln(out, 0)
			continue
		}
		first := sort.SearchInts(times, from)
		past := sort.Search(len(times), func(j int) bool {
			return times[j] > to
		})
		fmt.Fprintln(out, past-first)
	}
}
`,
    cases: [
      { stdin: "1 3\n5\n5 5\n0 4\n6 9\n", stdout: "1\n0\n0\n" },
      { stdin: "4 2\n7 7 7 7\n7 7\n0 1000000000\n", stdout: "4\n4\n" },
      { stdin: "2 1\n1 2\n2 1\n", stdout: "0\n" },
      { stdin: "3 2\n1000000000 0 500000000\n0 1000000000\n1 999999999\n", stdout: "3\n1\n" },
    ],
  },
  "ext-go-urgent-dispatch": {
    code: `package main

import (
	"bufio"
	"container/heap"
	"fmt"
	"os"
)

type call struct {
	id       string
	priority int
	order    int
}

type board []call

func (b board) Len() int { return len(b) }
func (b board) Less(i, j int) bool {
	if b[i].priority != b[j].priority {
		return b[i].priority > b[j].priority
	}
	return b[i].order < b[j].order
}
func (b board) Swap(i, j int)       { b[i], b[j] = b[j], b[i] }
func (b *board) Push(x interface{}) { *b = append(*b, x.(call)) }
func (b *board) Pop() interface{} {
	old := *b
	last := old[len(old)-1]
	*b = old[:len(old)-1]
	return last
}

func main() {
	in, out := bufio.NewReader(os.Stdin), bufio.NewWriter(os.Stdout)
	defer out.Flush()
	var n int
	fmt.Fscan(in, &n)
	open := &board{}
	for i := 0; i < n; i++ {
		var kind string
		fmt.Fscan(in, &kind)
		if kind == "call" {
			c := call{order: i}
			fmt.Fscan(in, &c.id, &c.priority)
			heap.Push(open, c)
			continue
		}
		if open.Len() == 0 {
			fmt.Fprintln(out, "idle")
			continue
		}
		fmt.Fprintln(out, heap.Pop(open).(call).id)
	}
}
`,
    cases: [
      { stdin: "2\nsend\nsend\n", stdout: "idle\nidle\n" },
      { stdin: "4\ncall x 1\ncall y 1\nsend\nsend\n", stdout: "x\ny\n" },
      { stdin: "5\ncall a 2\nsend\ncall b 1\ncall c 9\nsend\n", stdout: "a\nc\n" },
      { stdin: "6\ncall p 1000000000\ncall q 1\ncall r 1000000000\nsend\nsend\nsend\n", stdout: "p\nr\nq\n" },
    ],
  },
};
