import type { GoTinyLessonSpec, GoTinyTopicMeta } from './goLessonFactory.js';

export const structsPointersMeta: GoTinyTopicMeta = {
    id: 'go-structs-pointers',
    title: 'Structs & Pointers',
    summary: 'Bare trees, linked nodes, nil-safe traversal, methods, receivers, and interfaces.',
  };

export const structsPointersSpecs: GoTinyLessonSpec[] = [
  {
    id: 'go-tiny-struct-node-pointers',
    topicId: 'go-structs-pointers',
    title: 'Struct pointers connect nodes safely',
    summary: 'Build linked structures with typed fields, pointer links, and explicit nil checks.',
    estimatedMinutes: 8,
    tags: ['go', 'structs', 'pointers', 'linked-list'],
    intro:
      'A struct groups named fields, and a pointer lets several parts of a program refer to the same node. Linked structures end with `nil`, so traversal checks the pointer before reading fields.',
    syntax: [
      ['`type Node struct { Value int; Next *Node }`', 'Define a node and its pointer link.'],
      [
        '`&Node{Value: value, Next: head}`',
        'Allocate and initialize a node, returning its address.',
      ],
      ['`var head *Node`', 'Create a nil pointer with the correct type.'],
      ['`for node := head; node != nil; node = node.Next`', 'Traverse until the link is absent.'],
    ],
    code: `package main

import "fmt"

type Node struct {
	Value int
	Next  *Node
}

func prepend(head *Node, value int) *Node {
	return &Node{Value: value, Next: head}
}

func sum(head *Node) int {
	total := 0
	for node := head; node != nil; node = node.Next {
		total += node.Value
	}
	return total
}

func find(head *Node, target int) *Node {
	for node := head; node != nil; node = node.Next {
		if node.Value == target {
			return node
		}
	}
	return nil
}

func main() {
	var head *Node
	fmt.Println(head == nil)

	for _, value := range []int{3, 2, 1} {
		head = prepend(head, value)
	}

	match := find(head, 2)
	fmt.Println(sum(head), match.Value)
	fmt.Println(find(head, 9) == nil)
}
`,
    expectedStdout: 'true\n6 2\ntrue\n',
    challenge:
      'Implement an iterative `reverse` function that rewires `Next` pointers and returns the new head.',
    seenIn:
      'linked lists, binary trees, tries, parent links, graph nodes, and mutable shared records',
    variations: [
      'Go 1.18+ adds type parameters, so `Node[T]` could store several value types; that is not runnable in Linear Pad (Go 1.16 runner), so here write one node type per value type.',
      'Add `Left` and `Right` pointers to model a binary tree.',
      'Return `(value, bool)` instead of a node pointer when callers should not mutate the matched node.',
    ],
    warning:
      'Reading a field through a nil pointer panics. Check the result of searches before dereferencing it unless an invariant proves the node exists.',
    keyPoints: [
      'A zero-valued pointer is nil and naturally represents the end of a linked structure.',
      'Go automatically dereferences non-nil struct pointers for field selection such as `node.Value`.',
      'Returning a pointer shares the node; returning a struct value would copy its fields.',
    ],
  },
  {
    id: 'go-tiny-bare-binary-tree',
    topicId: 'go-structs-pointers',
    title: 'Tree: the bare-bone node',
    summary: 'Define only a value and two child pointers, then connect a three-node tree.',
    estimatedMinutes: 5,
    tags: ['go', 'tree', 'structs', 'pointers', 'facet'],
    intro:
      'Every binary-tree solution starts from the same tiny shape. Keep the node definition separate from traversal logic so you can copy this facet before choosing BFS, DFS, or recursion.',
    syntax: [
      ['`type TreeNode struct { ... }`', 'Name the reusable node shape.'],
      ['`Left *TreeNode`', 'Point to the left child or nil.'],
      ['`Right *TreeNode`', 'Point to the right child or nil.'],
      ['`root := &TreeNode{Value: 2}`', 'Allocate the root and keep its address.'],
    ],
    code: `package main

import "fmt"

type TreeNode struct {
	Value int
	Left  *TreeNode
	Right *TreeNode
}

func main() {
	root := &TreeNode{Value: 2}
	root.Left = &TreeNode{Value: 1}
	root.Right = &TreeNode{Value: 3}

	fmt.Println(root.Left.Value, root.Value, root.Right.Value)
}
`,
    expectedStdout: '1 2 3\n',
    challenge: 'Add a left child under node 1, then print that new leaf.',
    seenIn:
      'binary-tree traversal, binary-search trees, recursive divide-and-conquer, path sums, and tree dynamic programming',
    variations: [
      'Add a `Parent *TreeNode` field only when upward traversal is part of the problem.',
      'Use a slice of child pointers for an N-ary tree.',
      'Keep node construction this small; add traversal state to the queue or recursive function instead.',
    ],
    warning:
      'A missing child is nil. Check a child pointer before reading its fields unless the tree invariant proves it exists.',
    keyPoints: [
      'A binary tree is one value plus two pointers to the same node type.',
      'The zero value of each child pointer is nil, so leaf nodes need no special constructor.',
      'BFS and DFS change the traversal, not the tree definition.',
    ],
  },
  {
    id: 'go-tiny-linked-list-surgery',
    topicId: 'go-structs-pointers',
    title: 'Dummy heads, reversed links, and fast/slow pointers',
    summary:
      'Reuse four pointer moves that power merging, reversal, and linked-list cycle detection.',
    estimatedMinutes: 10,
    tags: ['go', 'linked-list', 'pointers', 'fast-slow', 'dummy-node'],
    intro:
      'Most linked-list solutions are combinations of a few pointer moves. A dummy head removes the empty-output special case, reversal saves the next link before rewiring it, and fast/slow pointers detect a cycle without extra memory.',
    syntax: [
      ['`dummy := &Node{}`', 'Create a throwaway head before building a result list.'],
      ['`tail = tail.Next`', 'Advance the result tail after attaching a node.'],
      ['`next := current.Next`', 'Save the unreversed remainder before changing a link.'],
      ['`current.Next = previous`', 'Point the current node backward.'],
      ['`slow, fast = slow.Next, fast.Next.Next`', 'Advance two pointers at different speeds.'],
    ],
    code: `package main

import "fmt"

type Node struct {
	Value int
	Next  *Node
}

func mergeSorted(left, right *Node) *Node {
	dummy := &Node{}
	tail := dummy
	for left != nil && right != nil {
		if left.Value <= right.Value {
			tail.Next, left = left, left.Next
		} else {
			tail.Next, right = right, right.Next
		}
		tail = tail.Next
	}
	if left != nil {
		tail.Next = left
	} else {
		tail.Next = right
	}
	return dummy.Next
}

func reverse(head *Node) *Node {
	var previous *Node
	for current := head; current != nil; {
		next := current.Next
		current.Next = previous
		previous, current = current, next
	}
	return previous
}

func hasCycle(head *Node) bool {
	slow, fast := head, head
	for fast != nil && fast.Next != nil {
		slow, fast = slow.Next, fast.Next.Next
		if slow == fast {
			return true
		}
	}
	return false
}

func values(head *Node) []int {
	result := make([]int, 0)
	for node := head; node != nil; node = node.Next {
		result = append(result, node.Value)
	}
	return result
}

func main() {
	left := &Node{Value: 1, Next: &Node{Value: 3}}
	right := &Node{Value: 2, Next: &Node{Value: 4}}
	merged := mergeSorted(left, right)
	fmt.Println(values(merged))
	fmt.Println(values(reverse(merged)))

	cycle := &Node{Value: 7}
	cycle.Next = &Node{Value: 8, Next: cycle}
	fmt.Println(hasCycle(cycle), hasCycle(nil))
}
`,
    expectedStdout: '[1 2 3 4]\n[4 3 2 1]\ntrue false\n',
    challenge:
      'Change `hasCycle` to return the node where the cycle begins after fast and slow first meet.',
    seenIn:
      'merge-two-lists, reverse-list, reverse-k-group, linked-list-cycle, copy-random-list, and dummy-headed list construction',
    variations: [
      'Keep a `previous` pointer during traversal when deleting the current node.',
      'Use a dummy head for partitioning, carry-based addition, and any result assembled one node at a time.',
      'Fast/slow pointers also find a midpoint; stop conditions decide which middle is returned for even lengths.',
    ],
    warning:
      'Rewiring destroys the old forward links. Save `next` first, and never read `Next` through a nil pointer while advancing fast twice.',
    keyPoints: [
      'A dummy head turns the first append into the same operation as every later append.',
      'In-place reversal requires save, rewire, and advance in that order.',
      'If a cycle exists, fast eventually laps slow; nil termination proves an acyclic list.',
    ],
  },
  {
    id: 'go-tiny-trie-map-children',
    topicId: 'go-structs-pointers',
    title: 'Trie nodes descend one character at a time',
    summary: 'Build a prefix tree from pointer nodes whose child map creates edges on demand.',
    estimatedMinutes: 9,
    tags: ['go', 'trie', 'maps', 'pointers', 'strings'],
    intro:
      'A trie stores one character per edge. Each node owns a map from rune to child pointer, and a terminal flag distinguishes a complete word from a prefix that merely leads to longer words.',
    syntax: [
      ['`Children map[rune]*TrieNode`', 'Map each next character to its child node.'],
      ['`child, ok := node.Children[letter]`', 'Look up one trie edge with comma-ok.'],
      ['`child = newTrieNode()`', 'Allocate a missing child before descending.'],
      ['`node = child`', 'Move the cursor one character deeper.'],
      ['`node.Terminal = true`', 'Mark the final node as a complete word.'],
    ],
    code: `package main

import "fmt"

type TrieNode struct {
	Children map[rune]*TrieNode
	Terminal bool
}

func newTrieNode() *TrieNode {
	return &TrieNode{Children: make(map[rune]*TrieNode)}
}

func insert(root *TrieNode, word string) {
	node := root
	for _, letter := range word {
		child, ok := node.Children[letter]
		if !ok {
			child = newTrieNode()
			node.Children[letter] = child
		}
		node = child
	}
	node.Terminal = true
}

func contains(root *TrieNode, word string) bool {
	node := root
	for _, letter := range word {
		child, ok := node.Children[letter]
		if !ok {
			return false
		}
		node = child
	}
	return node.Terminal
}

func main() {
	root := newTrieNode()
	insert(root, "go")
	insert(root, "goal")

	fmt.Println(contains(root, "go"))
	fmt.Println(contains(root, "goal"))
	fmt.Println(contains(root, "goa"))
}
`,
    expectedStdout: 'true\ntrue\nfalse\n',
    challenge:
      'Add `hasPrefix` so `goa` returns true even though it is not marked as a complete word.',
    seenIn:
      'implement-trie, word-search, autocomplete, dictionary matching, in-memory paths, and prefix counting',
    variations: [
      'Use `[26]*TrieNode` instead of a map when input is guaranteed to be lowercase ASCII.',
      'Store a word, count, or index at terminal nodes when callers need more than a boolean.',
      'Delete safely by unmarking the terminal node, then pruning only nodes with no children and no word.',
    ],
    warning:
      'A zero-valued child map is nil: lookups are safe, but insertion panics. Constructors must allocate every node map that will receive children.',
    keyPoints: [
      'Each loop iteration consumes one character and follows or creates exactly one edge.',
      'A terminal flag separates complete words from valid prefixes.',
      'Map-backed children trade fixed-array speed for a flexible alphabet.',
    ],
  },
  {
    id: 'go-tiny-method-sets-interfaces',
    topicId: 'go-structs-pointers',
    title: 'Receivers determine behavior and interfaces',
    summary:
      'Use value receivers for read-only behavior, pointer receivers for mutation, and interfaces for capability.',
    estimatedMinutes: 9,
    tags: ['go', 'structs', 'methods', 'interfaces', 'pointers'],
    intro:
      'A method attaches behavior to a named type. Value receivers work on a copy, pointer receivers can mutate the original, and an interface is satisfied implicitly when a type has the required method set.',
    syntax: [
      ['`func (counter Counter) Score() int`', 'Declare a read-only value-receiver method.'],
      ['`func (counter *Counter) Add(delta int)`', 'Declare a mutating pointer-receiver method.'],
      [
        '`type Scorer interface { Score() int }`',
        'Describe a capability without naming implementations.',
      ],
      ['`report("current", &counter)`', 'Pass a pointer whose method set satisfies the interface.'],
    ],
    code: `package main

import "fmt"

type Scorer interface {
	Score() int
}

type Adder interface {
	Add(int)
}

type Counter struct {
	value int
}

func (counter Counter) Score() int {
	return counter.value
}

func (counter *Counter) Add(delta int) {
	counter.value += delta
}

func report(label string, scorer Scorer) {
	fmt.Println(label, scorer.Score())
}

func addBonus(target Adder) {
	target.Add(3)
}

func main() {
	counter := Counter{value: 5}
	report("value", counter)

	counter.Add(2)
	addBonus(&counter)
	report("pointer", &counter)

	clone := counter
	clone.Add(1)
	fmt.Println(counter.Score(), clone.Score())
}
`,
    expectedStdout: 'value 5\npointer 10\n10 11\n',
    challenge:
      'Change `Score` to a pointer receiver and identify which `report` call no longer compiles.',
    seenIn:
      'collection interfaces, formatters, heaps, mocks, strategy objects, domain models, and dependency boundaries',
    variations: [
      'Use a value receiver for small immutable value types whose methods should also be callable through pointers.',
      'Use pointer receivers consistently when a type is large, contains synchronization state, or has any mutating methods.',
      'Compose narrow interfaces at the consumer so implementations provide only the behavior that function needs.',
    ],
    warning:
      'The compiler can take the address for `counter.Add(2)` because the variable is addressable, but a `Counter` value does not satisfy an interface that requires the pointer-receiver `Add` method.',
    keyPoints: [
      'Receiver choice controls whether a method observes a copy or can mutate the original value.',
      'Both `Counter` and `*Counter` have the value-receiver `Score` method, while only `*Counter` has `Add` in its method set.',
      'Interfaces are implemented implicitly, so consumers can depend on small capabilities instead of concrete structs.',
    ],
  },
];
