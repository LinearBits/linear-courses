import type { ChapterCheckpoint } from './types.js';

export const coreStructuresCheckpoints: ChapterCheckpoint[] = [
  {
    topicId: "go-stacks-queues",
    id: "go-stacks-queues-checkpoint",
    title: "Stacks & Queues checkpoint",
    summary: "Push and pop slice stacks, guard empty access, and keep BFS and deque invariants.",
    passPct: 100,
    contentVersion: "1.0.0",
    learningObjectives: [
      "Trace stack and head-index queue operations on a slice.",
      "Guard every pop and push so each state is processed exactly once.",
    ],
    questions: [
      {
        id: "go-stacks-queues-stack-pop",
        prompt: "What does this print? stack := []int{5, 6, 7}; top := stack[len(stack)-1]; stack = stack[:len(stack)-1]; fmt.Println(top, stack, len(stack))",
        choices: [
          { label: "7 [5 6] 2", correct: true },
          { label: "5 [6 7] 2" },
          { label: "7 [5 6 7] 3" },
          { label: "6 [5 6] 2" },
        ],
        explain: "The slice end is the stack top: stack[len(stack)-1] reads 7, and reslicing to one shorter length removes it. The remaining elements do not move.",
      },
      {
        id: "go-stacks-queues-empty-guard",
        prompt: "Which check must pass before stack = stack[:len(stack)-1] is safe?",
        choices: [
          { label: "len(stack) > 0", correct: true },
          { label: "stack != nil" },
          { label: "cap(stack) > 0" },
        ],
        explain: "An empty slice can be non-nil and can still have spare capacity, yet slicing it to length -1 panics. Only the length proves that a top element exists.",
      },
      {
        id: "go-stacks-queues-mark-on-push",
        prompt: "BFS over graph [][]int{{1, 2}, {3}, {3}, {}} starts from 0 but marks a node seen only when it is popped. How many times is node 3 appended to the queue?",
        choices: [
          { label: "2", correct: true },
          { label: "1" },
          { label: "3" },
        ],
        explain: "Nodes 1 and 2 are both popped before 3 is, and each finds 3 still unmarked, so both append it. Marking a node when it is pushed makes the second discovery skip it, so every node is queued once.",
      },
      {
        id: "go-stacks-queues-head-index",
        prompt: "What does this print? queue := []int{1}; for head := 0; head < len(queue); head++ { if x := queue[head]; x < 4 { queue = append(queue, x*2) } }; fmt.Println(queue)",
        choices: [
          { label: "[1 2 4]", correct: true },
          { label: "[4]" },
          { label: "[1 2]" },
          { label: "[1 2 4 8]" },
        ],
        explain: "The loop re-reads len(queue) on every iteration, so values appended during the loop are processed too, until 4 appends nothing. Advancing head dequeues without removing anything, so the slice keeps every value it held.",
      },
      {
        id: "go-stacks-queues-min-deque",
        prompt: "A sliding-window deque of indexes must keep the window minimum at its front. Which condition pops the back before index right is appended?",
        choices: [
          { label: "nums[deque[len(deque)-1]] >= nums[right]", correct: true },
          { label: "nums[deque[len(deque)-1]] <= nums[right]" },
          { label: "deque[0] <= right-k" },
        ],
        explain: "A back value at least as large as the new value can never be the minimum while the newer value stays in the window, so pop it; the deque stays increasing. The <= test keeps a maximum instead, and deque[0] <= right-k is the front expiry check.",
      },
    ],
  },
  {
    topicId: "go-sorting-searching",
    id: "go-sorting-searching-checkpoint",
    title: "Sorting & Searching checkpoint",
    summary: "Write consistent comparators and read sort.Search results as boundaries.",
    passPct: 100,
    contentVersion: "1.0.0",
    learningObjectives: [
      "Write sort.Slice comparators with a strict order and explicit tie-breakers.",
      "Interpret binary-search boundaries, including the not-found result.",
    ],
    questions: [
      {
        id: "go-sorting-searching-tie-break",
        prompt: "What does this print? p := [][2]int{{3, 1}, {1, 2}, {2, 1}}; sort.Slice(p, func(i, j int) bool { if p[i][1] != p[j][1] { return p[i][1] < p[j][1] }; return p[i][0] < p[j][0] }); fmt.Println(p)",
        choices: [
          { label: "[[2 1] [3 1] [1 2]]", correct: true },
          { label: "[[1 2] [2 1] [3 1]]" },
          { label: "[[3 1] [2 1] [1 2]]" },
          { label: "[[2 1] [1 2] [3 1]]" },
        ],
        explain: "The comparator orders by the second element first, so both pairs ending in 1 come before [1 2]. Their tie is broken by the first element, which puts [2 1] before [3 1].",
      },
      {
        id: "go-sorting-searching-descending",
        prompt: "Which comparator sorts nums in descending order with sort.Slice(nums, less)?",
        choices: [
          { label: "func(i, j int) bool { return nums[i] > nums[j] }", correct: true },
          { label: "func(i, j int) bool { return nums[i] >= nums[j] }" },
          { label: "func(i, j int) bool { return i > j }" },
          { label: "func(i, j int) bool { return nums[i] < nums[j] }" },
        ],
        explain: "less receives two indexes and must report a strict order between the values they select. The >= version claims that equal values are each less than the other, which breaks the contract; i > j compares positions, not values; and < sorts ascending.",
      },
      {
        id: "go-sorting-searching-upper-bound",
        prompt: "What does this print? nums := []int{1, 3, 3, 7}; fmt.Println(sort.Search(len(nums), func(i int) bool { return nums[i] > 3 }))",
        choices: [
          { label: "3", correct: true },
          { label: "1" },
          { label: "2" },
          { label: "4" },
        ],
        explain: "sort.Search returns the first index whose predicate is true. nums[i] > 3 is false for 1, 3 and 3 and first true at index 3, so this finds an upper bound. Use >= 3 to find the first 3, at index 1.",
      },
      {
        id: "go-sorting-searching-not-found",
        prompt: "i := sort.Search(len(nums), func(i int) bool { return nums[i] >= target }); found := nums[i] == target. When does the second statement panic?",
        choices: [
          { label: "When every element is less than target", correct: true },
          { label: "When target is smaller than every element" },
          { label: "When target appears more than once" },
          { label: "Never, because sort.Search always returns a valid index" },
        ],
        explain: "When no element satisfies the predicate, sort.Search returns len(nums), one past the last index, and nums[i] panics. Check i < len(nums) before reading nums[i].",
      },
      {
        id: "go-sorting-searching-left-update",
        prompt: "A lower-bound loop runs while left < right with mid := left + (right-left)/2. When nums[mid] < target, which update keeps it correct?",
        choices: [
          { label: "left = mid + 1", correct: true },
          { label: "left = mid" },
          { label: "right = mid" },
          { label: "right = mid - 1" },
        ],
        explain: "nums[mid] fails the >= target test, so mid and everything before it can be discarded. left = mid would loop forever once right - left is 1, and moving right would discard the answer.",
      },
    ],
  },
  {
    topicId: "go-heaps-union-find",
    id: "go-heaps-union-find-checkpoint",
    title: "Heaps & Union-Find checkpoint",
    summary: "Use container/heap correctly and trace union-find with path compression and union by size.",
    passPct: 100,
    contentVersion: "1.0.0",
    learningObjectives: [
      "Predict container/heap order from Less and always call heap.Push and heap.Pop.",
      "Trace Find and Union with path compression and union by size.",
    ],
    questions: [
      {
        id: "go-heaps-union-find-max-order",
        prompt: "MaxHeap uses Less(i, j) = h[i] > h[j]. What does this print? h := &MaxHeap{4, 9, 2}; heap.Init(h); heap.Push(h, 7); fmt.Println(heap.Pop(h), heap.Pop(h))",
        choices: [
          { label: "9 7", correct: true },
          { label: "2 4" },
          { label: "9 4" },
          { label: "4 9" },
        ],
        explain: "With Less ranking larger values first, heap.Pop always returns the current maximum: 9, then the pushed 7. The original slice order stops mattering after heap.Init.",
      },
      {
        id: "go-heaps-union-find-direct-pop",
        prompt: "MinHeap is the lesson's type. What does this print? h := &MinHeap{5, 1, 3}; heap.Init(h); fmt.Println(h.Pop())",
        choices: [
          { label: "3", correct: true },
          { label: "1" },
          { label: "5" },
        ],
        explain: "heap.Init arranges the slice as [1 5 3]. The type's own Pop only removes the last element, so it returns 3. heap.Pop first swaps the root to the end and then calls it, which is why code must call heap.Pop(h).",
      },
      {
        id: "go-heaps-union-find-task-less",
        prompt: "Each task has a priority p and an id. With a, b := h[i], h[j], which Less makes a min-heap by p that breaks ties by lower id?",
        choices: [
          { label: "if a.p != b.p { return a.p < b.p }; return a.id < b.id", correct: true },
          { label: "return a.p < b.p || a.id < b.id" },
          { label: "if a.p != b.p { return a.p > b.p }; return a.id < b.id" },
        ],
        explain: "The id may decide only when priorities are equal. The || version can call both tasks smaller than each other, for example p 1 id 9 against p 2 id 1, which breaks the heap order. The > version builds a max-heap by priority.",
      },
      {
        id: "go-heaps-union-find-compression",
        prompt: "parent := []int{0, 0, 1, 2}. After the lesson's recursive Find(3) with path compression, what is parent?",
        choices: [
          { label: "[0 0 0 0]", correct: true },
          { label: "[0 0 1 2]" },
          { label: "[0 0 1 0]" },
          { label: "[0 1 2 3]" },
        ],
        explain: "Find(3) recurses through 2 and 1 to the root 0, and each call sets its node's parent to that root on the way back. Nodes 1, 2 and 3 all point directly at 0 afterward.",
      },
      {
        id: "go-heaps-union-find-union-size",
        prompt: "Using the lesson's union by size on 5 nodes: Union(0, 1); Union(2, 3); Union(3, 4); Union(1, 4). What is Find(0) at the end?",
        choices: [
          { label: "2", correct: true },
          { label: "0" },
          { label: "4" },
          { label: "1" },
        ],
        explain: "{0, 1} has root 0 and size 2, while {2, 3, 4} has root 2 and size 3. Union(1, 4) attaches the smaller root 0 under the larger root 2, so every node now finds 2.",
      },
    ],
  },
];
