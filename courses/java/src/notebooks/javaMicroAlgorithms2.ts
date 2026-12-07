import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for javaMicroCoding algorithm lessons: grid DP, backtracking, bits, text, IO. */
export const JAVA_MICRO_ALGORITHMS_2: Record<string, NotebookLessonContent> = {
  'java-micro-grid-dp-memo': {
    definition: {
      keyword: 'GRID MEMO',
      examples: [
        'Arrays.fill(row, -1);',
        'if (memo[r][c] != -1) return memo[r][c];',
        'memo[r][c] = answer;',
      ],
    },
    anatomy: {
      title: 'Anatomy of a memoized grid walk',
      lines: [
        {
          code: 'if (row == rows || column == columns)',
          note: 'off the grid: 0 paths',
          tone: 'pink',
        },
        {
          code: 'if (row == rows - 1 && column == columns - 1)',
          note: 'destination: exactly 1!',
          tone: 'blue',
        },
        {
          code: 'if (memo[row][column] != -1)',
          note: 'cache hit? answer is ready',
          tone: 'orange',
        },
        { code: '  return memo[row][column];' },
        {
          code: 'long answer = paths(row + 1, column, memo)',
          note: 'down + right, both smaller',
          tone: 'green',
        },
        { code: '  + paths(row, column + 1, memo);' },
        { code: 'memo[row][column] = answer;', note: 'cache BEFORE returning!', tone: 'purple' },
        { code: 'return answer;' },
      ],
      caption:
        'Guards first, cache check second, and every finished cell is written down exactly once.',
    },
    nestedCircles: {
      title: 'Where a cell gets its count',
      outer: 'paths(0, 0) — the whole grid',
      chain: ['paths(1, 0) and paths(0, 1)', 'destination cell = 1'],
      aside: 'memo[][] remembers each layer',
      caption:
        'Every count is built from the two smaller subgrids inside it, down to the destination.',
    },
    verbFlow: {
      title: 'Three checks resolve every call',
      format: 'paths(row, column, memo)',
      verbs: [
        {
          verb: 'bounds',
          value: 'row == rows || column == columns',
          render: 'return 0',
          tone: 'pink',
        },
        {
          verb: 'cached',
          value: 'memo[row][column] != -1',
          render: 'return the cell',
          tone: 'blue',
        },
        { verb: 'combine', value: 'down + right', render: 'cache, then return', tone: 'green' },
      ],
      output: 'paths(0, 0) = 10',
      caption: 'Only the first visit to a coordinate ever reaches the expensive third step.',
    },
    comic: {
      title: 'The zero-sentinel meltdown',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'if (memo[r][c] != 0) return memo[r][c];',
          output: '155117520',
          bubble: 'new long[16][16] starts all zero — a free "not computed" sentinel!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'block(15, 14); block(14, 15);',
          output: '0 — after 581,690,699 calls',
          bubble: 'Every true answer IS zero — my memo swears nothing ever finished!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why must the boundary check run before the memo lookup?',
          choices: [
            'The memo still holds -1 at the edges',
            'memo[row][column] would throw ArrayIndexOutOfBoundsException at row == rows',
            'Boundary cells cache faster than inner cells',
            'Java requires guards before every array read',
          ],
          answerIndex: 1,
          explanation:
            'At row == rows the index is outside the array — resolve the case before indexing.',
        },
        {
          prompt: 'memo[1][2] already holds 2. What does calling paths(1, 2, memo) do?',
          choices: [
            'Returns 2 immediately — the whole subtree below is skipped',
            'Recomputes both neighbors to verify the cache',
            'Returns the sentinel -1',
            'Overwrites the cell with a fresh count',
          ],
          answerIndex: 0,
          explanation:
            'The coordinate pair fully identifies the subproblem, so a hit replaces the recursion.',
        },
        {
          prompt:
            'A blocked grid gives some cells a true answer of 0. Why is 0 a bad sentinel there?',
          choices: [
            'Zero-path cells overflow the long',
            'Java cannot store 0 in a long[][]',
            'The final answer prints wrong',
            'A cached 0 looks uncomputed, so those subtrees rebuild on every visit',
          ],
          answerIndex: 3,
          explanation:
            'The answer stays correct but the cache never fires — pick a sentinel no state can earn.',
        },
      ],
    },
  },
  'java-micro-backtracking-undo': {
    definition: {
      keyword: 'CHOOSE, THEN UNDO',
      examples: [
        'path.add(values[index]);',
        'answer.add(new ArrayList<>(path));',
        'path.remove(path.size() - 1);',
      ],
    },
    anatomy: {
      title: 'Anatomy of the subsets explorer',
      lines: [
        { code: 'if (index == values.length) {', note: 'no decisions left', tone: 'pink' },
        {
          code: '  answer.add(new ArrayList<>(path));',
          note: 'snapshot, not the live list!',
          tone: 'blue',
        },
        { code: '  return;' },
        {
          code: 'subsets(values, index + 1, path, answer);',
          note: 'branch 1: skip this value',
          tone: 'orange',
        },
        { code: 'path.add(values[index]);', note: 'choose the value', tone: 'green' },
        {
          code: 'subsets(values, index + 1, path, answer);',
          note: 'branch 2: keep it',
          tone: 'purple',
        },
        { code: 'path.remove(path.size() - 1);', note: 'undo the exact choice', tone: 'pink' },
      ],
      caption:
        'One shared path, mutated on the way down and restored before the caller looks again.',
    },
    verbFlow: {
      title: 'One frame of the decision tree',
      format: 'skip → choose → undo (index = 0)',
      verbs: [
        { verb: 'skip 1', value: 'path stays []', render: 'collects [] and [2]', tone: 'pink' },
        {
          verb: 'choose 1',
          value: 'path.add(1) → [1]',
          render: 'collects [1] and [1, 2]',
          tone: 'blue',
        },
        {
          verb: 'undo 1',
          value: 'remove last → []',
          render: 'caller sees a clean path',
          tone: 'green',
        },
      ],
      output: '[[], [2], [1], [1, 2]]',
      caption: 'Skip-first ordering is why the empty set prints before anything containing 1.',
    },
    comic: {
      title: 'The vanishing answers',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'System.out.println(path);',
          output: '[]⏎[2]⏎[1]⏎[1, 2]',
          bubble: 'Printing at the base case works, so storing path must work too!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'answer.add(path);',
          output: '[[], [], [], []]',
          bubble: 'Four seats, ONE list — every undo emptied all my saved answers!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'For values {1, 2}, in which order does the lab print the subsets?',
          choices: [
            '[[1, 2], [1], [2], []]',
            '[[], [1], [2], [1, 2]]',
            '[[], [2], [1], [1, 2]]',
            '[[1], [2], [1, 2], []]',
          ],
          answerIndex: 2,
          explanation:
            'Each frame recurses on skip before choose, so subsets without 1 finish first.',
        },
        {
          prompt: 'Why does the base case wrap path in new ArrayList<>(path)?',
          choices: [
            'The stored answer must not change when path is undone later',
            'List.add rejects a list it already contains',
            'A fresh ArrayList prints faster',
            'Generics require a new type parameter per subset',
          ],
          answerIndex: 0,
          explanation:
            'answer.add(path) would store four references to one list that ends up empty.',
        },
        {
          prompt: 'Subsets must sum to at most 2. When may a branch be pruned before recursing?',
          choices: [
            'Whenever path holds more than one element',
            'Only after reaching the base case',
            'Never — pruning always changes the answer',
            'As soon as the partial sum exceeds 2 — positive values can never shrink it',
          ],
          answerIndex: 3,
          explanation: 'Pruning is safe only when the invariant proves the branch cannot recover.',
        },
      ],
    },
  },
  'java-micro-bits-wide-arithmetic': {
    definition: {
      keyword: 'BIT FLAGS',
      examples: [
        'value & -value',
        'Integer.bitCount(value)',
        'answer ^= value',
        '(long) left + right',
      ],
    },
    anatomy: {
      title: 'Anatomy of the bit toolbox',
      lines: [
        { code: 'int value = 12;', note: 'binary 1100', tone: 'pink' },
        { code: 'int lowest = value & -value;', note: 'keeps just the low bit: 4', tone: 'blue' },
        { code: 'int ones = Integer.bitCount(value);', note: 'popcount: 2', tone: 'orange' },
        { code: 'long safeSum = (long) left + right;', note: 'widen BEFORE the +!', tone: 'green' },
        {
          code: 'for (int value : values) answer ^= value;',
          note: 'equal pairs cancel',
          tone: 'purple',
        },
      ],
      caption: 'Two mask reads, one deliberate widening, one XOR sweep — the whole toolbox.',
    },
    verbFlow: {
      title: 'XOR sweeps {4, 1, 4}',
      format: 'answer ^= value',
      verbs: [
        { verb: '^ 4', value: '0000 ^ 0100', render: '0100', tone: 'pink' },
        { verb: '^ 1', value: '0100 ^ 0001', render: '0101', tone: 'blue' },
        { verb: '^ 4', value: '0101 ^ 0100', render: '0001', tone: 'green' },
      ],
      output: '1',
      caption: 'The two 4s cancel bit-for-bit; only the unpaired 1 survives the sweep.',
    },
    comic: {
      title: 'The late cast',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'long sum = (long) left + right;',
          output: '4000000000',
          bubble: 'I cast to long — overflow cannot touch me!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'long sum = (long) (left + right);',
          output: '-294967296',
          bubble: 'The ints wrapped BEFORE my cast — I widened the wreckage!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'int value = 12; what does value & -value evaluate to?',
          choices: ['1', '2', '4', '12'],
          answerIndex: 2,
          explanation:
            "Two's-complement -12 flips every bit above the lowest 1, so 1100 & 0100 keeps only 4.",
        },
        {
          prompt: 'left and right are both 2_000_000_000 ints. Which line stores 4000000000?',
          choices: [
            'long sum = left + right;',
            'long sum = (long) left + right;',
            'long sum = (long) (left + right);',
            'long sum = (int) ((long) left + right);',
          ],
          answerIndex: 1,
          explanation:
            'Casting one operand makes the addition run in 64 bits; the others wrap in int math first.',
        },
        {
          prompt: 'In {7, 3, 7, 9, 3} one value appears once. What does XOR-ing everything return?',
          choices: ['9', '0', '29', '13'],
          answerIndex: 0,
          explanation: 'The 7s and 3s cancel to 0, and 0 ^ 9 = 9 — no counting structure needed.',
        },
      ],
    },
  },
  'java-micro-unicode-builders-parsing': {
    definition: {
      keyword: 'CODE UNITS',
      examples: [
        '"Java🙂".length()',
        'text.codePointCount(0, text.length())',
        'new StringBuilder().append("Java")',
        'Integer.parseInt("42")',
      ],
    },
    anatomy: {
      title: 'Anatomy of the text lab',
      lines: [
        { code: 'String text = "Java🙂";', note: '5 symbols on screen', tone: 'pink' },
        { code: 'int units = text.length();', note: 'UTF-16 units: 6!', tone: 'blue' },
        {
          code: 'int points = text.codePointCount(0, units);',
          note: 'real characters: 5',
          tone: 'orange',
        },
        {
          code: 'int[] codePoints = text.codePoints().toArray();',
          note: '[74, 97, 118, 97, 128578]',
          tone: 'green',
        },
        {
          code: 'builder.append("Java").append(\'-\').append(42);',
          note: 'one buffer, chained',
          tone: 'purple',
        },
        {
          code: 'int number = Integer.parseInt("42");',
          note: 'text → int, loud on junk',
          tone: 'pink',
        },
      ],
      caption: 'length() counts storage units; the code-point APIs count what the user sees.',
    },
    nestedCircles: {
      title: 'What lives inside "Java🙂"',
      outer: 'String "Java🙂" — 6 chars',
      chain: ['code point U+1F642 🙂', 'two surrogate char units'],
      aside: 'J, a, v, a: one unit each',
      caption: 'One emoji code point spans two UTF-16 units — indexes count units, not symbols.',
    },
    verbFlow: {
      title: 'StringBuilder assembles Java-42',
      format: 'builder.append(…).append(…).append(…)',
      verbs: [
        { verb: 'append', value: '"Java" (String)', render: 'Java', tone: 'pink' },
        { verb: 'append', value: "'-' (char)", render: 'Java-', tone: 'blue' },
        { verb: 'append', value: '42 (int)', render: 'Java-42', tone: 'green' },
      ],
      output: 'Java-42',
      caption: 'Each append mutates the same buffer and returns it — no throwaway Strings.',
    },
    comic: {
      title: 'The emoji chop',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'text.substring(0, 4)',
          output: 'Java',
          bubble: 'substring slices characters, obviously. What could go wrong?',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'text.substring(0, 5)',
          output: 'Java?',
          bubble: 'Index 5 landed INSIDE the emoji — I orphaned half a surrogate pair!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does "Java🙂".length() return?',
          choices: ['4', '5', '6', '7'],
          answerIndex: 2,
          explanation:
            'The emoji is a supplementary code point stored as two UTF-16 units, so 4 + 2 = 6.',
        },
        {
          prompt: 'Which call walks every full character of "Java🙂" without splitting the emoji?',
          choices: [
            'for (char c : text.toCharArray())',
            'text.codePoints()',
            'text.split("")',
            'text.charAt(i) inside a length() loop',
          ],
          answerIndex: 1,
          explanation:
            'codePoints() yields 74, 97, 118, 97, 128578 — the surrogate pair arrives as one value.',
        },
        {
          prompt: 'Building a long result with result += piece in a loop is slow. Why?',
          choices: [
            '+= reparses the format string each time',
            'The JVM disables caching inside loops',
            'Each piece is boxed into an Integer',
            'Strings are immutable, so every += copies the whole result so far',
          ],
          answerIndex: 3,
          explanation:
            'Concatenation builds a fresh String each pass; StringBuilder grows one buffer instead.',
        },
      ],
    },
  },
  'java-micro-io-exceptions-tests': {
    definition: {
      keyword: 'INPUT & FAILURE',
      examples: [
        'scanner.nextInt()',
        'try (Scanner scanner = new Scanner(input))',
        'throw new IllegalArgumentException(msg)',
        'new AssertionError("expected 7")',
      ],
    },
    anatomy: {
      title: 'Anatomy of a self-checking program',
      lines: [
        {
          code: 'try (Scanner scanner = new Scanner("3 4")) {',
          note: 'closes itself at }',
          tone: 'pink',
        },
        {
          code: '  sum = scanner.nextInt() + scanner.nextInt();',
          note: 'reads "3" then "4"',
          tone: 'blue',
        },
        { code: '}' },
        { code: 'if (right == 0) throw new', note: 'reject before dividing', tone: 'orange' },
        { code: '  IllegalArgumentException("division by zero");' },
        {
          code: 'catch (IllegalArgumentException error) {',
          note: 'expected failure, caught',
          tone: 'green',
        },
        { code: '  caught = true;' },
        {
          code: 'if (expectEquals(7, sum)) passed++;',
          note: 'examples become checks!',
          tone: 'purple',
        },
      ],
      caption: 'Valid values return, invalid paths throw, and tiny checks prove both on every run.',
    },
    verbFlow: {
      title: 'The lab verifies itself',
      format: 'parse → assert → provoke a failure',
      verbs: [
        { verb: 'parse', value: 'new Scanner("3 4")', render: 'sum = 7', tone: 'pink' },
        { verb: 'assert', value: 'expectEquals(…) × 2', render: 'passed = 2', tone: 'blue' },
        { verb: 'provoke', value: 'divide(1, 0)', render: 'caught = true', tone: 'green' },
      ],
      output: 'tests=2 caught=true',
      caption: 'The program asserts its answers and its failures — both are part of the output.',
    },
    comic: {
      title: 'The overzealous janitor',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'try (Scanner in = new Scanner(System.in))',
          output: '7',
          bubble: 'Try-with-resources tidies up everything I open. Spotless!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'new Scanner(System.in).nextInt()',
          output: 'NoSuchElementException',
          bubble: 'I closed System.in itself — stdin is gone for the whole program!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'When is the Scanner in try (Scanner s = new Scanner("3 4")) { … } closed?',
          choices: [
            'When the garbage collector finalizes it',
            'When the block exits — normally or by exception',
            'Only if close() runs in a finally block',
            'When main returns',
          ],
          answerIndex: 1,
          explanation:
            'Try-with-resources guarantees close() on every exit path, including thrown exceptions.',
        },
        {
          prompt: 'Why does divide throw IllegalArgumentException instead of returning -1?',
          choices: [
            '-1 is a valid quotient — failure must be distinct from every real answer',
            'Exceptions are faster than return values',
            'int methods cannot return negative values',
            'The compiler requires a throw in every static method',
          ],
          answerIndex: 0,
          explanation:
            'divide(-8, 8) legitimately returns -1, so a sentinel would be indistinguishable.',
        },
        {
          prompt:
            'A Scanner wrapping System.in is closed by try-with-resources. Later stdin reads…',
          choices: [
            'work — each Scanner owns a private stream',
            'block until new input arrives',
            'fail — closing the Scanner closed System.in for the whole program',
            'return 0 as a safe default',
          ],
          answerIndex: 2,
          explanation:
            'Scanner.close() closes its source; a shared system stream stays closed for everyone.',
        },
      ],
    },
  },
  'java-micro-bitset-compact-state': {
    definition: {
      keyword: 'WORD-PACKED BITS',
      examples: [
        'bits.set(index)',
        'overlap.and(other)',
        'overlap.cardinality()',
        'overlap.nextSetBit(0)',
      ],
    },
    anatomy: {
      title: 'Anatomy of word-level BitSet intersection',
      lines: [
        { code: 'BitSet morning = new BitSet();', note: 'growable long[] words', tone: 'pink' },
        { code: 'morning.set(1); morning.set(4);', note: '1 bit per index', tone: 'blue' },
        {
          code: 'BitSet overlap = (BitSet) morning.clone();',
          note: 'copy before mutating!',
          tone: 'orange',
        },
        { code: 'overlap.and(evening);', note: '64-bit word AND in place', tone: 'green' },
        {
          code: 'for (int bit = overlap.nextSetBit(0); bit >= 0; bit = overlap.nextSetBit(bit + 1))',
          note: 'skips zero words fast',
          tone: 'purple',
        },
      ],
      caption:
        'BitSet processes 64 flags per long instruction — clone first when the input set is reused.',
    },
    verbFlow: {
      title: 'Intersecting {1, 4, 9} with {4, 7, 9}',
      format: 'clone → and → cardinality → nextSetBit',
      verbs: [
        { verb: 'clone()', value: 'preserve morning {1, 4, 9}', render: 'overlap = {1, 4, 9}', tone: 'orange' },
        { verb: 'and()', value: '{1, 4, 9} & {4, 7, 9}', render: 'overlap = {4, 9}', tone: 'green' },
        { verb: 'scan', value: 'cardinality() + nextSetBit', render: '2 → [4, 9]', tone: 'purple' },
      ],
      output: '2 · [4, 9]',
      caption: 'Word-level AND intersects whole 64-flag blocks in one bitwise operation.',
    },
    comic: {
      title: 'Three ways to ask "how big?"',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'BitSet b = new BitSet(); b.set(9); b.length()',
          output: '10',
          bubble: 'Set one bit at index 9 and asked for length() — wait, TEN flags?!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'b.cardinality() // 1 (size=64, length=10)',
          output: '1',
          bubble: 'length() is highestBit + 1 and size() is allocated bits — cardinality() counts ones!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'A BitSet has only bit 9 set. What do cardinality() and length() return?',
          choices: [
            '1 and 10',
            '10 and 1',
            '1 and 64',
            '9 and 10',
          ],
          answerIndex: 0,
          explanation:
            'cardinality() counts set bits (1), while logical length() is the index of the highest set bit plus one (9 + 1 = 10).',
        },
        {
          prompt: 'Why did the lab write BitSet overlap = (BitSet) morning.clone() before overlap.and(evening)?',
          choices: [
            'BitSet.and throws if called on a non-cloned instance',
            'and() mutates its receiver in place, which would overwrite morning',
            'clone() sorts the set bits before intersecting',
            'evening is cleared by and()',
          ],
          answerIndex: 1,
          explanation:
            'All bulk BitSet operations (and, or, xor, andNot) modify the target BitSet directly.',
        },
        {
          prompt: 'What does overlap.nextSetBit(fromIndex) return when no set bit exists at or after fromIndex?',
          choices: [
            'overlap.length()',
            'Integer.MAX_VALUE',
            '0',
            '-1',
          ],
          answerIndex: 3,
          explanation:
            'nextSetBit returns -1 once the scan passes the last true bit, terminating the bit >= 0 loop.',
        },
      ],
    },
  },
};
