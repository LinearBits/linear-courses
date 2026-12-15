import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for javaMicroCoding interfaces/comparators + stack/queue/deque lessons. */
export const JAVA_MICRO_STRUCTURES_1: Record<string, NotebookLessonContent> = {
  'java-micro-interfaces-comparators': {
    definition: {
      keyword: 'BEHAVIOR CONTRACT',
      examples: [
        'interface Scored { int score(); }',
        'class Candidate implements Scored',
        'Comparator.comparingInt(Candidate::score)',
      ],
    },
    anatomy: {
      title: 'Anatomy of an ordered contract',
      lines: [
        {
          code: 'interface Scored { int score(); }',
          note: 'names the needed behavior',
          tone: 'pink',
        },
        {
          code: 'final class Candidate implements Scored {',
          note: 'promises to deliver it',
          tone: 'blue',
        },
        { code: 'public int score() { return score; }', note: 'the promise, kept', tone: 'orange' },
        {
          code: 'Comparator.comparingInt(Candidate::score)',
          note: 'overflow-safe ordering!',
          tone: 'green',
        },
        {
          code: '  .reversed().thenComparing(c -> c.name)',
          note: 'big first, ties by name',
          tone: 'purple',
        },
        { code: 'System.out.println(candidates);' },
      ],
      caption: 'The interface names the behavior; the comparator owns the ordering.',
    },
    verbFlow: {
      title: 'One sort, three ordering decisions',
      format: 'comparingInt(score).reversed().thenComparing(name)',
      verbs: [
        {
          verb: 'comparingInt',
          value: 'Ada:7, Lin:9, Bo:7',
          render: 'compares 7, 9, 7 safely',
          tone: 'pink',
        },
        {
          verb: '.reversed()',
          value: 'highest score wins',
          render: 'Lin:9 to the front',
          tone: 'blue',
        },
        {
          verb: '.thenComparing',
          value: 'Ada:7 ties Bo:7',
          render: '"Ada" before "Bo"',
          tone: 'green',
        },
      ],
      output: '[Lin:9, Ada:7, Bo:7]',
      caption: 'Ties fall through to the next rule, so equal scores still sort deterministically.',
    },
    comic: {
      title: 'The subtraction trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: '(a, b) -> a.score - b.score',
          output: '[Ada:7, Bo:7, Lin:9]',
          bubble: 'Subtract! Negative means smaller — my whole comparator in one line!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'a.score - b.score  // -2e9 vs +2e9',
          output: '294967296  (claims a > b!)',
          bubble: 'My minus wrapped POSITIVE — Integer.compare would have said -1!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Sorting Ada:7, Lin:9, Bo:7 by score descending, then by name, prints…',
          choices: [
            '[Ada:7, Bo:7, Lin:9]',
            '[Lin:9, Bo:7, Ada:7]',
            '[Lin:9, Ada:7, Bo:7]',
            '[Bo:7, Ada:7, Lin:9]',
          ],
          answerIndex: 2,
          explanation: 'Lin wins on score; the Ada/Bo tie breaks alphabetically by name.',
        },
        {
          prompt: 'What makes (a, b) -> a.score - b.score a risky comparator?',
          choices: [
            'The subtraction can overflow int and flip the comparison sign',
            'Lambdas cannot implement Comparator',
            'It allocates a new object on every call',
            'It silently ignores reversed()',
          ],
          answerIndex: 0,
          explanation:
            'Distant values overflow the int result; Integer.compare and comparingInt never do.',
        },
        {
          prompt: 'A method receives a parameter typed Scored s. What may it rely on?',
          choices: [
            's is a Candidate instance',
            's has a public name field',
            's was built by a constructor it knows',
            'Only that s.score() exists and returns an int',
          ],
          answerIndex: 3,
          explanation:
            'An interface exposes behavior; construction details stay hidden from the caller.',
        },
      ],
    },
  },
  'java-micro-arraydeque-stack': {
    definition: {
      keyword: 'LIFO',
      examples: [
        'Deque<Integer> stack = new ArrayDeque<>();',
        'stack.push(value)',
        'stack.peek()',
        'stack.pop()',
      ],
    },
    anatomy: {
      title: 'Anatomy of a modern Java stack',
      lines: [
        {
          code: 'Deque<Integer> stack = new ArrayDeque<>();',
          note: 'interface type, array engine',
          tone: 'pink',
        },
        {
          code: 'stack.push(1); stack.push(2); stack.push(3);',
          note: 'newest lands on top',
          tone: 'blue',
        },
        {
          code: 'System.out.println(stack.peek());',
          note: 'peek looks, never removes',
          tone: 'orange',
        },
        { code: 'while (!stack.isEmpty()) {', note: 'guard before every pop!', tone: 'green' },
        { code: '  System.out.print(stack.pop());', note: 'out in reverse: 3 2 1', tone: 'purple' },
        { code: '}' },
      ],
      caption: 'One end does all the work — and the newest item always leaves first.',
    },
    verbFlow: {
      title: 'Push three, pop three',
      format: 'push(1) → push(2) → push(3)',
      verbs: [
        { verb: 'pop()', value: 'top after push(3)', render: '3', tone: 'pink' },
        { verb: 'pop()', value: '2 becomes the top', render: '2', tone: 'blue' },
        { verb: 'pop()', value: 'first in, last out', render: '1', tone: 'green' },
      ],
      output: '3 2 1',
      caption: 'The pop order is the push order played backwards — that IS the stack.',
    },
    comic: {
      title: 'The empty-pop trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'stack.push(42);\nstack.pop()',
          output: '42',
          bubble: 'pop always hands my number right back — what a reliable friend!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'stack.pop()  // stack is empty now',
          output: 'NoSuchElementException',
          bubble: 'It THREW at me! pollFirst would have shrugged and said null…',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'The lab pushes 1, 2, 3, prints peek(), then pops until empty. What appears?',
          choices: ['1, then 1 2 3', '3, then 3 2 1', '3, then 1 2 3', '1, then 3 2 1'],
          answerIndex: 1,
          explanation: 'peek reads the top (3) without removing it; the pops then return 3, 2, 1.',
        },
        {
          prompt: 'An ArrayDeque is empty. What does pop() do?',
          choices: [
            'Returns null',
            'Returns 0',
            'Throws NoSuchElementException',
            'Blocks until an element arrives',
          ],
          answerIndex: 2,
          explanation: 'pop throws on empty; pollFirst is the variant that returns null instead.',
        },
        {
          prompt: 'Why is ArrayDeque preferred over the legacy Stack class?',
          choices: [
            'It skips per-operation synchronization overhead',
            'Stack cannot store Integer values',
            'ArrayDeque sorts elements as it pushes',
            'Stack has no pop method',
          ],
          answerIndex: 0,
          explanation:
            'Stack extends synchronized Vector; ArrayDeque is the standard unsynchronized choice.',
        },
      ],
    },
  },
  'java-micro-conditional-arraydeque-queue': {
    definition: {
      keyword: 'GUARDED MOVES',
      examples: [
        'while (!queue.isEmpty())',
        'int node = queue.poll();',
        'seen[neighbor] = true; queue.add(neighbor);',
      ],
    },
    anatomy: {
      title: 'Anatomy of a BFS frontier',
      lines: [
        {
          code: 'boolean[] seen = new boolean[graph.size()];',
          note: 'one flag per node',
          tone: 'pink',
        },
        { code: 'seen[start] = true;', note: 'mark before enqueue!', tone: 'blue' },
        { code: 'queue.add(start);' },
        { code: 'while (!queue.isEmpty()) {', note: 'more work waiting?', tone: 'orange' },
        { code: '  int node = queue.poll();', note: 'oldest state out first', tone: 'green' },
        { code: '  for (int neighbor : graph.get(node)) {' },
        { code: '    if (!seen[neighbor]) {', note: 'only brand-new states', tone: 'purple' },
        { code: '      seen[neighbor] = true; queue.add(neighbor);' },
      ],
      caption: 'Poll while work exists; mark at enqueue so every node enters exactly once.',
    },
    nestedCircles: {
      title: 'Where the guard lives',
      outer: 'while (!queue.isEmpty())',
      chain: ['for each neighbor', 'if (!seen) → mark + add'],
      aside: 'boolean[] seen',
      caption: 'The guarded add sits two loops deep; the seen array watches from outside.',
    },
    verbFlow: {
      title: 'One wave through the square graph',
      format: 'edges: 0—1, 0—2, 1—3, 2—3',
      verbs: [
        { verb: 'poll 0', value: '1 and 2 unseen', render: 'enqueue 1, 2', tone: 'pink' },
        { verb: 'poll 1', value: '0 seen, 3 unseen', render: 'enqueue 3 only', tone: 'blue' },
        { verb: 'poll 2, 3', value: 'all marked already', render: 'nothing new', tone: 'green' },
      ],
      output: '[0, 1, 2, 3]',
      caption: 'Every node is enqueued exactly once — the visited guard does the pruning.',
    },
    comic: {
      title: 'The late-mark trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'seen[node] = true;  // mark when polled',
          output: '[0, 1, 2]  (line graph)',
          bubble: 'Mark it when I take it — tidy! My line graph agrees with me.',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'bfs(diamondGraph, 0)',
          output: '[0, 1, 2, 3, 3]',
          bubble: 'Both parents queued node 3 before I marked it — it visited TWICE!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Where should a BFS set seen[node] = true?',
          choices: [
            'Right after polling the node',
            'At enqueue time, before adding it',
            'After the whole loop finishes',
            'Only for the start node',
          ],
          answerIndex: 1,
          explanation: 'Marking at enqueue stops two parents from scheduling the same state.',
        },
        {
          prompt: 'On the square graph with edges 0—1, 0—2, 1—3, 2—3, bfs(graph, 0) prints…',
          choices: ['[0, 1, 3, 2]', '[0, 2, 1, 3]', '[0, 1, 2, 3]', '[3, 1, 2, 0]'],
          answerIndex: 2,
          explanation:
            'Node 0 enqueues 1 then 2; node 1 enqueues 3; polling stays first-in-first-out.',
        },
        {
          prompt: 'What single guarantee keeps this BFS from looping forever on a cyclic graph?',
          choices: [
            'poll never returns the same value twice',
            'The graph has no cycles',
            'The queue has a fixed capacity',
            'Each node is enqueued at most once',
          ],
          answerIndex: 3,
          explanation: 'The visited-at-enqueue guard bounds total work at one visit per node.',
        },
      ],
    },
  },
  'java-micro-deque-both-ends': {
    definition: {
      keyword: 'TWO ENDS',
      examples: [
        'deque.addFirst(1)',
        'deque.addLast(3)',
        'deque.removeFirst()',
        'deque.removeLast()',
      ],
    },
    anatomy: {
      title: 'Anatomy of a double-ended queue',
      lines: [
        {
          code: 'Deque<Integer> deque = new ArrayDeque<>();',
          note: 'both doors open',
          tone: 'pink',
        },
        { code: 'deque.addLast(2);', note: 'in through the back', tone: 'blue' },
        { code: 'deque.addFirst(1);', note: 'in through the front!', tone: 'orange' },
        { code: 'deque.addLast(3);' },
        { code: 'int first = deque.removeFirst();', note: 'front out: 1', tone: 'green' },
        { code: 'int last = deque.removeLast();', note: 'back out: 3', tone: 'purple' },
      ],
      caption: 'The method name says which door — no guessing about direction.',
    },
    nestedCircles: {
      title: 'One deque, many costumes',
      outer: 'ArrayDeque storage',
      chain: ['Deque API: two live ends', 'your one chosen vocabulary'],
      aside: 'null never allowed!',
      caption:
        'One structure can play queue or stack — but each algorithm picks a single convention.',
    },
    verbFlow: {
      title: 'Three adds, both doors',
      format: 'addLast(2) → addFirst(1) → addLast(3)',
      verbs: [
        { verb: 'addLast(2)', value: 'empty deque', render: '[2]', tone: 'pink' },
        { verb: 'addFirst(1)', value: 'front door', render: '[1, 2]', tone: 'blue' },
        { verb: 'addLast(3)', value: 'back door', render: '[1, 2, 3]', tone: 'green' },
      ],
      output: '1 2 3',
      caption: 'Final order comes from which door each value used, not when it arrived.',
    },
    comic: {
      title: 'The null trap',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'deque.pollFirst()  // deque is empty',
          output: 'null',
          bubble: 'Empty deque? It just hands me a polite little null. Love it!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'deque.addFirst(null);',
          output: 'NullPointerException',
          bubble: 'It REJECTED my null — null is its word for "empty", so I cannot store it!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'After addLast(2), addFirst(1), addLast(3), the deque front-to-back holds…',
          choices: ['1, 2, 3', '2, 1, 3', '3, 1, 2', '2, 3, 1'],
          answerIndex: 0,
          explanation: 'addFirst slips 1 ahead of 2; the second addLast appends 3 behind both.',
        },
        {
          prompt: 'Which single line rotates the front element to the back?',
          choices: [
            'deque.addFirst(deque.removeLast());',
            'deque.addLast(deque.peekFirst());',
            'deque.addLast(deque.removeFirst());',
            'deque.removeFirst(); deque.addFirst(0);',
          ],
          answerIndex: 2,
          explanation:
            'Take the front off and append that same value at the back — two operations, one line.',
        },
        {
          prompt: 'Why does ArrayDeque throw on addFirst(null)?',
          choices: [
            'null cannot be autoboxed to Integer',
            'null is its "deque is empty" signal for poll and peek',
            'Generics erase null at runtime',
            'Only synchronized deques may hold null',
          ],
          answerIndex: 1,
          explanation:
            'poll and peek return null for empty, so a stored null would be indistinguishable.',
        },
      ],
    },
  },
  'java-micro-monotonic-deque': {
    definition: {
      keyword: 'MONOTONIC DEQUE',
      examples: [
        'deque.peekFirst() <= right - width',
        'values[deque.peekLast()] <= values[right]',
        'deque.addLast(right);',
      ],
    },
    anatomy: {
      title: 'Anatomy of a sliding-window maximum',
      lines: [
        {
          code: 'Deque<Integer> deque = new ArrayDeque<>();',
          note: 'indexes, not values!',
          tone: 'pink',
        },
        {
          code: 'if (!deque.isEmpty() && deque.peekFirst() <= right - width)',
          note: 'front too old? expire',
          tone: 'blue',
        },
        { code: '  deque.removeFirst();' },
        {
          code: 'while (!deque.isEmpty() && values[deque.peekLast()] <= values[right])',
          note: 'back dominated? pop it!',
          tone: 'orange',
        },
        { code: '  deque.removeLast();' },
        { code: 'deque.addLast(right);', note: 'newcomer joins the back', tone: 'green' },
        {
          code: 'answer.add(values[deque.peekFirst()]);',
          note: 'front = window max',
          tone: 'purple',
        },
      ],
      caption:
        'Two removal rules — expiry at the front, domination at the back — keep the front the max.',
    },
    verbFlow: {
      title: 'Index 4 arrives (value 5)',
      format: 'values = [1, 3, -1, -3, 5, …], width = 3',
      verbs: [
        { verb: 'expire front', value: 'idx 1 <= 4 - 3', render: 'deque: [2, 3]', tone: 'pink' },
        {
          verb: 'pop dominated',
          value: '-3 <= 5, then -1 <= 5',
          render: 'deque: []',
          tone: 'blue',
        },
        { verb: 'addLast(4)', value: 'value 5 joins', render: 'deque: [4] → max 5', tone: 'green' },
      ],
      output: 'answer so far: [3, 3, 5]',
      caption: 'Expiry cleared the front, domination emptied the back, and 5 took the throne.',
    },
    comic: {
      title: 'The twin trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'deque.addLast(values[right]);',
          output: '[3, 3, 5, 5, 6, 7]',
          bubble: 'I stored raw values instead of indexes — same answer, less typing!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'windowMaximums({5, 5, 3}, 2)',
          output: '[5, 3]  // real answer: [5, 5]',
          bubble: 'Twin 5s! I expired the WRONG one — only an index knows which 5 left.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why does the deque store indexes instead of raw values?',
          choices: [
            'Indexes compare faster than values',
            'int indexes avoid autoboxing entirely',
            'Expiry is positional — only an index shows which element left the window',
            'Values would overflow the deque',
          ],
          answerIndex: 2,
          explanation:
            'Duplicated values are ambiguous; an index pins exactly who exits at the front.',
        },
        {
          prompt: 'When values[deque.peekLast()] <= values[right], the back is removed because…',
          choices: [
            'the newer value beats it in every future window they share',
            'the deque is at capacity',
            'the front index just expired',
            'equal values are forbidden in a deque',
          ],
          answerIndex: 0,
          explanation:
            'The newcomer is bigger-or-equal AND stays in scope longer, so the old back can never win.',
        },
        {
          prompt: 'To produce sliding-window minimums instead, you…',
          choices: [
            'reverse the finished answer list',
            'flip the domination test so the deque keeps increasing values',
            'expire from the back instead of the front',
            'sort each window before reading the front',
          ],
          answerIndex: 1,
          explanation: 'With increasing values kept, the front holds the smallest valid candidate.',
        },
      ],
    },
  },
};
