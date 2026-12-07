import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for goLangTinyAdvanced lessons 13-18. */
export const GO_TINY_ADVANCED_3: Record<string, NotebookLessonContent> = {
  'go-tiny-grid-dp-memo': {
    definition: {
      keyword: 'GRID DP',
      examples: ['make([][]int, rows)', 'memo[row][col] != -1', 'var solve func(int, int) int'],
    },
    anatomy: {
      title: 'Anatomy of a two-way grid DP',
      lines: [
        { code: 'dp := make([][]int, rows)', note: 'outer matrix: rows only', tone: 'pink' },
        { code: 'dp[row] = make([]int, cols)', note: 'each row made separately!', tone: 'blue' },
        { code: 'memo[row][col] = -1', note: 'sentinel — zero is real!', tone: 'orange' },
        { code: 'var solve func(int, int) int', note: 'declare before recursing', tone: 'green' },
        { code: 'if memo[row][col] != -1 {', note: 'cache hit, return early', tone: 'purple' },
        { code: '  …' },
        { code: 'return solve(rows-1, cols-1)', note: 'same state both ways', tone: 'blue' },
      ],
      caption:
        'Tabulation fills the table in dependency order; memoization caches the same (row, col) state.',
    },
    nestedCircles: {
      title: 'A 2-D slice is slices inside a slice',
      outer: 'dp [][]int',
      chain: ['dp[row] []int', 'dp[row][col] int'],
      aside: 'memo sentinel -1',
      caption:
        'Cells live inside rows, rows live inside the outer slice — each row needs its own make.',
    },
    comic: {
      title: 'The empty-grid ambush',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'fmt.Println(paths(3, 4))',
          output: '10',
          bubble: 'Seed row zero, seed column zero, fill the rest. DP is easy!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'fmt.Println(paths(0, 4))',
          output: 'panic: index out of range [0]',
          bubble: 'Zero rows means there IS no row zero to seed — guard dimensions first!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why does each row of dp need its own make call?',
          choices: [
            'The outer make allocates only the slice of row headers',
            'Go limits make to one dimension per line for style',
            'Rows would otherwise exceed the stack size',
            'It preallocates capacity for append on each row',
          ],
          answerIndex: 0,
          explanation: 'make([][]int, rows) creates nil inner slices; every row must be allocated.',
        },
        {
          prompt: 'Why is -1 a better "not computed" marker than 0 in this memo?',
          choices: [
            '-1 is the default value of a fresh int slice',
            'Comparisons against -1 compile to faster code',
            'Zero can be a legitimate DP answer, so it cannot mean "empty"',
            'Go requires cache sentinels to be negative',
          ],
          answerIndex: 2,
          explanation:
            'Zero is often a valid result, so use an impossible sentinel or a seen table.',
        },
        {
          prompt: 'Which states does memoized recursion actually compute?',
          choices: [
            'The entire rectangular state space, like tabulation',
            'Only the states reachable from the top-level call',
            'A random sample chosen by the runtime',
            'One diagonal of the matrix',
          ],
          answerIndex: 1,
          explanation: 'Top-down visits reachable states; tabulation often fills the whole table.',
        },
      ],
    },
  },
  'go-tiny-backtracking-undo': {
    definition: {
      keyword: 'CHOOSE-EXPLORE-UNDO',
      examples: [
        'path = append(path, choice)',
        'path = path[:len(path)-1]',
        'append([]int(nil), path...)',
      ],
    },
    anatomy: {
      title: 'Anatomy of a backtracking search',
      lines: [
        { code: 'path := make([]int, 0, len(nums))', note: 'one reusable path', tone: 'pink' },
        { code: 'if index == len(nums) {', note: 'leaf: record an answer', tone: 'blue' },
        { code: '  … append([]int(nil), path...)', note: 'clone, never alias!', tone: 'orange' },
        { code: 'dfs(index + 1)', note: 'explore without it', tone: 'green' },
        { code: 'path = append(path, nums[index])', note: 'choose', tone: 'purple' },
        { code: 'dfs(index + 1)', note: 'explore with it', tone: 'pink' },
        { code: 'path = path[:len(path)-1]', note: 'undo the choice!', tone: 'blue' },
      ],
      caption:
        'Every choice made before recursion is undone after it — and each answer owns its array.',
    },
    comic: {
      title: 'The aliased snapshot',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'answer = append(answer, path)',
          output: '[[1 2]]',
          bubble: 'Recorded! Why clone when append is right there?',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'path[0] = 3',
          output: '[[3 2]]',
          bubble: 'My recorded [1 2] just became [3 2] — I stored a header, not a copy!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why reuse one mutable path slice during the whole search?',
          choices: [
            'Slices cannot be created inside recursive functions',
            'It keeps the answers sorted automatically',
            'Go garbage collection forbids per-call slices',
            'It avoids allocating a new slice at every recursive edge',
          ],
          answerIndex: 3,
          explanation: 'One shared path means no allocation per branch of the recursion tree.',
        },
        {
          prompt: 'What must follow every mutation made before a recursive call?',
          choices: [
            'A matching undo after the call returns',
            'A defer that clears the whole path',
            'A fresh copy of nums',
            'A break statement',
          ],
          answerIndex: 0,
          explanation:
            'Choose before recursion, undo after — the path must return to its old state.',
        },
        {
          prompt: 'What does appending path itself (no clone) actually store?',
          choices: [
            'A deep copy of the elements',
            'A compressed diff of the path',
            'A slice header aliasing the shared backing array',
            'Nothing — Go rejects it at compile time',
          ],
          answerIndex: 2,
          explanation: 'Only the header is copied, so later mutations corrupt recorded answers.',
        },
      ],
    },
  },
  'go-tiny-bits-and-wide-numbers': {
    definition: {
      keyword: 'MASKS & XOR',
      examples: ['mask & (1 << bit)', 'answer ^= value', 'int64(a) + int64(b)'],
    },
    anatomy: {
      title: 'Anatomy of bit tricks and wide math',
      lines: [
        { code: 'lowest := x & -x', note: 'lowest set bit!', tone: 'pink' },
        { code: 'ones := bits.OnesCount(uint(x))', note: 'stdlib popcount', tone: 'blue' },
        { code: 'left := int64(2_000_000_000)', note: 'widen BEFORE adding', tone: 'orange' },
        { code: 'safeSum := left + right', note: 'int64 + int64, safe', tone: 'green' },
        { code: 'answer ^= value', note: 'equal pairs cancel', tone: 'purple' },
        { code: 'result = append(result, sum%10)', note: 'keep one digit', tone: 'pink' },
        { code: 'carry = sum / 10', note: 'carry the rest up', tone: 'blue' },
      ],
      caption:
        'Masks test bits, XOR folds pairs away, % and / split a carry — and widening happens first.',
    },
    comic: {
      title: 'The late widening',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'int64(a) + int64(b)',
          output: '4000000000',
          bubble: 'Widened both operands — no overflow can touch me!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'int64(a + b) // a, b: int32',
          output: '-294967296',
          bubble: 'The + ran at 32-bit width first — I widened a number that already wrapped!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Which operator clears a bit in Go?',
          choices: ['mask ^ (1 << bit)', 'mask &^ (1 << bit)', 'mask &~ (1 << bit)', 'mask | (1 << bit)'],
          answerIndex: 1,
          explanation:
            'Go has a dedicated bit-clear (AND NOT) operator: &^. It shares a precedence level with <<, so mask &^ 1<<bit would mean (mask &^ 1) << bit; parenthesize the shift.',
        },
        {
          prompt: 'When does XOR folding isolate a single unpaired value?',
          choices: [
            'Whenever the slice is sorted',
            'Only for positive integers',
            'Always — XOR works on any input',
            'When every other value appears an even number of times',
          ],
          answerIndex: 3,
          explanation: 'XOR cancels equal pairs, so odd-count extras would pollute the fold.',
        },
        {
          prompt: 'Where must the int64 conversion go to prevent overflow?',
          choices: [
            'On each operand, before the addition',
            'Around the finished sum',
            'On the printed result only',
            'Nowhere — Go widens automatically',
          ],
          answerIndex: 0,
          explanation: 'int64(a+b) converts after the int addition may already have overflowed.',
        },
      ],
    },
  },
  'go-tiny-bytes-runes-parsing': {
    definition: {
      keyword: 'BYTES vs RUNES',
      examples: ['value[i]', 'for _, r := range value', '[]rune(value)'],
    },
    anatomy: {
      title: 'Anatomy of string handling',
      lines: [
        { code: 'text := "Go🙂"', note: 'three runes, six bytes', tone: 'pink' },
        { code: 'len(text)', note: 'counts BYTES: 6', tone: 'blue' },
        { code: 'utf8.RuneCountInString(text)', note: 'counts runes: 3', tone: 'orange' },
        { code: 'number, err := strconv.Atoi("42")', note: 'value AND error', tone: 'green' },
        { code: 'var builder strings.Builder', note: 'mutable output buffer', tone: 'purple' },
        { code: 'builder.String()', note: 'assembled once at end', tone: 'pink' },
      ],
      caption: "Indexing reads bytes, range decodes runes — choose by the problem's alphabet.",
    },
    nestedCircles: {
      title: 'What lives inside a string',
      outer: 'string "Go🙂"',
      chain: ['runes G o 🙂', '🙂 = 4 UTF-8 bytes'],
      aside: 'len() counts bytes',
      caption: 'A string holds runes, and each rune spans one to four UTF-8 bytes.',
    },
    comic: {
      title: 'The split rune',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'fmt.Println("Go!"[:3])',
          output: 'Go!',
          bubble: 'Three characters, three bytes — slicing strings is trivial!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'fmt.Println("Go🙂"[:3])',
          output: 'Go�',
          bubble: 'Byte 3 is the middle of the smiley — I sliced through a UTF-8 encoding!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does len("Go🙂") return, and why?',
          choices: [
            '3, because there are three characters',
            '4, one per rune plus a terminator',
            '6, because len counts UTF-8 bytes',
            '2, counting only ASCII letters',
          ],
          answerIndex: 2,
          explanation: 'len(string) counts bytes; the smiley alone takes four of them.',
        },
        {
          prompt: 'What does strconv.Atoi return?',
          choices: [
            'Just the parsed int, panicking on bad input',
            'An int and an error — handle both',
            'A float64 for safety',
            'A string with the digits removed',
          ],
          answerIndex: 1,
          explanation: 'Parsing functions return a value and an error; check both.',
        },
        {
          prompt: 'What is the standard tool for building output without repeated copies?',
          choices: [
            'strings.Builder',
            'string concatenation with +=',
            'fmt.Sprintf inside a loop',
            'appending to a global string',
          ],
          answerIndex: 0,
          explanation: 'strings.Builder is the standard mutable-output pattern in Go.',
        },
      ],
    },
  },
  'go-tiny-strings-builder': {
    definition: {
      keyword: 'STRINGS.BUILDER',
      examples: ['var b strings.Builder', 'b.Grow(64)', 'b.WriteString(s)'],
    },
    anatomy: {
      title: 'Anatomy of single-pass string assembly',
      lines: [
        { code: 'var builder strings.Builder', note: 'zero value works immediately', tone: 'pink' },
        { code: 'builder.Grow(len(names) * 8)', note: 'pre-size byte capacity once', tone: 'blue' },
        { code: 'if i > 0 { builder.WriteString(", ") }', note: 'fencepost delimiter', tone: 'orange' },
        { code: 'builder.WriteByte(\':\')', note: 'single ASCII byte, zero alloc', tone: 'green' },
        { code: 'return builder.String()', note: 'materializes string in O(1)!', tone: 'purple' },
      ],
      caption: 'Append bytes and substrings into one buffer, then convert to an immutable string once.',
    },
    comic: {
      title: 'The quadratic += snowball',
      panels: [
        {
          speaker: 'a',
          mood: 'worried',
          code: 'out := ""; for _, w := range words { out += w }',
          output: 'O(n²) bytes copied!',
          bubble: '100,000 words took ages — every += copied the entire prefix again!',
        },
        {
          speaker: 'b',
          mood: 'happy',
          code: 'var b strings.Builder; for _, w := range words { b.WriteString(w) }',
          output: 'O(n) single pass!',
          bubble: 'One growable byte buffer, zero wasted prefix copies!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why is out += piece inside a long loop O(n²) in Go?',
          choices: [
            'Go re-parses UTF-8 runes on every + operator',
            'Strings are immutable, so each += allocates and copies all previous bytes',
            'The garbage collector pauses after every 10 strings',
            'String length is recomputed by scanning for a null byte',
          ],
          answerIndex: 1,
          explanation: 'Immutable strings force a full prefix copy on each concatenation step.',
        },
        {
          prompt: 'How do you initialize a strings.Builder before calling WriteString?',
          choices: [
            'var b strings.Builder — its zero value is ready to use',
            'b := strings.NewBuilder(0)',
            'b := make(strings.Builder, 16)',
            'b := &strings.Builder{Buf: []byte{}}',
          ],
          answerIndex: 0,
          explanation: 'strings.Builder is designed for zero-value usability; Grow(n) is an optional hint.',
        },
        {
          prompt: 'What happens if you copy a non-empty strings.Builder by value and write to the copy?',
          choices: [
            'Both builders silently share and corrupt the finished string',
            'The copy starts empty',
            'It panics at runtime to protect string immutability',
            'The compiler converts it into a pointer automatically',
          ],
          answerIndex: 2,
          explanation: 'strings.Builder detects illegal value copies after first write and panics.',
        },
      ],
    },
  },
  'go-tiny-io-errors-tests': {
    definition: {
      keyword: 'ERRORS & DEFER',
      examples: ['defer resource.Close()', 'return 0, errors.New(...)', 'fmt.Fscan(in, &a, &b)'],
    },
    anatomy: {
      title: 'Anatomy of I/O, errors, and cleanup',
      lines: [
        { code: 'func divide(a, b int) (int, error) {', note: 'value AND error out', tone: 'pink' },
        {
          code: '  return 0, errors.New("division by zero")',
          note: 'recoverable, not a panic',
          tone: 'blue',
        },
        { code: 'defer fmt.Println("cleanup")', note: 'runs at return — LIFO!', tone: 'orange' },
        { code: 'fmt.Fscan(in, &left, &right)', note: 'fills via pointers', tone: 'green' },
        { code: 'quotient, divideErr := divide(8, 2)', note: 'check the error!', tone: 'purple' },
        { code: '  …' },
        { code: 'showDeferredCleanup()', note: 'prints work, then cleanup', tone: 'pink' },
      ],
      caption:
        'Failures come back as error values, and defer guarantees cleanup on every return path.',
    },
    comic: {
      title: 'The loop that never closed',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'defer fmt.Println("bye")',
          output: 'work⏎bye',
          bubble: 'defer waited for the function to end — cleanup on autopilot!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'for _, f := range files { defer f.Close() }',
          output: 'too many open files',
          bubble: 'Deferred calls wait for the FUNCTION to return — my loop closed nothing!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'When do stacked defer calls actually run?',
          choices: [
            'At the end of each loop iteration',
            'Immediately, in declaration order',
            'When the surrounding function returns, last-in-first-out',
            'When the garbage collector fires',
          ],
          answerIndex: 2,
          explanation: 'defer fires at function return and unwinds its stack LIFO.',
        },
        {
          prompt: 'How does Go report a recoverable failure like dividing by zero here?',
          choices: [
            'By returning an ordinary error value',
            'By panicking and unwinding the stack',
            'By printing to stderr automatically',
            'By returning -1 from the function',
          ],
          answerIndex: 0,
          explanation: 'Recoverable failures are plain error values the caller must check.',
        },
        {
          prompt: 'What does fmt.Fscan need in order to fill left and right?',
          choices: [
            'The values passed by copy',
            'A struct with exported fields',
            'A format string with %d verbs',
            'Pointers to the variables, like &left',
          ],
          answerIndex: 3,
          explanation: 'Fscan writes through pointers and returns a count plus an error.',
        },
      ],
    },
  },
};
