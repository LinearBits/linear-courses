import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';

export const bitsMathStringsTopic: MicroCodingTopicSpec = {
    id: 'python-bits-math-strings',
    title: 'Bits, Math & Strings',
    summary: 'Masks, XOR, digit carry, Unicode, byte data, parsing, exceptions, and assertions.',
  };

export const bitsMathStringsLessons: MicroCodingLessonSpec[] = [
  {
    id: 'python-micro-bits-xor-carry',
    topicId: 'python-bits-math-strings',
    title: 'Bit masks, XOR folds, and digit carry',
    summary: 'Test bits, cancel pairs with XOR, and split a carried sum into digit and quotient.',
    estimatedMinutes: 8,
    tags: ['bits', 'xor', 'carry', 'math'],
    facet: 'bits',
    intro:
      'Python integers support shifts and bitwise operators without a fixed machine width. XOR cancels equal pairs, and divmod cleanly separates one output digit from its carry.',
    syntax: [
      ['`mask & (1 << bit)`', 'Test one bit.'],
      ['`mask | (1 << bit)`', 'Set one bit.'],
      ['`answer ^= value`', 'Fold pairs with XOR.'],
      ['`carry, digit = divmod(total, base)`', 'Split a sum into quotient and remainder.'],
    ],
    code: `def xor_single(values: list[int]) -> int:
    answer = 0
    for value in values:
        answer ^= value
    return answer


def add_reversed_digits(left: list[int], right: list[int]) -> list[int]:
    result = []
    carry = 0
    for index in range(max(len(left), len(right))):
        total = carry
        if index < len(left):
            total += left[index]
        if index < len(right):
            total += right[index]
        carry, digit = divmod(total, 10)
        result.append(digit)
    if carry:
        result.append(carry)
    return result


value = 12
print(value & -value, value.bit_count(), xor_single([4, 1, 4]), add_reversed_digits([9, 9], [5]))
`,
    expectedStdout: '4 2 1 [4, 0, 1]\n',
    challenge: 'Change the digit base to two and add reversed binary 111 plus binary 1.',
    seenIn:
      'subset masks, Fenwick trees, single-number XOR, binary addition, and linked-list digit arithmetic',
    variations: [
      'Use `mask & ~(1 << bit)` to clear a bit.',
      'Mask with `(1 << width) - 1` when a fixed unsigned width matters.',
      'Use modulo after each transition in large counting problems.',
    ],
    warning:
      'Python negative integers use conceptually unbounded two\'s-complement behavior, so fixed-width bit tasks need an explicit mask.',
    keyPoints: [
      'Shifts position one-bit masks.',
      'XOR cancels values that occur in equal pairs.',
      'Divmod returns carry and digit in one operation.',
    ],
  },
  {
    id: 'python-micro-strings-bytes-parsing',
    topicId: 'python-bits-math-strings',
    title: 'Strings, bytes, Unicode, and parsing are distinct',
    summary: 'Compare character and byte lengths, split text, parse an integer, and build output.',
    estimatedMinutes: 7,
    tags: ['strings', 'bytes', 'unicode', 'parsing'],
    facet: 'bits',
    intro:
      'A Python string indexes Unicode code points, while UTF-8 encoding produces bytes. Choose the representation the problem contract names before counting or slicing.',
    syntax: [
      ['`text[index]`', 'Read one Unicode character.'],
      ['`text.encode("utf-8")`', 'Produce encoded bytes.'],
      ['`int(token)`', 'Parse a base-10 integer.'],
      ['`separator.join(parts)`', 'Build one string from pieces.'],
    ],
    code: `text = "Py🙂"
encoded = text.encode("utf-8")
number = int("42")
words = "micro   coding".split()
label = "-".join(["py", str(number)])

print(len(text), len(encoded))
print(number, words, label)
`,
    expectedStdout: "3 6\n42 ['micro', 'coding'] py-42\n",
    challenge: 'Slice the first two characters before and after encoding and compare the results.',
    seenIn:
      'palindromes, anagrams, token parsing, serialization, frequency tables, and string dynamic programming',
    variations: [
      'Use bytearray for mutable byte-oriented algorithms.',
      'Use `ord` and `chr` when converting a one-character string to or from a code point.',
      'Pass a base to int when parsing binary, hexadecimal, or another numeral system.',
    ],
    warning:
      'A byte offset is not a Unicode-character offset when encoded characters use different byte lengths.',
    keyPoints: [
      'Strings and bytes represent different layers of text.',
      'Encoding makes the byte representation explicit.',
      'Parsing and joining expose conversion boundaries clearly.',
    ],
  },
  {
    id: 'python-micro-io-exceptions-assertions',
    topicId: 'python-bits-math-strings',
    title: 'I/O, exceptions, cleanup, and tiny assertions',
    summary:
      'Read tokens, raise and catch a failure, close a resource in finally, and assert output.',
    estimatedMinutes: 8,
    tags: ['io', 'exceptions', 'finally', 'assertions'],
    intro:
      'Small runners often parse a stream and call a pure helper. Exceptions carry failure out of the helper, finally guarantees cleanup, and assertions capture tiny executable expectations.',
    syntax: [
      ['`stream.read().split()`', 'Read and tokenize whitespace-delimited input.'],
      ['`raise ValueError(message)`', 'Report an invalid operation.'],
      ['`except ValueError as error:`', 'Handle the named failure.'],
      ['`finally: stream.close()`', 'Run cleanup on success or failure.'],
    ],
    code: `from io import StringIO


def divide(left: int, right: int) -> int:
    if right == 0:
        raise ValueError("division by zero")
    return left // right


stream = StringIO("8 2")
try:
    left, right = map(int, stream.read().split())
    quotient = divide(left, right)
finally:
    stream.close()

assert quotient == 4
print(quotient, stream.closed)

try:
    divide(1, 0)
except ValueError as error:
    print(error)
`,
    expectedStdout: '4 True\ndivision by zero\n',
    challenge:
      'Move parsing into a helper and raise a different ValueError when two tokens are not supplied.',
    seenIn:
      'contest input, file processing, parsers, validation layers, resource handling, and unit tests',
    variations: [
      'Use a `with` statement for resources that implement the context-manager protocol.',
      'Use unittest or pytest when many named cases need independent reporting.',
      'Return an optional result instead of raising when absence is expected control flow.',
    ],
    warning:
      'Assertions can be disabled with optimized Python execution, so do not use them for user-input validation.',
    keyPoints: [
      'Pure helpers keep parsing separate from computation.',
      'Exceptions make invalid operations explicit.',
      'Finally runs cleanup across both success and failure paths.',
    ],
  },
];
