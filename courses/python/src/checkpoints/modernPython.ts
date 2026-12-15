import type { ChapterCheckpoint } from './types.js';

export const modernPythonCheckpoints = [
  {
    topicId: "python-iterators-resources",
    id: "python-iterators-resources-checkpoint",
    title: "Iterators, Context Managers & Decorators checkpoint",
    summary: "Trace lazy generators, spent iterators, with-statement exits, and stacked decorators.",
    contentVersion: "1.0.0",
    estimatedMinutes: 6,
    learningObjectives: [
      "Predict when a generator body runs and what a spent generator yields on a second pass.",
      "Trace cleanup through with blocks and the call order through stacked decorators.",
    ],
    questions: [
      {
        id: "python-iterators-resources-lazy-body",
        prompt: 'def gen(): print("body"); yield 1. What does g = gen(); print("made"); print(next(g)) write?',
        choices: [
          { label: "body, then made, then 1" },
          { label: "made, then body, then 1", correct: true },
          { label: "made, then 1" },
          { label: "body, then 1, then made" },
        ],
        explain: "Calling a generator function only builds the generator, so made prints first. The first next(g) then runs the body up to the yield: body prints, and 1 is handed back and printed.",
      },
      {
        id: "python-iterators-resources-spent-generator",
        prompt: "squares = (n * n for n in range(4)). What does print(sum(squares), len(list(squares))) write?",
        choices: [
          { label: "14 4" },
          { label: "30 4" },
          { label: "14 0", correct: true },
          { label: "14 14" },
        ],
        explain: "sum consumes the generator expression: 0 + 1 + 4 + 9 = 14. A generator is one-pass, so list(squares) afterwards is empty and its length is 0.",
      },
      {
        id: "python-iterators-resources-exit-propagates",
        prompt: "A with Tracker(): block raises ValueError. Tracker's exit method prints close and returns False. What happens?",
        choices: [
          { label: "close is skipped and the ValueError propagates" },
          { label: "The ValueError is swallowed and close prints" },
          { label: "close prints and the block runs a second time" },
          { label: "close prints, then the ValueError propagates", correct: true },
        ],
        explain: "The exit method runs on every way out of a with block, including an exception. Returning a false value tells Python not to suppress it, so the ValueError continues after close prints.",
      },
      {
        id: "python-iterators-resources-cleanup-after-yield",
        prompt: '@contextmanager def opened(log): log.append("open"); yield; log.append("close"). If the with block raises, what is log after?',
        choices: [
          { label: "['open', 'close']" },
          { label: "['open']", correct: true },
          { label: "['close']" },
          { label: "[]" },
        ],
        explain: "The exception is thrown into the generator at the yield, so the line after it never runs. Wrapping the yield in try/finally is what makes the cleanup run on errors too.",
      },
      {
        id: "python-iterators-resources-stacked-decorators",
        prompt: 'tag(label) wraps a result in <label>...</label>. @tag("b") sits above @tag("i") on def hi(): return "x". What does hi() return?',
        choices: [
          { label: "<i><b>x</b></i>" },
          { label: "<b>x</b><i>x</i>" },
          { label: "<b><i>x</i></b>", correct: true },
          { label: "<b><i>x</b></i>" },
        ],
        explain: "Decorators apply bottom-up: tag(\"i\") wraps hi first, then tag(\"b\") wraps that wrapper. Calling hi runs the outer b wrapper, which calls the i wrapper inside it.",
      },
      {
        id: "python-iterators-resources-wraps-name",
        prompt: "counted returns its inner function wrapper and does not use functools.wraps. After @counted on def add, which name does add report?",
        choices: [
          { label: "wrapper", correct: true },
          { label: "add" },
          { label: "counted" },
          { label: "counted.add" },
        ],
        explain: "@counted rebinds add to the function counted returns, and that function is named wrapper. functools.wraps copies the original name and docstring onto the wrapper; without it they are lost.",
      },
    ],
  },
  {
    topicId: "python-async-typing-packaging",
    id: "python-async-typing-packaging-checkpoint",
    title: "Async, Typing & Packaging checkpoint",
    summary: "Check coroutine objects, gather order, blocking calls, TypeVar contracts, venvs, and pyproject.toml.",
    contentVersion: "1.0.0",
    estimatedMinutes: 6,
    learningObjectives: [
      "Predict when coroutines run, how gather orders results, and what blocks the event loop.",
      "Read TypeVar generics as checker contracts and set up a project with a venv and pyproject.toml.",
    ],
    questions: [
      {
        id: "python-async-typing-packaging-coroutine-object",
        prompt: "async def answer(): return 42. What is value after value = answer(), with no await?",
        choices: [
          { label: "42" },
          { label: "A finished Future whose result is 42 already" },
          { label: "A coroutine object that has not run yet", correct: true },
          { label: "A Task that is already running" },
        ],
        explain: "Calling an async function builds a coroutine object and runs none of its body. It runs only when awaited or wrapped in a task; otherwise Python warns that it was never awaited.",
      },
      {
        id: "python-async-typing-packaging-gather-order",
        prompt: 'slow() sleeps 0.2 s and returns "s"; fast() sleeps 0.1 s and returns "f". What does await asyncio.gather(slow(), fast()) return?',
        choices: [
          { label: "['f', 's']" },
          { label: "['s', 'f']", correct: true },
          { label: "'f'" },
          { label: "['s']" },
        ],
        explain: "fast finishes first, but gather always lists results in the order its awaitables were passed. Use asyncio.as_completed when you need results in finishing order.",
      },
      {
        id: "python-async-typing-packaging-blocking-sleep",
        prompt: "Three tasks run under gather, and each calls time.sleep(1) instead of await asyncio.sleep(1). About how long does gather take?",
        choices: [
          { label: "About 1 second, because async def runs them on threads" },
          { label: "About 0 seconds: time.sleep is skipped" },
          { label: "About 3 seconds: each sleep blocks the loop", correct: true },
          { label: "It raises RuntimeError at the first sleep" },
        ],
        explain: "All tasks share one thread, and time.sleep never awaits, so the event loop cannot switch tasks while it blocks. The three sleeps run one after another.",
      },
      {
        id: "python-async-typing-packaging-interleave",
        prompt: "worker(name, steps) appends name, then awaits asyncio.sleep(0), once per step. What log does gather(worker(\"a\", 2), worker(\"b\", 1)) build?",
        choices: [
          { label: "a a b" },
          { label: "b a a" },
          { label: "a b" },
          { label: "a b a", correct: true },
        ],
        explain: "gather starts a, then b. Each await sleep(0) sends the running task to the back of the ready queue, so the turns alternate: a, b, then a's second step.",
      },
      {
        id: "python-async-typing-packaging-typevar-runtime",
        prompt: "def first_or(items: list[T], default: T) -> T returns items[0] or the default. What does first_or([\"a\"], 5) do at run time?",
        choices: [
          { label: "Raises TypeError: 5 is not a str" },
          { label: "Returns 5, the default, because the types differ" },
          { label: "Refuses to import the module" },
          { label: "Returns \"a\"; hints are not checked at run time", correct: true },
        ],
        explain: "Python stores annotations but never enforces them, so the call runs normally and returns the first item. Mismatched types are reported only by a static checker such as mypy or pyright.",
      },
      {
        id: "python-async-typing-packaging-generic-class",
        prompt: "class Box(Generic[T]) is built as Box(item). Which annotation tells a type checker that a box holds ints?",
        choices: [
          { label: "box: Box[int] = Box(3)", correct: true },
          { label: "box: Box(int) = Box(3)" },
          { label: "box: Generic[int] = Box(3)" },
          { label: "box: Box[T] = Box(3)" },
        ],
        explain: "Subscripting the generic class with a concrete type fixes T for that variable. A call is not a type, Generic is only a base class, and T outside the class or a generic function binds to nothing.",
      },
      {
        id: "python-async-typing-packaging-venv",
        prompt: "Which command creates a virtual environment in a .venv folder for the current project?",
        choices: [
          { label: "pip install venv .venv" },
          { label: "python3 -m venv .venv", correct: true },
          { label: "python3 -m pip freeze .venv" },
          { label: "source .venv/bin/python" },
        ],
        explain: "The standard-library venv module creates the folder with its own interpreter and site-packages. Activate it, then install with python -m pip so packages land inside it.",
      },
      {
        id: "python-async-typing-packaging-pyproject",
        prompt: "In pyproject.toml, which entry lists the packages pip installs with the project so that it can run?",
        choices: [
          { label: "requires in the [build-system] table" },
          { label: "build-backend in [build-system]" },
          { label: "dependencies in the [project] table", correct: true },
          { label: "the names under [project.scripts]" },
        ],
        explain: "build-system requires names the tools needed to build the package, not to run it. Runtime requirements go in the dependencies array of the project table, and project.scripts maps command names to functions.",
      },
    ],
  },
] satisfies readonly ChapterCheckpoint[];
