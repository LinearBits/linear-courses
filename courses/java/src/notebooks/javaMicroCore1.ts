import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for javaMicroCoding lessons 1-5 (Java Micro core). */
export const JAVA_MICRO_CORE_1: Record<string, NotebookLessonContent> = {
  'java-micro-program-shape-output': {
    definition: {
      keyword: 'PROGRAM SHELL',
      examples: [
        'import java.util.*;',
        'public class Main { … }',
        'public static void main(String[] args)',
      ],
    },
    anatomy: {
      title: 'Anatomy of a Java program',
      lines: [
        { code: 'import java.util.*;', note: 'short names, runs nothing', tone: 'pink' },
        { code: 'public class Main {', note: 'must match Main.java!', tone: 'blue' },
        {
          code: '  public static void main(String[] args) {',
          note: 'the one entry point',
          tone: 'orange',
        },
        {
          code: '    System.out.println("Java (Micro)");',
          note: 'prints + newline free',
          tone: 'green',
        },
        {
          code: '    System.out.printf("%s lessons=%d ready=%b%n", language, lessons, ready);',
          note: '%n = portable newline!',
          tone: 'purple',
        },
        { code: '  }' },
        { code: '}' },
      ],
      caption:
        'Every runnable Java lab keeps this exact shell so the algorithm inside stays in focus.',
    },
    nestedCircles: {
      title: 'How a Java program fits together',
      outer: 'public class Main',
      chain: ['main(String[] args)', 'statements'],
      aside: 'imports up top',
      caption: 'Statements live in main(), which lives in class Main — imports sit above it all.',
    },
    verbFlow: {
      title: 'Format specifiers, one by one',
      format: '"%s lessons=%d ready=%b%n"',
      verbs: [
        { verb: '%s', value: 'String language = "Java"', render: 'Java', tone: 'pink' },
        { verb: '%d', value: 'int lessons = 1', render: '1', tone: 'blue' },
        { verb: '%b', value: 'boolean ready = true', render: 'true', tone: 'green' },
      ],
      output: 'Java lessons=1 ready=true',
      caption: 'Each specifier renders the next argument in order — %n ends the line portably.',
    },
    comic: {
      title: 'The filename police',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'public class Main { … }   // in Main.java',
          output: 'Java (Micro)',
          bubble: 'Main, Solution, Zebra — the class name is just decoration, right?',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'public class Zebra { … }  // in Main.java',
          output: 'error: class Zebra is public, should be declared in a file named Zebra.java',
          bubble: 'The compiler checks my FILENAME?! Fine — in these labs I stay Main forever.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Which line is the entry point where the JVM starts running the lab?',
          choices: [
            'import java.util.*;',
            'public class Main { }',
            'public static void main(String[] args)',
            'System.out.println(...)',
          ],
          answerIndex: 2,
          explanation:
            'Execution enters at main; imports and printing are optional. The labs use the classic static form, which every Java version runs.',
        },
        {
          prompt: 'What does import java.util.*; actually do when the program runs?',
          choices: [
            'Loads every util class into memory at startup',
            'Nothing — it only shortens type names at compile time',
            'Runs the static initializers of java.util',
            'Copies the library source into your file',
          ],
          answerIndex: 1,
          explanation: 'An import is pure naming convenience for the compiler; no code executes.',
        },
        {
          prompt: 'Main.java contains public class Zebra. What happens?',
          choices: [
            'Compile error — a public class must match its filename',
            'It runs fine; filenames are decoration',
            'A NoClassDefFoundError at runtime',
            'The compiler silently renames Zebra to Main',
          ],
          answerIndex: 0,
          explanation:
            'javac rejects a public class whose name differs from the file — the labs use Main on purpose.',
        },
      ],
    },
  },
  'java-micro-variable-shelf': {
    definition: {
      keyword: 'VARIABLE SHELF',
      examples: [
        'int count = 0;',
        'Map<Integer, Integer> counts = new HashMap<>();',
        'Deque<Integer> stack = new ArrayDeque<>();',
      ],
    },
    anatomy: {
      title: 'Anatomy of the variable shelf',
      lines: [
        { code: 'int count = 0;', note: 'counter, index, or answer', tone: 'pink' },
        {
          code: 'List<Integer> answer = new ArrayList<>();',
          note: 'growable result',
          tone: 'blue',
        },
        {
          code: 'Map<Integer, Integer> counts = new HashMap<>();',
          note: 'frequency table!',
          tone: 'orange',
        },
        { code: 'Set<Integer> seen = new HashSet<>();', note: 'membership set', tone: 'green' },
        {
          code: 'Deque<Integer> stack = new ArrayDeque<>();',
          note: 'one shape, stack or queue',
          tone: 'purple',
        },
        { code: '  …' },
        { code: 'TreeNode root = new TreeNode(2);', note: 'reference to a node', tone: 'pink' },
      ],
      caption:
        'Twenty-seven declarations, one shelf — the name gives the role, the type gives the storage.',
    },
    nestedCircles: {
      title: 'What an adjacency list contains',
      outer: 'List<List<Integer>> adjacency',
      chain: ['List<Integer> neighbors', 'Integer value'],
      aside: 'boxed — never bare int',
      caption:
        'Generic collections nest reference types all the way down; even the numbers ride in boxes.',
    },
    comic: {
      title: 'The boxing smuggler',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'answer.add(1);',
          output: '[1]',
          bubble: 'See? I added a plain int to a generic list — primitives fit fine!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'List<int> fast = new ArrayList<>();',
          output: 'error: unexpected type (required: reference, found: int)',
          bubble: 'List<int> is illegal?! Integer was smuggling my 1 through the door all along.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt:
            'You need dense counts for the 26 lowercase letters. Which shelf shape fits best?',
          choices: [
            'Map<Character, Integer> counts',
            'int[] frequency = new int[26]',
            'List<Integer> frequency',
            'Set<Character> seen',
          ],
          answerIndex: 1,
          explanation:
            'Dense fixed-size state belongs in a primitive array; maps shine when keys are sparse.',
        },
        {
          prompt:
            'Two Deque<Integer> variables are named stack and queue. What makes them behave differently?',
          choices: [
            'The generic type argument',
            'The Deque implementation chosen',
            'The compiler infers the role from the variable name',
            'The operations the algorithm calls — push/pop vs offer/poll',
          ],
          answerIndex: 3,
          explanation:
            'The type only provides storage; the invariant and its operations define the role.',
        },
        {
          prompt: 'Why does Map<int, Integer> counts fail to compile?',
          choices: [
            'Generic arguments must be reference types like Integer',
            'HashMap keys must be Strings',
            'int is reserved for arrays only',
            'Key and value types must be identical',
          ],
          answerIndex: 0,
          explanation:
            'Generics take reference types; primitives live in arrays or get boxed on the way in.',
        },
      ],
    },
  },
  'java-micro-primitives-references-wrappers': {
    definition: {
      keyword: 'COPY VS SHARE',
      examples: [
        'int copy = original;',
        'Integer boxed = original;',
        'List<Integer> alias = values;',
        'new ArrayList<>(values)',
      ],
    },
    anatomy: {
      title: 'Anatomy of copies and aliases',
      lines: [
        { code: 'int copied = original;', note: 'the 7 travels by value', tone: 'pink' },
        { code: 'Integer boxed = original;', note: 'autoboxed into an object', tone: 'blue' },
        { code: 'List<Integer> alias = values;', note: 'two names, one list!', tone: 'orange' },
        {
          code: 'List<Integer> separate = new ArrayList<>(values);',
          note: 'an actual second list',
          tone: 'green',
        },
        { code: 'alias.set(0, 9);', note: 'values sees this too', tone: 'purple' },
        { code: 'Integer missing = null;', note: 'wrappers can be null!', tone: 'pink' },
      ],
      caption:
        'Primitives travel by value; objects travel by reference until you build an explicit copy.',
    },
    verbFlow: {
      title: 'One write, three views',
      format: 'alias.set(0, 9);',
      verbs: [
        { verb: 'values', value: 'the original list', render: '[9, 2]', tone: 'pink' },
        { verb: 'alias', value: 'second name, same object', render: '[9, 2]', tone: 'blue' },
        { verb: 'separate', value: 'copied before the write', render: '[1, 2]', tone: 'green' },
      ],
      output: '[9, 2] [1, 2]',
      caption:
        'The write through alias moved both shared names — only the explicit copy stayed put.',
    },
    comic: {
      title: 'The empty box',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'int back = boxed;',
          output: '7',
          bubble: 'Boxing, unboxing — Integer and int swap seats for free!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'int crash = missing;',
          output: 'Exception in thread "main" java.lang.NullPointerException',
          bubble: 'Unboxing called intValue() on a box with NOTHING inside — null-check first!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt:
            'After List<Integer> alias = values; alias.set(0, 9); what does values.get(0) return?',
          choices: ['1', 'null', '9', 'It throws ConcurrentModificationException'],
          answerIndex: 2,
          explanation:
            'alias and values are two names for one object, so the write is visible through both.',
        },
        {
          prompt: 'Which line gives you a list you can mutate without touching values?',
          choices: [
            'List<Integer> copy = new ArrayList<>(values);',
            'List<Integer> copy = values;',
            'List<Integer> copy = (List<Integer>) values;',
            'None — lists always share storage',
          ],
          answerIndex: 0,
          explanation:
            'The copy constructor builds a separate collection; assignment and casts still share one object.',
        },
        {
          prompt: 'Integer missing = null; int x = missing; — what happens?',
          choices: [
            'x becomes 0',
            'Compile error: incompatible types',
            'x becomes -1',
            'NullPointerException when unboxing at runtime',
          ],
          answerIndex: 3,
          explanation:
            'It compiles fine — unboxing calls intValue() on null and throws at runtime.',
        },
      ],
    },
  },
  'java-micro-casts-constants-enums': {
    definition: {
      keyword: 'EXPLICIT INTENT',
      examples: [
        'long total = count;',
        'int whole = (int) ratio;',
        'static final long INF = 1L << 60;',
        'enum Direction { NORTH, EAST }',
      ],
    },
    anatomy: {
      title: 'Anatomy of casts, constants, and an enum',
      lines: [
        {
          code: 'static final long INFINITY = 1L << 60;',
          note: 'wide named sentinel',
          tone: 'pink',
        },
        { code: 'enum Direction { NORTH, EAST }', note: 'a closed state set', tone: 'blue' },
        { code: 'double ratio = 7.0 / 2.0;', note: 'real division: 3.5', tone: 'orange' },
        { code: 'int whole = (int) ratio;', note: 'deliberately drops the .5', tone: 'green' },
        { code: 'long widened = whole;', note: 'widening costs nothing', tone: 'purple' },
        { code: 'Direction direction = Direction.EAST;' },
      ],
      caption:
        'Java widens silently but makes every lossy narrowing visible at the line where it happens.',
    },
    verbFlow: {
      title: 'One value, three deliberate moves',
      format: 'double → (int) → long',
      verbs: [
        { verb: '7.0 / 2.0', value: 'double arithmetic', render: '3.5', tone: 'pink' },
        { verb: '(int) ratio', value: 'narrow, truncate toward zero', render: '3', tone: 'blue' },
        { verb: 'long widened', value: 'widen back, no cast needed', render: '3', tone: 'green' },
      ],
      output: '3 3 EAST',
      caption:
        'The fraction dies at the cast and never comes back — the enum just prints its name.',
    },
    comic: {
      title: 'The parenthesis wrap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'long ok = (long) max + 1;',
          output: '2147483648',
          bubble: 'max is Integer.MAX_VALUE and my little cast still saved the sum!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'long no = (long) (max + 1);',
          output: '-2147483648',
          bubble: 'The int wrapped BEFORE my cast even arrived — widen first, then add!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does (int) -3.9 evaluate to?',
          choices: ['-4', '-3', '4', 'A compile error'],
          answerIndex: 1,
          explanation:
            'A narrowing cast truncates toward zero — it drops the fraction, it does not floor.',
        },
        {
          prompt: 'a and b are ints near Integer.MAX_VALUE. Which sum is safe?',
          choices: [
            'long sum = a + b;',
            'long sum = (long) (a + b);',
            'long sum = (long) a + b;',
            'int sum = Math.abs(a + b);',
          ],
          answerIndex: 2,
          explanation:
            'Widen one operand first; the others add in int and wrap before any cast or store.',
        },
        {
          prompt:
            'A solver tracks heading as the ints 0..3. What does enum Direction actually add?',
          choices: [
            'A closed, named set the compiler can check',
            'Faster comparisons than int',
            'Automatic wraparound after the last value',
            'Smaller memory per value',
          ],
          answerIndex: 0,
          explanation:
            'An enum turns magic numbers into a typed domain — invalid states stop compiling.',
        },
      ],
    },
  },
  'java-micro-arrays-grids': {
    definition: {
      keyword: 'INDEXED STORAGE',
      examples: [
        'int[] values = {2, 4, 6};',
        'int[][] grid = new int[rows][columns];',
        'grid[row][col] = value;',
      ],
    },
    anatomy: {
      title: 'Anatomy of a grid',
      lines: [
        { code: 'int[] values = {2, 4, 6};', note: 'length locked at three', tone: 'pink' },
        {
          code: 'int[][] grid = {{1, 2, 3}, {4, 5, 6}};',
          note: 'array of row arrays',
          tone: 'blue',
        },
        { code: 'values[1] = grid[1][1] + 2;', note: 'row, then column: 5 + 2', tone: 'orange' },
        {
          code: 'System.out.println(Arrays.toString(values));',
          note: 'prints [2, 7, 6]',
          tone: 'green',
        },
        { code: 'grid.length + "x" + grid[0].length', note: 'rows x columns', tone: 'purple' },
      ],
      caption:
        'Fixed length, zero-based indexes, and a grid that is really rows of separate arrays.',
    },
    nestedCircles: {
      title: 'What a grid contains',
      outer: 'int[][] grid',
      chain: ['int[] row', 'int cell'],
      aside: '.length at each layer',
      caption:
        'A Java grid holds row references — ask each row for its own length; it may be jagged.',
    },
    verbFlow: {
      title: 'One cell write, step by step',
      format: 'values[1] = grid[1][1] + 2;',
      verbs: [
        { verb: 'grid[1]', value: 'second row reference', render: '{4, 5, 6}', tone: 'pink' },
        { verb: '[1]', value: 'middle cell of that row', render: '5', tone: 'blue' },
        { verb: '+ 2 → values[1]', value: 'write back at index 1', render: '7', tone: 'green' },
      ],
      output: '[2, 7, 6]',
      caption: 'Row first, then column, then a plain int — indexing peels one layer at a time.',
    },
    comic: {
      title: 'The phantom seat',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'System.out.println(values.length);',
          output: '3',
          bubble: 'Length 3! So my last element is values[3] — the math checks out.',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'values[3] = 8;',
          output: 'ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3',
          bubble: 'Index 3 out of bounds for length 3?! Zero-based — the last seat is length - 1.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'int[] values = {2, 4, 6}; which expression reads the LAST element?',
          choices: ['values[3]', 'values[length]', 'values[-1]', 'values[values.length - 1]'],
          answerIndex: 3,
          explanation:
            'Indexes run from 0 through length - 1; length itself is already out of bounds.',
        },
        {
          prompt: 'int[] alias = values; alias[0] = 99; What does values[0] hold now?',
          choices: [
            '99 — array assignment shares one object',
            '2 — arrays copy on assignment',
            '0 — alias reset the original',
            'Nothing; it throws ArrayStoreException',
          ],
          answerIndex: 0,
          explanation:
            'Assigning an array copies the reference, so every alias sees the same mutation.',
        },
        {
          prompt: 'A grid may be jagged. How do you loop over row r without falling off an edge?',
          choices: [
            'Use grid[0].length for every row',
            'Use grid[r].length for that specific row',
            'Use grid.length as the column count',
            'Catch the exception and continue',
          ],
          answerIndex: 1,
          explanation:
            'Each row is its own array with its own length — never assume rows match row zero.',
        },
      ],
    },
  },
};
