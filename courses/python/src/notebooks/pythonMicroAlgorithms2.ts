import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for pythonMicroCoding DP, backtracking, bits, strings, and I/O lessons. */
export const PYTHON_MICRO_ALGORITHMS_2: Record<string, NotebookLessonContent> = {
  'python-micro-grid-dp-memo': {
    definition: {
      keyword: 'GRID DP',
      examples: [
        'table = [[0] * columns for _ in range(rows)]',
        '@cache',
        'solve(row - 1, column) + solve(row, column - 1)',
      ],
    },
    anatomy: {
      title: 'Anatomy of one recurrence, two engines',
      lines: [
        {
          code: 'table = [[0] * columns for _ in range(rows)]',
          note: 'independent rows!',
          tone: 'pink',
        },
        { code: 'table[0][column] = 1', note: 'seed the base cases', tone: 'blue' },
        {
          code: 'table[row - 1][column] + table[row][column - 1]',
          note: 'up plus left',
          tone: 'orange',
        },
        { code: '@cache', note: 'memo in one line', tone: 'green' },
        { code: 'if row == 0 or column == 0: return 1', note: 'recursion base', tone: 'purple' },
        { code: 'return solve(rows - 1, columns - 1)' },
      ],
      caption: 'Tabulation fills predecessors first; memoized recursion asks for them on demand.',
    },
    nestedCircles: {
      title: 'Where a memoized call lives',
      outer: 'solve(2, 3)',
      chain: ['solve(1, 3)', 'solve(0, 3) = 1'],
      aside: '@cache remembers repeats',
      caption:
        'Each call contains smaller calls until a base case answers 1 — the cache makes repeats free.',
    },
    verbFlow: {
      title: 'Filling the table, bottom-up',
      format: 'table[row][column] = up + left',
      verbs: [
        { verb: 'seed', value: 'row 0 and column 0', render: 'all 1s', tone: 'pink' },
        { verb: 'combine', value: 'table[1][1] = 1 + 1', render: '2', tone: 'blue' },
        { verb: 'read', value: 'table[-1][-1]', render: '10', tone: 'green' },
      ],
      output: '10 10',
      caption: 'Every predecessor is complete before the cell that needs it — both engines agree.',
    },
    comic: {
      title: 'The empty-grid faceplant',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'print(tabulated_paths(3, 4))',
          output: '10',
          bubble: 'Ten paths! My table handles any grid you feed it!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'print(tabulated_paths(0, 4))',
          output: 'IndexError: list index out of range',
          bubble:
            'Zero rows made table equal [] — my column seed reached for row 0 and grabbed air!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What is wrong with table = [[0] * columns] * rows?',
          choices: [
            'Nothing — it equals the comprehension',
            'It allocates one extra row',
            'All rows alias one list, so one write hits every row',
            'It raises TypeError when rows > 1',
          ],
          answerIndex: 2,
          explanation:
            'The outer * repeats the same row object; the comprehension builds a fresh list per row.',
        },
        {
          prompt: 'Which states does memoized_paths(3, 4) actually compute?',
          choices: [
            'Every cell of a full 3 x 4 table, always',
            'Only the states its recursion reaches',
            'Just the two base rows',
            'One state — the final coordinate',
          ],
          answerIndex: 1,
          explanation:
            'Top-down computes what it is asked for; sparse problems can skip most of the table.',
        },
        {
          prompt: 'What does tabulated_paths(0, 4) do as written?',
          choices: [
            'Returns 0',
            'Returns 1',
            'Returns an empty list',
            'Raises IndexError on the column seed',
          ],
          answerIndex: 3,
          explanation:
            'range(0) builds no rows, so table[0][column] = 1 indexes into an empty list.',
        },
      ],
    },
  },
  'python-micro-backtracking-undo': {
    definition: {
      keyword: 'ONE MUTABLE PATH',
      examples: ['path.append(choice)', 'path.pop()', 'answer.append(path.copy())'],
    },
    anatomy: {
      title: 'Anatomy of a backtracking branch',
      lines: [
        { code: 'def search(index: int) -> None:', note: 'one branch walker', tone: 'pink' },
        { code: 'if index == len(values):', note: 'leaf reached', tone: 'blue' },
        { code: 'answer.append(path.copy())', note: 'snapshot, not reference!', tone: 'orange' },
        { code: 'search(index + 1)', note: 'exclude branch first' },
        { code: 'path.append(values[index])', note: 'choose', tone: 'green' },
        { code: 'search(index + 1)', note: 'explore with it' },
        { code: 'path.pop()', note: 'undo — always!', tone: 'purple' },
      ],
      caption: 'Choose, explore, undo: every append is bracketed by a pop on the way back up.',
    },
    nestedCircles: {
      title: 'One branch of the search',
      outer: 'search(0)',
      chain: ['search(1)', 'search(2) = leaf'],
      aside: 'all share one path list',
      caption:
        'Deeper calls nest inside shallower ones — and every level mutates the very same path.',
    },
    verbFlow: {
      title: 'Choose, explore, undo',
      format: 'append → recurse → pop',
      verbs: [
        { verb: 'choose', value: 'path.append(1)', render: '[1]', tone: 'pink' },
        {
          verb: 'explore',
          value: 'search(index + 1)',
          render: 'records [1], [1, 2]',
          tone: 'orange',
        },
        { verb: 'undo', value: 'path.pop()', render: '[] again', tone: 'green' },
      ],
      output: '[[], [2], [1], [1, 2]]',
      caption:
        'The pop restores exactly what the caller had — sibling branches never see your choice.',
    },
    comic: {
      title: 'The four mirrors',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'answer.append(path); print(answer[-1])',
          output: '[1, 2]',
          bubble: 'Saved it! The .copy() crowd is just paranoid.',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'print(subsets([1, 2]))',
          output: '[[], [], [], []]',
          bubble: 'Every pop edited my saved answers — I stored four mirrors of ONE list!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'The lab explores exclude-then-include. Swap to include-first — what prints?',
          choices: [
            '[[], [2], [1], [1, 2]]',
            '[[1], [2], [1, 2], []]',
            '[[1, 2], [1], [2], []]',
            '[[2], [1], [], [1, 2]]',
          ],
          answerIndex: 2,
          explanation:
            'Branch order decides result order: choosing first reaches [1, 2] at the leftmost leaf.',
        },
        {
          prompt: 'In the one-mutable-path pattern, what undoes a choice after exploring it?',
          choices: [
            'path.pop() right after the recursive call',
            'path.clear() at the leaf',
            'answer.pop() at the leaf',
            'Reassigning path = [] inside search',
          ],
          answerIndex: 0,
          explanation:
            'One append, one pop — the mutation and its undo bracket the recursive call exactly.',
        },
        {
          prompt: 'Why does answer.append(path) without .copy() ruin the result?',
          choices: [
            'append copies eagerly, so answers go stale',
            'Every entry shares one list that later pops rewrite to []',
            'It raises RecursionError at the second leaf',
            'Python forbids appending a list to a list',
          ],
          answerIndex: 1,
          explanation:
            'append stores a reference; after the search unwinds, all four entries show the empty path.',
        },
      ],
    },
  },
  'python-micro-bits-xor-carry': {
    definition: {
      keyword: 'UNBOUNDED BITS',
      examples: ['mask & (1 << bit)', 'answer ^= value', 'carry, digit = divmod(total, 10)'],
    },
    anatomy: {
      title: 'Anatomy of the bit-and-carry toolkit',
      lines: [
        { code: 'value & -value', note: 'isolates lowest set bit', tone: 'pink' },
        { code: 'value.bit_count()', note: 'how many ones', tone: 'blue' },
        { code: 'answer ^= value', note: 'pairs cancel!', tone: 'orange' },
        {
          code: 'carry, digit = divmod(total, 10)',
          note: 'quotient, then remainder',
          tone: 'green',
        },
        { code: 'result.append(digit)' },
        { code: 'if carry: result.append(carry)', note: 'flush the last carry!', tone: 'purple' },
      ],
      caption: 'Masks pick bits apart; divmod picks a sum apart into carry and digit.',
    },
    verbFlow: {
      title: 'Carrying 99 + 5, digit by digit',
      format: 'carry, digit = divmod(total, 10)',
      verbs: [
        { verb: 'index 0', value: '9 + 5 + 0 = 14', render: 'digit 4, carry 1', tone: 'pink' },
        { verb: 'index 1', value: '9 + 0 + 1 = 10', render: 'digit 0, carry 1', tone: 'blue' },
        { verb: 'flush', value: 'carry is still 1', render: 'append 1', tone: 'purple' },
      ],
      output: '[4, 0, 1]',
      caption: 'Reversed digits put the ones place at index 0 — this is 104, read backwards.',
    },
    comic: {
      title: 'The complement that never wrapped',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'print(1 << 60)',
          output: '1152921504606846976',
          bubble: 'No overflow, ever! Unbounded integers are pure upside!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'print(bin(~5))',
          output: '-0b110',
          bubble:
            'Unbounded cuts both ways — no width, no wraparound! I need ~5 & 0xFF to see 250.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does xor_single([4, 1, 4]) return?',
          choices: ['1', '9', '0', '4'],
          answerIndex: 0,
          explanation: 'The two 4s cancel to 0, and 0 ^ 1 is 1 — XOR keeps the unpaired value.',
        },
        {
          prompt: 'After carry, digit = divmod(14, 10), what are carry and digit?',
          choices: [
            'carry=4, digit=1',
            'carry=1, digit=4',
            'carry=14, digit=0',
            'carry=0, digit=14',
          ],
          answerIndex: 1,
          explanation: 'divmod returns (quotient, remainder) — the quotient is the carry.',
        },
        {
          prompt: 'You need the 8-bit unsigned result of ~value. Which idiom is right?',
          choices: ['bin(~value)', 'abs(~value)', '~value >> 8', '~value & 0xFF'],
          answerIndex: 3,
          explanation:
            'Python integers have no fixed width, so the mask imposes one: ~5 & 0xFF is 250.',
        },
      ],
    },
  },
  'python-micro-strings-bytes-parsing': {
    definition: {
      keyword: 'TEXT VS BYTES',
      examples: ['text.encode("utf-8")', 'int("42")', '"-".join(parts)'],
    },
    anatomy: {
      title: 'Anatomy of the text toolbox',
      lines: [
        { code: 'text = "Py🙂"', note: 'three code points', tone: 'pink' },
        { code: 'encoded = text.encode("utf-8")', note: 'six bytes now!', tone: 'blue' },
        { code: 'number = int("42")', note: 'text becomes math', tone: 'orange' },
        { code: 'words = "micro   coding".split()', note: 'space runs collapse', tone: 'green' },
        {
          code: 'label = "-".join(["py", str(number)])',
          note: 'glue goes between',
          tone: 'purple',
        },
        { code: 'print(len(text), len(encoded))' },
      ],
      caption:
        'Same text, two lengths — pick the layer the problem contract names before counting.',
    },
    nestedCircles: {
      title: 'The two layers of "Py🙂"',
      outer: 'the string on screen',
      chain: ['3 code points', '6 utf-8 bytes'],
      aside: '.encode() crosses layers',
      caption: 'Indexing counts code points; encoding counts bytes — the smiley alone takes four.',
    },
    verbFlow: {
      title: 'From raw text to one label',
      format: '"-".join(["py", str(number)])',
      verbs: [
        {
          verb: 'split',
          value: '"micro   coding".split()',
          render: "['micro', 'coding']",
          tone: 'pink',
        },
        { verb: 'parse', value: 'int("42")', render: '42', tone: 'blue' },
        { verb: 'join', value: '"-".join(["py", "42"])', render: 'py-42', tone: 'orange' },
      ],
      output: "42 ['micro', 'coding'] py-42",
      caption:
        'Every hop between text and numbers is a visible call — nothing converts implicitly.',
    },
    comic: {
      title: 'The smiley that came apart',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'print("Py🙂"[2])',
          output: '🙂',
          bubble: 'Index 2, one smiley — strings are just arrays!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'print("Py🙂".encode("utf-8")[2])',
          output: '240',
          bubble: 'The bytes layer handed me 240?! Down here my smiley is four bytes wide!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'text = "Py🙂". What does print(len(text), len(text.encode("utf-8"))) show?',
          choices: ['3 3', '3 6', '4 6', '6 3'],
          answerIndex: 1,
          explanation: 'len(str) counts code points; UTF-8 spends 1 + 1 + 4 bytes on P, y, 🙂.',
        },
        {
          prompt: 'What does "micro   coding".split() return?',
          choices: [
            "['micro', 'coding']",
            "['micro', '', '', 'coding']",
            "['micro   coding']",
            "['m', 'i', 'c', 'r', 'o', …]",
          ],
          answerIndex: 0,
          explanation:
            'No-argument split collapses whitespace runs; split(" ") would keep the empty strings.',
        },
        {
          prompt: 'Why can a byte offset not stand in for a character offset?',
          choices: [
            'Bytes objects are unordered',
            'Encoded characters can span several bytes',
            'Strings are stored in reverse',
            'Slicing bytes always copies twice',
          ],
          answerIndex: 1,
          explanation:
            'UTF-8 is variable-width, so slicing bytes mid-character tears a code point apart.',
        },
      ],
    },
  },
  'python-micro-io-exceptions-assertions': {
    definition: {
      keyword: 'RUNNER SHAPE',
      examples: [
        'raise ValueError("division by zero")',
        'except ValueError as error:',
        'finally: stream.close()',
        'assert quotient == 4',
      ],
    },
    anatomy: {
      title: 'Anatomy of a tiny runner',
      lines: [
        { code: 'stream = StringIO("8 2")', note: 'fake file, real API', tone: 'pink' },
        {
          code: 'left, right = map(int, stream.read().split())',
          note: 'tokenize, then parse',
          tone: 'blue',
        },
        { code: 'raise ValueError("division by zero")', note: 'name the failure', tone: 'orange' },
        { code: 'finally:' },
        { code: '    stream.close()', note: 'runs either way!', tone: 'green' },
        { code: 'assert quotient == 4', note: 'tiny executable test', tone: 'purple' },
        { code: 'except ValueError as error:', note: 'catch by name' },
      ],
      caption: 'Parsing feeds a pure helper; exceptions, finally, and assert each guard one seam.',
    },
    nestedCircles: {
      title: 'What finally wraps',
      outer: 'try:',
      chain: ['parse the tokens', 'divide(8, 2)'],
      aside: 'finally: stream.close()',
      caption: 'However the inside exits — value or exception — finally runs on the way out.',
    },
    verbFlow: {
      title: 'The runner pipeline',
      format: 'read → parse → compute',
      verbs: [
        { verb: 'read', value: 'stream.read()', render: '"8 2"', tone: 'blue' },
        { verb: 'parse', value: 'map(int, tokens)', render: '8 and 2', tone: 'orange' },
        { verb: 'divide', value: '8 // 2', render: '4', tone: 'green' },
      ],
      output: '4 True',
      caption: 'The True is stream.closed — finally shut the stream before the print ever ran.',
    },
    comic: {
      title: 'The vanishing bouncer',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'assert right != 0, "no zeros!"',
          output: 'AssertionError: no zeros!',
          bubble: 'My assert bounces bad zeros at the door — free validation!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'python3 -O runner.py',
          output: 'ZeroDivisionError: division by zero',
          bubble: 'Where did my bouncer go?! -O deleted the assert and the zero strolled right in!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Parsing raises inside the try block. What does finally guarantee?',
          choices: [
            'The exception is swallowed',
            'quotient defaults to 0',
            'stream.close() still runs',
            'The read is retried once',
          ],
          answerIndex: 2,
          explanation:
            'finally runs on success and failure alike — cleanup happens before the exception continues.',
        },
        {
          prompt:
            'divide(1, 0) is caught by except ValueError as error. What does print(error) show?',
          choices: [
            'ValueError',
            'division by zero',
            'ValueError: division by zero',
            'Nothing — printing re-raises',
          ],
          answerIndex: 1,
          explanation:
            'Printing an exception prints its message; the class name only appears in a traceback or repr.',
        },
        {
          prompt: 'Where does assert belong?',
          choices: [
            'Validating user input in production',
            'Internal invariants and tiny test expectations',
            'Replacing every except block',
            'Closing resources after use',
          ],
          answerIndex: 1,
          explanation:
            'Optimized runs strip asserts, so user-facing validation must raise real exceptions instead.',
        },
      ],
    },
  },
};
