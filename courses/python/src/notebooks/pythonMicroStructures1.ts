import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for pythonMicroCoding structures lessons (dataclass/protocol + stacks & queues). */
export const PYTHON_MICRO_STRUCTURES_1: Record<string, NotebookLessonContent> = {
  'python-micro-dataclass-protocol': {
    definition: {
      keyword: 'RECORD + CONTRACT',
      examples: ['@dataclass', 'class Scorer(Protocol):', 'def report(value: Scorer) -> int:'],
    },
    anatomy: {
      title: 'Anatomy of a record with a contract',
      lines: [
        { code: 'class Scorer(Protocol):', note: 'a behavior contract', tone: 'pink' },
        { code: '    def score(self) -> int: ...', note: 'the whole requirement!', tone: 'blue' },
        { code: '@dataclass', note: 'writes __init__ and __eq__', tone: 'orange' },
        { code: 'class Result:' },
        { code: '    name: str', note: 'fields from annotations', tone: 'green' },
        {
          code: '    def score(self) -> int: return self.points',
          note: 'this line satisfies Scorer',
          tone: 'blue',
        },
        {
          code: 'def report(value: Scorer) -> int:',
          note: 'any object with score()',
          tone: 'purple',
        },
        { code: '    return value.score()' },
      ],
      caption: 'The dataclass stores the data; the Protocol names the one behavior consumers need.',
    },
    verbFlow: {
      title: 'From record to printed report',
      format: 'f"{first.name}:{report(first)}", first == second',
      verbs: [
        { verb: 'build', value: 'Result("Ada", 9)', render: 'name="Ada", points=9', tone: 'pink' },
        { verb: 'report', value: 'value.score()', render: '9', tone: 'blue' },
        {
          verb: 'compare',
          value: 'first == second',
          render: 'True — field by field',
          tone: 'green',
        },
      ],
      output: 'Ada:9 True',
      caption: 'The consumer only ever touches score() — the dataclass supplies everything else.',
    },
    comic: {
      title: 'The bouncer that never showed up',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'report(Result("Ada", 9))',
          output: '9',
          bubble: 'The Scorer hint is my bouncer — nothing without score() gets in!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'report(42)',
          output: "AttributeError: 'int' object has no attribute 'score'",
          bubble: '42 strolled right past the hint… it only exploded when .score() was called!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt:
            'Two Result records are built with the same fields. What does first == second print?',
          choices: [
            'False — they are different objects',
            'True — @dataclass compares field values',
            'TypeError — no __eq__ was defined',
            'True only with frozen=True',
          ],
          answerIndex: 1,
          explanation: '@dataclass generates __eq__, so equality compares fields, not identity.',
        },
        {
          prompt: 'What lets report() accept a class that never inherits from Scorer?',
          choices: [
            'report converts the value to a Result first',
            'Protocol registers every class automatically',
            'Protocols match structure — having score() is enough',
            'Python rewrites the class bases at import time',
          ],
          answerIndex: 2,
          explanation:
            'Protocols describe capability, not ancestry — any object with score() fits.',
        },
        {
          prompt: 'What actually happens at runtime when report(42) runs?',
          choices: [
            'TypeError at the call boundary',
            'The Protocol rejects it before the call',
            'It returns 42 unchanged',
            'AttributeError when value.score() is reached',
          ],
          answerIndex: 3,
          explanation:
            'Plain Protocols are static-only — nothing checks 42 until .score() is looked up.',
        },
      ],
    },
  },
  'python-micro-list-stack': {
    definition: {
      keyword: 'END AS TOP',
      examples: ['stack.append(value)', 'stack[-1]', 'stack.pop()'],
    },
    anatomy: {
      title: 'Anatomy of a list-backed stack',
      lines: [
        { code: 'stack: list[int] = []', note: 'empty, typed, ready', tone: 'pink' },
        { code: 'for value in [3, 1, 4]:' },
        { code: '    stack.append(value)', note: 'push onto the end', tone: 'blue' },
        { code: 'top = stack[-1]', note: 'peek — nothing removed!', tone: 'orange' },
        { code: 'removed = stack.pop()', note: 'returns the top', tone: 'green' },
        { code: 'print(top, removed, stack)', note: '4 4 [3, 1]', tone: 'purple' },
      ],
      caption: 'Append, peek, and pop all work the same end — that end is the top.',
    },
    verbFlow: {
      title: 'Push, peek, pop',
      format: 'append(4) → stack[-1] → pop()',
      verbs: [
        { verb: 'append(4)', value: 'stack was [3, 1]', render: '[3, 1, 4]', tone: 'pink' },
        { verb: 'stack[-1]', value: 'peek at the end', render: '4 — still there', tone: 'blue' },
        { verb: 'pop()', value: 'remove the end', render: '4 — gone now', tone: 'green' },
      ],
      output: '4 4 [3, 1]',
      caption: 'Peek reads the very slot pop removes — the newest value always leaves first.',
    },
    comic: {
      title: 'The vanishing floor',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'stack.pop()',
          output: '7',
          bubble: 'The top is always there when I reach for it!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'stack.pop()  # stack is []',
          output: 'IndexError: pop from empty list',
          bubble: 'I reached again and the floor was GONE — while stack: would have caught me!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'stack = [3, 1]; stack.append(4); print(stack.pop(), stack.pop()) — what prints?',
          choices: ['4 1', '4 3', '3 1', '1 4'],
          answerIndex: 0,
          explanation: 'LIFO: the first pop returns the just-pushed 4, the second returns 1.',
        },
        {
          prompt: 'Which expression inspects the top without removing it?',
          choices: ['stack.pop()', 'stack[0]', 'stack[-1]', 'stack.peek()'],
          answerIndex: 2,
          explanation: 'stack[-1] reads the end; stack[0] is the bottom and lists have no peek().',
        },
        {
          prompt: 'A loop body pops exactly once per pass. Which loop header keeps it safe?',
          choices: ['while True:', 'while stack:', 'while stack.pop():', 'for value in stack:'],
          answerIndex: 1,
          explanation:
            'while stack: proves non-emptiness before each pop — an empty pop raises IndexError.',
        },
      ],
    },
  },
  'python-micro-conditional-deque': {
    definition: {
      keyword: 'GUARDED FIFO',
      examples: ['while queue:', 'node = queue.popleft()', 'if next_node not in seen:'],
    },
    anatomy: {
      title: 'Anatomy of a guarded BFS loop',
      lines: [
        { code: 'queue = deque([0])', note: 'seed the frontier', tone: 'pink' },
        { code: 'seen = {0}', note: 'marked before entering!', tone: 'blue' },
        { code: 'while queue:', note: 'guard number one', tone: 'orange' },
        { code: '    node = queue.popleft()', note: 'oldest work first', tone: 'green' },
        { code: '    for next_node in graph[node]:' },
        {
          code: '        if next_node in seen: continue',
          note: 'guard number two',
          tone: 'purple',
        },
        { code: '        seen.add(next_node)', note: 'mark, THEN append', tone: 'pink' },
        { code: '        queue.append(next_node)' },
      ],
      caption: 'One guard proves a pop is safe; the other proves an append is worth it.',
    },
    nestedCircles: {
      title: 'Where each guard lives',
      outer: 'while queue:',
      chain: ['node = queue.popleft()', 'guarded appends'],
      aside: 'seen = {0}',
      caption:
        'Pops live inside the emptiness check, appends inside the unseen check — seen watches both.',
    },
    verbFlow: {
      title: 'The frontier, wave by wave',
      format: 'graph = [[1, 2], [3], [3], []]',
      verbs: [
        { verb: 'pop 0', value: 'neighbors 1, 2 unseen', render: 'queue: [1, 2]', tone: 'pink' },
        { verb: 'pop 1', value: 'neighbor 3 unseen', render: 'queue: [2, 3]', tone: 'blue' },
        { verb: 'pop 2, 3', value: '3 already seen', render: 'queue: []', tone: 'green' },
      ],
      output: '[0, 1, 2, 3]',
      caption: 'Oldest work leaves first, so nodes print in discovery order — each exactly once.',
    },
    comic: {
      title: 'The double invitation',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'seen.add(node)  # mark at pop',
          output: '[0, 1, 2]',
          bubble: 'Marked at pop, marked at append — on my path graph it is all the same!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'graph = [[1, 2], [3], [3], []]',
          output: '[0, 1, 2, 3, 3]',
          bubble: 'Both parents invited node 3 before anyone marked it — it showed up TWICE!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'When must a BFS state be added to seen?',
          choices: [
            'When it is popped from the queue',
            'After the loop finishes',
            'The moment it is appended to the queue',
            'Only for the start node',
          ],
          answerIndex: 2,
          explanation:
            'Marking at append time closes the window where a second parent could enqueue it.',
        },
        {
          prompt: 'What does while queue: prove on every pass?',
          choices: [
            'The graph still has unvisited nodes',
            'popleft has a front item to remove',
            'Every remaining neighbor is unseen',
            'The queue is kept in sorted order',
          ],
          answerIndex: 1,
          explanation:
            'popleft on an empty deque raises IndexError — the loop condition is its proof of safety.',
        },
        {
          prompt: 'Two parents both point at node 3. With seen marked at pop time, what prints?',
          choices: ['[0, 1, 2, 3]', '[0, 1, 2]', '[0, 1, 2, 3, 3]', 'RuntimeError: deque mutated'],
          answerIndex: 2,
          explanation:
            'Node 3 is enqueued by both parents before either mark lands, so it is processed twice.',
        },
      ],
    },
  },
  'python-micro-multi-source-bfs': {
    definition: {
      keyword: 'DISTANCE ZERO',
      examples: ['queue = deque(sources)', 'distance[source] = 0', 'distance[node] + 1'],
    },
    anatomy: {
      title: 'Anatomy of a multi-source seed',
      lines: [
        { code: 'distance = [-1] * len(graph)', note: '-1 means undiscovered', tone: 'pink' },
        { code: 'queue = deque(sources)', note: 'every start enters at once', tone: 'blue' },
        { code: 'for source in sources:' },
        { code: '    distance[source] = 0', note: 'all sources cost zero!', tone: 'orange' },
        { code: '  …' },
        {
          code: '        if distance[next_node] != -1: continue',
          note: 'already discovered — skip',
          tone: 'green',
        },
        {
          code: '        distance[next_node] = distance[node] + 1',
          note: 'one edge, one step',
          tone: 'purple',
        },
      ],
      caption: 'Seed every source at zero and each node keeps its first — and nearest — discovery.',
    },
    verbFlow: {
      title: 'Two waves, one map',
      format: 'sources = [0, 3]',
      verbs: [
        {
          verb: 'seed',
          value: 'distance[0] = distance[3] = 0',
          render: 'queue: [0, 3]',
          tone: 'pink',
        },
        {
          verb: 'pop 0',
          value: 'neighbor 1 undiscovered',
          render: 'distance[1] = 1',
          tone: 'blue',
        },
        {
          verb: 'pop 3',
          value: 'neighbor 2 undiscovered',
          render: 'distance[2] = 1',
          tone: 'green',
        },
      ],
      output: '[0, 1, 1, 0]',
      caption:
        'Both waves advance through one queue, so every node hears its nearest source first.',
    },
    comic: {
      title: 'The source that paid rent',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'for s in sources: distance[s] = 0',
          output: '[0, 1, 1, 0]',
          bubble: 'Two waves meet in the middle — everyone gets their nearest source!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'distance[0] = 0  # forgot source 3',
          output: '[0, 1, 0, 1]',
          bubble:
            'Source 3 paid distance 1 to reach ITSELF — and -1 + 1 handed its neighbor a zero!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why do all sources enter the queue before the while loop starts?',
          choices: [
            'So the waves spread together and each node meets its nearest source first',
            'So the queue can never become empty mid-search',
            'So sources are processed after every other node',
            'Because deque construction requires at least two entries',
          ],
          answerIndex: 0,
          explanation:
            'Seeding everything at distance zero makes first discovery equal nearest-source distance.',
        },
        {
          prompt: 'In this pattern, what does distance[next_node] == -1 mean?',
          choices: [
            'next_node is one of the sources',
            'next_node was discovered twice',
            'the graph is disconnected at next_node',
            'next_node has not been discovered yet',
          ],
          answerIndex: 3,
          explanation:
            '-1 is the undiscovered sentinel — it also guarantees each node is enqueued at most once.',
        },
        {
          prompt: 'You seed queue = deque([0, 3]) but only set distance[0] = 0. What can happen?',
          choices: [
            'Node 3 keeps -1 forever',
            'A wave reaches source 3 and charges it a nonzero distance',
            'The queue never drains',
            'popleft raises an IndexError',
          ],
          answerIndex: 1,
          explanation:
            'Unmarked source 3 poisons a neighbor with -1 + 1 = 0, then gets rediscovered at distance 1.',
        },
      ],
    },
  },
  'python-micro-monotonic-deque': {
    definition: {
      keyword: 'USEFUL INDEXES',
      examples: [
        'candidates[0] <= right - size',
        'values[candidates[-1]] <= value',
        'candidates.append(right)',
      ],
    },
    anatomy: {
      title: 'Anatomy of a monotonic window',
      lines: [
        { code: 'candidates: deque[int] = deque()', note: 'indexes, not values!', tone: 'pink' },
        { code: 'for right, value in enumerate(values):' },
        {
          code: '    if candidates and candidates[0] <= right - size:',
          note: 'front slid out of window',
          tone: 'blue',
        },
        { code: '        candidates.popleft()', note: 'expire by position', tone: 'orange' },
        { code: '    while candidates and values[candidates[-1]] <= value:' },
        { code: '        candidates.pop()', note: 'prune dominated backs', tone: 'green' },
        { code: '    candidates.append(right)', note: 'the newcomer always enters', tone: 'pink' },
        {
          code: '    answer.append(values[candidates[0]])',
          note: 'once full, front is max',
          tone: 'purple',
        },
      ],
      caption:
        'Positions expire the front, values prune the back, and the front is always the answer.',
    },
    nestedCircles: {
      title: 'What the window keeps',
      outer: 'window of the last 3 values',
      chain: ['candidates deque', 'front = max index'],
      aside: 'dominated backs: discarded',
      caption:
        'The deque holds only indexes that could still win — its front is the current champion.',
    },
    verbFlow: {
      title: 'Index 4 arrives (value 5)',
      format: 'size 3, deque holds [1, 2, 3]',
      verbs: [
        {
          verb: 'expire front',
          value: 'index 1 <= 4 - 3',
          render: 'popleft → [2, 3]',
          tone: 'pink',
        },
        { verb: 'prune backs', value: 'values -3, -1 <= 5', render: 'pop, pop → []', tone: 'blue' },
        {
          verb: 'append 4',
          value: 'front index 4 → value 5',
          render: 'answer gets 5',
          tone: 'green',
        },
      ],
      output: 'answer so far: [3, 3, 5]',
      caption: 'One arrival can expire the front and clear every dominated back in a single pass.',
    },
    comic: {
      title: 'The window wider than the world',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'window_maximum([1, 3, -1, -3, 5, 3, 6, 7], 3)',
          output: '[3, 3, 5, 5, 6, 7]',
          bubble: 'Six windows in, six maximums out — my deque never lies!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'window_maximum([1, 3, -1], 9)',
          output: '[]',
          bubble: 'A nine-wide window over three values returned NOTHING — no error, no warning!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why may the front index be discarded before the new value is even compared?',
          choices: [
            'Its value is the smallest in the deque',
            'It slid out of the window: candidates[0] <= right - size',
            'The deque has reached its maximum length',
            'A larger value already replaced it at the back',
          ],
          answerIndex: 1,
          explanation:
            'The front expires purely by position — its value never enters that decision.',
        },
        {
          prompt: 'Why pop a back index whose value is <= the incoming value?',
          choices: [
            'Otherwise the deque would grow past the window size and expire late',
            'Backs must stay sorted in ascending order',
            'Newer and at least as large, the newcomer beats it in every later window',
            'Ties must always break toward the front',
          ],
          answerIndex: 2,
          explanation:
            'Dominated: the newcomer outlives it and outranks it, so keeping it buys nothing.',
        },
        {
          prompt:
            'window_maximum(values, size) runs with size larger than len(values). What returns?',
          choices: [
            'IndexError from values[candidates[0]]',
            'One value — the maximum of the whole list',
            '[] — silently, because right >= size - 1 never fires',
            'ValueError: window too large',
          ],
          answerIndex: 2,
          explanation:
            'Nothing crashes and nothing harvests — validate the size before trusting the bounds.',
        },
      ],
    },
  },
};
