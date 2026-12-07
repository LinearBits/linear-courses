import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';
import { javaProgram } from './javaProgram.js';

export const valuesTypesTopic: MicroCodingTopicSpec = {
    id: 'java-values-types',
    title: 'Values & Types',
    summary: 'Program shape, a variable shelf, primitives, references, wrappers, and conversions.',
  };

export const valuesTypesLessons: MicroCodingLessonSpec[] = [
  {
    id: 'java-micro-program-shape-output',
    topicId: 'java-values-types',
    title: 'A runnable Java program has one clear entry point',
    summary:
      'Recognize imports, the public Main class, the static main method, and formatted output.',
    estimatedMinutes: 7,
    tags: ['program', 'main', 'output'],
    intro:
      'Every runnable lab uses the same shell: imports first, one public `Main` class, and a `public static void main(String[] args)` entry point. Keeping that shell predictable lets the small algorithm shape stay in focus.',
    syntax: [
      ['`import java.util.*;`', 'Make collection classes available by short name.'],
      ['`public class Main { ... }`', 'Match the source filename expected by the runner.'],
      ['`public static void main(String[] args)`', 'Declare the executable entry point.'],
      ['`System.out.printf(...)`', 'Print values with an explicit format.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        String language = "Java";
        int lessons = 1;
        boolean ready = true;

        System.out.println("Java (Micro)");
        System.out.printf("%s lessons=%d ready=%b%n", language, lessons, ready);
    }
`,
    ),
    expectedStdout: 'Java (Micro)\nJava lessons=1 ready=true\n',
    challenge:
      'Add one formatted line that prints a decimal score with one digit after the decimal point.',
    seenIn:
      'standalone runner programs, contest harnesses, examples with imports, and every executable Java lab',
    variations: [
      'Algorithm platforms often provide the caller, so submitted code may expose only a `Solution` class.',
      'Use one public top-level class and keep helper classes nested when a single source file must run.',
      'Use `println` for a complete line and `printf` when the output shape itself matters.',
    ],
    warning:
      'A public class name must match its source filename; these labs deliberately use `Main`.',
    keyPoints: [
      'A runnable Java source file needs a main method; these labs use the classic static form inside a class.',
      'Imports shorten standard-library type names but do not execute code.',
      'The Main shell stays fixed while the micro shape inside it changes.',
    ],
  },
  {
    id: 'java-micro-variable-shelf',
    topicId: 'java-values-types',
    title: 'The Java variable shelf',
    summary:
      'Scan one alphabetized shelf of the scalar, array, collection, and node shapes reused across solutions.',
    estimatedMinutes: 10,
    tags: ['variables', 'types', 'facets'],
    intro:
      'Large Java solutions repeatedly combine a small vocabulary of declarations. This alphabetized shelf gives each common shape a clear role name and a same-line comment so the right facet can be copied before any algorithm logic is added.',
    syntax: [
      ['`int count = 0;`', 'Primitive counter, index, length, or answer.'],
      ['`List<Integer> answer = new ArrayList<>();`', 'Growable ordered values.'],
      ['`Map<Integer, Integer> counts = new HashMap<>();`', 'Lookup or frequency table.'],
      ['`Deque<State> queue = new ArrayDeque<>();`', 'FIFO work frontier.'],
      [
        '`PriorityQueue<Integer> minHeap = new PriorityQueue<>();`',
        'Smallest-priority item first.',
      ],
    ],
    code: javaProgram(
      `
    static final class ListNode {
        int value;
        ListNode next;
        ListNode(int value) { this.value = value; }
    }

    static final class State {
        int node;
        int distance;
        State(int node, int distance) {
            this.node = node;
            this.distance = distance;
        }
    }

    static final class TreeNode {
        int value;
        TreeNode left;
        TreeNode right;
        TreeNode(int value) { this.value = value; }
    }

    public static void main(String[] args) {
        boolean active = false;                                       // boolean: visited, found, or valid flag
        List<List<Integer>> adjacency = new ArrayList<>();            // List<List<Integer>>: graph adjacency list
        List<Integer> answer = new ArrayList<>();                     // List<Integer>: growable result sequence
        int[] cell = {1, 2};                                          // int[]: row and column pair
        List<TreeNode> children = new ArrayList<>();                  // List<TreeNode>: node frontier or children
        int[][] coordinates = {{0, 0}, {1, 2}};                       // int[][]: list of grid positions
        int count = 0;                                                // int: counter, index, length, or answer
        Map<Integer, Integer> counts = new HashMap<>();               // Map<Integer,Integer>: frequency table
        int[][] directions = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};      // int[][]: four grid moves
        boolean[] flags = {false, true};                              // boolean[]: dense visited or state flags
        int[] frequency = new int[26];                                // int[]: lowercase-letter counts
        int[][] grid = {{1, 0}, {0, 1}};                              // int[][]: matrix or grid
        Map<String, List<String>> groups = new HashMap<>();           // Map<String,List<String>>: grouped values
        ListNode head = new ListNode(1);                              // ListNode: linked-list head
        Map<String, Integer> indexByWord = new HashMap<>();           // Map<String,Integer>: lookup table
        String label = "micro";                                       // String: text or map key
        char letter = 'J';                                            // char: UTF-16 code unit
        int mask = 1 << 3;                                            // int: bit mask
        Map<Long, Integer> memo = new HashMap<>();                    // Map<Long,Integer>: memoized packed state
        long minCost = 1L << 60;                                      // long: wide total or sentinel
        Deque<State> queue = new ArrayDeque<>();                      // Deque<State>: FIFO work queue
        double ratio = 0.5;                                           // double: average or ratio
        TreeNode root = new TreeNode(2);                              // TreeNode: binary-tree root
        Set<Integer> seen = new HashSet<>();                          // Set<Integer>: membership set
        Deque<Integer> stack = new ArrayDeque<>();                    // Deque<Integer>: LIFO work stack
        byte[] wordBytes = "java".getBytes(StandardCharsets.UTF_8);   // byte[]: encoded mutable bytes
        String[] words = {"java", "micro"};                           // String[]: ordered text values

        Object[] variables = {
            active, adjacency, answer, cell, children, coordinates, count, counts,
            directions, flags, frequency, grid, groups, head, indexByWord, label,
            letter, mask, memo, minCost, queue, ratio, root, seen, stack, wordBytes, words
        };
        System.out.println(variables.length + " micro variables");
    }
`,
      ['java.nio.charset.StandardCharsets', 'java.util.*'],
    ),
    expectedStdout: '27 micro variables\n',
    challenge:
      'Add alphabetized `maxHeap` and `minHeap` declarations, include both in `variables`, and update the predicted count.',
    seenIn:
      'array, string, map, graph, grid, linked-list, tree, heap, BFS, DFS, and dynamic-programming solutions',
    variations: [
      'Use primitive arrays for dense fixed-size state and collections when the size changes.',
      'Change generic arguments to match the domain, such as `Map<String, Integer>` or `Deque<TreeNode>`.',
      'Rename the same storage shape by role: a deque can be `stack`, `queue`, `frontier`, or `window`.',
    ],
    warning:
      'Generic collections require reference types such as `Integer`; primitives such as `int` belong in arrays or are boxed.',
    keyPoints: [
      'Java algorithms reuse a compact vocabulary of primitives, arrays, collections, and references.',
      'The type describes storage while the variable name describes the algorithm role.',
      'Choose one declaration facet first, then add only the operations required by its invariant.',
    ],
  },
  {
    id: 'java-micro-primitives-references-wrappers',
    topicId: 'java-values-types',
    title: 'Primitives copy values; references share objects',
    summary:
      'Contrast primitive assignment, wrapper boxing, shared collection references, defensive copies, and null.',
    estimatedMinutes: 8,
    tags: ['primitives', 'references', 'wrappers', 'null'],
    intro:
      'Assigning a primitive copies its value. Assigning a list copies only the reference, so both names reach the same mutable object; an explicit constructor creates a separate collection. Wrapper types let primitive-like values enter generic collections and can also be null.',
    syntax: [
      ['`int copy = original;`', 'Copy a primitive value.'],
      ['`Integer boxed = primitive;`', 'Box an int as a reference value.'],
      ['`List<Integer> alias = values;`', 'Share one mutable list through another name.'],
      ['`new ArrayList<>(values)`', 'Make a shallow collection copy.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        int original = 7;
        int copied = original;
        Integer boxed = original;

        List<Integer> values = new ArrayList<>(Arrays.asList(1, 2));
        List<Integer> alias = values;
        List<Integer> separate = new ArrayList<>(values);
        alias.set(0, 9);

        Integer missing = null;
        System.out.println(copied + " " + boxed);
        System.out.println(values + " " + separate);
        System.out.println(missing == null);
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '7 7\n[9, 2] [1, 2]\ntrue\n',
    challenge:
      'Change the list elements to mutable nodes and identify which nested objects a shallow copy would still share.',
    seenIn:
      'method arguments, copied answers, aliasing bugs, generic collections, nullable lookups, and node graphs',
    variations: [
      'Use `Arrays.copyOf` to copy an array and a copy constructor to copy a collection.',
      'Use `OptionalInt` only when an API benefits from an explicit possibly-missing primitive result.',
      'Create deep copies when contained mutable objects must also become independent.',
    ],
    warning:
      'Unboxing a null wrapper throws `NullPointerException`; check nullable values before using them as primitives.',
    keyPoints: [
      'Primitive assignment copies the value.',
      'Reference assignment shares the same object until an explicit copy is created.',
      'Wrappers bridge primitives into generic APIs but introduce nullable reference semantics.',
    ],
  },
  {
    id: 'java-micro-casts-constants-enums',
    topicId: 'java-values-types',
    title: 'Casts, wide constants, and enums make intent explicit',
    summary:
      'Widen safely, narrow deliberately, name sentinels, and replace magic state numbers with an enum.',
    estimatedMinutes: 7,
    tags: ['casting', 'constants', 'enum', 'overflow'],
    intro:
      'Java widens many numeric values automatically but requires an explicit cast when information could be lost. Named constants make bounds visible, and enums give a small state set a type instead of scattering magic integers.',
    syntax: [
      ['`long total = count;`', 'Widen an int without losing information.'],
      ['`int whole = (int) ratio;`', 'Narrow explicitly and discard the fraction.'],
      ['`static final long INF = 1L << 60;`', 'Name a wide algorithm sentinel.'],
      ['`enum Direction { NORTH, EAST }`', 'Define a closed state set.'],
    ],
    code: javaProgram(
      `
    static final long INFINITY = 1L << 60;

    enum Direction {
        NORTH, EAST
    }

    public static void main(String[] args) {
        double ratio = 7.0 / 2.0;
        int whole = (int) ratio;
        long widened = whole;
        Direction direction = Direction.EAST;

        System.out.println(whole + " " + widened + " " + direction);
        System.out.println(INFINITY > Integer.MAX_VALUE);
    }
`,
    ),
    expectedStdout: '3 3 EAST\ntrue\n',
    challenge:
      'Add a `long` value just above `Integer.MAX_VALUE`, cast it to int, and explain the resulting wraparound.',
    seenIn:
      'distance sentinels, accumulated costs, averages, bit masks, parser state, and direction models',
    variations: [
      'Use `Math.toIntExact` when narrowing should fail instead of silently truncating.',
      'Use a `double` operand before division when a fractional result is required.',
      'Give enums fields or methods when each state carries stable behavior or metadata.',
    ],
    warning:
      'Casting after overflowing an int does not repair the value; widen before the arithmetic begins.',
    keyPoints: [
      'Widen before arithmetic that can exceed the smaller type.',
      'A narrowing cast is an explicit acceptance of possible information loss.',
      'Constants and enums replace unexplained literals with named domain meaning.',
    ],
  },
];
