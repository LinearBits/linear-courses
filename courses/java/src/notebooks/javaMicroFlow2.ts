import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for javaMicroCoding flow-2 lessons (recursion memo through trie). */
export const JAVA_MICRO_FLOW_2: Record<string, NotebookLessonContent> = {
  'java-micro-recursion-memo-base-cases': {
    definition: {
      keyword: 'MEMOIZED RECURSION',
      examples: ['if (n <= 1) return n;', 'Long cached = memo.get(n);', 'memo.put(n, answer);'],
    },
    anatomy: {
      title: 'Anatomy of a memoized call',
      lines: [
        { code: 'if (n <= 1) return n;', note: 'answer known, no call!', tone: 'pink' },
        { code: 'Long cached = memo.get(n);', note: 'boxed: null means miss', tone: 'blue' },
        {
          code: 'if (cached != null) return cached;',
          note: 'whole subtree skipped',
          tone: 'orange',
        },
        {
          code: 'fibonacci(n - 1, memo) + fibonacci(n - 2, memo)',
          note: 'shrink toward the base',
          tone: 'green',
        },
        { code: 'memo.put(n, answer);', note: 'store before returning!', tone: 'purple' },
        { code: 'return answer;' },
      ],
      caption: 'Check the base, check the cache, then recurse — in that order every time.',
    },
    nestedCircles: {
      title: 'Calls inside calls',
      outer: 'fibonacci(8)',
      chain: ['fibonacci(7)', 'fibonacci(6)'],
      aside: 'one shared memo map',
      caption: 'Each call opens inside the last; the memo sits beside them all, remembering.',
    },
    verbFlow: {
      title: 'One call through the gates',
      format: 'fibonacci(8, memo)',
      verbs: [
        { verb: 'base?', value: 'n = 8, not <= 1', render: 'keep going', tone: 'pink' },
        { verb: 'memo?', value: 'memo.get(8) == null', render: 'compute it', tone: 'blue' },
        { verb: 'store', value: 'memo.put(8, 21L)', render: 'next time: free', tone: 'green' },
      ],
      output: '21, memo.size() = 7',
      caption: 'Base cases 0 and 1 return early, so only n = 2..8 ever get stored.',
    },
    comic: {
      title: 'The haunted cache',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'price(3)',
          output: '30',
          bubble: 'Memoized! Key 3, answer 30 — same question, same answer, forever!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'base = 20; price(3)',
          output: '30',
          bubble: 'base doubled and the cache still whispers 30 — base never made it into the key!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'After fibonacci(8, memo) runs, what does memo.size() print?',
          choices: ['9', '7', '8', '21'],
          answerIndex: 1,
          explanation:
            'Answers for n = 2..8 get stored; n = 0 and 1 hit the base case and return before any put.',
        },
        {
          prompt: 'The lookup is written Long cached = memo.get(n). Why not long?',
          choices: [
            'get would return 0 on a miss — a valid-looking answer',
            'long values cannot live inside a HashMap',
            'Long boxes are faster to compare',
            'A miss returns null, and unboxing null into long throws NullPointerException',
          ],
          answerIndex: 3,
          explanation:
            'Map.get returns null on a miss; only a boxed Long can hold that null safely for the check.',
        },
        {
          prompt:
            'A memoized method also reads a mutable field that is not part of the key. What happens after that field changes?',
          choices: [
            'Old cached answers keep coming back even though they are now wrong',
            'The cache notices the change and recomputes',
            'The map throws ConcurrentModificationException',
            'Nothing — memo values never go stale',
          ],
          answerIndex: 0,
          explanation:
            'A memo is only sound when the key captures every input that influences the answer.',
        },
      ],
    },
  },
  'java-micro-object-reference-identity': {
    definition: {
      keyword: 'REFERENCE IDENTITY',
      examples: [
        'Point alias = point;',
        'Point copy = new Point(point.x, point.y);',
        'alias == point',
      ],
    },
    anatomy: {
      title: 'Anatomy of aliasing',
      lines: [
        { code: 'Point point = new Point(1, 2);', note: 'new object, new identity', tone: 'pink' },
        { code: 'Point alias = point;', note: 'two names, one object!', tone: 'blue' },
        {
          code: 'Point copy = new Point(point.x, point.y);',
          note: 'same fields, new object',
          tone: 'orange',
        },
        { code: 'alias.x = 5;', note: 'point sees this too', tone: 'green' },
        { code: 'System.out.println(point == alias);', note: 'true: same object', tone: 'purple' },
        { code: 'System.out.println(point == copy);', note: 'false: twins differ!', tone: 'pink' },
      ],
      caption: 'A variable holds an arrow to the object, never the object itself.',
    },
    nestedCircles: {
      title: 'Where the Point actually lives',
      outer: 'the heap',
      chain: ['Point object', 'fields x = 5, y = 2'],
      aside: 'point & alias: two arrows in',
      caption: 'Both names are arrows into the same circle; copy gets a circle of its own.',
    },
    comic: {
      title: 'The twin trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'System.out.println(point == alias);',
          output: 'true',
          bubble: '== says true — it clearly compares the coordinates!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'System.out.println(point == copy);',
          output: 'false',
          bubble: 'copy has the exact same x and y… == compared the arrows, not my fields!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'After alias.x = 5, what does System.out.println(point.x) print?',
          choices: ['1', '0', '5', 'It does not compile'],
          answerIndex: 2,
          explanation:
            'alias and point are two names for one object, so the write is visible through both.',
        },
        {
          prompt:
            'You want to know whether two Points hold the same coordinates. Which idiom is right?',
          choices: [
            'Override equals (and hashCode), then call point.equals(copy)',
            'Use == — it compares fields',
            'Compare the two hashCodes with ==',
            'Compare point.toString() == copy.toString()',
          ],
          answerIndex: 0,
          explanation:
            '== only asks "same object?" — field-by-field equality needs an equals override.',
        },
        {
          prompt: 'Point copy = new Point(point.x, point.y); — what is point == copy?',
          choices: [
            'true, because the fields match',
            'true, after the JVM merges equal objects',
            'It does not compile',
            'false — every constructor call creates a distinct identity',
          ],
          answerIndex: 3,
          explanation:
            'new always allocates a fresh object; matching fields never merge two identities.',
        },
      ],
    },
  },
  'java-micro-bare-binary-tree': {
    definition: {
      keyword: 'BARE NODE',
      examples: ['static final class TreeNode', 'TreeNode left;', 'root.left = new TreeNode(1);'],
    },
    anatomy: {
      title: 'Anatomy of a bare tree node',
      lines: [
        { code: 'static final class TreeNode {', note: 'nested in Main', tone: 'pink' },
        { code: '  int value;', note: 'the payload', tone: 'blue' },
        { code: '  TreeNode left;', note: 'same type inside itself!', tone: 'orange' },
        { code: '  TreeNode right;', note: 'starts life as null', tone: 'green' },
        {
          code: '  TreeNode(int value) { this.value = value; }',
          note: 'children stay null',
          tone: 'purple',
        },
        { code: '}' },
        { code: 'root.left = new TreeNode(1);', note: 'wire a child on', tone: 'pink' },
      ],
      caption: 'One value and two child references — every tree you will ever build starts here.',
    },
    nestedCircles: {
      title: 'A tree nests inside itself',
      outer: 'TreeNode root (2)',
      chain: ['TreeNode left (1)', 'left.left = null'],
      aside: 'TreeNode right (3)',
      caption: 'Every child is a whole tree of its own; null is where the nesting stops.',
    },
    comic: {
      title: 'The null doorbell',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'System.out.println(root.left.value);',
          output: '1',
          bubble: 'Dots just keep walking down the tree!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'System.out.println(root.left.left.value);',
          output: 'NullPointerException: Cannot read field "value"',
          bubble: 'Node 1 has no left child — null answered the door!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What makes the TreeNode shape recursive?',
          choices: [
            'Its constructor calls itself',
            'Its left and right fields have type TreeNode',
            'It is declared static final',
            'main builds it inside a loop',
          ],
          answerIndex: 1,
          explanation:
            'The type refers to itself through its child fields, so every child is a subtree.',
        },
        {
          prompt:
            'Right after the three-node build, what does System.out.println(root.left.left) do?',
          choices: ['Throws NullPointerException', 'Fails to compile', 'Prints null', 'Prints 0'],
          answerIndex: 2,
          explanation:
            'The reference is null and println renders it as the text null; only .value on it would throw.',
        },
        {
          prompt: 'Which access throws a NullPointerException on this three-node tree?',
          choices: ['root.right.right.value', 'root.left.value', 'root.value', 'root.right.value'],
          answerIndex: 0,
          explanation:
            'root.right is node 3, whose right child is null — reading .value through null throws.',
        },
      ],
    },
  },
  'java-micro-linked-list-surgery': {
    definition: {
      keyword: 'REFERENCE SURGERY',
      examples: ['ListNode next = current.next;', 'current.next = previous;', 'current = next;'],
    },
    anatomy: {
      title: 'Anatomy of one reversal step',
      lines: [
        { code: 'ListNode previous = null;', note: 'reversed prefix, empty', tone: 'pink' },
        { code: 'while (current != null) {' },
        { code: '  ListNode next = current.next;', note: 'save the suffix FIRST!', tone: 'blue' },
        { code: '  current.next = previous;', note: 'flip one arrow', tone: 'orange' },
        { code: '  previous = current;', note: 'prefix grows by one', tone: 'green' },
        { code: '  current = next;', note: 'step into saved suffix', tone: 'purple' },
        { code: '}' },
        { code: 'return previous;', note: 'the new head!', tone: 'pink' },
      ],
      caption: 'Reversal never touches a value — it only turns arrows around.',
    },
    verbFlow: {
      title: 'Three moves per node',
      format: 'one loop pass, current = node 1',
      verbs: [
        { verb: 'save', value: 'next = current.next', render: '2 → 3 stays safe', tone: 'pink' },
        { verb: 'flip', value: 'current.next = previous', render: '1 → null', tone: 'blue' },
        { verb: 'advance', value: 'current = next', render: 'step onto 2', tone: 'green' },
      ],
      output: '3 2 1',
      caption: 'Same three moves every pass — and the save must always go first!',
    },
    comic: {
      title: 'The vanishing chain',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'current.next = previous;',
          output: '1 → null',
          bubble: 'Arrow flipped! Reversal is basically a one-liner!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'current = current.next;',
          output: '1',
          bubble: 'I stepped onto the arrow I just flipped — nodes 2 and 3 floated away!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Inside the reversal loop, which statement must run first?',
          choices: [
            'previous = current;',
            'current = next;',
            'current.next = previous;',
            'ListNode next = current.next;',
          ],
          answerIndex: 3,
          explanation:
            'current.next is about to be overwritten — save it first or the suffix is unreachable.',
        },
        {
          prompt: 'When the loop finishes, which reference is the head of the reversed list?',
          choices: ['current', 'previous', 'next', 'head'],
          answerIndex: 1,
          explanation:
            'current has walked off the end to null; previous holds the last node it rewired.',
        },
        {
          prompt:
            'Skip the save, so the body is current.next = previous; previous = current; current = current.next;. What prints for the list 1 2 3?',
          choices: ['3 2 1', '1 2 3', '1', 'It loops forever'],
          answerIndex: 2,
          explanation:
            'current.next is already previous (null on pass one), so the loop exits with 2 and 3 lost.',
        },
      ],
    },
  },
  'java-micro-trie-map-children': {
    definition: {
      keyword: 'PREFIX TREE',
      examples: [
        'Map<Character, Node> children',
        'computeIfAbsent(ch, ignored -> new Node())',
        'node.end = true;',
      ],
    },
    anatomy: {
      title: 'Anatomy of a trie descent',
      lines: [
        {
          code: 'Map<Character, Node> children = new HashMap<>();',
          note: 'one edge per character',
          tone: 'pink',
        },
        { code: 'boolean end;', note: 'a word stops here?', tone: 'blue' },
        {
          code: 'computeIfAbsent(ch, ignored -> new Node())',
          note: 'insert builds missing path',
          tone: 'orange',
        },
        { code: 'node = node.children.get(ch);', note: 'search only follows', tone: 'green' },
        {
          code: 'if (node == null) return null;',
          note: 'path breaks = not stored',
          tone: 'purple',
        },
        { code: 'return node != null && node.end;', note: 'the end flag decides!', tone: 'pink' },
      ],
      caption: 'Insertion may create nodes; search only ever follows the edges that exist.',
    },
    verbFlow: {
      title: 'Walking "cod" after insert("code")',
      format: 'descend("cod")',
      verbs: [
        { verb: "get('c')", value: 'root.children', render: 'down one edge', tone: 'pink' },
        { verb: "get('o')", value: "children of 'c'", render: 'down again', tone: 'blue' },
        {
          verb: "get('d')",
          value: 'node.end == false',
          render: 'prefix, not word!',
          tone: 'orange',
        },
      ],
      output: 'startsWith("cod") = true, search("cod") = false',
      caption: 'One walk answers both questions — only the end flag differs.',
    },
    comic: {
      title: 'The prefix impostor',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'trie.startsWith("cod")',
          output: 'true',
          bubble: '"cod" is reachable, so it must be a stored word!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'trie.search("cod")',
          output: 'false',
          bubble:
            'The path exists but end is false — I stored "code"; "cod" was just passing through!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'After trie.insert("code"), what does trie.search("co") return?',
          choices: [
            'false — the path exists but its end flag is false',
            'true — the path is reachable',
            'null',
            'It throws NoSuchElementException',
          ],
          answerIndex: 0,
          explanation:
            'descend reaches the o node, but only insert("co") would have set end = true there.',
        },
        {
          prompt:
            'During insert, what does computeIfAbsent(ch, ignored -> new Node()) do for a missing edge?',
          choices: [
            'Returns null so insert can stop early',
            'Throws because the key is absent',
            'Creates the child node, links it under ch, and returns it',
            'Replaces the existing child with a fresh one',
          ],
          answerIndex: 2,
          explanation:
            'It builds the missing path segment in place — existing children are returned untouched.',
        },
        {
          prompt: 'With only "code" stored, which call returns true?',
          choices: ['search("cod")', 'startsWith("co")', 'search("codes")', 'startsWith("codes")'],
          answerIndex: 1,
          explanation:
            'Every prefix of a stored word is reachable; "codes" needs an s edge that was never created.',
        },
      ],
    },
  },
};
