import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for pythonMicroCoding flow-2 lessons: recursion cache through trie node. */
export const PYTHON_MICRO_FLOW_2: Record<string, NotebookLessonContent> = {
  'python-micro-recursion-cache': {
    definition: {
      keyword: 'MEMOIZED RECURSION',
      examples: [
        '@cache',
        'if n < 2: return n',
        'fibonacci(n - 1) + fibonacci(n - 2)',
        'solve.cache_clear()',
      ],
    },
    anatomy: {
      title: 'Anatomy of a cached recurrence',
      lines: [
        { code: 'from functools import cache', note: 'the memo lives here', tone: 'pink' },
        { code: '@cache', note: 'wraps fibonacci with a dict!', tone: 'blue' },
        { code: 'def fibonacci(n: int) -> int:' },
        { code: '    if n < 2:', note: 'base case = known answer', tone: 'orange' },
        { code: '        return n' },
        {
          code: '    return fibonacci(n - 1) + fibonacci(n - 2)',
          note: 'every edge shrinks n',
          tone: 'green',
        },
        { code: 'print(fibonacci(8))', note: 'only 9 real computations!', tone: 'purple' },
      ],
      caption: 'The base case stops the descent; the cache stops the re-descent.',
    },
    nestedCircles: {
      title: 'A call contains smaller calls',
      outer: 'fibonacci(8)',
      chain: ['fibonacci(7)', 'fibonacci(6)'],
      aside: '@cache memo',
      caption:
        'Each layer shrinks n until n < 2 answers directly — the memo sits beside every layer.',
    },
    verbFlow: {
      title: 'What @cache does per call',
      format: 'fibonacci(8) under @cache',
      verbs: [
        {
          verb: 'miss',
          value: 'fibonacci(8), first visit',
          render: 'compute + store',
          tone: 'pink',
        },
        {
          verb: 'hit',
          value: 'fibonacci(6), asked again',
          render: 'replay from memo',
          tone: 'blue',
        },
        { verb: 'done', value: '9 misses, 6 hits', render: '21', tone: 'green' },
      ],
      output: '21',
      caption: 'Sixty-seven naive calls collapse into nine computed states.',
    },
    comic: {
      title: 'The hashable bouncer',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'print(fibonacci(8))',
          output: '21',
          bubble: 'Sixty-seven calls squeezed into nine — @cache remembers everything I hand it!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'fibonacci([8])',
          output: "TypeError: unhashable type: 'list'",
          bubble: 'The memo is a dict — my list never even got past the keys!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'A recursive solve() has no base case. What eventually happens?',
          choices: [
            'It returns None',
            'It loops forever silently',
            'RecursionError: maximum recursion depth exceeded',
            '@cache stops it after 128 calls',
          ],
          answerIndex: 2,
          explanation:
            'Python caps the call stack; without a base case the depth limit raises RecursionError.',
        },
        {
          prompt: 'Why did fibonacci(8) compute only 9 results under @cache?',
          choices: [
            'Fibonacci numbers repeat every 9 steps',
            'Each distinct n is computed once, then replayed',
            'Python inlines small recursive calls',
            'The base case answers 9 of the calls directly',
          ],
          answerIndex: 1,
          explanation:
            'Identical hashable arguments hit the memo, so the exponential tree becomes 9 states.',
        },
        {
          prompt: 'Which argument would a @cache-wrapped function reject?',
          choices: ['a tuple of ints', 'a frozenset', 'a str', 'a list of ints'],
          answerIndex: 3,
          explanation: 'Cache keys must be hashable — lists are mutable, so they cannot be keys.',
        },
      ],
    },
  },
  'python-micro-objects-share-references': {
    definition: {
      keyword: 'SHARED REFERENCES',
      examples: ['alias = counter', 'alias.add(3)', 'copy = Counter(counter.value)'],
    },
    anatomy: {
      title: 'Anatomy of an alias and a copy',
      lines: [
        { code: 'counter = Counter(5)', note: 'one object is born', tone: 'pink' },
        { code: 'alias = counter', note: 'no new object — same one!', tone: 'blue' },
        { code: 'alias.add(3)', note: 'counter feels this too', tone: 'orange' },
        { code: 'copy = Counter(counter.value)', note: 'a genuinely new object', tone: 'green' },
        { code: 'copy.add(2)', note: 'only copy changes', tone: 'purple' },
        { code: 'print(counter.value, copy.value)' },
      ],
      caption: 'Assignment copies the reference, never the object behind it.',
    },
    nestedCircles: {
      title: 'Two names, one object',
      outer: 'Counter object',
      chain: ['self.value', '8'],
      aside: 'counter and alias both point here',
      caption: 'Mutating through either name writes into the same value slot.',
    },
    comic: {
      title: 'The shallow copy heist',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'clone = list(team)',
          output: 'clone is team → False',
          bubble: 'A brand-new list! Whatever happens in clone stays in clone!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'clone[0].add(3)',
          output: 'team[0].value → 8',
          bubble: 'New list, same Counters inside — I copied the box, not the contents!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt:
            'After counter = Counter(5); alias = counter; alias.add(3), what is counter.value?',
          choices: ['5', '8', '3', 'AttributeError'],
          answerIndex: 1,
          explanation:
            'alias and counter name the same object, so the mutation shows through both.',
        },
        {
          prompt: 'You need an independent Counter holding the same value. Which line does it?',
          choices: [
            'copy = counter',
            'copy = counter.value',
            'copy is counter',
            'copy = Counter(counter.value)',
          ],
          answerIndex: 3,
          explanation: 'Only constructing (or intentionally copying) creates a second object.',
        },
        {
          prompt: 'clone = list(team) copies what, exactly?',
          choices: [
            'Only the list — the same objects sit inside it',
            'The list and deep copies of every object',
            'Nothing — clone is another name for team',
            'Only the immutable elements',
          ],
          answerIndex: 0,
          explanation:
            'A shallow container copy makes a new list whose slots still reference the old objects.',
        },
      ],
    },
  },
  'python-micro-bare-binary-tree': {
    definition: {
      keyword: 'BARE NODE',
      examples: ['class TreeNode:', 'left: TreeNode | None', 'root.left = TreeNode(1)'],
    },
    anatomy: {
      title: 'Anatomy of a three-node tree',
      lines: [
        { code: 'class TreeNode:', note: 'one value, two links', tone: 'pink' },
        { code: '  self.value = value', note: 'the payload', tone: 'blue' },
        { code: '  self.left = left', note: 'a child — or None', tone: 'orange' },
        { code: '  self.right = right' },
        { code: 'root = TreeNode(2)', note: 'a one-node tree already', tone: 'green' },
        { code: 'root.left = TreeNode(1)', note: 'wiring is just assignment!', tone: 'purple' },
        { code: 'root.right = TreeNode(3)' },
      ],
      caption: 'Three independent nodes become a tree the moment references connect them.',
    },
    nestedCircles: {
      title: 'Where the tree ends',
      outer: 'root TreeNode(2)',
      chain: ['root.left TreeNode(1)', 'root.left.left → None'],
      aside: 'root.right TreeNode(3)',
      caption: 'Follow left twice and you fall off the tree — None marks every missing child.',
    },
    comic: {
      title: 'One dot too far',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'print(root.left.value)',
          output: '1',
          bubble: 'Dots all the way down — every child answers when I call!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'print(root.left.left.value)',
          output: "AttributeError: 'NoneType' object has no attribute 'value'",
          bubble: 'I walked one dot past the tree — None has no .value to give!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What is root.right immediately after root = TreeNode(2)?',
          choices: ['TreeNode(0)', 'An empty TreeNode', 'None', 'It raises AttributeError'],
          answerIndex: 2,
          explanation: 'Both child links default to None — a missing child is not a special node.',
        },
        {
          prompt: 'Which check must pass before reading node.left.value?',
          choices: [
            'node.left is not None',
            'node.value > 0',
            'isinstance(node, TreeNode)',
            'len(node.left) > 0',
          ],
          answerIndex: 0,
          explanation: 'Only a proven-present node can be dereferenced; None has no attributes.',
        },
        {
          prompt: 'Why keep traversal code out of the bare TreeNode class?',
          choices: [
            'Methods on nodes are slower to call',
            'Python forbids recursive methods',
            'The storage shape stays minimal while facets layer on top',
            'Traversal belongs to a different node subclass',
          ],
          answerIndex: 2,
          explanation:
            'The node is pure storage — traversal, search, and balancing are separate facets.',
        },
      ],
    },
  },
  'python-micro-linked-list-reversal': {
    definition: {
      keyword: 'SAVE THEN REWIRE',
      examples: [
        'next_node = current.next',
        'current.next = previous',
        'previous = current',
        'current = next_node',
      ],
    },
    anatomy: {
      title: 'Anatomy of one reversal loop',
      lines: [
        { code: 'previous = None', note: 'reversed prefix, empty so far', tone: 'pink' },
        { code: 'current = head' },
        { code: 'while current is not None:', note: 'one link per lap', tone: 'blue' },
        { code: '    next_node = current.next', note: 'save the suffix first!', tone: 'orange' },
        { code: '    current.next = previous', note: 'flip one arrow', tone: 'green' },
        { code: '    previous = current', note: 'prefix grows by one', tone: 'purple' },
        { code: '    current = next_node', note: 'step into the saved suffix', tone: 'pink' },
        { code: 'return previous' },
      ],
      caption: 'Four tiny assignments per node — the save makes the other three safe.',
    },
    verbFlow: {
      title: 'One lap on node 1 of 1 → 2 → 3',
      format: 'save → redirect → advance',
      verbs: [
        {
          verb: 'save',
          value: 'next_node = current.next',
          render: '2 → 3 kept alive',
          tone: 'pink',
        },
        {
          verb: 'redirect',
          value: 'current.next = previous',
          render: '1 now points to None',
          tone: 'orange',
        },
        {
          verb: 'advance',
          value: 'previous = 1; current = 2',
          render: 'ready for node 2',
          tone: 'green',
        },
      ],
      output: '[3, 2, 1]',
      caption: 'Three laps of the same dance reverse the whole list.',
    },
    comic: {
      title: 'The lost suffix',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'current.next = previous',
          output: 'list is now 1 → None',
          bubble: 'First arrow flipped! Saving next_node is for cowards!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'current = current.next',
          output: '[1]',
          bubble: 'That .next is previous now — I stepped to None and orphaned 2 → 3!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Skip the save and step with current = current.next. What does 1 → 2 → 3 print?',
          choices: ['[3, 2, 1]', '[1]', '[1, 2, 3]', 'It loops forever'],
          answerIndex: 1,
          explanation:
            'current.next already points to previous (None), so advancing lands on None after node 1.',
        },
        {
          prompt: 'Which assignment must run before current.next = previous?',
          choices: [
            'previous = current',
            'current = next_node',
            'next_node = current.next',
            'return previous',
          ],
          answerIndex: 2,
          explanation:
            'current.next is the only route to the suffix — save it before overwriting it.',
        },
        {
          prompt: 'When the while loop finishes, what does previous hold?',
          choices: [
            'None, because current walked off the end',
            'The old head, whose next now ends the list',
            'The middle node',
            'The new head of the reversed list',
          ],
          answerIndex: 3,
          explanation:
            'current walks off the end as None, so previous is the last node rewired — the new head.',
        },
      ],
    },
  },
  'python-micro-trie-node': {
    definition: {
      keyword: 'CHARACTER EDGES',
      examples: [
        'children: dict[str, TrieNode]',
        'node.children.setdefault(char, TrieNode())',
        'node.is_end = True',
      ],
    },
    anatomy: {
      title: 'Anatomy of insert and search',
      lines: [
        {
          code: 'self.children: dict[str, TrieNode] = {}',
          note: 'one edge per character',
          tone: 'pink',
        },
        { code: 'self.is_end = False', note: 'word vs mere prefix!', tone: 'blue' },
        { code: 'for char in word:', note: 'descend letter by letter', tone: 'orange' },
        {
          code: '  node = node.children.setdefault(char, TrieNode())',
          note: 'follow or create',
          tone: 'green',
        },
        { code: 'node.is_end = True', note: 'stamp the full word', tone: 'purple' },
        { code: 'node = node.children.get(char)', note: 'None means dead end', tone: 'pink' },
      ],
      caption: 'Shared prefixes ride the same nodes; only the terminal flag says "word".',
    },
    nestedCircles: {
      title: 'Where "cat" and "car" live',
      outer: 'root {}',
      chain: ["children['c']", "children['a']"],
      aside: "split: 't' or 'r'",
      caption: 'Both words ride the same c → a spine, then branch at their final letter.',
    },
    verbFlow: {
      title: 'Why search("ca") says no',
      format: "search('ca')",
      verbs: [
        { verb: "'c'", value: "children.get('c')", render: 'node found', tone: 'pink' },
        { verb: "'a'", value: "children.get('a')", render: 'node found', tone: 'blue' },
        { verb: 'is_end', value: 'node.is_end', render: 'False — just a prefix', tone: 'orange' },
      ],
      output: 'False',
      caption: 'Every character descended, but the terminal flag gets the final word.',
    },
    comic: {
      title: 'The ghost node factory',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'node.children.setdefault(char, TrieNode())',
          output: "insert('cat') → 3 new nodes",
          bubble: 'setdefault is thrifty — it only builds nodes for missing edges!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: "trie.insert('car')",
          output: '3 nodes built, 1 kept',
          bubble:
            "Arguments evaluate FIRST — my existing 'c' and 'a' each built a ghost and binned it!",
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: "After insert('cat') and insert('car'), what does search('ca') return?",
          choices: ['True', 'False', 'None', 'It raises KeyError'],
          answerIndex: 1,
          explanation:
            'Every character has an edge, but no is_end flag was set at "a" — it is only a prefix.',
        },
        {
          prompt: 'How many TrieNodes besides the root store "cat" and "car" together?',
          choices: [
            '4 — the shared c → a spine, then t and r',
            '6 — one node per character inserted',
            '2 — one per word',
            '8 — two per character',
          ],
          answerIndex: 0,
          explanation:
            'Shared prefixes reuse nodes: c and a are shared; only the last letters split.',
        },
        {
          prompt: 'Why might you replace setdefault(char, TrieNode()) with an explicit if-check?',
          choices: [
            'setdefault raises KeyError when the key already exists',
            'setdefault cannot store custom node objects',
            'A throwaway TrieNode is built even when the edge exists',
            'dict.get is the only safe lookup during insert',
          ],
          answerIndex: 2,
          explanation:
            'Python evaluates arguments before the call, so a throwaway node is built on every hit.',
        },
      ],
    },
  },
};
