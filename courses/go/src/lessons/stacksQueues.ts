import type { GoTinyLessonSpec, GoTinyTopicMeta } from './goLessonFactory.js';

export const stacksQueuesMeta: GoTinyTopicMeta = {
    id: 'go-stacks-queues',
    title: 'Stacks & Queues',
    summary: 'Conditional push/pop, slice-backed LIFO, BFS queues, and monotonic deques.',
  };

export const stacksQueuesSpecs: GoTinyLessonSpec[] = [
  {
    id: 'go-tiny-slice-stack',
    topicId: 'go-stacks-queues',
    title: 'A stack is a slice with discipline',
    summary: 'Push, peek, and pop from the end of a slice in constant amortized time.',
    estimatedMinutes: 6,
    tags: ['go', 'stack', 'slice'],
    intro:
      'Go needs no special stack class for algorithm work. Keep the top at the slice end: `append` pushes, `len(stack)-1` peeks, and a shorter slice pops.',
    syntax: [
      ['`stack := make([]int, 0)`', 'Start an empty typed stack.'],
      ['`stack = append(stack, x)`', 'Push one value.'],
      ['`top := stack[len(stack)-1]`', 'Read the top without removing it.'],
      ['`stack = stack[:len(stack)-1]`', 'Pop by shortening the visible slice.'],
    ],
    code: `package main

import "fmt"

func main() {
	stack := make([]int, 0)
	for _, value := range []int{3, 1, 4} {
		stack = append(stack, value)
	}

	top := stack[len(stack)-1]
	stack = stack[:len(stack)-1]
	fmt.Println(top, stack)
}
`,
    expectedStdout: '4 [3 1]\n',
    challenge: 'Push 9, then pop twice. Predict the new top before running.',
    seenIn:
      'iterative DFS, bracket matching, monotonic-stack scans, expression evaluation, and explicit tree traversal',
    variations: [
      'Use `[][2]int` or `[]State` when each stack frame carries multiple fields.',
      'Clear a removed pointer slot before shrinking when a long-lived stack could retain large objects.',
      'Treat `len(stack) == 0` as the empty check; never index the top first.',
    ],
    warning:
      'Slicing an empty stack panics. The algorithm invariant must prove non-emptiness before every peek or pop.',
    keyPoints: [
      'The slice end is the natural stack top because append and reslicing are efficient.',
      'A stack element can be any algorithm state: an index, node pointer, pair, or struct.',
      'Check the length before indexing; Go deliberately exposes invalid stack access as a panic.',
    ],
  },
  {
    id: 'go-tiny-conditional-queue',
    topicId: 'go-stacks-queues',
    title: 'Queue: push and pop on conditions',
    summary: 'Pop only while work exists and push only when a BFS state is newly discovered.',
    estimatedMinutes: 5,
    tags: ['go', 'queue', 'bfs', 'conditions', 'facet'],
    intro:
      'A BFS queue needs only two guarded moves. The loop condition proves a front item exists before pop; the visited condition proves a neighbor deserves one push.',
    syntax: [
      ['`for len(queue) > 0`', 'Enter only when a pop is safe.'],
      ['`node := queue[0]`', 'Read the item at the front.'],
      ['`queue = queue[1:]`', 'Pop the front item.'],
      ['`if !seen[next]`', 'Push only a newly discovered state.'],
      ['`queue = append(queue, next)`', 'Push at the back.'],
    ],
    code: `package main

import "fmt"

func main() {
	graph := [][]int{{1, 2}, {3}, {3}, {}}
	queue := []int{0}
	seen := map[int]bool{0: true}
	order := make([]int, 0)

	for len(queue) > 0 { // pop only when the queue is not empty
		node := queue[0]
		queue = queue[1:] // pop front
		order = append(order, node)

		for _, next := range graph[node] {
			if seen[next] {
				continue
			}
			seen[next] = true
			queue = append(queue, next) // push only when unseen
		}
	}

	fmt.Println(order)
}
`,
    expectedStdout: '[0 1 2 3]\n',
    challenge: 'Change the push condition so only even-numbered neighbors enter the queue.',
    seenIn:
      'graph BFS, level-order tree traversal, flood fill, shortest unweighted paths, and work-list processing',
    variations: [
      'Use a head index instead of `queue = queue[1:]` when the queue may grow large.',
      'Queue a `[2]int` for grid cells or a struct when each state needs several fields.',
      'Push all valid starting states first for multi-source BFS.',
    ],
    warning:
      'Mark a state seen before appending it. Marking at pop time allows several parents to enqueue the same state.',
    keyPoints: [
      'The non-empty loop condition guards every pop.',
      'The unseen condition guards every push.',
      'Changing the state type does not change the two queue operations.',
    ],
  },
  {
    id: 'go-tiny-head-index-queue',
    topicId: 'go-stacks-queues',
    title: 'A BFS queue with a head index',
    summary: 'Append at the tail and advance an integer head without shifting the slice.',
    estimatedMinutes: 7,
    tags: ['go', 'queue', 'bfs'],
    intro:
      'The safest reusable BFS queue keeps every enqueued value in one slice and advances `head`. Each value is read once, and no O(n) shift is hidden inside the loop.',
    syntax: [
      ['`queue := []int{start}`', 'Seed the first frontier.'],
      [
        '`for head := 0; head < len(queue); head++`',
        'Consume until the growing queue is exhausted.',
      ],
      ['`node := queue[head]`', 'Dequeue without copying.'],
      ['`queue = append(queue, next)`', 'Enqueue a newly discovered state.'],
    ],
    code: `package main

import "fmt"

func main() {
	graph := [][]int{{1, 2}, {3}, {3}, {}}
	distance := make([]int, len(graph))
	for i := range distance {
		distance[i] = -1
	}

	queue := []int{0}
	distance[0] = 0
	for head := 0; head < len(queue); head++ {
		node := queue[head]
		for _, next := range graph[node] {
			if distance[next] != -1 {
				continue
			}
			distance[next] = distance[node] + 1
			queue = append(queue, next)
		}
	}

	fmt.Println(distance)
}
`,
    expectedStdout: '[0 1 1 2]\n',
    challenge: 'Add an isolated fifth node and predict its distance.',
    seenIn:
      'shortest unweighted paths, level-order tree traversal, Kahn topological sorting, and multi-source grid search',
    variations: [
      '`queue = queue[1:]` is concise and appears in the corpus, but a head index makes retained storage and total work easier to see.',
      'Capture `levelSize := len(queue)-head` before a level loop when the answer depends on BFS depth.',
      'Queue a struct such as `State{row, col, keys}` when one integer cannot describe the search state.',
    ],
    warning:
      'A queue that lives for a long time can retain its old backing array. Periodically compact it when the head becomes large.',
    keyPoints: [
      'Appending at the tail and advancing a head gives a direct FIFO queue.',
      'Mark a state visited when enqueuing it so duplicate parents cannot add it twice.',
      'The same queue shape works for nodes, coordinates, strings, or custom state structs.',
    ],
  },
  {
    id: 'go-tiny-monotonic-deque',
    topicId: 'go-stacks-queues',
    title: 'A monotonic deque stores useful indices',
    summary: 'Discard expired and dominated indices to answer sliding-window extrema in O(n).',
    estimatedMinutes: 8,
    tags: ['go', 'deque', 'sliding-window'],
    intro:
      'A monotonic deque is still a slice. Its front is the current answer; its back is where worse candidates are removed before the next index is appended.',
    syntax: [
      ['`deque[0] <= right-k`', 'The front index has left the window.'],
      ['`nums[deque[last]] <= nums[right]`', 'The back can never win a future maximum.'],
      ['`deque = deque[:len(deque)-1]`', 'Pop from the back.'],
      ['`deque = deque[1:]`', 'Pop the expired front.'],
    ],
    code: `package main

import "fmt"

func maxWindows(nums []int, k int) []int {
	if k <= 0 || k > len(nums) {
		return []int{}
	}
	deque := make([]int, 0)
	answer := make([]int, 0, len(nums)-k+1)

	for right := range nums {
		if len(deque) > 0 && deque[0] <= right-k {
			deque = deque[1:]
		}
		for len(deque) > 0 && nums[deque[len(deque)-1]] <= nums[right] {
			deque = deque[:len(deque)-1]
		}
		deque = append(deque, right)
		if right >= k-1 {
			answer = append(answer, nums[deque[0]])
		}
	}
	return answer
}

func main() {
	fmt.Println(maxWindows([]int{1, 3, -1, -3, 5, 3, 6, 7}, 3))
	fmt.Println(maxWindows([]int{1, 2}, 0), maxWindows([]int{1, 2}, 3))
}
`,
    expectedStdout: '[3 3 5 5 6 7]\n[] []\n',
    challenge: 'Reverse the comparison to produce window minimums.',
    seenIn:
      'sliding-window maximums, shortest-subarray constraints, and next-greater or next-smaller scans',
    variations: [
      'Store indices when expiry matters; store values only when positions are irrelevant.',
      'Use `<` instead of `<=` when equal values must remain as separate candidates.',
      'For a monotonic stack, use the same back operations and omit all front operations.',
    ],
    warning:
      'Guard `k <= 0` and `k > len(nums)` before allocating the result. The comparison direction then defines the invariant: decreasing answers maximums; increasing answers minimums.',
    keyPoints: [
      'Each index enters and leaves at most once, so the total work is O(n).',
      'The front expires by position; the back is pruned by value.',
      'Indices preserve both the candidate value and its lifetime inside the window.',
    ],
  },
];
