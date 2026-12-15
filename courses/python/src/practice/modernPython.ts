import type { CoursePractice } from '@linearbits/sdk/course-practice';

export const modernPythonPractice = [
  {
    topicId: "python-iterators-resources",
    meta: {
      id: "ext-python-sensor-batches",
      title: "Batch the Sensor Stream",
      difficulty: "Easy",
      summary: "Group a stream of readings into fixed-size batches with a generator.",
      tags: ["python-micro", "generators", "iterators"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n / k) for the batch sums",
    },
    statement: "Read n and k, then n integer readings. Split the readings, in order, into batches of k; the last batch may be shorter. Print the sum of every batch on one line, separated by spaces. On a second line, print the 1-based number of the batch with the largest sum, choosing the earliest batch on a tie. Write a generator that yields one batch at a time instead of building a list of all the batches. n and k are between 1 and 100,000, and every reading is between -1,000 and 1,000.",
    sample: {
      stdin: "7 3\n4 1 5 9 2 6 5\n",
      stdout: "10 17 5\n2\n",
    },
    trace: [
      {
        label: "Read lazily",
        explanation: "readings is a generator expression over the input tokens, so each integer is parsed only when the batching generator asks for the next value.",
        rows: [["readings", [4, 1, 5, 9, 2, 6, 5]]],
      },
      {
        label: "First batch",
        explanation: "islice takes the next three values from the shared iterator: 4, 1 and 5. The generator yields that batch and pauses, and the caller adds it up to 10.",
        rows: [["batch", [4, 1, 5]], ["sums", [10]]],
      },
      {
        label: "Second batch",
        explanation: "The generator resumes where it paused. The iterator is already past 5, so the next slice is 9, 2 and 6, which sum to 17.",
        rows: [["batch", [9, 2, 6]], ["sums", [10, 17]]],
      },
      {
        label: "Short last batch",
        explanation: "Only 5 is left, so islice returns a batch of one. The slice after it is empty, the generator returns, and the for loop ends.",
        rows: [["batch", [5]], ["sums", [10, 17, 5]]],
      },
      {
        label: "Pick the largest",
        explanation: "The largest sum is 17 at index 1, so batch 2 wins. list.index returns the first match, which also breaks ties in favour of the earliest batch.",
        rows: [["sums", [10, 17, 5]], ["best", [2]]],
      },
    ],
    similar: ["ext-python-nested-rollback", "ext-python-traced-power", "ext-python-run-length"],
  },
  {
    topicId: "python-iterators-resources",
    meta: {
      id: "ext-python-nested-rollback",
      title: "Roll Back Nested Transactions",
      difficulty: "Hard",
      summary: "Snapshot a dict in a context manager and restore it when a block fails.",
      tags: ["python-micro", "context-managers", "exceptions"],
      timeComplexity: "O(q * v) for v distinct names",
      spaceComplexity: "O(d * v) for d nested blocks",
    },
    statement: "Read q, then q commands, one per line, applied to an empty store of integer variables. SET name v stores the integer v under name. BEGIN opens a transaction block inside the current one. END closes the innermost open block and keeps its changes. FAIL closes the innermost open block and undoes every change made since its BEGIN, including changes from inner blocks that already ended. END and FAIL appear only while a block is open, and blocks still open after the last command keep their changes. Print the final variables as name=value pairs sorted by name and separated by spaces, or empty if the store has none. Use a context manager that snapshots the store on entry and restores it when the block fails. q is at most 10,000, blocks nest at most 100 deep, names are lowercase words, and there are at most 100 distinct names.",
    sample: {
      stdin: "9\nSET a 1\nBEGIN\nSET a 2\nSET b 5\nBEGIN\nSET b 7\nFAIL\nSET c 3\nEND\n",
      stdout: "a=2 b=5 c=3\n",
    },
    trace: [
      {
        label: "Set at the top level",
        explanation: "SET a 1 runs outside any block, so it changes the store directly and no snapshot exists yet.",
        rows: [["store", ["a=1"]]],
      },
      {
        label: "Open the outer block",
        explanation: "BEGIN enters transaction(store), which copies the store before its yield. The same command iterator is passed to a nested run_block call, so the block reads the following commands.",
        rows: [["store", ["a=1"]], ["outer", ["a=1"]]],
      },
      {
        label: "Write inside it",
        explanation: "SET a 2 and SET b 5 change the live store. The outer snapshot still remembers a=1 in case this block fails.",
        rows: [["store", ["a=2", "b=5"]], ["outer", ["a=1"]]],
      },
      {
        label: "Open the inner block",
        explanation: "The second BEGIN snapshots a=2 and b=5, then SET b 7 changes the store again.",
        rows: [["store", ["a=2", "b=7"]], ["outer", ["a=1"]], ["inner", ["a=2", "b=5"]]],
      },
      {
        label: "FAIL the inner block",
        explanation: "FAIL raises Abort. It unwinds out of the inner run_block into the with statement, where the generator catches it, restores a=2 and b=5, and swallows the exception.",
        rows: [["store", ["a=2", "b=5"]], ["outer", ["a=1"]]],
      },
      {
        label: "END the outer block",
        explanation: "SET c 3 lands in the outer block, and END returns normally, so the with statement keeps the changes. Sorted by name, the store prints as a=2 b=5 c=3.",
        rows: [["store", ["a=2", "b=5", "c=3"]]],
      },
    ],
    similar: ["ext-python-undo-redo", "ext-python-sensor-batches", "ext-python-traced-power"],
  },
  {
    topicId: "python-iterators-resources",
    meta: {
      id: "ext-python-traced-power",
      title: "Trace the Fast Power Calls",
      difficulty: "Medium",
      summary: "Wrap a recursive function in a decorator that prints an indented call tree.",
      tags: ["python-micro", "decorators", "recursion"],
      timeComplexity: "O(log e)",
      spaceComplexity: "O(log e) call depth",
    },
    statement: "Read two integers b and e. Compute b to the power e modulo 1,000,000,007 with this recursive function: power(b, 0) is 1; for an even e it squares power(b, e / 2); for an odd e it multiplies b by power(b, e - 1). Take every result modulo 1,000,000,007. Print the call tree: when a call starts, print power(b, e) indented by two spaces for each call that encloses it; when it returns, print = and its result at the same indentation. Add the tracing with a decorator, so the body of power contains only the arithmetic. b is between 0 and 10^9 and e is between 0 and 10^18.",
    sample: {
      stdin: "3 5\n",
      stdout: "power(3, 5)\n  power(3, 4)\n    power(3, 2)\n      power(3, 1)\n        power(3, 0)\n        = 1\n      = 3\n    = 9\n  = 81\n= 243\n",
    },
    trace: [
      {
        label: "Wrap the function",
        explanation: "@traced runs once and rebinds power to wrapper, so the recursive calls inside the body also go through wrapper. A depth counter lives in the closure and starts at 0.",
        rows: [["depth", [0]]],
      },
      {
        label: "Print on entry",
        explanation: "wrapper prints power(3, 5) with no indent, raises depth to 1 and calls the original. 5 is odd, so the body calls power(3, 4), which prints two spaces in.",
        rows: [["exponent", [5, 4]], ["depth", [0, 1]]],
      },
      {
        label: "Halve and step down",
        explanation: "4 is even and calls power(3, 2); 2 calls power(3, 1); 1 is odd and calls power(3, 0). Each entry line is indented one level deeper than its caller.",
        rows: [["exponent", [5, 4, 2, 1, 0]], ["depth", [0, 1, 2, 3, 4]]],
      },
      {
        label: "Base case returns",
        explanation: "power(3, 0) returns 1. The finally block lowers depth, and wrapper prints = 1 with the indent it saved on entry, lining up under its call.",
        rows: [["exponent", [5, 4, 2, 1, 0]], ["result", ["-", "-", "-", "-", 1]]],
      },
      {
        label: "Unwind the results",
        explanation: "Each return prints at its own call's indent: power(3, 1) is 3 times 1, power(3, 2) is 3 squared, and power(3, 4) is 9 squared.",
        rows: [["exponent", [5, 4, 2, 1, 0]], ["result", ["-", 81, 9, 3, 1]]],
      },
      {
        label: "Outer call finishes",
        explanation: "power(3, 5) is 3 times 81, so = 243 prints with no indent. The try/finally keeps depth correct even when a call raises.",
        rows: [["exponent", [5, 4, 2, 1, 0]], ["result", [243, 81, 9, 3, 1]]],
      },
    ],
    similar: ["ext-python-nested-box-weights", "ext-python-assembly-costs", "ext-python-nested-rollback"],
  },
  {
    topicId: "python-async-typing-packaging",
    meta: {
      id: "ext-python-cooperative-downloads",
      title: "Interleave the Downloads",
      difficulty: "Medium",
      summary: "Run asyncio tasks that yield after every chunk and log their turns.",
      tags: ["python-micro", "asyncio", "coroutines"],
      timeComplexity: "O(c) for c chunks",
      spaceComplexity: "O(c)",
    },
    statement: "Read n, then n jobs, one per line: a name followed by the sizes of its chunks. Start every job as an asyncio task with asyncio.gather, in input order. A job handles its chunks in order: for each chunk it appends its name to a shared log, then awaits asyncio.sleep(0) to give the other tasks a turn. After its last chunk it appends its name to a finished list and returns the total size of its chunks. The event loop resumes ready tasks in the order they became ready. Print three lines, each separated by spaces: the log, the totals in input order, and the finished list. Names are distinct lowercase words, every job has at least one chunk, and there are at most 20,000 chunks in total.",
    sample: {
      stdin: "3\nann 5 3\nbo 2\ncy 1 1 1\n",
      stdout: "ann bo cy ann cy cy\n8 2 3\nbo ann cy\n",
    },
    trace: [
      {
        label: "Queue the tasks",
        explanation: "gather wraps each coroutine in a task in argument order, so the ready queue starts as ann, bo, cy. Nothing runs until main awaits gather.",
        rows: [["ready", ["ann", "bo", "cy"]]],
      },
      {
        label: "First round",
        explanation: "Each task logs its name and reaches await asyncio.sleep(0), which sends it to the back of the ready queue.",
        rows: [["ready", ["ann", "bo", "cy"]], ["log", ["ann", "bo", "cy"]]],
      },
      {
        label: "bo runs out first",
        explanation: "ann logs its second chunk. bo has no chunks left, so it appends itself to finished and returns 2 without logging. cy logs its second chunk.",
        rows: [["ready", ["ann", "cy"]], ["log", ["ann", "bo", "cy", "ann", "cy"]], ["done", ["bo"]]],
      },
      {
        label: "ann, then cy finish",
        explanation: "ann finishes with a total of 8. cy logs its third chunk on the same round and finishes on its next turn with a total of 3.",
        rows: [["log", ["ann", "bo", "cy", "ann", "cy", "cy"]], ["done", ["bo", "ann", "cy"]]],
      },
      {
        label: "Report in input order",
        explanation: "gather returns 8, 2 and 3 in argument order even though bo finished first. The finished list records the real completion order.",
        rows: [["totals", [8, 2, 3]], ["done", ["bo", "ann", "cy"]]],
      },
    ],
    similar: ["ext-python-typed-min-stacks", "ext-python-install-order", "ext-python-sensor-batches"],
  },
  {
    topicId: "python-async-typing-packaging",
    meta: {
      id: "ext-python-typed-min-stacks",
      title: "Two Typed Min-Stacks",
      difficulty: "Easy",
      summary: "Reuse one generic MinStack class for an int stack and a str stack.",
      tags: ["python-micro", "typing", "generics", "stack"],
      timeComplexity: "O(1) per command",
      spaceComplexity: "O(q)",
    },
    statement: "Read q, then q commands, one per line. Each command starts with i for the integer stack or s for the string stack, followed by push x, pop or min. push x adds x to that stack, as an integer for i and as a lowercase word for s. pop removes and prints the top item, and min prints the smallest item in that stack; both print empty when the stack has no items. Integers compare by value and words alphabetically. Write a single MinStack(Generic[T]) class whose push, pop and min each take constant time, and use it for both stacks. q is at most 100,000 and every integer is between -10^9 and 10^9.",
    sample: {
      stdin: "8\ni push 10\ni push 9\ns push pear\ns push fig\ni min\ns min\ns pop\ns min\n",
      stdout: "9\nfig\nfig\npear\n",
    },
    trace: [
      {
        label: "Push two integers",
        explanation: "Every entry stores the pushed value together with the smallest value at or below it. 10 enters as the pair 10, 10, and 9 is smaller, so its pair is 9, 9.",
        rows: [["i value", [10, 9]], ["i min", [10, 9]]],
      },
      {
        label: "Push two words",
        explanation: "words is the same class with T bound to str. fig sorts before pear, so the top pair of the string stack is fig, fig.",
        rows: [["s value", ["pear", "fig"]], ["s min", ["pear", "fig"]]],
      },
      {
        label: "Answer both mins",
        explanation: "i min reads 9 and s min reads fig straight from the top pairs, without scanning either stack.",
        rows: [["i min", [10, 9]], ["s min", ["pear", "fig"]], ["output", [9, "fig"]]],
      },
      {
        label: "Pop, then min again",
        explanation: "s pop removes and prints fig. The pair below it is pear, pear, so the next s min prints pear.",
        rows: [["s value", ["pear"]], ["s min", ["pear"]], ["output", [9, "fig", "fig", "pear"]]],
      },
    ],
    similar: ["ext-python-undo-redo", "ext-python-cooperative-downloads", "ext-python-install-order"],
  },
  {
    topicId: "python-async-typing-packaging",
    meta: {
      id: "ext-python-install-order",
      title: "Order the Package Installs",
      difficulty: "Medium",
      summary: "Parse a TOML dependency table and print a dependencies-first install order.",
      tags: ["python-micro", "tomllib", "topological-sort", "heap"],
      timeComplexity: "O((p + d) log p)",
      spaceComplexity: "O(p + d)",
    },
    statement: "Read a TOML document from standard input. Its [packages] table maps each package name to an array of the package names it depends on. Parse it with tomllib, then print an install order, separated by spaces, in which every package comes after all of its dependencies; whenever several packages are ready, install the one whose name sorts first. If any dependency is not a key of the table, print missing followed by the first such name in sorted order instead. Otherwise, if the dependencies form a cycle so that no order exists, print cycle. Names are lowercase words that may contain hyphens, and there are at most 10,000 packages and 50,000 dependency entries.",
    sample: {
      stdin: "[packages]\napp = [\"web\", \"db\"]\nweb = [\"http\", \"json\"]\ndb = []\nhttp = [\"json\"]\njson = []\n",
      stdout: "db json http web app\n",
    },
    trace: [
      {
        label: "Parse the TOML",
        explanation: "tomllib.loads turns the packages table into a dict of lists, such as web mapped to http and json. Every dependency is also a key, so nothing is missing.",
        rows: [["package", ["app", "web", "db", "http", "json"]], ["needs", [2, 2, 0, 1, 0]]],
      },
      {
        label: "Seed the heap",
        explanation: "db and json depend on nothing, so both start in a min-heap. The heap always hands out the ready name that sorts first.",
        rows: [["heap", ["db", "json"]], ["order", ["-"]]],
      },
      {
        label: "Install db and json",
        explanation: "Installing db lowers app to 1. Installing json lowers http to 0 and web to 1, so http joins the heap.",
        rows: [["heap", ["http"]], ["order", ["db", "json"]]],
      },
      {
        label: "Install http",
        explanation: "http is the only ready package. Installing it lowers web to 0, so web is pushed next.",
        rows: [["heap", ["web"]], ["order", ["db", "json", "http"]]],
      },
      {
        label: "Finish with app",
        explanation: "Installing web lowers app to 0, and app is installed last. All five packages are placed, so there is no cycle and the order prints.",
        rows: [["order", ["db", "json", "http", "web", "app"]]],
      },
      {
        label: "When a cycle remains",
        explanation: "If the heap empties while some packages still wait, those packages wait on each other, so the program prints cycle instead of a partial order.",
        rows: [["placed", [5]], ["packages", [5]]],
      },
    ],
    similar: ["ext-python-workshop-order", "ext-python-typed-min-stacks", "ext-python-cooperative-downloads"],
  },
] satisfies readonly CoursePractice[];
