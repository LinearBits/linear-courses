import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';
import { javaProgram } from './javaProgram.js';

export const methodsRecursionTopic: MicroCodingTopicSpec = {
    id: 'java-methods-recursion',
    title: 'Methods & Recursion',
    summary: 'Signatures, arrays and lists at boundaries, lambdas, base cases, and memoization.',
  };

export const methodsRecursionLessons: MicroCodingLessonSpec[] = [
  {
    id: 'java-micro-method-signatures-returns',
    topicId: 'java-methods-recursion',
    title: 'Method signatures make data boundaries explicit',
    summary:
      'Pass arrays, lists, and varargs deliberately, then return a small result object or array.',
    estimatedMinutes: 7,
    tags: ['methods', 'signatures', 'varargs'],
    intro:
      'A method signature fixes the accepted types and returned shape. Arrays and mutable lists are passed as references, while varargs arrive as an array and make a small repeated-argument API convenient.',
    syntax: [
      ['`static int[] minMax(int... values)`', 'Accept zero or more ints as an array.'],
      ['`static List<Integer> doubled(List<Integer> values)`', 'Accept and return generic lists.'],
      ['`return new int[]{minimum, maximum};`', 'Return two fixed values in one array.'],
      ['`void method(...)`', 'Declare that no value is returned.'],
    ],
    code: javaProgram(
      `
    static int[] minMax(int... values) {
        int minimum = values[0];
        int maximum = values[0];
        for (int value : values) {
            minimum = Math.min(minimum, value);
            maximum = Math.max(maximum, value);
        }
        return new int[]{minimum, maximum};
    }

    static List<Integer> doubled(List<Integer> values) {
        List<Integer> result = new ArrayList<>();
        for (int value : values) result.add(value * 2);
        return result;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(minMax(9, 1, 5)));
        System.out.println(doubled(Arrays.asList(2, 3)));
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '[1, 9]\n[4, 6]\n',
    challenge: 'Replace the two-element return array with a named immutable result class.',
    seenIn:
      'helper extraction, recursive contracts, comparator callbacks, multi-value results, and reusable solution APIs',
    variations: [
      'Overload a method when distinct input shapes share one clear operation.',
      'Return an immutable collection when callers must not modify the result.',
      'Use a small class when result fields deserve names instead of positional indexes.',
    ],
    warning: 'Varargs may be empty; validate length before reading the first element.',
    keyPoints: [
      'The signature is the method contract visible to callers.',
      'Varargs are represented as an array inside the method.',
      'Name multi-field results when positional meaning would be easy to confuse.',
    ],
  },
  {
    id: 'java-micro-lambdas-captured-state',
    topicId: 'java-methods-recursion',
    title: 'Lambdas capture effectively-final names',
    summary:
      'Pass behavior as a functional interface and understand how captured references can still expose mutation.',
    estimatedMinutes: 8,
    tags: ['lambda', 'functional-interface', 'capture'],
    intro:
      'A lambda implements one functional-interface method. Captured local names must be final or effectively final, although a captured mutable object can still change its contents.',
    syntax: [
      ['`IntUnaryOperator scale = value -> value * factor;`', 'Create an int-to-int function.'],
      ['`operator.applyAsInt(value)`', 'Invoke the functional-interface method.'],
      ['`final int factor = 3;`', 'Expose a stable captured value.'],
      ['`int[] total = {0};`', 'Capture a mutable holder reference.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        final int factor = 3;
        int[] total = {0};
        IntUnaryOperator scale = value -> {
            int result = value * factor;
            total[0] += result;
            return result;
        };

        int[] output = new int[3];
        for (int index = 0; index < output.length; index++) {
            output[index] = scale.applyAsInt(index + 1);
        }

        System.out.println(Arrays.toString(output));
        System.out.println(total[0]);
    }
`,
      ['java.util.Arrays', 'java.util.function.IntUnaryOperator'],
    ),
    expectedStdout: '[3, 6, 9]\n18\n',
    challenge:
      'Replace the mutable total holder with an explicit loop accumulator outside the lambda.',
    seenIn:
      'custom sorting, stream transforms, callbacks, memo helpers, and compact local behavior',
    variations: [
      'Use method references when an existing method already matches the interface.',
      'Define a small named helper when the lambda needs several branches.',
      'Prefer primitive functional interfaces to avoid boxing in numeric hot paths.',
    ],
    warning:
      'Mutating captured containers is legal but can hide state changes; keep ownership obvious.',
    keyPoints: [
      'A lambda is an implementation of one functional-interface method.',
      'A captured local can never be reassigned, before or after the lambda.',
      'Captured object contents can mutate even when the reference stays final.',
    ],
  },
  {
    id: 'java-micro-recursion-memo-base-cases',
    topicId: 'java-methods-recursion',
    title: 'Recursion needs a base case and reusable state',
    summary:
      'Stop at the smallest inputs and memoize completed subproblems before repeated branches expand.',
    estimatedMinutes: 8,
    tags: ['recursion', 'memoization'],
    intro:
      'A recursive method must resolve a base case without another call. Memoization stores a completed answer by state so later branches return immediately instead of rebuilding the same subtree.',
    syntax: [
      ['`if (n <= 1) return n;`', 'Terminate at a directly-known input.'],
      ['`Integer cached = memo.get(n);`', 'Look for a completed subproblem.'],
      ['`memo.put(n, answer);`', 'Store before returning.'],
      ['`solve(smallerState)`', 'Recurse toward the base case.'],
    ],
    code: javaProgram(
      `
    static long fibonacci(int n, Map<Integer, Long> memo) {
        if (n <= 1) return n;
        Long cached = memo.get(n);
        if (cached != null) return cached;
        long answer = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);
        memo.put(n, answer);
        return answer;
    }

    public static void main(String[] args) {
        Map<Integer, Long> memo = new HashMap<>();
        System.out.println(fibonacci(8, memo));
        System.out.println(memo.size());
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '21\n7\n',
    challenge: 'Rewrite Fibonacci bottom-up with two variables and compare the stored-state count.',
    seenIn: 'tree traversal, divide-and-conquer, dynamic programming, parsing, and backtracking',
    variations: [
      'Use an array memo when states are dense non-negative integers.',
      'Use a packed long or a value object as the key for multiple state dimensions.',
      'Switch to iteration when recursion depth can exceed the call stack.',
    ],
    warning:
      'Memoize only answers that depend entirely on the key; hidden mutable context makes cached results invalid.',
    keyPoints: [
      'Every recursive path must move toward a terminating base case.',
      'A memo hit replaces an entire repeated subtree with one lookup.',
      'The memo key must capture all state that influences the answer.',
    ],
  },
];
