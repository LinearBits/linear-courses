import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for pythonMicroCoding flow lessons: branches, loops, window, contracts, closures. */
export const PYTHON_MICRO_FLOW_1: Record<string, NotebookLessonContent> = {
  'python-micro-branches-conditions': {
    definition: {
      keyword: 'FIRST MATCH WINS',
      examples: ['if value < 0:', 'elif value == 0:', 'else:', '"low" if x < 5 else "high"'],
    },
    anatomy: {
      title: 'Anatomy of an ordered branch',
      lines: [
        {
          code: 'def classify(value: int) -> str:',
          note: 'one question in, one word out',
          tone: 'pink',
        },
        { code: '    if value < 0:', note: 'carve off one case first', tone: 'blue' },
        { code: '        return "negative"', note: 'return ends the call here', tone: 'orange' },
        { code: '    if value == 0:', note: 'only non-negatives reach this', tone: 'green' },
        { code: '        return "zero"' },
        { code: '    return "positive"', note: 'everything left over', tone: 'purple' },
      ],
      caption: 'Each early return shrinks the world the next test has to consider.',
    },
    verbFlow: {
      title: 'One call through the ladder',
      format: 'classify(0)',
      verbs: [
        { verb: 'value < 0', value: '0 < 0', render: 'False — fall through', tone: 'pink' },
        { verb: 'value == 0', value: '0 == 0', render: 'True — enter the body!', tone: 'blue' },
        { verb: 'return', value: '"zero"', render: 'the call ends here', tone: 'green' },
      ],
      output: "'zero'",
      caption: 'Tests run top to bottom, and the first true one owns the whole call.',
    },
    comic: {
      title: 'The eager first match',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'if value >= 0: return "positive"',
          output: "classify(3) -> 'positive'",
          bubble: 'Broadest net first — it caught 3 on the very first line!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'classify(0)',
          output: "'positive'",
          bubble: 'My big net caught 0 too — the zero branch below is unreachable!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt:
            'A rewrite puts `if value >= 0: return "positive"` first. What is classify(0) now?',
          choices: ["'zero'", "'positive'", "'negative'", 'It raises ValueError'],
          answerIndex: 1,
          explanation:
            '0 >= 0 is true, so the broad branch claims the call before the zero test runs.',
        },
        {
          prompt: 'What does the chained comparison `low <= value < high` test?',
          choices: [
            'low <= value and value < high, with value evaluated once',
            'Whether the boolean (low <= value) is less than high',
            'It is a syntax error outside an if statement',
            'Only value < high — the left side is decoration',
          ],
          answerIndex: 0,
          explanation: 'Python chains comparisons as an and of neighboring pairs.',
        },
        {
          prompt: 'What do the early returns in classify buy you?',
          choices: [
            'Faster bytecode from fewer jumps',
            'One fewer comparison on every call',
            'Each later test runs in an already-narrowed world',
            'They are required before an elif',
          ],
          answerIndex: 2,
          explanation: 'A return removes handled cases, so the rest needs no else nesting at all.',
        },
      ],
    },
  },
  'python-micro-loop-forms': {
    definition: {
      keyword: 'LOOP CHOICE',
      examples: [
        'for value in values:',
        'for i in range(1, 6, 2):',
        'while index < 3:',
        '[v * v for v in range(5)]',
      ],
    },
    anatomy: {
      title: 'Anatomy of the loop toolbox',
      lines: [
        { code: 'for value in range(1, 6, 2):', note: 'start, stop, step', tone: 'pink' },
        { code: '    total += value', note: 'runs for 1, 3, 5', tone: 'blue' },
        { code: 'while index < 3:', note: 'the door checks a condition', tone: 'orange' },
        { code: '    index += 1', note: 'no advance = no exit!', tone: 'green' },
        { code: 'squares = [value * value', note: 'the transform', tone: 'purple' },
        {
          code: '    for value in range(5) if value % 2 == 0]',
          note: 'source, then filter',
          tone: 'pink',
        },
        { code: 'print(total, index, squares)' },
      ],
      caption: 'Three loop forms, one habit: pick the loop that says what varies.',
    },
    nestedCircles: {
      title: 'Inside a comprehension',
      outer: 'squares = [ … ]',
      chain: ['for value in range(5)', 'if value % 2 == 0'],
      aside: 'value * value',
      caption: 'The source loop feeds the filter; only survivors reach the expression.',
    },
    verbFlow: {
      title: 'range(1, 6, 2), step by step',
      format: 'total += value over range(1, 6, 2)',
      verbs: [
        { verb: 'start', value: 'value = 1', render: 'total = 1', tone: 'pink' },
        { verb: '+ step', value: 'value = 3', render: 'total = 4', tone: 'blue' },
        { verb: '+ step', value: 'value = 5', render: 'total = 9', tone: 'green' },
      ],
      output: '9',
      caption: 'The step lands on 1, 3, 5 — the stop value 6 is a wall, not a step.',
    },
    comic: {
      title: 'The vanishing stop',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'list(range(3))',
          output: '[0, 1, 2]',
          bubble: 'Three numbers for range(3) — it even started at 0 for me!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'list(range(1, 5))',
          output: '[1, 2, 3, 4]',
          bubble: 'Who invited everyone EXCEPT 5?! The stop is a fence, not a guest!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'How many times does `for value in range(2, 8, 2)` run its body?',
          choices: ['4', '3', '2', 'Depends on the body'],
          answerIndex: 1,
          explanation: 'range(2, 8, 2) yields 2, 4, 6 — the stop value 8 is excluded.',
        },
        {
          prompt: '"Keep reading chunks until the parser says done." Which loop states that best?',
          choices: [
            'for chunk in range(len(chunks)):',
            'a list comprehension',
            'while not parser.done:',
            'for chunk in chunks: with a break',
          ],
          answerIndex: 2,
          explanation:
            'While puts the continuing condition up front — just advance it on every path.',
        },
        {
          prompt: 'Predict: `[v * v for v in range(5) if v % 2 == 0]`',
          choices: ['[0, 4, 16]', '[1, 9]', '[0, 1, 4, 9, 16]', '[4, 16]'],
          answerIndex: 0,
          explanation:
            'range(5) is 0-4, the filter keeps 0, 2, 4, and the expression squares them.',
        },
      ],
    },
  },
  'python-micro-two-pointers-window': {
    definition: {
      keyword: 'SLIDING WINDOW',
      examples: [
        'for right, letter in enumerate(text):',
        'while letter in window:',
        'best = max(best, right - left + 1)',
      ],
    },
    anatomy: {
      title: 'Anatomy of a sliding window',
      lines: [
        { code: 'window: set[str] = set()', note: 'mirrors the window contents', tone: 'pink' },
        { code: 'left = 0', note: 'the trailing edge', tone: 'blue' },
        {
          code: 'for right, letter in enumerate(text):',
          note: 'expand one letter per lap',
          tone: 'orange',
        },
        { code: '    while letter in window:', note: 'shrink until unique again', tone: 'green' },
        {
          code: '        window.remove(text[left])',
          note: 'evict before moving left!',
          tone: 'purple',
        },
        { code: '        left += 1' },
        { code: '    window.add(letter)', note: 'newcomer joins a clean set', tone: 'pink' },
        { code: '    best = max(best, right - left + 1)', note: 'record the width', tone: 'blue' },
      ],
      caption: 'Right expands, left chases — every letter enters and leaves at most once.',
    },
    nestedCircles: {
      title: 'Loops inside loops, still linear',
      outer: 'for right … (expand)',
      chain: ['while letter in window (shrink)', 'evict + left += 1'],
      aside: 'best = max(…) after',
      caption:
        'The shrink loop nests inside the expand loop, yet each letter pays only two visits.',
    },
    verbFlow: {
      title: "The moment 'a' comes back",
      format: 'longest_unique("abcaef"), right = 3',
      verbs: [
        {
          verb: 'shrink',
          value: "'a' already inside",
          render: 'evict text[0], left = 1',
          tone: 'pink',
        },
        { verb: 'add', value: "window.add('a')", render: "{'b', 'c', 'a'}", tone: 'blue' },
        { verb: 'measure', value: 'right - left + 1 = 3', render: 'best stays 3', tone: 'green' },
      ],
      output: 'final answer: 5',
      caption: 'Left moves only far enough to restore the invariant, never one step more.',
    },
    comic: {
      title: 'The wrong eviction',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'window.remove(text[left]); left += 1',
          output: 'longest_unique("abcaef") -> 5',
          bubble: 'Evict the letter, THEN slide the fence — my set always matches!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'left += 1; window.remove(text[left])',
          output: 'longest_unique("abcaef") -> 3',
          bubble: "I slid first and evicted innocent 'b' and 'c' — my set lies about my window!",
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Predict: longest_unique("abcabc")',
          choices: ['3', '6', '4', '2'],
          answerIndex: 0,
          explanation: 'Every fourth letter repeats, so no window can ever hold more than "abc".',
        },
        {
          prompt: 'When does the `while letter in window` loop stop shrinking?',
          choices: [
            'When left catches up to the right pointer',
            "The moment the incoming letter's duplicate is evicted",
            'After exactly one removal per new letter',
            'When the window is empty',
          ],
          answerIndex: 1,
          explanation:
            'The invariant — no duplicates — decides; left moves only far enough to restore it.',
        },
        {
          prompt: 'You advance left BEFORE removing values[left]. What actually breaks?',
          choices: [
            'Nothing — removal and advance are order-independent',
            'The scan becomes quadratic',
            'An IndexError the first time the window shrinks',
            'The wrong value is evicted, so the set stops describing the bounds',
          ],
          answerIndex: 3,
          explanation:
            'The outgoing value sits at the old left; moving first evicts its neighbor instead.',
        },
      ],
    },
  },
  'python-micro-function-contracts': {
    definition: {
      keyword: 'CALL CONTRACT',
      examples: [
        'def solve(xs) -> tuple[int, int]:',
        'low, high = solve(xs)',
        'def total(*values: int) -> int:',
        'total(*numbers)',
      ],
    },
    anatomy: {
      title: 'Anatomy of a function contract',
      lines: [
        {
          code: 'def min_max(values) -> tuple[int, int]:',
          note: 'promises two ints back',
          tone: 'pink',
        },
        {
          code: '    return min(values), max(values)',
          note: 'commas build the tuple',
          tone: 'blue',
        },
        {
          code: 'def total(*values: int) -> int:',
          note: 'star collects positionals',
          tone: 'orange',
        },
        { code: '    return sum(values)', note: 'values is a tuple inside', tone: 'green' },
        { code: 'low, high = min_max(numbers)', note: 'unpack by position', tone: 'purple' },
        { code: 'print(total(*numbers))', note: 'star expands back out!', tone: 'pink' },
      ],
      caption: 'The signature is the contract — tuples carry results, stars bend arity.',
    },
    verbFlow: {
      title: 'A star goes out, a star comes in',
      format: 'total(*numbers), numbers = [9, 2, 7]',
      verbs: [
        { verb: 'expand', value: '*[9, 2, 7]', render: 'total(9, 2, 7)', tone: 'pink' },
        { verb: 'collect', value: '*values', render: 'values == (9, 2, 7)', tone: 'blue' },
        { verb: 'sum', value: 'sum((9, 2, 7))', render: '18', tone: 'green' },
      ],
      output: '18',
      caption: 'The call-site star unpacks and the signature star repacks — a perfect round trip.',
    },
    comic: {
      title: 'The arity standoff',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'low, high = min_max(numbers)',
          output: 'low, high -> (2, 9)',
          bubble: 'Two slots, two values — the tuple slid right into place!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'low, high, flag = min_max(numbers)',
          output: 'ValueError: not enough values to unpack (expected 3, got 2)',
          bubble: 'I ordered three, the tuple shipped two — Python refuses to improvise!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Predict: `low, high, flag = min_max([9, 2, 7])`',
          choices: [
            'low=2, high=9, flag=None',
            'ValueError: not enough values to unpack (expected 3, got 2)',
            'flag silently gets 7',
            'TypeError: too many targets',
          ],
          answerIndex: 1,
          explanation:
            'Targets must match the tuple length exactly — unless one is starred, like low, *rest.',
        },
        {
          prompt: '`total(*[1, 2, 3])` is exactly equivalent to which call?',
          choices: ['total([1, 2, 3])', 'total((1, 2, 3))', 'total(1, 2, 3)', 'total(*1, *2, *3)'],
          answerIndex: 2,
          explanation: 'The call-site star spreads the list into separate positional arguments.',
        },
        {
          prompt:
            'What does the return annotation `-> tuple[int, int]` enforce when the function is called?',
          choices: [
            'It checks that the returned value is a 2-int tuple',
            'It converts the returned value into a 2-int tuple',
            'It raises TypeError if an element is not an int',
            'No automatic check — stored as metadata, not enforced on calls',
          ],
          answerIndex: 3,
          explanation:
            'Python keeps annotations as introspectable metadata (e.g. __annotations__) and may evaluate them, but does not enforce return types on calls; type checkers or opt-in libraries do.',
        },
      ],
    },
  },
  'python-micro-closures-nonlocal': {
    definition: {
      keyword: 'CAPTURED SCOPE',
      examples: ['def add(delta): …', 'nonlocal total', 'return add', 'lambda v: v * factor'],
    },
    anatomy: {
      title: 'Anatomy of a closure factory',
      lines: [
        { code: 'def make_counter(start: int):', note: 'a function factory', tone: 'pink' },
        { code: '    total = start', note: 'state waiting to be captured', tone: 'blue' },
        {
          code: '    def add(delta: int) -> int:',
          note: 'born here, remembers here',
          tone: 'orange',
        },
        { code: '        nonlocal total', note: 'write access to outer total!', tone: 'green' },
        { code: '        total += delta' },
        { code: '        return total' },
        { code: '    return add', note: 'ship behavior plus its memory', tone: 'purple' },
      ],
      caption: 'Returning add keeps its birth scope — and total — alive after the factory exits.',
    },
    nestedCircles: {
      title: 'Where total lives',
      outer: 'make_counter(10) scope',
      chain: ['def add(delta)', 'nonlocal total'],
      aside: 'counter = returned add',
      caption: 'add nests inside make_counter and drags that whole scope along when returned.',
    },
    verbFlow: {
      title: 'Two calls, one memory',
      format: 'counter = make_counter(10)',
      verbs: [
        { verb: 'capture', value: 'total = 10', render: 'add remembers total', tone: 'pink' },
        { verb: 'counter(3)', value: 'total += 3', render: '13', tone: 'blue' },
        { verb: 'counter(-2)', value: 'total += -2', render: '11', tone: 'green' },
      ],
      output: '13 11',
      caption: 'Every call reads and rewrites the same captured total — state without a class.',
    },
    comic: {
      title: 'The self-blinding assignment',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'def add(delta): return total + delta',
          output: 'counter(3) -> 13',
          bubble: 'add can SEE total from outside — closures just work!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'def add(delta): total += delta',
          output:
            "UnboundLocalError: cannot access local variable 'total' where it is not associated with a value",
          bubble: 'The moment I ASSIGNED, Python made total local — I blinded myself!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt:
            'Inside add you write `total += delta` but forget `nonlocal total`. What happens?',
          choices: [
            'The outer total updates anyway',
            'Python creates and updates a module-level total instead',
            'UnboundLocalError — the assignment made total local',
            'SyntaxError at definition time',
          ],
          answerIndex: 2,
          explanation:
            'Any assignment marks the name local at compile time, so even the read fails.',
        },
        {
          prompt: 'Predict: `factor = 3; double = lambda v: v * factor; factor = 10; double(2)`',
          choices: ['6', '20', 'NameError', '2'],
          answerIndex: 1,
          explanation:
            'The lambda captures the NAME factor, not the value 3 — lookup happens at call time.',
        },
        {
          prompt:
            'Two counters: `a = make_counter(0)` and `b = make_counter(0)`. Do they share state?',
          choices: [
            'No — each factory call creates a fresh total for its own add',
            'Yes — nonlocal makes total global',
            'Yes — closures share captured names by default',
            'Only if both are called on the same line',
          ],
          answerIndex: 0,
          explanation:
            'Each make_counter call builds a new scope; each returned add drags its own along.',
        },
      ],
    },
  },
  'python-micro-itertools-groupby-accumulate': {
    definition: {
      keyword: 'STREAMING RUNS',
      examples: ['groupby(signal)', 'sum(1 for _ in group)', 'accumulate(runs, initial=0)'],
    },
    anatomy: {
      title: 'Anatomy of lazy run grouping & prefix folds',
      lines: [
        { code: 'from itertools import accumulate, groupby' },
        { code: 'signal = [2, 2, 5, 5, 5, 1, 8, 8]', note: 'four contiguous runs', tone: 'blue' },
        {
          code: 'for value, group in groupby(signal):',
          note: 'yields key + lazy run iterator',
          tone: 'pink',
        },
        {
          code: '    width = sum(1 for _ in group)',
          note: 'consume run before next step!',
          tone: 'orange',
        },
        {
          code: 'prefix = list(accumulate(lengths, initial=0))',
          note: 'running sum from 0',
          tone: 'green',
        },
      ],
      caption:
        'groupby collapses adjacent equal keys on the fly, and accumulate emits every running fold.',
    },
    comic: {
      title: 'Adjacent runs, not SQL GROUP BY',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: '[k for k, _ in groupby("aba")]',
          output: "['a', 'b', 'a']",
          bubble: 'Wait — why did "a" show up TWICE instead of merging into one bucket?!',
        },
        {
          speaker: 'b',
          mood: 'happy',
          code: '[k for k, _ in groupby(sorted("aba"))]',
          output: "['a', 'b']",
          bubble: 'groupby streams contiguous runs! Sort first if you want global buckets.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does [(k, len(list(g))) for k, g in groupby([1, 1, 2, 1])] evaluate to?',
          choices: [
            '[(1, 3), (2, 1)]',
            '[(1, 2), (2, 1), (1, 1)]',
            '[(1, 1), (2, 1)]',
            'It raises ValueError because 1 repeats later',
          ],
          answerIndex: 1,
          explanation:
            'groupby breaks a new group whenever the key changes, so the trailing 1 forms its own run.',
        },
        {
          prompt: 'saved = list(groupby("aab")); what happens if you later read list(saved[0][1])?',
          choices: [
            "It returns [] because advancing groupby exhausted the earlier group's shared iterator",
            "It returns ['a', 'a']",
            'It raises RuntimeError',
            "It returns ['b']",
          ],
          answerIndex: 0,
          explanation:
            'Group iterators share the underlying stream; advancing the outer groupby skips past unconsumed items.',
        },
        {
          prompt: 'What does list(accumulate([3, 1, 4], max)) produce?',
          choices: ['[0, 3, 3, 4]', '[3, 4, 8]', '[3, 3, 4]', '[4]'],
          answerIndex: 2,
          explanation:
            'Without initial, accumulate starts at the first item (3) and applies max at each step: 3, max(3,1)=3, max(3,4)=4.',
        },
      ],
    },
  },
};
