import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for pythonMicroCoding lessons 1-5 (script shape through lists and grids). */
export const PYTHON_MICRO_CORE_1: Record<string, NotebookLessonContent> = {
  'python-micro-complete-script-output': {
    definition: {
      keyword: 'SCRIPT SHELL',
      examples: ['def main() -> None:', 'if __name__ == "__main__":', 'main()'],
    },
    anatomy: {
      title: 'Anatomy of a Python script',
      lines: [
        { code: 'def main() -> None:', note: 'entry function, no return', tone: 'pink' },
        { code: '    language = "Python"', note: 'locals live inside main', tone: 'blue' },
        { code: '    lessons = 1' },
        { code: '    print("Micro Coding")', note: 'newline for free', tone: 'orange' },
        {
          code: '    print(f"{language} lessons={lessons}")',
          note: 'braces render each value',
          tone: 'green',
        },
        { code: 'if __name__ == "__main__":', note: 'only when run directly!', tone: 'purple' },
        { code: '    main()' },
      ],
      caption: 'Definitions on top, one guarded call at the bottom — every script, same shape.',
    },
    nestedCircles: {
      title: 'How a Python script fits together',
      outer: 'the script file',
      chain: ['def main()', 'statements'],
      aside: 'if __name__ guard',
      caption:
        'Statements live in main(), main() lives in the file, and the guard decides when it fires.',
    },
    verbFlow: {
      title: 'One f-string, three slots',
      format: 'f"{language} lessons={lessons} ready={ready}"',
      verbs: [
        { verb: '{language}', value: 'language = "Python"', render: 'Python', tone: 'pink' },
        { verb: '{lessons}', value: 'lessons = 1', render: '1', tone: 'blue' },
        { verb: '{ready}', value: 'ready = True', render: 'True', tone: 'green' },
      ],
      output: 'Python lessons=1 ready=True',
      caption: 'Each brace slot evaluates its expression and drops the result into the text.',
    },
    comic: {
      title: 'The import surprise',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'print("hi from tool.py")',
          output: 'hi from tool.py',
          bubble: 'Top-level code — runs when I run the file!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'import tool',
          output: 'hi from tool.py',
          bubble: 'I only IMPORTED it and it still ran… guard me, __name__!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'When is `__name__ == "__main__"` true inside a file?',
          choices: [
            'Whenever the file is imported',
            'Only when the file is executed directly',
            'Whenever main() is defined',
            'Never — it is a comment convention',
          ],
          answerIndex: 1,
          explanation:
            'Direct execution sets __name__ to "__main__"; an import sets it to the module name.',
        },
        {
          prompt: 'What does print(f"ready={True}") write?',
          choices: ['ready=true', 'ready=True', 'ready=1', 'f"ready={True}"'],
          answerIndex: 1,
          explanation: 'An f-string slot renders its value with str() — Python capitalizes True.',
        },
        {
          prompt: 'A module prints something during import. Which line was misplaced?',
          choices: [
            'A print inside main()',
            'The def main() line',
            'A print at top level, outside the guard',
            'The main() call inside the guard',
          ],
          answerIndex: 2,
          explanation:
            'Importing executes every top-level statement — only guarded code waits for direct execution.',
        },
      ],
    },
  },
  'python-micro-variable-shelf': {
    definition: {
      keyword: 'SHAPE VOCABULARY',
      examples: ['count = 0', 'counts: dict[int, int] = {}', 'seen: set[int] = set()'],
    },
    anatomy: {
      title: 'Anatomy of the variable shelf',
      lines: [
        { code: 'count = 0', note: 'counter, index, or answer', tone: 'pink' },
        { code: 'answer: list[int] = []', note: 'growable result sequence', tone: 'blue' },
        { code: 'counts: dict[int, int] = {}', note: 'frequency table!', tone: 'orange' },
        { code: 'seen = {0}', note: 'membership set', tone: 'green' },
        { code: '  …' },
        { code: 'queue = deque([State(0, 0)])', note: 'FIFO work queue', tone: 'purple' },
      ],
      caption: 'Twenty-seven alphabetized shapes cover almost every setup in the corpus.',
    },
    nestedCircles: {
      title: 'One shape inside another',
      outer: 'groups: dict[str, list[str]]',
      chain: ['list[str] bucket', 'str value'],
      aside: 'keys pick the bucket',
      caption: 'Grouped values nest a list inside every dict slot — each layer keeps its own type.',
    },
    comic: {
      title: 'The badge illusion',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'heap = [5, 1, 3]\nprint(heap)',
          output: '[5, 1, 3]',
          bubble: 'Named it heap — heap[0] must be the minimum!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'print(heap[0])',
          output: '5',
          bubble: 'Nobody called heapify… it is a plain list wearing a badge!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'stack = [1, 2, 3] — what makes it actually behave as a stack?',
          choices: [
            'The name stack',
            'The list[int] annotation',
            'Using append and pop at the same end',
            'Declaring it near a while loop',
          ],
          answerIndex: 2,
          explanation:
            'Behavior comes from the operations and invariant — the name only documents intent.',
        },
        {
          prompt: 'Which shape answers "have I already visited node 4?" most directly?',
          choices: [
            'seen: set[int]',
            'counts: dict[int, int]',
            'flags: list[bool]',
            'answer: list[int]',
          ],
          answerIndex: 0,
          explanation:
            'A set stores membership and nothing else — `4 in seen` is the whole contract.',
        },
        {
          prompt: 'You append "oops" to values: list[int]. What happens at runtime?',
          choices: [
            'TypeError — list[int] rejects the string',
            'The string is converted to an int',
            'The list silently drops it',
            'It runs — annotations are not enforced',
          ],
          answerIndex: 3,
          explanation:
            'Python never enforces annotations while running; they guide readers and type checkers.',
        },
      ],
    },
  },
  'python-micro-numbers-conversions': {
    definition: {
      keyword: 'DIVISION CONTRACTS',
      examples: [
        'whole = left // right',
        'remainder = left % right',
        'ratio = left / right',
        'parsed = int("42")',
      ],
    },
    anatomy: {
      title: 'Anatomy of deliberate arithmetic',
      lines: [
        { code: 'left = 7' },
        { code: 'right = 2' },
        { code: 'whole = left // right', note: 'floors down to 3', tone: 'pink' },
        { code: 'remainder = left % right', note: 'what division left over', tone: 'blue' },
        { code: 'ratio = left / right', note: 'always a float!', tone: 'orange' },
        { code: 'parsed = int("42")', note: 'text becomes integer', tone: 'green' },
        {
          code: 'print(whole, remainder, ratio, parsed)',
          note: 'prints 3 1 3.5 42',
          tone: 'purple',
        },
      ],
      caption: 'Two slashes, one slash, one percent — three different promises about the result.',
    },
    verbFlow: {
      title: 'Same operands, three contracts',
      format: 'left = 7, right = 2',
      verbs: [
        { verb: '//', value: '7 // 2', render: '3', tone: 'pink' },
        { verb: '%', value: '7 % 2', render: '1', tone: 'blue' },
        { verb: '/', value: '7 / 2', render: '3.5', tone: 'green' },
      ],
      output: '3 1 3.5',
      caption: 'Pick the operator by the contract you need — floor, remainder, or exact ratio.',
    },
    comic: {
      title: 'The floor drop',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'print(7 // 2)',
          output: '3',
          bubble: '// just chops off the decimal part!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'print(-7 // 2)',
          output: '-4',
          bubble: 'It FLOORS toward minus infinity — chopping would have given -3!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does print(-7 // 2, -7 % 2) write?',
          choices: ['-3 -1', '-4 1', '-3 1', '-4 -1'],
          answerIndex: 1,
          explanation:
            'Floor division rounds down to -4, and the remainder keeps the divisor sign: -4 * 2 + 1 == -7.',
        },
        {
          prompt: 'What is the value and type of 6 / 2?',
          choices: [
            '3.0 — / always produces a float',
            '3, an int, because it divides evenly',
            'A Fraction',
            'It depends on operand sizes',
          ],
          answerIndex: 0,
          explanation: 'True division never returns an int, even when the result is exact.',
        },
        {
          prompt: 'A running product reaches 10**30 in a Python int. What happens?',
          choices: [
            'It wraps around like a 64-bit integer would',
            'It raises OverflowError',
            'It stays exact — Python ints grow as needed',
            'It silently becomes a float',
          ],
          answerIndex: 2,
          explanation:
            'Python integers are arbitrary precision; only fixed-width boundaries can lose range.',
        },
      ],
    },
  },
  'python-micro-none-sentinels-hints': {
    definition: {
      keyword: 'EXPLICIT ABSENCE',
      examples: ['limit: int | None = None', 'if limit is None:', 'best = float("inf")'],
    },
    anatomy: {
      title: 'Anatomy of a missing value',
      lines: [
        { code: 'limit: int | None = None', note: 'absence, spelled out', tone: 'pink' },
        { code: 'best = float("inf")', note: 'exists, but unreachable', tone: 'blue' },
        {
          code: 'status = "missing" if limit is None else "ready"',
          note: 'identity, not truthiness!',
          tone: 'orange',
        },
        { code: 'best = min(best, 7)', note: 'inf loses to any real score', tone: 'green' },
        {
          code: 'print(status, best, type(best).__name__)',
          note: 'prints missing 7 int',
          tone: 'purple',
        },
      ],
      caption: 'None marks no object at all; infinity marks a score no path has earned yet.',
    },
    verbFlow: {
      title: 'From absent to answered',
      format: 'print(status, best, type(best).__name__)',
      verbs: [
        { verb: 'is None', value: 'limit = None', render: 'missing', tone: 'pink' },
        { verb: 'min', value: 'min(inf, 7)', render: '7', tone: 'blue' },
        { verb: '__name__', value: 'type(7)', render: 'int', tone: 'green' },
      ],
      output: 'missing 7 int',
      caption: 'min hands back the winning operand itself — the int 7, not a rounded float.',
    },
    comic: {
      title: 'The truthiness trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'limit = None\nprint("ok" if limit else "missing")',
          output: 'missing',
          bubble: 'Falsy means absent — one check covers everything!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'limit = 0\nprint("ok" if limit else "missing")',
          output: 'missing',
          bubble: 'Zero is a REAL limit and I called it missing… is None from now on!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'limit = 0. Which check correctly reports it as present?',
          choices: ['if limit is not None:', 'if limit:', 'if limit == None:', 'if bool(limit):'],
          answerIndex: 0,
          explanation:
            'Identity against None separates a real zero from absence; truthiness calls both falsy.',
        },
        {
          prompt: 'best = float("inf"); best = min(best, 7). What is best now?',
          choices: ['7.0, a float', 'inf', '7, an int', 'TypeError — int cannot meet float'],
          answerIndex: 2,
          explanation:
            'min returns the winning operand unchanged, so the int 7 replaces the sentinel.',
        },
        {
          prompt: 'You assign "ten" to a variable hinted int | None. What happens?',
          choices: [
            'TypeError — "ten" is neither int nor None',
            'The hint coerces it to an int',
            'SyntaxError — hints forbid strings',
            'It runs — hints are ignored at runtime',
          ],
          answerIndex: 3,
          explanation:
            'Type hints document intent for readers and checkers; the interpreter ignores them.',
        },
      ],
    },
  },
  'python-micro-lists-and-grids': {
    definition: {
      keyword: 'ROWS OF ROWS',
      examples: [
        'values[1] = 9',
        'grid = [[1, 2], [3, 4]]',
        'rows = len(grid)',
        'columns = len(grid[0])',
      ],
    },
    anatomy: {
      title: 'Anatomy of a list and a grid',
      lines: [
        { code: 'values = [1, 2, 3]', note: 'growable indexed sequence', tone: 'pink' },
        { code: 'values[1] = 9', note: 'replace one slot in place', tone: 'blue' },
        { code: 'grid = [[1, 2], [3, 4]]', note: 'independent row lists!', tone: 'orange' },
        { code: 'rows = len(grid)', note: 'outer length = row count', tone: 'green' },
        { code: 'columns = len(grid[0])', note: 'only if a row exists', tone: 'purple' },
        { code: 'print(values, grid[rows - 1][columns - 1] + 1)' },
      ],
      caption: 'Row index first, column second — and measure both before you traverse.',
    },
    nestedCircles: {
      title: 'Layers of a nested list',
      outer: 'grid: list[list[int]]',
      chain: ['list[int] row', 'int cell'],
      aside: 'len() at every layer',
      caption: 'grid[row][column] peels one layer per bracket — outer list, row list, cell.',
    },
    comic: {
      title: 'The empty peek',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'grid = []\nprint(len(grid))',
          output: '0',
          bubble: 'len handles empty — I am safe everywhere!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'print(len(grid[0]))',
          output: 'IndexError: list index out of range',
          bubble: 'Row zero of zero rows… check the grid BEFORE peeking at grid[0]!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'grid = [[1, 2], [3, 4]]. What is grid[1][0]?',
          choices: ['2', '3', '4', '1'],
          answerIndex: 1,
          explanation: 'The first index picks the row [3, 4]; the second picks its column-0 value.',
        },
        {
          prompt: 'Why compute columns = len(grid[0]) only after checking the grid?',
          choices: [
            'len is slow on nested lists',
            'grid[0] raises IndexError when the grid has no rows',
            'grid[0] returns None when the grid is empty',
            'Columns can only be counted once',
          ],
          answerIndex: 1,
          explanation:
            'An empty outer list has no row 0 — indexing it raises before len ever runs.',
        },
        {
          prompt: 'row = [0, 0]; grid = [row] * 2; grid[0][0] = 9. What is grid?',
          choices: ['[[9, 0], [0, 0]]', '[[9, 9], [9, 9]]', '[[9, 0], [9, 0]]', '[[0, 0], [0, 0]]'],
          answerIndex: 2,
          explanation:
            'Repetition copies the reference, so both rows are the SAME list — build rows independently.',
        },
      ],
    },
  },
};
