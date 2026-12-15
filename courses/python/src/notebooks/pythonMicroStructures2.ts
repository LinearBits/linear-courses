import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for pythonMicroCoding sorting/searching and heaps/union-find lessons. */
export const PYTHON_MICRO_STRUCTURES_2: Record<string, NotebookLessonContent> = {
  'python-micro-sorting-keys': {
    definition: {
      keyword: 'SORT KEYS',
      examples: ['numbers.sort()', 'sorted(pairs)', 'key=lambda pair: (pair[0], -pair[1])'],
    },
    anatomy: {
      title: 'Anatomy of a keyed sort',
      lines: [
        { code: 'numbers = [4, 1, 3]' },
        { code: 'numbers.sort()', note: 'mutates, returns None!', tone: 'pink' },
        { code: 'pairs = [(2, 3), (1, 4), (2, 1)]' },
        { code: 'ordered = sorted(pairs,', note: 'brand-new list', tone: 'blue' },
        {
          code: '  key=lambda pair: (pair[0], -pair[1]))',
          note: 'first up, second down',
          tone: 'orange',
        },
        { code: 'print(numbers)', note: 'now [1, 3, 4]', tone: 'green' },
        { code: 'print(ordered)', note: 'ties settled on purpose!', tone: 'purple' },
      ],
      caption:
        'One tuple key spells out the primary order and every tie-breaker, in reading order.',
    },
    verbFlow: {
      title: 'One key, three records',
      format: 'key=lambda pair: (pair[0], -pair[1])',
      verbs: [
        { verb: 'key(…)', value: '(2, 3)', render: '(2, -3)', tone: 'pink' },
        { verb: 'key(…)', value: '(1, 4)', render: '(1, -4)', tone: 'blue' },
        { verb: 'key(…)', value: '(2, 1)', render: '(2, -1)', tone: 'green' },
      ],
      output: '[(1, 4), (2, 3), (2, 1)]',
      caption:
        'Projected keys do the comparing — tuples order left to right, so ties fall to -pair[1].',
    },
    comic: {
      title: 'The minus-sign mirage',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'sorted(pairs, key=lambda p: (p[0], -p[1]))',
          output: '[(1, 4), (2, 3), (2, 1)]',
          bubble: 'A minus in the key flips ANY field downhill!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'sorted(words, key=lambda w: -w)',
          output: "TypeError: bad operand type for unary -: 'str'",
          bubble: "Strings don't negate — my trick was only ever arithmetic!",
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'After result = numbers.sort(), what is result?',
          choices: [
            'The sorted list',
            'A sorted copy of numbers',
            'None',
            'An iterator over sorted values',
          ],
          answerIndex: 2,
          explanation:
            '.sort() mutates the list and returns None — reach for sorted() for a value.',
        },
        {
          prompt: 'With key=lambda p: (p[0], -p[1]), which comes first: (2, 1) or (2, 3)?',
          choices: [
            '(2, 3) — keys (2, -3) < (2, -1)',
            '(2, 1) — the smaller second field wins',
            'They keep their input order',
            'It raises a TypeError',
          ],
          answerIndex: 0,
          explanation:
            'Equal first fields fall to the second key component: -3 < -1, so (2, 3) leads.',
        },
        {
          prompt: 'Which sorts words by length ascending, then alphabetically descending?',
          choices: [
            'words.sort(key=lambda w: (len(w), -w))',
            'words.sort(reverse=True), then words.sort(key=len)',
            'words.sort(key=len, reverse=True)',
            'sorted(words, key=len)[::-1]',
          ],
          answerIndex: 1,
          explanation:
            '-w raises TypeError on strings; two stable sorts — secondary first, primary last — do it.',
        },
      ],
    },
  },
  'python-micro-bisect-bounds': {
    definition: {
      keyword: 'LOWER BOUND',
      examples: [
        'left, right = 0, len(values)',
        'middle = left + (right - left) // 2',
        'bisect_left(values, target)',
      ],
    },
    anatomy: {
      title: 'Anatomy of a lower bound',
      lines: [
        { code: 'left, right = 0, len(values)', note: 'half-open [left, right)', tone: 'pink' },
        { code: 'while left < right:', note: 'empty range = done', tone: 'blue' },
        { code: '    middle = left + (right - left) // 2' },
        {
          code: '    if values[middle] >= target:',
          note: 'the monotonic predicate',
          tone: 'orange',
        },
        { code: '        right = middle', note: 'middle might BE it!', tone: 'green' },
        { code: '    else: left = middle + 1' },
        { code: 'return left', note: 'may equal len(values)!', tone: 'purple' },
      ],
      caption: 'The loop shrinks the half-open range until it pinches the first qualifying index.',
    },
    verbFlow: {
      title: 'lower_bound([1, 3, 3, 7], 3), step by step',
      format: 'shrink [left, right) around the first value >= 3',
      verbs: [
        { verb: '[0, 4)', value: 'values[2] = 3 >= 3', render: 'right = 2', tone: 'pink' },
        { verb: '[0, 2)', value: 'values[1] = 3 >= 3', render: 'right = 1', tone: 'blue' },
        { verb: '[0, 1)', value: 'values[0] = 1 < 3', render: 'left = 1', tone: 'green' },
      ],
      output: '1',
      caption: 'When left meets right the range is empty and the pinch point is the answer.',
    },
    comic: {
      title: 'The insertion-point sting',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'values[bisect_left(values, 3)]',
          output: '3',
          bubble: 'bisect_left FINDS things — index in, treasure out!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'values[bisect_left(values, 9)]',
          output: 'IndexError: list index out of range',
          bubble: 'It handed me len(values) — an insertion slot, not a find!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does bisect_left([1, 3, 3, 7], 3) return?',
          choices: ['0', '1', '2', '3'],
          answerIndex: 1,
          explanation:
            'It returns the first index whose value is >= 3 — just before both existing 3s.',
        },
        {
          prompt: 'lower_bound returns len(values). What happened?',
          choices: [
            'The target sits at the last index',
            'The loop overflowed',
            'Every value is smaller — the target would append at the end',
            'The list was unsorted',
          ],
          answerIndex: 2,
          explanation: 'len(values) is a legal insertion position, so validate it before indexing.',
        },
        {
          prompt: 'Why set right = middle instead of middle - 1 when values[middle] >= target?',
          choices: [
            'middle may itself be the first qualifying index',
            'It avoids an infinite loop',
            'Floor division requires it',
            'It keeps the range inclusive on both ends',
          ],
          answerIndex: 0,
          explanation:
            'The half-open range keeps candidates alive: values[middle] qualified, so it must stay in.',
        },
      ],
    },
  },
  'python-micro-min-heap': {
    definition: {
      keyword: 'MIN HEAP',
      examples: [
        'heapq.heapify(values)',
        'heapq.heappush(heap, 2)',
        'heapq.heappop(heap)',
        'heap[0]',
      ],
    },
    anatomy: {
      title: 'Anatomy of a heapq session',
      lines: [
        { code: 'heap = [5, 1, 3]', note: 'just a list', tone: 'pink' },
        { code: 'heapq.heapify(heap)', note: 'in place — now [1, 5, 3]', tone: 'blue' },
        { code: 'heapq.heappush(heap, 2)', note: 'sifts up in O(log n)', tone: 'orange' },
        { code: 'smallest = heap[0]', note: 'peek without removing', tone: 'green' },
        { code: 'heapq.heappop(heap)', note: 'smallest leaves first!', tone: 'purple' },
      ],
      caption: 'heapq functions guard the invariant — the list itself never fully sorts.',
    },
    nestedCircles: {
      title: 'What a heap really is',
      outer: 'ordinary Python list',
      chain: ['heap invariant: parent <= children', 'heap[0] — the global minimum'],
      aside: 'heapq functions',
      caption: 'Only index zero carries a promise; the rest of the list is merely heap-shaped.',
    },
    comic: {
      title: 'The sorted-list illusion',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'heapq.heapify(heap); heap[0]',
          output: '1',
          bubble: 'heapify sorted my whole list, smallest first!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'print(heap)',
          output: '[1, 5, 3]',
          bubble: 'A five at index one?! Only heap[0] ever made a promise.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'heap = [5, 1, 3]; heapq.heapify(heap). What is heap now?',
          choices: ['[1, 3, 5]', '[5, 1, 3]', '[3, 1, 5]', '[1, 5, 3]'],
          answerIndex: 3,
          explanation: 'heapify only enforces parent <= children — heap-shaped, not sorted.',
        },
        {
          prompt: 'Cheapest way to read the smallest value without removing it?',
          choices: ['heappop it, then push it back', 'sorted(heap)[0]', 'heap[0]', 'min(heap)'],
          answerIndex: 2,
          explanation: 'The invariant pins the minimum at index zero — an O(1) peek.',
        },
        {
          prompt: 'Why keep a heap instead of re-sorting the list after every insert?',
          choices: [
            'Push and pop each cost O(log n); a re-sort costs O(n log n)',
            'Heaps deduplicate values automatically',
            'Sorting would break the list',
            'A heap stores its elements fully sorted anyway',
          ],
          answerIndex: 0,
          explanation: 'A heap does just enough work per update to keep the next minimum on top.',
        },
      ],
    },
  },
  'python-micro-max-heap-negation': {
    definition: {
      keyword: 'MAX BY NEGATION',
      examples: ['heapq.heappush(heap, -value)', '-heap[0]', '-heapq.heappop(heap)'],
    },
    anatomy: {
      title: 'Anatomy of a negated max heap',
      lines: [
        { code: 'heap: list[int] = []', note: 'stores negatives', tone: 'pink' },
        { code: 'heapq.heappush(heap, -value)', note: 'minus going in', tone: 'blue' },
        { code: 'largest = -heap[0]', note: 'minus at the peek', tone: 'orange' },
        { code: 'order.append(-heapq.heappop(heap))', note: 'minus coming out!', tone: 'green' },
        { code: 'print(order)', note: 'prints [5, 3, 2, 1]', tone: 'purple' },
      ],
      caption: 'Every doorway of the min-heap API gets its own minus sign.',
    },
    verbFlow: {
      title: 'One value through the negation door',
      format: 'push -value … heappop … negate back',
      verbs: [
        { verb: 'push -v', value: 'value = 5', render: 'stored -5', tone: 'pink' },
        { verb: 'heappop', value: 'min of [-5, -2, -3, -1]', render: '-5', tone: 'blue' },
        { verb: 'negate', value: '-(-5)', render: '5', tone: 'green' },
      ],
      output: '[5, 3, 2, 1]',
      caption: 'The heap never learns it is a max heap — the minus signs do all the acting.',
    },
    comic: {
      title: 'The forgotten second minus',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: '-heap[0]',
          output: '5',
          bubble: 'Negate going in, negate at the peek — flawless disguise!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'heapq.heappop(heap)',
          output: '-5',
          bubble: 'I skipped the minus on the way out — negative five priorities?!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt:
            'A max heap by negation holds [-5, -2, -3, -1]. What does heapq.heappop(heap) return?',
          choices: ['5', '-5', '-1', '1'],
          answerIndex: 1,
          explanation: 'Pop hands back the stored value — the caller owes it one more minus sign.',
        },
        {
          prompt:
            'Work items are (priority, name): largest priority first, ties by name ascending. Which push?',
          choices: [
            'heappush(heap, (-priority, name))',
            'heappush(heap, (priority, name), reverse=True)',
            'heappush(heap, -(priority, name))',
            'heappush(heap, (priority, -name))',
          ],
          answerIndex: 0,
          explanation:
            'Negate only the numeric primary; heappush has no reverse and strings cannot be negated.',
        },
        {
          prompt: 'With negatives stored, how do you peek at the largest original value?',
          choices: ['heap[0]', 'max(heap)', '-heap[-1]', '-heap[0]'],
          answerIndex: 3,
          explanation:
            'heap[0] is the most negative stored number — its negation is the true maximum.',
        },
      ],
    },
  },
  'python-micro-disjoint-set': {
    definition: {
      keyword: 'UNION-FIND',
      examples: [
        'parent = list(range(size))',
        'root = find(node)',
        'sizes[root_left] += sizes[root_right]',
      ],
    },
    anatomy: {
      title: 'Anatomy of a disjoint set',
      lines: [
        { code: 'parent = list(range(size))', note: 'everyone starts a root', tone: 'pink' },
        { code: 'sizes = [1] * size', note: 'sizes live on roots', tone: 'blue' },
        {
          code: 'parent[node] = parent[parent[node]]',
          note: 'grandparent shortcut!',
          tone: 'orange',
        },
        {
          code: 'if root_left == root_right: return False',
          note: 'already joined, bail',
          tone: 'green',
        },
        { code: 'parent[root_right] = root_left' },
        {
          code: 'sizes[root_left] += sizes[root_right]',
          note: 'only the survivor grows!',
          tone: 'purple',
        },
      ],
      caption: 'Find flattens the path it walks; union hangs the smaller tree under the larger.',
    },
    nestedCircles: {
      title: 'One component, one root',
      outer: 'component {0, 1, 2, 3}',
      chain: ['root 0 — the representative', 'nodes 1, 2, 3 point up'],
      aside: 'sizes[0] = 4',
      caption: 'Every question about a node becomes a question about its root.',
    },
    comic: {
      title: 'The stale size ledger',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'dsu.find(0) == dsu.find(3)',
          output: 'True',
          bubble: 'All four merged — surely every sizes entry says 4 now!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'dsu.sizes[3]',
          output: '1',
          bubble: 'Stale! Size only lives at the surviving root — ask find(3) first.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'After the lab, sizes == [4, 1, 2, 1]. Why does sizes[3] still say 1?',
          choices: [
            'union(2, 3) returned False',
            'Size is only maintained at roots, and 3 is not one',
            'Path compression reset it',
            'The list was copied by value',
          ],
          answerIndex: 1,
          explanation: 'Only the surviving root grows — read sizes[find(node)], never sizes[node].',
        },
        {
          prompt: 'union(a, b) discovers root_left == root_right. What happens?',
          choices: [
            'sizes still gets updated',
            'The shared root is returned',
            'A ValueError is raised',
            'It returns False and touches nothing',
          ],
          answerIndex: 3,
          explanation:
            'Merging a component with itself would double its size — the guard bails first.',
        },
        {
          prompt: 'What does parent[node] = parent[parent[node]] do during find?',
          choices: [
            'Points node at its grandparent, shortening future walks',
            'Swaps node with its parent',
            'Detaches node into a fresh set',
            'Rebalances the whole tree at once',
          ],
          answerIndex: 0,
          explanation:
            'Path halving: each visited node skips a level, so chains flatten over time.',
        },
      ],
    },
  },
  'python-micro-bounded-heapreplace-topk': {
    definition: {
      keyword: 'BOUNDED TOP-K HEAP',
      examples: ['len(heap) < k', 'score > heap[0]', 'heapq.heapreplace(heap, score)'],
    },
    anatomy: {
      title: 'Anatomy of a size-k min-heap filter',
      lines: [
        { code: 'heap: list[int] = []', note: 'holds at most k items', tone: 'blue' },
        { code: 'if len(heap) < k:', note: 'fill initial k slots', tone: 'green' },
        { code: '    heapq.heappush(heap, score)' },
        { code: 'elif score > heap[0]:', note: 'heap[0] is the k-th largest!', tone: 'pink' },
        {
          code: '    heapq.heapreplace(heap, score)',
          note: 'pop min + push score in 1 sift',
          tone: 'orange',
        },
        { code: 'return sorted(heap, reverse=True)', note: 'O(k log k) final order', tone: 'purple' },
      ],
      caption:
        'A min-heap of size k keeps its weakest survivor at index 0 for instant O(1) gatekeeping.',
    },
    comic: {
      title: 'Guard the gate before heapreplace',
      panels: [
        {
          speaker: 'a',
          mood: 'worried',
          code: 'heap = [30, 50, 42]\nheapq.heapreplace(heap, 8)',
          output: 'heap == [8, 50, 42]  # lost 30!',
          bubble: 'I called heapreplace with 8 and it kicked out 30 — 8 should never have entered!',
        },
        {
          speaker: 'b',
          mood: 'happy',
          code: 'if 8 > heap[0]:\n    heapq.heapreplace(heap, 8)',
          output: 'heap == [30, 50, 42]  # untouched',
          bubble: 'heapreplace ALWAYS pops heap[0] first! Check score > heap[0] or use heappushpop.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'When tracking the k largest numbers in a stream, why use a MIN-heap of size k?',
          choices: [
            'Because heapq only supports size-3 heaps',
            'Because heap[0] exposes the smallest of the top k — the exact threshold to beat',
            'Because a min-heap sorts the list in descending order',
            'Because heappush takes O(1) worst-case time',
          ],
          answerIndex: 1,
          explanation:
            'The weakest member of the top k sits at heap[0], letting you test whether a new item belongs in O(1) time.',
        },
        {
          prompt: 'How do `heapreplace(h, x)` and `heappushpop(h, x)` differ when `x < h[0]`?',
          choices: [
            'heapreplace still pops h[0] and inserts x; heappushpop returns x and leaves h unchanged',
            'They behave identically for every x',
            'heappushpop raises IndexError when x < h[0]',
            'heapreplace leaves h unchanged when x < h[0]',
          ],
          answerIndex: 0,
          explanation:
            'heapreplace pops first unconditionally, whereas heappushpop conceptually pushes first so a smaller x comes right back out.',
        },
        {
          prompt: 'What is the time and extra-space cost of filtering n streamed items through a size-k heap?',
          choices: [
            'O(n log n) time, O(n) space',
            'O(n * k) time, O(1) space',
            'O(n log k) time, O(k) space',
            'O(k log n) time, O(n) space',
          ],
          answerIndex: 2,
          explanation:
            'Each of the n items triggers at most one O(log k) sift on a list whose length never exceeds k.',
        },
      ],
    },
  },
};
