import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';
import { javaProgram } from './javaProgram.js';

export const bitsMathStringsTopic: MicroCodingTopicSpec = {
    id: 'java-bits-math-strings',
    title: 'Bits, Math & Strings',
    summary: 'Bit operations, wide arithmetic, Unicode-aware text, parsing, I/O, and exceptions.',
  };

export const bitsMathStringsLessons: MicroCodingLessonSpec[] = [
  {
    id: 'java-micro-bits-wide-arithmetic',
    topicId: 'java-bits-math-strings',
    title: 'Bits and wide arithmetic expose compact numeric state',
    summary: 'Isolate a low bit, count set bits, cancel pairs with XOR, and widen before addition.',
    estimatedMinutes: 8,
    tags: ['bits', 'long', 'xor', 'overflow'],
    intro:
      'Bit operations treat an integer as a compact set of flags. Pair them with `long` arithmetic when totals exceed int, widening operands before the operation rather than after an overflow.',
    syntax: [
      ['`value & -value`', 'Isolate the lowest set bit.'],
      ['`Integer.bitCount(value)`', 'Count set bits.'],
      ['`answer ^= value`', 'Toggle matching bit patterns.'],
      ['`(long) left + right`', 'Widen before addition.'],
    ],
    code: javaProgram(
      `
    static int singleValue(int[] values) {
        int answer = 0;
        for (int value : values) answer ^= value;
        return answer;
    }

    public static void main(String[] args) {
        int value = 12;
        int lowest = value & -value;
        int ones = Integer.bitCount(value);

        int left = 2_000_000_000;
        int right = 2_000_000_000;
        long safeSum = (long) left + right;

        System.out.println(lowest + " " + ones);
        System.out.println(safeSum);
        System.out.println(singleValue(new int[]{4, 1, 4}));
    }
`,
    ),
    expectedStdout: '4 2\n4000000000\n1\n',
    challenge: 'Use a bit mask to set, test, clear, and toggle the flag at index three.',
    seenIn:
      'subset masks, single-number XOR, Fenwick trees, permissions, carry logic, and overflow-safe totals',
    variations: [
      'Use long masks when more than 32 flag positions are required.',
      'Use unsigned right shift `>>>` when the sign bit must shift in zeros.',
      'Use `Math.addExact` when overflow should throw instead of wrap.',
    ],
    warning:
      '`(long) (left + right)` widens only after int addition; cast an operand before adding.',
    keyPoints: [
      'Bit masks store many boolean states in one integer.',
      'XOR cancels equal pairs.',
      'Numeric width must be correct before the arithmetic executes.',
    ],
  },
  {
    id: 'java-micro-unicode-builders-parsing',
    topicId: 'java-bits-math-strings',
    title: 'Code points, builders, and parsing clarify text work',
    summary:
      'Distinguish UTF-16 units from Unicode code points, build output incrementally, and parse explicit numbers.',
    estimatedMinutes: 8,
    tags: ['string', 'unicode', 'stringbuilder', 'parsing'],
    intro:
      'Java string indexes address UTF-16 code units, so one Unicode code point may occupy two char positions. Use the code-point APIs for character semantics, `StringBuilder` for incremental output, and parsing methods for text-to-number conversion.',
    syntax: [
      ['`text.length()`', 'Count UTF-16 code units.'],
      ['`text.codePointCount(0, text.length())`', 'Count Unicode code points.'],
      ['`text.codePoints().toArray()`', 'Iterate full code-point values.'],
      ['`Integer.parseInt(text)`', 'Parse a base-10 int.'],
      ['`new StringBuilder().append(...)`', 'Build output without repeated concatenation.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        String text = "Java🙂";
        int units = text.length();
        int points = text.codePointCount(0, text.length());
        int[] codePoints = text.codePoints().toArray();

        int number = Integer.parseInt("42");
        StringBuilder builder = new StringBuilder();
        builder.append("Java").append('-').append(number);

        System.out.println(units + " " + points);
        System.out.println(Arrays.toString(codePoints));
        System.out.println(builder);
    }
`,
      ['java.util.Arrays'],
    ),
    expectedStdout: '6 5\n[74, 97, 118, 97, 128578]\nJava-42\n',
    challenge: 'Reverse the text by code point without splitting the emoji surrogate pair.',
    seenIn:
      'palindromes, token parsing, Unicode validation, serialization, frequency counting, and output construction',
    variations: [
      'Use `charAt` for problems explicitly defined over UTF-16 code units.',
      'Use UTF-8 bytes when the external format is byte-oriented.',
      'Use `Long.parseLong` or radix overloads for wider or non-decimal input.',
    ],
    warning:
      'Slicing between the two char units of a supplementary code point creates malformed text.',
    keyPoints: [
      'String length counts UTF-16 units, not always user-visible characters.',
      'Code-point APIs preserve supplementary Unicode values.',
      'StringBuilder and parse methods make representation changes explicit.',
    ],
  },
  {
    id: 'java-micro-io-exceptions-tests',
    topicId: 'java-bits-math-strings',
    title: 'Input, exceptions, cleanup, and tiny checks',
    summary:
      'Read tokens in a scoped resource, reject invalid arithmetic, and verify outputs with a minimal assertion helper.',
    estimatedMinutes: 9,
    tags: ['io', 'exceptions', 'testing', 'cleanup'],
    intro:
      'Complete programs must parse input and make failure behavior visible. Try-with-resources closes owned resources, exceptions separate invalid paths, and a tiny assertion helper turns examples into executable checks.',
    syntax: [
      ['`try (Scanner scanner = new Scanner(input))`', 'Close an owned resource automatically.'],
      ['`scanner.nextInt()`', 'Read a whitespace-delimited integer.'],
      ['`throw new IllegalArgumentException(...)`', 'Reject invalid input explicitly.'],
      ['`if (expected != actual) throw new AssertionError(...)`', 'Fail a tiny executable check.'],
    ],
    code: javaProgram(
      `
    static int divide(int left, int right) {
        if (right == 0) throw new IllegalArgumentException("division by zero");
        return left / right;
    }

    static boolean expectEquals(int expected, int actual) {
        if (expected != actual) {
            throw new AssertionError("expected " + expected + " but received " + actual);
        }
        return true;
    }

    public static void main(String[] args) {
        int sum;
        try (Scanner scanner = new Scanner("3 4")) {
            sum = scanner.nextInt() + scanner.nextInt();
        }

        int passed = 0;
        if (expectEquals(7, sum)) passed++;
        int quotient = divide(8, 2);
        if (expectEquals(4, quotient)) passed++;

        boolean caught = false;
        try {
            divide(1, 0);
        } catch (IllegalArgumentException error) {
            caught = true;
        }

        System.out.println(sum);
        System.out.println(quotient);
        System.out.println("tests=" + passed + " caught=" + caught);
    }
`,
      ['java.util.Scanner'],
    ),
    expectedStdout: '7\n4\ntests=2 caught=true\n',
    challenge:
      'Parse a missing token, catch the scanner exception, and return a clear fallback result.',
    seenIn:
      'contest input, parsers, file and stream exercises, validation boundaries, cleanup, and solution tests',
    variations: [
      'Use BufferedReader and StringTokenizer for high-volume token input.',
      'Declare a checked exception when callers can meaningfully recover.',
      'Move assertions into JUnit when the code belongs to a project test suite.',
    ],
    warning:
      'Close resources you own, but do not close a shared system stream when later code still needs it.',
    keyPoints: [
      'Parsing converts external text into typed state.',
      'Exceptions make invalid paths distinct from valid return values.',
      'Executable checks verify both expected values and failure behavior.',
    ],
  },
  {
    id: 'java-micro-bitset-compact-state',
    topicId: 'java-bits-math-strings',
    title: 'BitSet packs dense boolean flags into word-level operations',
    summary:
      'Set, intersect, count, and scan hundreds of boolean flags in 64-bit chunks with BitSet.',
    estimatedMinutes: 8,
    tags: ['bitset', 'bits', 'sets', 'memory'],
    intro:
      'When a universe exceeds 64 indices, a single `long` mask runs out of bits and `HashSet<Integer>` wastes heap headers per element. `BitSet` packs flags into an internal `long[]` so `and`, `or`, `xor`, `cardinality`, and `nextSetBit` process 64 positions per CPU instruction.',
    syntax: [
      ['`bits.set(index)`', 'Mark a non-negative bit index true.'],
      ['`BitSet copy = (BitSet) bits.clone();`', 'Clone before an in-place word operation.'],
      ['`copy.and(other)`', 'Intersect two bit sets in place across 64-bit words.'],
      ['`copy.cardinality()`', 'Count set bits across all words.'],
      ['`copy.nextSetBit(from)`', 'Find the next set index >= from, or -1.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        BitSet morning = new BitSet();
        morning.set(1);
        morning.set(4);
        morning.set(9);

        BitSet evening = new BitSet();
        evening.set(4);
        evening.set(7);
        evening.set(9);

        BitSet overlap = (BitSet) morning.clone();
        overlap.and(evening);

        List<Integer> shared = new ArrayList<>();
        for (int bit = overlap.nextSetBit(0); bit >= 0; bit = overlap.nextSetBit(bit + 1)) {
            shared.add(bit);
        }

        System.out.println(overlap.cardinality());
        System.out.println(shared);
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '2\n[4, 9]\n',
    challenge:
      'Compute the symmetric difference with `xor` and print every channel active in exactly one shift.',
    seenIn:
      'sieve primes, reachable-set DP, common-neighbor counting, subset-sum reachability, and compact bloom state',
    variations: [
      'Use `flip(fromIndex, toIndex)` to invert a half-open span of flags at once.',
      'Use `intersects(other)` when you only need a boolean overlap test without mutating either set.',
      'Check `bit == Integer.MAX_VALUE` if index `Integer.MAX_VALUE` can be set during a `nextSetBit(bit + 1)` loop.',
    ],
    warning:
      '`BitSet.and`, `or`, and `xor` mutate the receiver in place, and `length()` returns highestSetBit + 1 rather than the population count (`cardinality()`).',
    keyPoints: [
      'BitSet stores one bit per index inside dense 64-bit long words.',
      'Clone first whenever the original BitSet must survive an and/or/xor call.',
      'Use cardinality() for population count and nextSetBit() to skip empty 64-bit words.',
    ],
  },
];
