import type { GoTinyLessonSpec, GoTinyTopicMeta } from './goLessonFactory.js';

export const bitsMathStringsMeta: GoTinyTopicMeta = {
    id: 'go-bits-math-strings',
    title: 'Bits, Math & Strings',
    summary: 'Masks, wide arithmetic, bytes, runes, parsing, I/O, errors, and tests.',
  };

export const bitsMathStringsSpecs: GoTinyLessonSpec[] = [
  {
    id: 'go-tiny-bits-and-wide-numbers',
    topicId: 'go-bits-math-strings',
    title: 'Bit masks, XOR folds, digit carry, and wide arithmetic',
    summary:
      'Recognize mask operators, fold duplicate pairs with XOR, carry digits, and widen values before arithmetic can overflow.',
    estimatedMinutes: 10,
    tags: ['go', 'bit-manipulation', 'xor', 'carry', 'int64', 'math-bits'],
    intro:
      'The solution corpus uses shifts for masks, XOR to cancel duplicate pairs, remainder and division to carry digits, `x & -x` for the lowest set bit, and `math/bits` for optimized counts. Numeric safety begins before the operation: convert operands first.',
    syntax: [
      ['`mask & (1 << bit)`', 'Test one bit.'],
      ['`mask | 1<<bit`', 'Set one bit.'],
      ['`mask &^ (1 << bit)`', 'Clear one bit in Go; `&^` and `<<` share a precedence level, so keep the parentheses.'],
      ['`answer ^= value`', 'Fold with XOR so equal pairs cancel.'],
      ['`digit, carry := sum%10, sum/10`', 'Keep one base-10 digit and carry the rest.'],
      ['`x & -x`', 'Isolate the lowest set bit.'],
      ['`int64(a) + int64(b)`', 'Widen operands before addition.'],
    ],
    code: `package main

import (
	"fmt"
	"math/bits"
)

func xorSingle(values []int) int {
	answer := 0
	for _, value := range values {
		answer ^= value
	}
	return answer
}

func addReversedDigits(left, right []int) []int {
	result := make([]int, 0)
	carry := 0
	for index := 0; index < len(left) || index < len(right) || carry > 0; index++ {
		sum := carry
		if index < len(left) {
			sum += left[index]
		}
		if index < len(right) {
			sum += right[index]
		}
		result = append(result, sum%10)
		carry = sum / 10
	}
	return result
}

func main() {
	x := 12
	lowest := x & -x
	ones := bits.OnesCount(uint(x))

	left := int64(2_000_000_000)
	right := int64(2_000_000_000)
	safeSum := left + right

	fmt.Println(lowest, ones)
	fmt.Println(safeSum)
	fmt.Println(xorSingle([]int{4, 1, 4}))
	fmt.Println(addReversedDigits([]int{9, 9}, []int{5}))
}
`,
    expectedStdout: '4 2\n4000000000\n1\n[4 0 1]\n',
    challenge:
      'Change digit addition to base 2, then add reversed digits for binary 111 plus binary 1.',
    seenIn:
      'subset enumeration, Fenwick trees, single-number XOR, add-binary, linked-list addition, modular counting, and median overflow guards',
    variations: [
      '`int(^uint(0) >> 1)` computes the platform maximum int; a problem-specific bound such as `1<<30` is often clearer.',
      'Use `uint64` when logical shifts and a fixed 64-bit width matter.',
      'XOR folding isolates one unpaired value only when every other value appears an even number of times.',
      'Apply modulo after addition or multiplication, with wide intermediates when the product can overflow.',
    ],
    warning:
      '`int64(a+b)` converts after the addition. If `a+b` already overflowed as int, the wider result is still wrong.',
    keyPoints: [
      'Go has a dedicated bit-clear operator, `&^`.',
      'XOR cancels equal pairs, while quotient and remainder split a carried sum.',
      'Widen before arithmetic, not after it.',
    ],
  },
  {
    id: 'go-tiny-bytes-runes-parsing',
    topicId: 'go-bits-math-strings',
    title: 'Bytes, runes, builders, and parsing',
    summary:
      'Choose byte or rune semantics deliberately, then use `strings` and `strconv` helpers.',
    estimatedMinutes: 9,
    tags: ['go', 'string', 'rune', 'strconv'],
    intro:
      'String indexing returns bytes; ranging returns decoded runes. Algorithm code should choose based on the problem alphabet rather than assuming both traversals are equivalent.',
    syntax: [
      ['`value[i]`', 'Read one byte.'],
      ['`for _, r := range value`', 'Decode Unicode code points.'],
      ['`[]rune(value)`', 'Create indexable runes.'],
      ['`strconv.Atoi(text)`', 'Parse a base-10 int.'],
      ['`strings.Builder`', 'Build output without repeated string copies.'],
    ],
    code: `package main

import (
	"fmt"
	"strconv"
	"strings"
	"unicode/utf8"
)

func main() {
	text := "Go🙂"
	fmt.Println(len(text), utf8.RuneCountInString(text))
	fmt.Println([]rune(text))

	number, err := strconv.Atoi("42")
	fields := strings.Fields("go   tiny")
	var builder strings.Builder
	builder.WriteString(fields[0])
	builder.WriteByte('-')
	builder.WriteString(strconv.Itoa(number))

	fmt.Println(number, err == nil, fields)
	fmt.Println(builder.String())
}
`,
    expectedStdout: '6 3\n[71 111 128578]\n42 true [go tiny]\ngo-42\n',
    challenge: 'Replace 🙂 with two accented characters and compare byte length with rune count.',
    seenIn:
      'palindromes, anagrams, token parsing, serialization, frequency arrays, and string dynamic programming',
    variations: [
      'Use `[26]int` for lowercase ASCII counts and a map for an open Unicode alphabet.',
      '`[]byte` is ideal for in-place ASCII mutation; `[]rune` is safer for character semantics.',
      '`strconv.ParseInt` exposes base and bit width when `Atoi` is not precise enough.',
    ],
    warning:
      'Slicing a string at arbitrary byte offsets can split a UTF-8 encoding. Use rune-aware logic when the problem promises characters rather than bytes.',
    keyPoints: [
      'len(string) counts bytes, while range decodes runes.',
      'Parsing functions return a value and an error; handle both.',
      'A strings.Builder is the standard mutable-output pattern.',
    ],
  },
  {
    id: 'go-tiny-strings-builder',
    topicId: 'go-bits-math-strings',
    title: 'Assemble output in one pass with strings.Builder',
    summary:
      'Pre-size a strings.Builder and append bytes, runes, and substrings in linear time without quadratic string copies.',
    estimatedMinutes: 7,
    tags: ['go', 'string', 'builder', 'performance'],
    intro:
      'Go strings are immutable, so `out += piece` inside a loop allocates a fresh string and re-copies every earlier byte on each iteration. `strings.Builder` accumulates into one mutable byte buffer and materializes the finished `string` once at the end.',
    syntax: [
      ['`var builder strings.Builder`', 'Start a zero-value builder ready for immediate writes.'],
      ['`builder.Grow(capacity)`', 'Reserve byte capacity up front to avoid buffer reallocations.'],
      ['`builder.WriteString(part)`', 'Append an entire string slice without intermediate copies.'],
      ['`builder.WriteByte(\':\')`', 'Append one ASCII delimiter byte cheaply.'],
      ['`builder.String()`', 'Return the accumulated text in O(1) without copying the buffer.'],
    ],
    code: `package main

import (
	"fmt"
	"strconv"
	"strings"
)

func formatPairs(names []string, counts []int) string {
	var builder strings.Builder
	builder.Grow(len(names) * 8)
	for i, name := range names {
		if i > 0 {
			builder.WriteString(", ")
		}
		builder.WriteString(name)
		builder.WriteByte(':')
		builder.WriteString(strconv.Itoa(counts[i]))
	}
	return builder.String()
}

func main() {
	summary := formatPairs([]string{"cpu", "mem", "net"}, []int{4, 16, 2})
	fmt.Println(summary, len(summary))
}
`,
    expectedStdout: 'cpu:4, mem:16, net:2 20\n',
    challenge:
      'Wrap the output in square brackets using `WriteByte` and skip entries whose count is zero, then predict the string and byte length.',
    seenIn:
      'run-length encoding, tree and graph serializers, SQL/query builders, CSV/log formatters, and large contest answers',
    variations: [
      'Use `strings.Join(parts, sep)` when all string slices already exist and no per-item formatting is needed.',
      'Use `builder.WriteRune(r)` when assembling decoded Unicode code points rather than single ASCII bytes.',
      'Call `builder.Reset()` only when starting a completely new string; `String()` shares the internal slice.',
    ],
    warning:
      'Never copy a non-zero `strings.Builder` by value (pass `*strings.Builder` if a helper writes into it); copying after a write triggers a runtime panic to protect string immutability.',
    keyPoints: [
      'Repeated `+=` on strings costs O(n²) copied bytes; `strings.Builder` keeps total work O(n).',
      'Zero-value `var b strings.Builder` needs no constructor, and `b.Grow(n)` trims reallocations.',
      'Keep a `strings.Builder` local or pass it by pointer — never copy it by value once written.',
    ],
  },
  {
    id: 'go-tiny-io-errors-tests',
    topicId: 'go-bits-math-strings',
    title: 'I/O, deferred cleanup, errors, and tiny tests',
    summary:
      'Recognize scanner and reader setup, schedule cleanup with defer, return explicit errors, and write `testing.T` assertions.',
    estimatedMinutes: 10,
    tags: ['go', 'io', 'defer', 'error', 'testing'],
    intro:
      'Most interview functions receive arguments directly, but the corpus also includes complete I/O and test tabs. Open resources are commonly followed immediately by a deferred close, recoverable failures return explicit errors, and `_test.go` keeps assertions separate from the executable harness.',
    syntax: [
      ['`bufio.NewReader(reader)`', 'Buffer token or line input.'],
      ['`fmt.Fscan(in, &a, &b)`', 'Scan whitespace-delimited values.'],
      ['`defer resource.Close()`', 'Schedule cleanup when the surrounding function returns.'],
      ['`return 0, errors.New(...)`', 'Return a value and an explicit error.'],
      ['`func TestName(t *testing.T)`', 'Declare a Go test.'],
      ['`t.Errorf(...)`', 'Report an assertion failure.'],
    ],
    code: `package main

import (
	"bufio"
	"errors"
	"fmt"
	"strings"
)

func divide(a, b int) (int, error) {
	if b == 0 {
		return 0, errors.New("division by zero")
	}
	return a / b, nil
}

func showDeferredCleanup() {
	defer fmt.Println("cleanup")
	fmt.Println("work")
}

func main() {
	in := bufio.NewReader(strings.NewReader("3 4\\n"))
	var left, right int
	count, scanErr := fmt.Fscan(in, &left, &right)
	fmt.Println(left+right, count, scanErr == nil)

	quotient, divideErr := divide(8, 2)
	fmt.Println(quotient, divideErr)
	showDeferredCleanup()
}
`,
    expectedStdout: '7 2 true\n4 <nil>\nwork\ncleanup\n',
    challenge:
      'Schedule two deferred prints, predict their last-in-first-out order, then call divide with zero and print whether an error was returned.',
    seenIn:
      'contest-style programs, count-words-in-file cleanup, filesystem or stream exercises, explicit failure paths, and solution test variants',
    variations: [
      '`bufio.Scanner` is convenient for lines or custom token splits; raise its buffer for very long tokens.',
      'After a Scanner loop, check `scanner.Err()` so input failures do not masquerade as normal completion.',
      'Place `defer file.Close()` immediately after a successful open so every later return path performs cleanup.',
      'A lesson runner needs `package main` and `func main`; algorithm solution tabs often provide only a callable function.',
    ],
    warning:
      'A deferred call runs when its surrounding function returns, not at the end of a loop iteration. Do not ignore I/O, close, or conversion errors when they can affect correctness.',
    keyPoints: [
      'Go reports recoverable failures as ordinary error values.',
      'defer schedules cleanup reliably across return paths and runs stacked calls last-in-first-out.',
      'Fscan writes through pointers and returns both a count and an error.',
      'Test files compile separately and use testing.T rather than func main.',
    ],
    extraCode: {
      id: 'go-tiny-testing-t-example',
      caption: 'The `_test.go` shape used by solution test tabs',
      code: `package tiny

import "testing"

func TestDivide(t *testing.T) {
	got, err := divide(8, 2)
	if err != nil || got != 4 {
		t.Errorf("divide(8, 2) = %d, %v; want 4, nil", got, err)
	}
	if _, err := divide(8, 0); err == nil {
		t.Error("divide(8, 0) returned nil error")
	}
}
`,
    },
  },
];
