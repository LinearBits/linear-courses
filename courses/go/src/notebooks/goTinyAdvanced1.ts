import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for goLangTinyAdvanced lessons 1-7 (stacks/queues, sorting, heap). */
export const GO_TINY_ADVANCED_1: Record<string, NotebookLessonContent> = {
  'go-tiny-slice-stack': {
    definition: {
      keyword: 'SLICE STACK',
      examples: [
        'stack = append(stack, x)',
        'top := stack[len(stack)-1]',
        'stack = stack[:len(stack)-1]',
      ],
    },
    anatomy: {
      title: 'Anatomy of a slice stack',
      lines: [
        { code: 'stack := make([]int, 0)', note: 'an empty typed stack', tone: 'pink' },
        { code: 'for _, value := range []int{3, 1, 4} {' },
        { code: '  stack = append(stack, value)', note: 'push = append at end', tone: 'blue' },
        { code: '}' },
        { code: 'top := stack[len(stack)-1]', note: 'peek, never remove', tone: 'green' },
        { code: 'stack = stack[:len(stack)-1]', note: 'pop by shortening!', tone: 'orange' },
        { code: 'fmt.Println(top, stack)', note: 'top is 4, rest [3 1]', tone: 'purple' },
      ],
      caption:
        'Push at the end, peek the last index, pop by reslicing — one slice is the whole stack.',
    },
    comic: {
      title: 'The empty pop',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'top := stack[len(stack)-1]',
          output: '4',
          bubble: 'The end of the slice is always my top — peek then pop!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'empty[len(empty)-1]',
          output: 'panic: index out of range [-1]',
          bubble: 'Nobody checked len first — Go panics instead of inventing a top!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why is the slice end the natural stack top?',
          choices: [
            'The front of a slice is read-only in Go',
            'append and reslicing at the end are efficient',
            'Slices can only grow at index 0',
            'Go sorts slices automatically',
          ],
          answerIndex: 1,
          explanation: 'Push (append) and pop (reslice) at the end run in amortized constant time.',
        },
        {
          prompt: 'What happens when you peek or pop an empty stack?',
          choices: [
            'Go returns the zero value',
            'The slice grows by one',
            'The program panics with an index error',
            'nil is returned silently',
          ],
          answerIndex: 2,
          explanation: 'Go deliberately exposes invalid stack access as a panic — check len first.',
        },
        {
          prompt: 'What can a stack element be?',
          choices: [
            'Any algorithm state: index, pointer, pair, or struct',
            'Only int values',
            'Only comparable types',
            'Only pointers to heap objects',
          ],
          answerIndex: 0,
          explanation: 'A stack frame can carry any state, including multi-field structs.',
        },
      ],
    },
  },
  'go-tiny-conditional-queue': {
    definition: {
      keyword: 'TWO GUARDS',
      examples: ['for len(queue) > 0', 'if !seen[next]', 'queue = append(queue, next)'],
    },
    anatomy: {
      title: 'Anatomy of a guarded BFS queue',
      lines: [
        { code: 'queue := []int{0}', note: 'seed the frontier', tone: 'pink' },
        { code: 'seen := map[int]bool{0: true}', note: 'seed marked seen', tone: 'blue' },
        { code: 'for len(queue) > 0 {', note: 'guard every pop!', tone: 'green' },
        { code: '  queue = queue[1:]', note: 'pop the front', tone: 'orange' },
        { code: '  …' },
        { code: '    seen[next] = true', note: 'mark BEFORE pushing!', tone: 'purple' },
        { code: '    queue = append(queue, next)', note: 'push only unseen', tone: 'pink' },
      ],
      caption: 'Two conditions run the whole queue: non-empty guards pops, unseen guards pushes.',
    },
    comic: {
      title: 'The double enqueue',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'seen[next] = true // then push',
          output: '[0 1 2 3]',
          bubble: 'Mark on push: every node enters the queue exactly once!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'seen[node] = true // at pop time',
          output: '[0 1 2 3 3]',
          bubble: 'Marking at pop let BOTH parents enqueue node 3. Twice the work!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What guards every pop from the queue?',
          choices: [
            'if !seen[next]',
            'recover() around the loop',
            'a nil check on the graph',
            'the loop condition len(queue) > 0',
          ],
          answerIndex: 3,
          explanation: 'The non-empty condition proves a front item exists before each pop.',
        },
        {
          prompt: 'When should a state be marked seen?',
          choices: [
            'When it is popped from the queue',
            'After the BFS finishes',
            'Before it is appended to the queue',
            'Only for the start node',
          ],
          answerIndex: 2,
          explanation: 'Marking at pop time allows several parents to enqueue the same state.',
        },
        {
          prompt: 'You switch the queued state from int to a struct. What changes?',
          choices: [
            'Nothing about the two queue operations',
            'append no longer works on the queue',
            'The loop guard becomes recursive',
            'You must use channels instead',
          ],
          answerIndex: 0,
          explanation: 'Pop-when-non-empty and push-when-unseen stay identical for any state type.',
        },
      ],
    },
  },
  'go-tiny-head-index-queue': {
    definition: {
      keyword: 'HEAD INDEX',
      examples: ['queue := []int{start}', 'node := queue[head]', 'queue = append(queue, next)'],
    },
    anatomy: {
      title: 'Anatomy of a head-index queue',
      lines: [
        { code: 'queue := []int{0}', note: 'seed with the start', tone: 'pink' },
        { code: 'distance[0] = 0', note: 'start is distance 0', tone: 'blue' },
        {
          code: 'for head := 0; head < len(queue); head++ {',
          note: 'head chases the tail!',
          tone: 'green',
        },
        { code: '  node := queue[head]', note: 'dequeue, no shifting', tone: 'orange' },
        { code: '  …' },
        {
          code: '    distance[next] = distance[node] + 1',
          note: 'one level deeper',
          tone: 'purple',
        },
        { code: '    queue = append(queue, next)', note: 'enqueue at the tail', tone: 'pink' },
      ],
      caption: 'The queue only grows; an integer head walks forward and reads each value once.',
    },
    comic: {
      title: 'The greedy backing array',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'node := queue[head]; head++',
          output: '[0 1 1 2]',
          bubble: 'O(1) pops with zero shifting — this queue flies!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'head == 1_000_000',
          output: 'popped: 1_000_000  freed: 0',
          bubble: 'The head moved on, but the backing array kept every single value!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'How does the head-index queue dequeue?',
          choices: [
            'It copies the slice on every pop',
            'It reads queue[head] and advances head',
            'It calls a Dequeue method',
            'It swaps the front and back elements',
          ],
          answerIndex: 1,
          explanation: 'Appending at the tail and advancing a head gives a direct FIFO queue.',
        },
        {
          prompt: 'Why mark a state visited at enqueue time?',
          choices: [
            'To keep the slice sorted',
            'To let the GC free the state sooner',
            'To make distance[0] equal 0',
            'So duplicate parents cannot add it twice',
          ],
          answerIndex: 3,
          explanation: 'Marking when enqueuing blocks a second parent from re-adding the state.',
        },
        {
          prompt: 'What risk does a long-lived head-index queue carry?',
          choices: [
            'It retains its old backing array',
            'It loses FIFO order over time',
            'It panics after 1024 items',
            'append stops working past the head',
          ],
          answerIndex: 0,
          explanation: 'Consumed slots stay referenced; compact the slice when head grows large.',
        },
      ],
    },
  },
  'go-tiny-monotonic-deque': {
    definition: {
      keyword: 'MONOTONIC DEQUE',
      examples: ['deque[0] <= right-k', 'nums[deque[last]] <= nums[right]', 'deque = deque[1:]'],
    },
    anatomy: {
      title: 'Anatomy of a monotonic deque',
      lines: [
        { code: 'deque := make([]int, 0)', note: 'holds indices, not values', tone: 'pink' },
        { code: 'for right := range nums {', note: 'slide the window', tone: 'blue' },
        { code: '  …' },
        { code: '    deque = deque[1:]', note: 'expired front leaves', tone: 'orange' },
        { code: '    deque = deque[:len(deque)-1]', note: 'dominated back leaves!', tone: 'green' },
        { code: '  deque = append(deque, right)', note: 'each index enters once', tone: 'purple' },
        {
          code: '  answer = append(answer, nums[deque[0]])',
          note: 'front is the max',
          tone: 'pink',
        },
      ],
      caption: 'The front answers the current window; the back is where weaker candidates die.',
    },
    comic: {
      title: 'The unguarded k',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'maxWindows(nums, 3)',
          output: '[3 3 5 5 6 7]',
          bubble: 'Sliding maximums in O(n) — every window answered!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'maxWindows(nums, 99)',
          output: 'panic: makeslice: cap out of range',
          bubble: 'k > len(nums) made my answer capacity negative. Guard k first!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why is the whole scan O(n)?',
          choices: [
            'The deque is kept sorted with quicksort',
            'Windows overlap by exactly one element',
            'Each index enters and leaves the deque at most once',
            'Go optimizes nested loops away',
          ],
          answerIndex: 2,
          explanation: 'One entry and one exit per index bounds the total work linearly.',
        },
        {
          prompt: 'How do front and back removals differ?',
          choices: [
            'Front expires by position; back is pruned by value',
            'Both expire by position',
            'Both are pruned by value',
            'The back never shrinks',
          ],
          answerIndex: 0,
          explanation: 'The front leaves the window by index; the back loses on value comparison.',
        },
        {
          prompt: 'Why store indices instead of values?',
          choices: [
            'Slices cannot hold duplicate values',
            'Indices keep both the value and its window lifetime',
            'Values would overflow int',
            'append only accepts indices',
          ],
          answerIndex: 1,
          explanation: 'An index recovers the value via nums and also tells you when it expires.',
        },
      ],
    },
  },
  'go-tiny-sort-apis': {
    definition: {
      keyword: 'COMPARATORS',
      examples: [
        'sort.Ints(nums)',
        'sort.Slice(values, func(i, j int) bool)',
        'if a.x == b.x { return a.y < b.y }',
      ],
    },
    anatomy: {
      title: 'Anatomy of a custom sort',
      lines: [
        { code: 'sort.Ints(nums)', note: 'primitives sort in place', tone: 'pink' },
        {
          code: 'sort.Slice(pairs, func(i, j int) bool {',
          note: 'you define the order',
          tone: 'blue',
        },
        {
          code: '  if pairs[i].First == pairs[j].First {',
          note: 'ties need a rule!',
          tone: 'green',
        },
        {
          code: '    return pairs[i].Second < pairs[j].Second',
          note: 'Second decides the tie',
          tone: 'orange',
        },
        { code: '  }' },
        {
          code: '  return pairs[i].First < pairs[j].First',
          note: 'First decides otherwise',
          tone: 'purple',
        },
        { code: '})' },
      ],
      caption:
        'Helpers cover primitives; sort.Slice takes your comparator — tie-breakers included.',
    },
    comic: {
      title: 'The two-faced comparator',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'return p[i].First <= p[j].First',
          output: '[{1 4} {2 1} {2 3}]',
          bubble: 'Looks sorted to me, so <= must be a fine less!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'less(1, 2) && less(2, 1)',
          output: 'true',
          bubble: 'Tied Firsts are each "less" than the other. That breaks the sort contract!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does sort.Ints do with the slice you pass?',
          choices: [
            'Returns a sorted copy',
            'Sorts it in place',
            'Sorts only the first half',
            'Allocates a new array and swaps it in',
          ],
          answerIndex: 1,
          explanation: 'Go sorting helpers mutate the supplied slice directly.',
        },
        {
          prompt: 'How does a sort.Slice comparator see the elements?',
          choices: [
            'As value parameters a and b',
            'Through a channel of pairs',
            'By closing over the slice at indices i and j',
            'Via reflection struct tags',
          ],
          answerIndex: 2,
          explanation: 'The func closes over the slice and compares elements at i and j.',
        },
        {
          prompt: 'A comparator where less(a,b) and less(b,a) are both true is…',
          choices: [
            'Fine — Go resolves the conflict',
            'What sort.SliceStable expects',
            'Faster than a strict less',
            'Invalid — every tie must resolve consistently',
          ],
          answerIndex: 3,
          explanation: 'An inconsistent comparator gives an unspecified, possibly scrambled order.',
        },
      ],
    },
  },
  'go-tiny-binary-search-bounds': {
    definition: {
      keyword: 'LOWER BOUND',
      examples: [
        'left, right := 0, len(nums)',
        'mid := left + (right-left)/2',
        'sort.Search(n, predicate)',
      ],
    },
    anatomy: {
      title: 'Anatomy of a lower bound',
      lines: [
        { code: 'left, right := 0, len(nums)', note: 'half-open [left, right)', tone: 'pink' },
        { code: 'for left < right {', note: 'run until they meet', tone: 'blue' },
        { code: '  mid := left + (right-left)/2', note: 'overflow-safe midpoint', tone: 'green' },
        { code: '  if nums[mid] >= target {', note: 'the monotonic predicate', tone: 'orange' },
        { code: '    right = mid', note: 'mid may be the answer!', tone: 'purple' },
        { code: '  } else { left = mid + 1 }', note: 'mid can never be it', tone: 'pink' },
        { code: 'return left', note: 'first index where true', tone: 'blue' },
      ],
      caption:
        'Hand loop and sort.Search agree: return the first index where the predicate is true.',
    },
    comic: {
      title: 'The flip-flop predicate',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'return nums[i] >= 4',
          output: '3',
          bubble: 'False, false, false, TRUE — sort.Search lands right on the flip!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'return nums[i] != 3',
          output: '3',
          bubble: 'It said 3, but index 0 was already true. Flip-flops break the search!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why use half-open bounds [left, right)?',
          choices: [
            'They avoid the most common off-by-one errors',
            'They halve memory usage',
            'Go requires them for slices',
            'They make the loop run backwards',
          ],
          answerIndex: 0,
          explanation: 'The half-open contract keeps the loop and its exit condition simple.',
        },
        {
          prompt: 'lowerBound returns len(nums). What does that mean?',
          choices: [
            'The last element matched the target',
            'The slice was unsorted',
            'No element satisfied the predicate',
            'An integer overflow occurred',
          ],
          answerIndex: 2,
          explanation: 'len(nums) is a valid result, so validate before indexing with it.',
        },
        {
          prompt: 'What must a sort.Search predicate look like over the range?',
          choices: [
            'True then false then true',
            'Alternating on each index',
            'Random but deterministic',
            'False for a prefix, then true for the rest',
          ],
          answerIndex: 3,
          explanation: 'If the predicate flips more than once, the result has no useful meaning.',
        },
      ],
    },
  },
  'go-tiny-container-heap': {
    definition: {
      keyword: 'FIVE METHODS',
      examples: ['type MinHeap []int', 'h[i] < h[j]', 'heap.Pop(&h).(int)'],
    },
    anatomy: {
      title: 'Anatomy of a min-heap',
      lines: [
        { code: 'type MinHeap []int', note: 'storage is your slice', tone: 'pink' },
        {
          code: 'func (h MinHeap) Less(i, j int) bool',
          note: 'h[i] < h[j]: min first!',
          tone: 'blue',
        },
        {
          code: 'func (h *MinHeap) Push(value interface{})',
          note: 'pointer receiver: length changes',
          tone: 'green',
        },
        { code: '  *h = append(*h, value.(int))', note: 'assert, then append', tone: 'orange' },
        { code: '  …' },
        { code: 'heap.Init(h)', note: 'library sifts your slice', tone: 'purple' },
        {
          code: 'order = append(order, heap.Pop(h).(int))',
          note: 'pop the minimum!',
          tone: 'pink',
        },
      ],
      caption: 'You supply five small methods; container/heap supplies all the balancing.',
    },
    nestedCircles: {
      title: 'Who wraps whom in a heap',
      outer: 'container/heap',
      chain: ['MinHeap methods', '[]int storage'],
      aside: 'Less ordering rule',
      caption: 'heap.Push and heap.Pop drive your five methods, which sit over one plain slice.',
    },
    comic: {
      title: 'The DIY Pop',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'heap.Pop(h).(int)',
          output: '1',
          bubble: 'The package call sifts first — I always get the minimum!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'h.Pop()',
          output: '5',
          bubble: 'My own Pop grabbed the slice end — 5 is the MAX, not the min!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why do Push and Pop use pointer receivers?',
          choices: [
            'To satisfy fmt.Stringer',
            'They change the slice length',
            'Value receivers are illegal in Go',
            'To avoid type assertions',
          ],
          answerIndex: 1,
          explanation: 'Growing or shrinking the slice must be visible through the pointer.',
        },
        {
          prompt: 'How do you remove the minimum correctly?',
          choices: [
            'Call h.Pop() directly',
            'Reslice with h = h[1:]',
            'Sort the slice, then take h[0]',
            'Call heap.Pop(h) and assert the type',
          ],
          answerIndex: 3,
          explanation: 'Your Pop only handles the slice end; heap.Pop does the sifting for you.',
        },
        {
          prompt: 'The assertion type does not match what was pushed. What happens?',
          choices: [
            'The assertion panics at runtime',
            'Go converts the value silently',
            'The heap re-sorts itself',
            'A compile error appears',
          ],
          answerIndex: 0,
          explanation: 'Interface assertions must match the exact type placed in the heap.',
        },
      ],
    },
  },
};
