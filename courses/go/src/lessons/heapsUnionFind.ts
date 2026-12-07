import type { GoTinyLessonSpec, GoTinyTopicMeta } from './goLessonFactory.js';

export const heapsUnionFindMeta: GoTinyTopicMeta = {
    id: 'go-heaps-union-find',
    title: 'Heaps & Union-Find',
    summary: 'Bare min/max heaps, priority queues, path compression, and union by size.',
  };

export const heapsUnionFindSpecs: GoTinyLessonSpec[] = [
  {
    id: 'go-tiny-container-heap',
    topicId: 'go-heaps-union-find',
    title: 'Min heap: smallest value first',
    summary: 'Use the bare five-method heap shape with an ascending priority comparison.',
    estimatedMinutes: 9,
    tags: ['go', 'heap', 'priority-queue'],
    intro:
      '`container/heap` supplies the balancing while this tiny type supplies storage and one ordering rule. A min-heap is completely defined by `Less(i, j) == h[i] < h[j]`.',
    syntax: [
      ['`type MinHeap []int`', 'Use a slice-backed min-heap type.'],
      ['`h[i] < h[j]`', 'Give the smallest value highest priority.'],
      ['`Push(x interface{})`', 'Type-assert and append through a pointer receiver.'],
      ['`heap.Pop(&h).(int)`', 'Pop and assert the stored type.'],
    ],
    code: `package main

import (
	"container/heap"
	"fmt"
)

type MinHeap []int

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }

func (h *MinHeap) Push(value interface{}) {
	*h = append(*h, value.(int))
}

func (h *MinHeap) Pop() interface{} {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

func main() {
	h := &MinHeap{5, 1, 3}
	heap.Init(h)
	heap.Push(h, 2)

	order := make([]int, 0, h.Len())
	for h.Len() > 0 {
		order = append(order, heap.Pop(h).(int))
	}
	fmt.Println(order)
}
`,
    expectedStdout: '[1 2 3 5]\n',
    challenge: 'Push 0 and 8, then predict the complete pop order.',
    seenIn:
      'top-K selection, Dijkstra, merge-K streams, meeting rooms, task scheduling, and running medians',
    variations: [
      'Store `Item{value, priority}` and compare the priority field.',
      'Use the next micro lesson when the largest value must have priority.',
      'Two heaps split lower and upper halves for streaming-median algorithms.',
    ],
    warning:
      'The `Push` and `Pop` methods are called by the package and operate on the slice end; call `heap.Push` and `heap.Pop`, not those methods directly.',
    keyPoints: [
      'The five methods separate storage and priority from the library balancing logic.',
      'Pointer receivers are required when changing the slice length.',
      'Interface assertions must match the exact type placed in the heap.',
    ],
  },
  {
    id: 'go-tiny-max-heap',
    topicId: 'go-heaps-union-find',
    title: 'Max heap: largest value first',
    summary: 'Reuse the same bare heap shape and reverse one comparison for descending priority.',
    estimatedMinutes: 7,
    tags: ['go', 'heap', 'priority-queue', 'max-heap', 'facet'],
    intro:
      'A max-heap is not a new data structure. Copy the min-heap facet and reverse only `Less`: the library now keeps the largest value at the root.',
    syntax: [
      ['`type MaxHeap []int`', 'Name the slice-backed max-heap.'],
      ['`h[i] > h[j]`', 'Give the largest value highest priority.'],
      ['`heap.Push(h, value)`', 'Push and restore heap order.'],
      ['`heap.Pop(h).(int)`', 'Pop the current largest value.'],
    ],
    code: `package main

import (
	"container/heap"
	"fmt"
)

type MaxHeap []int

func (h MaxHeap) Len() int           { return len(h) }
func (h MaxHeap) Less(i, j int) bool { return h[i] > h[j] }
func (h MaxHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }

func (h *MaxHeap) Push(value interface{}) {
	*h = append(*h, value.(int))
}

func (h *MaxHeap) Pop() interface{} {
	old := *h
	last := old[len(old)-1]
	*h = old[:len(old)-1]
	return last
}

func main() {
	h := &MaxHeap{5, 1, 3}
	heap.Init(h)
	heap.Push(h, 2)

	order := make([]int, 0, h.Len())
	for h.Len() > 0 {
		order = append(order, heap.Pop(h).(int))
	}
	fmt.Println(order)
}
`,
    expectedStdout: '[5 3 2 1]\n',
    challenge: 'Change only `Less` to recover the min-heap pop order.',
    seenIn:
      'top-K smallest selection, maximum scheduling, running medians, greedy choice, and descending priority queues',
    variations: [
      'Store a struct and compare its priority field when each heap entry carries extra state.',
      'Add a tie-breaker after comparing priority when deterministic order matters.',
      'Keep a min-heap and max-heap side by side for streaming medians.',
    ],
    warning:
      'Do not call the type’s `Push` or `Pop` methods directly; call `heap.Push` and `heap.Pop` so balancing also runs.',
    keyPoints: [
      'Min-heap and max-heap code differ at the ordering comparison.',
      'The library owns balancing; the type owns storage and priority.',
      'A separate named type makes the intended priority direction obvious at the call site.',
    ],
  },
  {
    id: 'go-tiny-disjoint-set',
    topicId: 'go-heaps-union-find',
    title: 'Union-Find with path compression',
    summary: 'Represent components with parent links and merge smaller trees into larger ones.',
    estimatedMinutes: 9,
    tags: ['go', 'union-find', 'dsu'],
    intro:
      'A disjoint-set union structure is a small struct with two integer slices. `Find` compresses paths; `Union` attaches the smaller component to the larger root.',
    syntax: [
      ['`parent[i] = i`', 'Every node begins as its own root.'],
      ['`parent[x] = Find(parent[x])`', 'Compress a path during lookup.'],
      ['`size[rootA] < size[rootB]`', 'Swap roots before union-by-size.'],
      ['`Find(a) == Find(b)`', 'Test whether two nodes share a component.'],
    ],
    code: `package main

import "fmt"

type DSU struct {
	parent []int
	size   []int
}

func NewDSU(n int) *DSU {
	parent := make([]int, n)
	size := make([]int, n)
	for i := 0; i < n; i++ {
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

func (d *DSU) Union(a, b int) {
	rootA, rootB := d.Find(a), d.Find(b)
	if rootA == rootB {
		return
	}
	if d.size[rootA] < d.size[rootB] {
		rootA, rootB = rootB, rootA
	}
	d.parent[rootB] = rootA
	d.size[rootA] += d.size[rootB]
}

func main() {
	dsu := NewDSU(5)
	dsu.Union(0, 1)
	dsu.Union(1, 2)
	dsu.Union(3, 4)
	fmt.Println(dsu.Find(0) == dsu.Find(2))
	fmt.Println(dsu.Find(0) == dsu.Find(4))
	fmt.Println(dsu.size[dsu.Find(0)], dsu.size[dsu.Find(3)])
}
`,
    expectedStdout: 'true\nfalse\n3 2\n',
    challenge: 'Union nodes 2 and 4, then predict both component sizes.',
    seenIn:
      'connected components, Kruskal minimum spanning trees, redundant edges, and dynamic connectivity',
    variations: [
      'Use rank instead of size; both keep tree height small.',
      'Count successful unions to track the current number of components.',
      'Map arbitrary labels to dense integer IDs before constructing the slices.',
    ],
    warning:
      'Only roots have meaningful size values. Always call `Find` before reading the component size.',
    keyPoints: [
      'Path compression rewrites parent links during Find.',
      'Union-by-size prevents a tall tree from forming.',
      'The structure answers connectivity, not the actual path between nodes.',
    ],
  },
];
