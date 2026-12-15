import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for javaMicroCoding sorting/searching and heaps/union-find lessons. */
export const JAVA_MICRO_STRUCTURES_2: Record<string, NotebookLessonContent> = {
  'java-micro-sort-apis-comparators': {
    definition: {
      keyword: 'EXPLICIT ORDER',
      examples: [
        'Arrays.sort(values)',
        'words.sort(comparator)',
        '.thenComparing(Comparator.naturalOrder())',
      ],
    },
    anatomy: {
      title: 'Anatomy of a deterministic sort',
      lines: [
        { code: 'int[] values = {4, 1, 2};', note: 'plain ints, natural order', tone: 'pink' },
        { code: 'Arrays.sort(values);', note: 'mutates in place!', tone: 'blue' },
        { code: 'Comparator<String> order =' },
        {
          code: '  Comparator.comparingInt(String::length)',
          note: 'primary key first',
          tone: 'orange',
        },
        {
          code: '    .thenComparing(Comparator.naturalOrder());',
          note: 'tie-breaker!',
          tone: 'green',
        },
        { code: 'words.sort(order);', note: 'lists take comparators', tone: 'purple' },
        { code: 'System.out.println(words);' },
      ],
      caption:
        'One call for primitives, one comparator sentence for objects — ties never left to luck.',
    },
    verbFlow: {
      title: 'The comparator decides, key by key',
      format: 'comparingInt(length).thenComparing(natural)',
      verbs: [
        { verb: 'key', value: 'pear=4  fig=3  kiwi=4', render: 'fig sorts first', tone: 'pink' },
        { verb: 'tie', value: 'pear vs kiwi, both 4', render: 'kiwi before pear', tone: 'blue' },
        {
          verb: 'place',
          value: 'sort() rewrites the list',
          render: '[fig, kiwi, pear]',
          tone: 'green',
        },
      ],
      output: '[fig, kiwi, pear]',
      caption: 'The primary key builds the groups; the tie-breaker settles order inside each one.',
    },
    comic: {
      title: 'The vanishing original',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'List<String> sorted = words; sorted.sort(order);',
          output: '[fig, kiwi, pear]',
          bubble: 'Sorted my copy — the original words list is safe with me!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'System.out.println(words);',
          output: '[fig, kiwi, pear]',
          bubble: 'That was a second NAME, not a second list — my original order is gone!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Sorting {"pear", "fig", "kiwi"} by length, then natural order — what prints?',
          choices: [
            '[fig, kiwi, pear]',
            '[fig, pear, kiwi]',
            '[kiwi, pear, fig]',
            '[pear, fig, kiwi]',
          ],
          answerIndex: 0,
          explanation:
            'fig is shortest; kiwi and pear tie at 4 letters, so the alphabet puts kiwi first.',
        },
        {
          prompt: 'Which comparator sorts by descending length but keeps alphabetical ties?',
          choices: [
            'comparingInt(String::length).thenComparing(naturalOrder()).reversed()',
            'comparingInt(String::length).reversed().thenComparing(naturalOrder())',
            '(a, b) -> b.length() - a.length()',
            'Comparator.naturalOrder().reversed()',
          ],
          answerIndex: 1,
          explanation:
            'reversed() must wrap only the length key; reversing after thenComparing flips the ties too.',
        },
        {
          prompt:
            'A caller still needs the original order of values after you sort. What do you do?',
          choices: [
            'Nothing — Arrays.sort returns a fresh copy',
            'Call Arrays.sort twice to undo it',
            'Print the array before sorting it',
            'Sort a copy, e.g. Arrays.sort(values.clone())',
          ],
          answerIndex: 3,
          explanation:
            'Sorting mutates its argument in place; cloning first is what protects the caller.',
        },
      ],
    },
  },
  'java-micro-binary-search-bounds': {
    definition: {
      keyword: 'LOWER BOUND',
      examples: [
        'int left = 0, right = values.length;',
        'int middle = left + (right - left) / 2;',
        'right = middle;',
      ],
    },
    anatomy: {
      title: 'Anatomy of a lower-bound search',
      lines: [
        {
          code: 'int left = 0, right = values.length;',
          note: 'answer lives inside!',
          tone: 'pink',
        },
        { code: 'while (left < right) {', note: 'empty range = done', tone: 'blue' },
        {
          code: '  int middle = left + (right - left) / 2;',
          note: 'overflow-safe midpoint!',
          tone: 'orange',
        },
        {
          code: '  if (values[middle] < target) left = middle + 1;',
          note: 'middle proven too small',
          tone: 'green',
        },
        { code: '  else right = middle;', note: 'middle still in the running', tone: 'purple' },
        { code: '}' },
        { code: 'return left;' },
      ],
      caption: 'Each turn of the loop deletes a proven-impossible half and keeps everything else.',
    },
    nestedCircles: {
      title: 'Where the answer hides',
      outer: 'values, fully sorted',
      chain: ['[left, right) candidates', 'the lower bound'],
      aside: 'discarded halves',
      caption: 'The answer never leaves the shrinking half-open window — that is the whole proof.',
    },
    verbFlow: {
      title: 'Searching for 3 in {1, 3, 3, 7}',
      format: 'lowerBound({1, 3, 3, 7}, 3)',
      verbs: [
        { verb: 'probe 2', value: 'values[2] = 3, not < 3', render: 'right = 2', tone: 'pink' },
        { verb: 'probe 1', value: 'values[1] = 3, not < 3', render: 'right = 1', tone: 'blue' },
        { verb: 'probe 0', value: 'values[0] = 1 < 3', render: 'left = 1', tone: 'green' },
      ],
      output: 'left == right == 1 → return 1',
      caption: 'Every probe collapses half the window until left meets right on the FIRST 3.',
    },
    comic: {
      title: 'The phantom index',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'int spot = lowerBound(values, 9);',
          output: '4',
          bubble: 'Index 4 — lowerBound found where my 9 lives!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'System.out.println(values[spot]);',
          output: 'ArrayIndexOutOfBoundsException: Index 4 out of bounds for length 4',
          bubble: '4 means "insert at the end" — nobody actually lives there!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does lowerBound({1, 3, 3, 7}, 3) return?',
          choices: ['0', '1', '2', '4'],
          answerIndex: 1,
          explanation:
            'Index 1 is the first position whose value is not less than 3 — the first match, not any match.',
        },
        {
          prompt: 'Why compute the midpoint as left + (right - left) / 2?',
          choices: [
            'It rounds toward the right half',
            'It avoids integer division',
            'left + right could overflow int',
            'It makes the loop terminate sooner',
          ],
          answerIndex: 2,
          explanation:
            'For huge indices left + right can exceed Integer.MAX_VALUE; the rewritten form cannot.',
        },
        {
          prompt: 'lowerBound returns values.length. What is true?',
          choices: [
            'Every element is less than the target',
            'The array was not sorted',
            'The target sits at the last index',
            'The search crashed',
          ],
          answerIndex: 0,
          explanation:
            'length is the "insert at the very end" position — check for it before indexing.',
        },
      ],
    },
  },
  'java-micro-min-priority-queue': {
    definition: {
      keyword: 'MIN HEAP',
      examples: ['new PriorityQueue<Integer>()', 'heap.element()', 'heap.poll()'],
    },
    anatomy: {
      title: 'Anatomy of a min heap',
      lines: [
        { code: 'PriorityQueue<Integer> heap =' },
        { code: '  new PriorityQueue<>();', note: 'no comparator = min first', tone: 'pink' },
        {
          code: 'heap.add(5); heap.add(1); heap.add(2);',
          note: 'push order is noise',
          tone: 'blue',
        },
        {
          code: 'System.out.println(heap.element());',
          note: 'peek min, stays put',
          tone: 'orange',
        },
        { code: 'while (!heap.isEmpty()) {' },
        { code: '  System.out.print(heap.poll());', note: 'remove min, re-settle!', tone: 'green' },
        {
          code: '  System.out.print(heap.isEmpty() ? "\\n" : " ");',
          note: 'newline after the last',
          tone: 'purple',
        },
      ],
      caption: 'Three pushes in any order — the heap quietly keeps the smallest on top.',
    },
    verbFlow: {
      title: 'Draining the heap sorts it',
      format: 'add 5, add 1, add 2 → poll, poll, poll',
      verbs: [
        { verb: 'poll', value: 'heap holds {1, 2, 5}', render: '1', tone: 'pink' },
        { verb: 'poll', value: 'heap holds {2, 5}', render: '2', tone: 'blue' },
        { verb: 'poll', value: 'heap holds {5}', render: '5', tone: 'green' },
      ],
      output: '1 2 5',
      caption: 'Repeated polling IS the sorted order — the heap re-settles after every removal.',
    },
    comic: {
      title: 'The sorted illusion',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'System.out.println(heap.element());',
          output: '1',
          bubble: 'Smallest on top — surely the whole queue is sorted inside!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'System.out.println(heap);',
          output: '[1, 5, 2]',
          bubble: 'Only the TOP is ordered — poll() is the only sorted exit!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'After add(5), add(1), add(2), what does heap.element() do?',
          choices: [
            'Returns 1 and leaves it queued',
            'Returns 1 and removes it',
            'Returns 5, the first pushed',
            'Returns 2, the last pushed',
          ],
          answerIndex: 0,
          explanation: 'element() peeks the minimum in O(1); only poll() actually removes it.',
        },
        {
          prompt: 'Which of these PriorityQueue operations costs O(log n)?',
          choices: ['element()', 'isEmpty()', 'poll()', 'size()'],
          answerIndex: 2,
          explanation: 'Removing the top forces a reheapify; peeking at the top is constant time.',
        },
        {
          prompt: 'You need every value in ascending order. Which idiom is correct?',
          choices: [
            'for (int v : heap) collect v',
            'Poll in a loop until isEmpty()',
            'Print heap.toString()',
            'heap.stream() without sorting',
          ],
          answerIndex: 1,
          explanation:
            'Iteration walks the raw backing array; only repeated polling yields priority order.',
        },
      ],
    },
  },
  'java-micro-max-priority-queue': {
    definition: {
      keyword: 'MAX HEAP',
      examples: ['new PriorityQueue<>(Comparator.reverseOrder())', 'heap.element()', 'heap.poll()'],
    },
    anatomy: {
      title: 'Anatomy of a max heap',
      lines: [
        { code: 'PriorityQueue<Integer> heap =' },
        {
          code: '  new PriorityQueue<>(Comparator.reverseOrder());',
          note: 'the one-line difference!',
          tone: 'pink',
        },
        { code: 'heap.add(2); heap.add(5);', note: 'same push as ever', tone: 'blue' },
        { code: 'heap.add(1); heap.add(3);' },
        { code: 'System.out.println(heap.element());', note: 'peek: 5 wins now', tone: 'orange' },
        { code: 'System.out.print(heap.poll());', note: 'drains 5, 3, 2, 1', tone: 'green' },
      ],
      caption: 'Every queue operation is unchanged — only the comparator picked a new champion.',
    },
    nestedCircles: {
      title: 'Where "max" actually lives',
      outer: 'PriorityQueue<Integer>',
      chain: ['Comparator.reverseOrder()', 'largest = highest priority'],
      aside: 'add / element / poll unchanged',
      caption: 'The heap machinery never changes — the comparator alone decides who wins the top.',
    },
    verbFlow: {
      title: 'Same drain loop, opposite direction',
      format: 'add 2, 5, 1, 3 → poll until empty',
      verbs: [
        { verb: 'peek', value: 'element() looks only', render: '5 (still queued)', tone: 'pink' },
        { verb: 'poll', value: 'largest leaves first', render: '5, then 3', tone: 'blue' },
        { verb: 'poll', value: 're-settles each time', render: '2, then 1', tone: 'green' },
      ],
      output: '5 3 2 1',
      caption: 'Reverse the comparator and the exact same drain loop walks downhill.',
    },
    comic: {
      title: 'The overflow coup',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'new PriorityQueue<>((x, y) -> y - x)',
          output: '5 3 2 1',
          bubble: 'Subtraction flips the order — who needs reverseOrder()?',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'heap.add(Integer.MIN_VALUE); heap.add(1);',
          output: 'heap.element() → -2147483648',
          bubble: '1 - MIN_VALUE wrapped negative — my max heap crowned the minimum!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What single change turns the min-heap snippet into a max heap?',
          choices: [
            'Poll from the tail instead of the head',
            'Construct with Comparator.reverseOrder()',
            'Call Collections.reverse(heap) once',
            'Add values in descending order',
          ],
          answerIndex: 1,
          explanation:
            'Priority direction lives in the comparator; every queue operation stays identical.',
        },
        {
          prompt: 'With reverseOrder() and adds 2, 5, 1, 3 — what are the first two polls?',
          choices: ['1 then 2', '2 then 5', '5 then 3', '3 then 5'],
          answerIndex: 2,
          explanation: 'A max heap surrenders the largest remaining value on every poll.',
        },
        {
          prompt: 'Why is (x, y) -> y - x a risky max-heap comparator?',
          choices: [
            'Subtraction can overflow int and misorder extremes',
            'Lambdas cannot be used as comparators',
            'It builds a min heap instead',
            'It boxes each value twice',
          ],
          answerIndex: 0,
          explanation:
            '1 - Integer.MIN_VALUE wraps negative, so the comparison lies exactly at the extremes.',
        },
      ],
    },
  },
  'java-micro-disjoint-set': {
    definition: {
      keyword: 'UNION-FIND',
      examples: [
        'parent[node] = node',
        'parent[node] = find(parent[node])',
        'parent[rootRight] = rootLeft',
      ],
    },
    anatomy: {
      title: 'Anatomy of a disjoint-set union',
      lines: [
        {
          code: 'parent[node] = node; size[node] = 1;',
          note: 'everyone starts alone',
          tone: 'pink',
        },
        { code: 'if (parent[node] != node)' },
        { code: '  parent[node] = find(parent[node]);', note: 'compress the trail!', tone: 'blue' },
        {
          code: 'if (size[rootLeft] < size[rootRight]) {',
          note: 'left root smaller?',
          tone: 'orange',
        },
        { code: '  /* swap rootLeft and rootRight */ }', note: 'bigger root stays boss' },
        { code: 'parent[rootRight] = rootLeft;', note: 'smaller tree hops under', tone: 'green' },
        {
          code: 'size[rootLeft] += size[rootRight];',
          note: 'only roots track size!',
          tone: 'purple',
        },
        { code: 'return find(left) == find(right);' },
      ],
      caption: 'Two tiny arrays — parent links elect a boss, sizes keep the ladders short.',
    },
    nestedCircles: {
      title: 'One component after three unions',
      outer: 'component {0, 1, 2, 3}',
      chain: ['root: find(0)', 'size[root] = 4'],
      aside: 'node 4: still its own root',
      caption: 'find() climbs to the root; after compression every member points straight at it.',
    },
    verbFlow: {
      title: 'Three unions build one component',
      format: 'union(0,1) → union(1,2) → union(2,3)',
      verbs: [
        { verb: 'union(0, 1)', value: 'roots 0 and 1 differ', render: 'size[0] = 2', tone: 'pink' },
        {
          verb: 'union(1, 2)',
          value: 'find(1) = 0, absorbs 2',
          render: 'size[0] = 3',
          tone: 'blue',
        },
        {
          verb: 'union(2, 3)',
          value: 'find(2) = 0, absorbs 3',
          render: 'size[0] = 4',
          tone: 'green',
        },
      ],
      output: 'connected(0, 3) → true',
      caption: 'Unions always link root to root — the head-count piles up at the representative.',
    },
    comic: {
      title: 'The stale head-count',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'System.out.println(dsu.size[0]);',
          output: '4',
          bubble: 'size[anyMember] tells me the gang size — easy!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'System.out.println(dsu.size[3]);',
          output: '1',
          bubble: 'Node 3 never led anyone — only the ROOT keeps the head-count!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'dsu.size[3] reads 1 even though node 3 sits in a 4-node component. Why?',
          choices: [
            'Only roots keep a valid component size',
            'Path compression reset it to 1',
            'union(2, 3) failed silently',
            'size[] counts edges, not nodes',
          ],
          answerIndex: 0,
          explanation:
            'union only updates the winning root; read size[find(node)] for the real total.',
        },
        {
          prompt: 'What does path compression do during find?',
          choices: [
            'Sorts the parent array',
            'Re-points visited nodes straight at the root',
            'Merges two different components',
            'Halves every size entry',
          ],
          answerIndex: 1,
          explanation:
            'After one find, every node on the walked path links directly to the representative.',
        },
        {
          prompt: 'Why does union attach the smaller root under the larger?',
          choices: [
            'To keep the parent array sorted',
            'To make union return true more often',
            'To keep trees shallow so find stays cheap',
            'To save one int of memory',
          ],
          answerIndex: 2,
          explanation:
            'Union by size bounds tree height at O(log n) even before compression helps.',
        },
      ],
    },
  },
  'java-micro-safe-comparator-chaining': {
    definition: {
      keyword: 'OVERFLOW-SAFE SORT',
      examples: [
        'Integer.compare(left, right)',
        'Comparator.comparingInt(f)',
        '.thenComparingInt(f)',
      ],
    },
    anatomy: {
      title: 'Anatomy of an overflow-proof comparator chain',
      lines: [
        {
          code: 'Comparator.comparingInt((int[] span) -> span[0])',
          note: 'unboxed int primary key',
          tone: 'pink',
        },
        {
          code: '  .thenComparingInt(span -> span[1])',
          note: 'tie-break end without boxing',
          tone: 'blue',
        },
        {
          code: 'Comparator.comparingInt((Job job) -> job.deadline)',
          note: 'earliest deadline first',
          tone: 'orange',
        },
        {
          code: '  .thenComparing((l, r) -> Integer.compare(r.weight, l.weight))',
          note: 'descending weight, zero overflow!',
          tone: 'green',
        },
        {
          code: '  .thenComparing(job -> job.id)',
          note: 'lexicographic final tie-break',
          tone: 'purple',
        },
      ],
      caption:
        'Integer.compare and comparingInt compare primitives directly — no boxing, no wraparound.',
    },
    verbFlow: {
      title: 'Why subtraction wraps while Integer.compare holds',
      format: 'left = 2_000_000_000, right = -2_000_000_000',
      verbs: [
        {
          verb: 'left - right',
          value: '4_000_000_000 overflows int',
          render: '-294967296 (wrong!)',
          tone: 'orange',
        },
        {
          verb: 'Integer.compare',
          value: 'left > right relational test',
          render: '+1 (positive > negative)',
          tone: 'green',
        },
        {
          verb: 'thenComparingInt',
          value: 'runs only when primary == 0',
          render: '2000000005 before 2000000010',
          tone: 'blue',
        },
      ],
      output: '-2000000000 2000000005',
      caption: 'Relational comparison never subtracts, so extreme 32-bit coordinates sort cleanly.',
    },
    comic: {
      title: 'The wraparound comparator',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'Arrays.sort(pts, (a, b) -> a[0] - b[0]);',
          output: '[2000000000, -2000000000]',
          bubble: 'Shortest comparator in town — a minus b has worked since kindergarten!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'Arrays.sort(pts, Comparator.comparingInt(a -> a[0]));',
          output: '[-2000000000, 2000000000]',
          bubble: 'Two billion minus negative two billion wrapped negative and put +2B BEFORE -2B!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why is (a, b) -> a - b broken for general signed int values?',
          choices: [
            'Arrays.sort rejects negative return values other than -1',
            'Signed 32-bit subtraction overflows when operands have large opposite signs',
            'Lambdas cannot return primitive ints',
            'It sorts in descending order by default',
          ],
          answerIndex: 1,
          explanation:
            '2_000_000_000 - (-2_000_000_000) wraps to -294_967_296, claiming the positive number is smaller.',
        },
        {
          prompt: 'Which expression safely sorts Job objects by descending int weight?',
          choices: [
            '(a, b) -> b.weight - a.weight',
            '(a, b) -> - (a.weight - b.weight)',
            '(a, b) -> Integer.compare(b.weight, a.weight)',
            'Comparator.comparingInt(j -> -j.weight)',
          ],
          answerIndex: 2,
          explanation:
            'Swapping arguments in Integer.compare(b.weight, a.weight) reverses order safely; -j.weight still overflows at Integer.MIN_VALUE.',
        },
        {
          prompt: 'Why prefer Comparator.comparingInt(Job::weight) over Comparator.comparing(Job::weight)?',
          choices: [
            'comparingInt compares primitive ints without autoboxing every key to Integer',
            'comparing cannot chain thenComparing',
            'comparing only works on Strings',
            'comparingInt sorts in O(n) radix time',
          ],
          answerIndex: 0,
          explanation:
            'comparingInt uses ToIntFunction, avoiding Integer wrapper traffic across O(n log n) comparisons.',
        },
      ],
    },
  },
};
