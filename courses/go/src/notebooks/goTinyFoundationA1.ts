import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for goLangTinyFoundationA lessons 1-5. */
export const GO_TINY_FOUNDATION_A1: Record<string, NotebookLessonContent> = {
  'go-tiny-program-shape-output': {
    definition: {
      keyword: 'PROGRAM SHELL',
      examples: ['package main', 'import "fmt"', 'func main() { … }'],
    },
    anatomy: {
      title: 'Anatomy of a Go program',
      lines: [
        { code: 'package main', note: 'names an executable package', tone: 'pink' },
        { code: 'import "fmt"', note: 'makes fmt available', tone: 'blue' },
        { code: 'func main() {', note: 'execution starts here!', tone: 'green' },
        {
          code: '  fmt.Println("Micro Coding")',
          note: 'prints + newline for free',
          tone: 'orange',
        },
        {
          code: '  fmt.Printf("%s ready=%t\\n", l, r)',
          note: 'verbs render each value',
          tone: 'purple',
        },
        { code: '}' },
      ],
      caption: 'Every runnable Go file has this same small, fixed shape.',
    },
    nestedCircles: {
      title: 'How a Go program fits together',
      outer: 'package main',
      chain: ['func main()', 'statements'],
      aside: 'imports',
      caption:
        'Statements live in func main(), which lives in package main. Imports sit beside it.',
    },
    verbFlow: {
      title: 'Format verbs, one by one',
      format: '"%s lessons=%d ready=%t\\n"',
      verbs: [
        { verb: '%s', value: 'language := "Go"', render: 'Go', tone: 'pink' },
        { verb: '%d', value: 'lessons := 1', render: '1', tone: 'blue' },
        { verb: '%t', value: 'ready := true', render: 'true', tone: 'green' },
      ],
      output: 'Go lessons=1 ready=true',
      caption: 'Each verb states how the next value should be rendered — in order!',
    },
    comic: {
      title: 'The semantic trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'fmt.Println("Go", "rocks")',
          output: 'Go rocks⏎',
          bubble: 'Println added the space AND the newline for me!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'fmt.Printf("Go rocks")',
          output: 'Go rocks',
          bubble: 'Printf did ONLY what I wrote… who took my newline?!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Which line makes a Go file the start of a runnable program?',
          choices: ['import "fmt"', 'package main', 'func helper()', '// main'],
          answerIndex: 1,
          explanation: 'An executable needs package main (plus a func main() entry point).',
        },
        {
          prompt: 'In fmt.Printf, what does the verb %d render?',
          choices: ['A quoted string', 'A boolean', 'An integer', 'A newline'],
          answerIndex: 2,
          explanation: '%d formats an integer; %q quotes strings, %t prints booleans.',
        },
        {
          prompt: 'What does Println add that Printf never adds on its own?',
          choices: [
            'Quotes around every string',
            'Spaces between values and a trailing newline',
            'The package name',
            'Nothing — they behave identically',
          ],
          answerIndex: 1,
          explanation:
            'Printf follows its format string exactly — no free spaces, no free newline.',
        },
      ],
    },
  },
  'go-tiny-variables-zero-values': {
    definition: {
      keyword: 'VARIABLE SHAPES',
      examples: ['count := 0', 'counts := map[int]int{}', 'seen := map[int]bool{}'],
    },
    anatomy: {
      title: 'Anatomy of the variable shelf',
      lines: [
        { code: 'count := 0', note: 'counter, index, or answer', tone: 'pink' },
        { code: 'answer := make([]int, 0)', note: 'growable result slice', tone: 'blue' },
        { code: 'counts := map[int]int{}', note: 'frequency table!', tone: 'orange' },
        { code: 'seen := map[int]bool{0: true}', note: 'membership set', tone: 'green' },
        { code: '  …' },
        { code: 'root := &TreeNode{Value: 2}', note: 'pointer to a node', tone: 'purple' },
      ],
      caption: 'Twenty-seven declarations, one tiny reusable vocabulary of shapes.',
    },
    comic: {
      title: 'The shape illusion',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'stack := []int{1, 2}',
          output: '[1 2]',
          bubble: 'I named it stack, so Go treats it as one!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'stack = stack[1:]',
          output: '[2]',
          bubble: "Same []int — my pop took the FRONT. That's a queue!",
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What decides whether a []int behaves as a stack or a queue?',
          choices: [
            "The slice's declared type",
            "The algorithm's invariant and operations",
            "The variable's position in the file",
            'The Go runtime',
          ],
          answerIndex: 1,
          explanation:
            'The shape only gives storage — behavior comes from how the algorithm uses it.',
        },
        {
          prompt: 'What role does map[int]bool most often play on the shelf?',
          choices: [
            'A frequency table',
            'A stack of flags',
            'A membership set',
            'A graph adjacency list',
          ],
          answerIndex: 2,
          explanation: 'map[int]bool records set membership with an explicit presence flag.',
        },
        {
          prompt: 'In a well-named solution, what explains role vs storage?',
          choices: [
            'The name explains the role; the type explains the storage',
            'The type explains both role and storage',
            'The comment explains both',
            'The package name explains the role',
          ],
          answerIndex: 0,
          explanation: 'A []int named stack tells you the role; []int only tells you the storage.',
        },
      ],
    },
  },
  'go-tiny-numeric-widths-conversions': {
    definition: {
      keyword: 'EXPLICIT CONVERSION',
      examples: ['var small int8 = 12', 'int64(small)', 'float64(total)'],
    },
    anatomy: {
      title: 'Anatomy of a width-safe sum',
      lines: [
        { code: 'var small int8 = 12', note: 'signed, 8 bits only', tone: 'pink' },
        { code: 'var wide int64 = 1000', note: 'a much wider type', tone: 'blue' },
        { code: 'total := int64(small) + wide', note: 'convert BEFORE adding!', tone: 'orange' },
        { code: 'average := float64(total) / 4', note: 'float first, then divide', tone: 'green' },
        { code: 'var marker byte = 255', note: 'byte = uint8 alias', tone: 'purple' },
        { code: 'fmt.Printf("%.2f\\n", average)' },
      ],
      caption: 'Every width change is written in the code — Go never converts silently.',
    },
    verbFlow: {
      title: 'One sum, three deliberate widenings',
      format: 'float64(int64(small) + wide) / 4',
      verbs: [
        { verb: 'int64(…)', value: 'small = 12 (int8)', render: '12 as int64', tone: 'pink' },
        { verb: '+ wide', value: '12 + 1000', render: '1012', tone: 'blue' },
        { verb: 'float64(…) / 4', value: '1012.0 / 4', render: '253.00', tone: 'green' },
      ],
      output: '253.00',
      caption: 'Each conversion widens on purpose before the math that needs it.',
    },
    comic: {
      title: 'The wrap trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'wide := int64(300)',
          output: '300',
          bubble: 'Explicit conversions — Go has my back!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'small := int8(wide)',
          output: '44',
          bubble: 'Explicit syntax, silent wrap: 300 kept only its low 8 bits!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What happens when you add an int8 to an int64 directly?',
          choices: [
            'Go widens the int8 automatically',
            'The int64 narrows to int8',
            'It does not compile — convert explicitly',
            'It compiles with a runtime warning',
          ],
          answerIndex: 2,
          explanation: 'Different numeric types never mix implicitly in Go arithmetic.',
        },
        {
          prompt: 'Why convert total to float64 before dividing by 4?',
          choices: [
            'Integer division would drop the fractional part',
            'Go forbids dividing integers',
            'float64 division is faster',
            'Printf requires float arguments',
          ],
          answerIndex: 0,
          explanation: 'Convert before division whenever the result must keep its fraction.',
        },
        {
          prompt: 'Go makes conversions explicit. What does that NOT guarantee?',
          choices: [
            'That the expression compiles',
            'That the conversion is visible in code',
            'That both operands share a type afterwards',
            'That the value fits the destination range',
          ],
          answerIndex: 3,
          explanation: 'A conversion can still truncate or wrap — bounds checking is on you.',
        },
      ],
    },
  },
  'go-tiny-constants-defined-types': {
    definition: {
      keyword: 'DEFINED TYPES',
      examples: ['const retries = 3', 'const Infinity int64 = 1 << 60', 'type UserID int'],
    },
    anatomy: {
      title: 'Anatomy of constants and a defined type',
      lines: [
        { code: 'const MaxRetries = 3', note: 'untyped until needed', tone: 'pink' },
        { code: 'const Infinity int64 = 1 << 60', note: 'a wide, safe sentinel', tone: 'blue' },
        { code: 'type UserID int', note: 'new identity, int inside', tone: 'orange' },
        { code: 'var id UserID = 7' },
        {
          code: 'if c := int64(id) + 11; c < best {',
          note: 'convert at the boundary!',
          tone: 'green',
        },
        { code: '  …' },
        { code: 'fmt.Printf("%d %T\\n", id, id)', note: 'prints main.UserID', tone: 'purple' },
      ],
      caption: 'Constants freeze values at compile time; a defined type freezes meaning.',
    },
    comic: {
      title: 'The identity trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'var id UserID = 7',
          output: '7 main.UserID',
          bubble: 'A UserID is just an int in a costume!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'total := int64(1) + id',
          output: 'mismatched types int64 and UserID',
          bubble: 'The costume IS the type — convert me first!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'When does an untyped constant like MaxRetries get a type?',
          choices: [
            'At compile time, when context requires one',
            'At runtime, on first use',
            'Never — constants stay untyped forever',
            'Only when it is exported',
          ],
          answerIndex: 0,
          explanation:
            'Constants are compile-time values that stay untyped until context demands a type.',
        },
        {
          prompt: 'Why pick 1 << 60 instead of the int64 maximum as a sentinel?',
          choices: [
            'It is the largest int64 value',
            'It leaves headroom so ordinary updates cannot overflow',
            'Shifts evaluate faster than literals',
            'Go caps constants at 60 bits',
          ],
          answerIndex: 1,
          explanation: 'A good sentinel sits above every answer but below the type maximum.',
        },
        {
          prompt: 'What does int64(id) accomplish for a UserID value?',
          choices: [
            'Rounds id to 64 bits',
            'Creates a second UserID',
            'Attaches a method to id',
            'Converts at the boundary so the types can mix',
          ],
          answerIndex: 3,
          explanation: 'A defined type never mixes implicitly with its underlying type.',
        },
      ],
    },
  },
  'go-tiny-arrays-grids': {
    definition: {
      keyword: 'FIXED LENGTH',
      examples: ['[4]int{2, 4, 6, 8}', 'var grid [2][3]int', 'grid[row][col] = value'],
    },
    anatomy: {
      title: 'Anatomy of a fixed grid',
      lines: [
        { code: 'values := [4]int{2, 4, 6, 8}', note: 'length lives in the type!', tone: 'pink' },
        {
          code: 'grid := [2][3]int{{1, 2, 3}, {4, 5, 6}}',
          note: 'two rows, three columns',
          tone: 'blue',
        },
        { code: 'grid[1][2] = 9', note: 'row first, then column', tone: 'orange' },
        { code: 'rowSum += grid[1][column]', note: 'walk one row', tone: 'green' },
        { code: '  …' },
        { code: 'fmt.Println(len(grid), len(grid[0]))', note: 'len per dimension', tone: 'purple' },
      ],
      caption:
        'Both dimensions are part of the value — rectangular, zeroed, fixed at compile time.',
    },
    nestedCircles: {
      title: 'What a grid contains',
      outer: '[2][3]int grid',
      chain: ['[3]int row', 'int cell'],
      aside: 'len() at each layer',
      caption: 'A 2D array is an array of arrays — every layer has its own fixed length.',
    },
    comic: {
      title: 'The full-copy surprise',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'clone := values',
          output: '[2 4 6 8]',
          bubble: 'clone and values point at the same data!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'clone[0] = 99',
          output: 'values: [2 4 6 8]',
          bubble: 'All four elements were COPIED — values never felt a thing!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Are [4]int and [5]int the same type?',
          choices: [
            'Yes, both are int arrays',
            'No — the length is part of the type',
            'Only if both hold zero values',
            'Only inside the same function',
          ],
          answerIndex: 1,
          explanation: 'Array length is static type information, so the two never interchange.',
        },
        {
          prompt: 'What does var grid [2][3]int contain right after declaration?',
          choices: [
            'Nil rows until appended',
            'Uninitialized memory',
            'Six zero-valued int cells',
            'Two nil pointers',
          ],
          answerIndex: 2,
          explanation: 'Nested arrays are rectangular and every cell starts at its zero value.',
        },
        {
          prompt: 'What happens when you assign one array to another?',
          choices: [
            'Every element is copied',
            'Both names share the same storage',
            'It does not compile',
            'Only a pointer is copied',
          ],
          answerIndex: 0,
          explanation:
            'Arrays copy wholesale — use a slice or pointer when you want shared mutation.',
        },
      ],
    },
  },
};
