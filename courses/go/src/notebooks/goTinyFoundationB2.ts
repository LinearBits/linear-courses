import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for goLangTinyFoundationB lessons 6-10 (structs & pointers). */
export const GO_TINY_FOUNDATION_B2: Record<string, NotebookLessonContent> = {
  'go-tiny-struct-node-pointers': {
    definition: {
      keyword: 'POINTER LINKS',
      examples: ['Next *Node', '&Node{Value: value, Next: head}', 'var head *Node'],
    },
    anatomy: {
      title: 'Anatomy of a linked node',
      lines: [
        { code: 'type Node struct {', note: 'one shape, named fields', tone: 'pink' },
        { code: '  Next  *Node', note: 'the link — or nil!', tone: 'blue' },
        { code: '}' },
        {
          code: 'return &Node{Value: v, Next: head}',
          note: 'allocate + link in one',
          tone: 'green',
        },
        {
          code: 'for n := head; n != nil; n = n.Next {',
          note: 'nil ends the walk',
          tone: 'orange',
        },
        { code: '  total += n.Value', note: 'auto-deref, no (*n)', tone: 'purple' },
        { code: '}' },
      ],
      caption: 'One struct with one pointer field is a whole linked list.',
    },
    nestedCircles: {
      title: 'What a node contains',
      outer: 'Node',
      chain: ['Next *Node', 'another Node'],
      aside: 'nil ends it',
      caption: 'Each Next holds the address of a whole other node — until nil says stop.',
    },
    comic: {
      title: 'The nil deref trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'find(head, 2).Value',
          output: '2',
          bubble: 'Search then read — Go even dereferences the pointer for me!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'find(head, 9).Value',
          output: 'panic: nil pointer dereference',
          bubble: 'Nobody had 9… find returned nil and I read a field through it!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does a zero-valued pointer like var head *Node hold?',
          choices: [
            'An empty Node with Value 0',
            'nil',
            'A pointer to a fresh allocation',
            'A compile error',
          ],
          answerIndex: 1,
          explanation: 'Pointers zero to nil, which naturally marks the end of a linked structure.',
        },
        {
          prompt: 'find returns nil and you read match.Value. What happens?',
          choices: [
            'It returns 0',
            'It returns false',
            'It panics at runtime',
            'Go allocates a Node',
          ],
          answerIndex: 2,
          explanation: 'Reading a field through a nil pointer panics — check searches first.',
        },
        {
          prompt: 'Why does find return *Node instead of Node?',
          choices: [
            'A pointer shares the node; a value would copy its fields',
            'Pointers are always faster',
            'Go cannot return struct values',
            'Struct values cannot hold pointer fields',
          ],
          answerIndex: 0,
          explanation: 'Returning the pointer lets callers see and mutate the very same node.',
        },
      ],
    },
  },
  'go-tiny-bare-binary-tree': {
    definition: {
      keyword: 'TREE NODE',
      examples: ['Left *TreeNode', 'Right *TreeNode', 'root := &TreeNode{Value: 2}'],
    },
    anatomy: {
      title: 'Anatomy of a bare tree node',
      lines: [
        { code: 'type TreeNode struct {', note: 'one value, two links', tone: 'pink' },
        { code: '  Left  *TreeNode', note: 'child or nil', tone: 'blue' },
        { code: '  Right *TreeNode', note: 'mirror on the right', tone: 'green' },
        { code: '}' },
        {
          code: 'root := &TreeNode{Value: 2}',
          note: 'children default to nil!',
          tone: 'orange',
        },
        {
          code: 'root.Left = &TreeNode{Value: 1}',
          note: 'wire children later',
          tone: 'purple',
        },
      ],
      caption: 'Every binary-tree problem starts from this exact tiny shape.',
    },
    nestedCircles: {
      title: 'A tree inside a tree',
      outer: 'TreeNode',
      chain: ['Left *TreeNode', 'a whole subtree'],
      aside: 'nil leaves',
      caption: 'Each child pointer holds an entire subtree of the very same type.',
    },
    comic: {
      title: 'The missing-child trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'root.Right.Value',
          output: '3',
          bubble: 'Chained field reads just work when the child is there!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'root.Left.Left.Value',
          output: 'panic: nil pointer dereference',
          bubble: 'Node 1 is a leaf… its Left was nil and it bit me mid-chain!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'At minimum, what is a binary tree node in Go?',
          choices: [
            'A value plus two pointers to the same node type',
            'A slice of child nodes',
            'A map from int to node',
            'A value plus a parent pointer',
          ],
          answerIndex: 0,
          explanation:
            'One payload and Left/Right pointers of the same type — that is the whole shape.',
        },
        {
          prompt: 'What special constructor does a leaf node need?',
          choices: [
            'newLeaf() that nils the children',
            'One that zeroes Value first',
            'None — child pointers zero to nil',
            'A pointer-receiver init method',
          ],
          answerIndex: 2,
          explanation: 'The zero value of each child pointer is already nil, so leaves are free.',
        },
        {
          prompt: 'Switching from DFS to BFS changes what?',
          choices: [
            'The TreeNode definition',
            'The number of child pointers',
            'The Value field type',
            'Only the traversal code',
          ],
          answerIndex: 3,
          explanation: 'BFS and DFS change the traversal, never the tree definition itself.',
        },
      ],
    },
  },
  'go-tiny-linked-list-surgery': {
    definition: {
      keyword: 'LIST SURGERY',
      examples: [
        'dummy := &Node{}',
        'next := current.Next',
        'slow, fast = slow.Next, fast.Next.Next',
      ],
    },
    anatomy: {
      title: 'Anatomy of in-place reversal',
      lines: [
        { code: 'var previous *Node', note: 'reversed part starts empty', tone: 'pink' },
        {
          code: 'for current := head; current != nil; {',
          note: 'walk the original',
          tone: 'blue',
        },
        { code: '  next := current.Next', note: 'save BEFORE rewiring!', tone: 'orange' },
        { code: '  current.Next = previous', note: 'flip the arrow', tone: 'green' },
        {
          code: '  previous, current = current, next',
          note: 'advance both cursors',
          tone: 'purple',
        },
        { code: '}' },
        { code: 'return previous', note: 'the new head!', tone: 'pink' },
      ],
      caption: 'Save, rewire, advance — in that exact order, every single loop.',
    },
    comic: {
      title: 'The lost-link trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'current.Next = previous',
          output: '[4 3 2 1]',
          bubble: 'Flip every arrow backward — reversal is one assignment!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'current = current.Next',
          output: '[1]  (rest of list lost)',
          bubble:
            'I rewired before saving next — the flipped arrow ends my walk and drops the rest!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does a dummy head buy you when building a result list?',
          choices: [
            'Faster node allocation',
            'The first append works like every later append',
            'Automatic cycle detection',
            'A sorted result',
          ],
          answerIndex: 1,
          explanation: 'With a throwaway head there is no empty-output special case to handle.',
        },
        {
          prompt: 'During reversal, what must happen before current.Next = previous?',
          choices: [
            'Advance fast twice',
            'Attach the dummy head',
            'Save next := current.Next',
            'Return previous',
          ],
          answerIndex: 2,
          explanation: 'Rewiring destroys the old forward link, so save the remainder first.',
        },
        {
          prompt: 'In fast/slow cycle detection, what does fast reaching nil prove?',
          choices: [
            'The list is acyclic',
            'The list has a cycle',
            'The list is empty',
            'slow already lapped fast',
          ],
          answerIndex: 0,
          explanation: 'Nil termination proves no cycle; in a cycle, fast eventually laps slow.',
        },
      ],
    },
  },
  'go-tiny-trie-map-children': {
    definition: {
      keyword: 'TRIE EDGES',
      examples: [
        'Children map[rune]*TrieNode',
        'child, ok := node.Children[letter]',
        'node.Terminal = true',
      ],
    },
    anatomy: {
      title: 'Anatomy of a trie insert',
      lines: [
        { code: 'Children map[rune]*TrieNode', note: 'one rune, one edge', tone: 'pink' },
        { code: 'for _, letter := range word {', note: 'descend char by char', tone: 'blue' },
        {
          code: '  child, ok := node.Children[letter]',
          note: 'comma-ok edge lookup',
          tone: 'orange',
        },
        { code: '  …' },
        { code: '  node = child', note: 'cursor drops one level', tone: 'green' },
        { code: '}' },
        { code: 'node.Terminal = true', note: 'a word ends HERE!', tone: 'purple' },
      ],
      caption: 'Insert walks the word, creating exactly one edge per missing character.',
    },
    nestedCircles: {
      title: 'A trie inside a trie',
      outer: 'TrieNode',
      chain: ['Children map', 'child *TrieNode'],
      aside: 'Terminal flag',
      caption: 'Every child in the map is itself a full trie, one letter deeper.',
    },
    comic: {
      title: 'The nil map trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'root := &TrieNode{}',
          output: 'lookups return false, fine',
          bubble: 'Nil map reads are safe — who needs a constructor?',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: "root.Children['g'] = child",
          output: 'panic: assignment to entry in nil map',
          bubble: 'Insert WRITES to the map… nil maps accept no entries!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'A child map is nil. Which operation panics?',
          choices: [
            'Looking up a missing rune',
            'Ranging over the map',
            'Writing a new child into it',
            'Checking its length',
          ],
          answerIndex: 2,
          explanation: 'Nil map reads are safe; insertion panics, so constructors must allocate.',
        },
        {
          prompt: 'What separates the complete word "go" from the prefix "goa"?',
          choices: ['The node depth', 'The Terminal flag', 'The map length', 'The rune count'],
          answerIndex: 1,
          explanation: 'Only nodes marked Terminal count as complete words; prefixes stay false.',
        },
        {
          prompt: 'How many edges does each insert loop iteration follow or create?',
          choices: [
            'Exactly one',
            'Zero or many',
            'One per remaining letter',
            'Two — down and back up',
          ],
          answerIndex: 0,
          explanation: 'Each iteration consumes one character and takes exactly one edge.',
        },
      ],
    },
  },
  'go-tiny-method-sets-interfaces': {
    definition: {
      keyword: 'METHOD SETS',
      examples: [
        'func (counter Counter) Score() int',
        'func (counter *Counter) Add(delta int)',
        'type Scorer interface { Score() int }',
      ],
    },
    anatomy: {
      title: 'Anatomy of receivers',
      lines: [
        {
          code: 'func (counter Counter) Score() int {',
          note: 'value receiver = copy',
          tone: 'pink',
        },
        { code: '  …' },
        {
          code: 'func (counter *Counter) Add(delta int) {',
          note: 'pointer receiver mutates!',
          tone: 'blue',
        },
        { code: '  counter.value += delta', note: 'the original changes', tone: 'green' },
        { code: '}' },
        {
          code: 'type Scorer interface { Score() int }',
          note: 'satisfied implicitly',
          tone: 'purple',
        },
        { code: 'addBonus(&counter)', note: 'only *Counter has Add', tone: 'orange' },
      ],
      caption:
        'The receiver decides what a method can change — and which types satisfy an interface.',
    },
    comic: {
      title: 'The method-set trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'counter.Add(2)',
          output: 'pointer 10',
          bubble: 'Value variable, pointer method — Go grabbed the address for me!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'addBonus(counter)',
          output: 'error: Counter does not implement Adder',
          bubble: 'Interfaces take no addresses — only *Counter has Add in its set!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'clone := counter; clone.Add(1). What happens to counter?',
          choices: [
            'It also gains 1',
            'Nothing — clone mutated its own fields',
            'It panics at runtime',
            'It resets to zero',
          ],
          answerIndex: 1,
          explanation: 'Assignment copies the struct, so Add mutates the copy, not the original.',
        },
        {
          prompt: 'Which methods are in the method set of a plain Counter value?',
          choices: ['Score only', 'Add only', 'Score and Add', 'Neither'],
          answerIndex: 0,
          explanation: 'Value types get value-receiver methods; only *Counter also has Add.',
        },
        {
          prompt: 'Why does counter.Add(2) compile when counter is a value?',
          choices: [
            'Add copies its receiver',
            'Interfaces auto-convert values',
            'Go takes the address of the addressable variable',
            'Value receivers can mutate too',
          ],
          answerIndex: 2,
          explanation: 'The compiler inserts &counter because the variable is addressable.',
        },
      ],
    },
  },
};
