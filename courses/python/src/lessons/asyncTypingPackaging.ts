import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/sdk/micro-coding-authoring';

export const asyncTypingPackagingTopic: MicroCodingTopicSpec = {
    id: 'python-async-typing-packaging',
    title: 'Async, Typing & Packaging',
    summary: 'Cooperative asyncio tasks, TypeVar generics, virtual environments, and pyproject.toml.',
  };

export const asyncTypingPackagingLessons: MicroCodingLessonSpec[] = [
  {
    id: 'python-micro-async-await',
    topicId: 'python-async-typing-packaging',
    title: 'async and await switch tasks at every await',
    summary: 'Run coroutines with asyncio.run, interleave them with gather, and bound a wait with a timeout.',
    estimatedMinutes: 10,
    tags: ['async', 'asyncio', 'coroutines', 'concurrency'],
    intro:
      'Calling an `async def` function runs none of its body: it returns a coroutine object. The asyncio event loop drives coroutines on a single thread, and a task gives up control only at an `await`. `asyncio.gather` runs several coroutines as tasks and returns their results in argument order, so waiting on many slow operations overlaps them instead of adding them up.',
    syntax: [
      ['`async def fetch(): ...`', 'Define a coroutine function.'],
      ['`asyncio.run(main())`', 'Start an event loop, run main to completion, then close the loop.'],
      ['`await asyncio.sleep(0)`', 'Pause this task and let every ready task take a turn.'],
      ['`await asyncio.gather(a(), b())`', 'Run both concurrently; results come back in argument order.'],
      ['`asyncio.create_task(coro)`', 'Schedule a coroutine now and await its result later.'],
      ['`await asyncio.wait_for(coro, timeout=0.5)`', 'Cancel the coroutine and raise TimeoutError when time runs out.'],
    ],
    code: `import asyncio


async def worker(name: str, steps: int, log: list[str]) -> int:
    for step in range(steps):
        log.append(f"{name}{step}")
        await asyncio.sleep(0)
    return steps * 10


async def main() -> None:
    log: list[str] = []
    results = await asyncio.gather(worker("a", 3, log), worker("b", 2, log))
    print(results)
    print(" ".join(log))

    pending = worker("c", 1, log)
    print(type(pending).__name__)
    print(await pending)

    task = asyncio.create_task(worker("d", 2, log))
    print(task.done())
    print(await task, task.done())

    try:
        await asyncio.wait_for(asyncio.sleep(5), timeout=0.01)
    except TimeoutError:
        print("timed out")


asyncio.run(main())
`,
    expectedStdout: '[30, 20]\na0 b0 a1 b1 a2\ncoroutine\n10\nFalse\n20 True\ntimed out\n',
    challenge:
      'Give worker "b" four steps instead of two and predict the new log line before you run it.',
    seenIn:
      'concurrent network calls, web servers and crawlers, chat and websocket handlers, and rate-limited API clients',
    variations: [
      'Use `async with` and `async for` for resources and streams whose setup or next value must be awaited.',
      'Use `asyncio.Queue` to hand work from producer tasks to consumer tasks.',
      'Run blocking or CPU-heavy work with `await asyncio.to_thread(func, *args)` so the loop keeps serving other tasks.',
      'Prefer `asyncio.timeout(seconds)` (Python 3.11+) as an `async with` block when several awaits share one deadline.',
    ],
    warning:
      'A coroutine that calls a blocking function such as `time.sleep` or a synchronous HTTP request freezes the whole event loop: no other task runs until it returns. Await an async version or move the call to a thread.',
    keyPoints: [
      'Calling an async function builds a coroutine; only await or a task runs it.',
      'Tasks switch only at await points, on a single thread.',
      'gather returns results in argument order, whatever order the tasks finish in.',
    ],
  },
  {
    id: 'python-micro-typing-generics',
    topicId: 'python-async-typing-packaging',
    title: 'Type hints and TypeVar generics describe reusable contracts',
    summary: 'Annotate containers and optional values, then write one generic function and class with TypeVar.',
    estimatedMinutes: 9,
    tags: ['typing', 'type-hints', 'generics', 'typevar'],
    intro:
      'Type hints document what a function accepts and returns, and checkers such as mypy or pyright verify them before the program runs. Python itself stores hints in `__annotations__` but never enforces them. A `TypeVar` is a placeholder type: `first_or(items: list[T], default: T) -> T` promises that the result has the same type as the items, whatever that type is, and `Generic[T]` makes a class such as `Stack[str]` reusable for any element type.',
    syntax: [
      ['`list[int]`, `dict[str, list[int]]`', 'Built-in collections take element types directly (3.9+).'],
      ['`int | None`', 'A value that may be missing (3.10+).'],
      ['`T = TypeVar("T")`', 'Declare a type placeholder once per module.'],
      ['`def first_or(items: list[T], default: T) -> T`', 'Tie the result type to the argument types.'],
      ['`class Stack(Generic[T]):`', 'A container whose element type is chosen per use, as in `Stack[str]`.'],
      ['`def first_or[T](items: list[T], default: T) -> T`', 'The same function in Python 3.12 syntax, with no TypeVar line.'],
    ],
    code: `from typing import Generic, TypeVar

T = TypeVar("T")


def first_or(items: list[T], default: T) -> T:
    return items[0] if items else default


class Stack(Generic[T]):
    def __init__(self) -> None:
        self._items: list[T] = []

    def push(self, item: T) -> None:
        self._items.append(item)

    def pop(self) -> T | None:
        return self._items.pop() if self._items else None


def group_by_length(words: list[str]) -> dict[int, list[str]]:
    groups: dict[int, list[str]] = {}
    for word in words:
        groups.setdefault(len(word), []).append(word)
    return groups


print(first_or([3, 1], 0), first_or([], "none"))

names: Stack[str] = Stack()
names.push("ada")
names.push("bob")
print(names.pop(), names.pop(), names.pop())

print(group_by_length(["hi", "go", "sun"]))
print(first_or.__annotations__["return"], first_or.__annotations__["items"])

names.push(42)  # a type checker rejects this line; Python runs it
print(names.pop() + 1)
`,
    expectedStdout: '3 none\nbob ada None\n{2: [\'hi\', \'go\'], 3: [\'sun\']}\n~T list[~T]\n43\n',
    challenge:
      'Add `def last_or(items: list[T], default: T) -> T` and print `last_or([], 0)` and `last_or(["x", "y"], "")`.',
    seenIn:
      'library APIs, data-class records, generic containers and caches, and code that mypy or pyright checks in CI',
    variations: [
      'Bound a TypeVar, as in `H = TypeVar("H", bound=Hashable)`, when the code relies on behaviour every argument must have.',
      'Use `Sequence[T]` or `Iterable[T]` from `collections.abc` for parameters that only read, so tuples and generators are accepted too.',
      'Python 3.12 writes `class Stack[T]:` and `def first_or[T](...)` without a separate TypeVar; both spellings run in Linear Pad.',
      'Use `typing.Protocol` when any object with the right methods should be accepted, without inheritance.',
    ],
    warning:
      'Hints are not checks. `names.push(42)` on a `Stack[str]` runs without complaint and the bug surfaces later; only a type checker, or an explicit isinstance test, catches it.',
    keyPoints: [
      'Python records annotations but does not enforce them at run time.',
      'A TypeVar links argument and result types across one call.',
      'Generic[T] lets one class serve Stack[int], Stack[str] and more.',
    ],
  },
  {
    id: 'python-micro-packaging-venv',
    topicId: 'python-async-typing-packaging',
    title: 'Virtual environments and pyproject.toml package a project',
    summary: 'Isolate dependencies in a venv, install with pip, and read the project table that names a package.',
    estimatedMinutes: 9,
    tags: ['packaging', 'venv', 'pip', 'pyproject'],
    intro:
      'A virtual environment is a folder with its own Python launcher and `site-packages`, so each project installs its own dependency versions without touching the system Python. `pyproject.toml` describes the project: the `[build-system]` table names the tool that builds it, and the `[project]` table holds its name, version, supported Python versions, dependencies and command-line entry points. Linear Pad cannot create environments or install packages, so the lab reads a pyproject file with the standard-library `tomllib` parser instead.',
    syntax: [
      ['`python3 -m venv .venv`', 'Create an environment in the .venv folder.'],
      ['`source .venv/bin/activate`', 'Use it in this shell (`.venv\\Scripts\\activate` on Windows).'],
      ['`python -m pip install -e .`', 'Install the project in editable mode with its dependencies.'],
      ['`python -m pip freeze > requirements.txt`', 'Record the exact installed versions.'],
      ['`dependencies = ["rich"]`', 'Runtime requirements in the [project] table.'],
      ['`[project.scripts]`', 'Map a command name to a `module:function` entry point.'],
    ],
    code: `import tomllib

PYPROJECT = """
[build-system]
requires = ["setuptools>=68"]
build-backend = "setuptools.build_meta"

[project]
name = "grid-tools"
version = "0.3.1"
requires-python = ">=3.12"
dependencies = ["requests>=2.31", "rich"]

[project.optional-dependencies]
test = ["pytest>=8"]

[project.scripts]
grid-tools = "grid_tools.cli:main"
"""

config = tomllib.loads(PYPROJECT)
project = config["project"]
print(project["name"], project["version"], project["requires-python"])
print(len(project["dependencies"]), project["dependencies"][0])
print(sorted(project["optional-dependencies"]))

module, function = project["scripts"]["grid-tools"].split(":")
print(module, function)
print(config["build-system"]["build-backend"])
`,
    expectedStdout: 'grid-tools 0.3.1 >=3.12\n2 requests>=2.31\n[\'test\']\ngrid_tools.cli main\nsetuptools.build_meta\n',
    challenge:
      'Add a `dev = ["mypy"]` optional group and print the sorted group names again.',
    seenIn:
      'every installable library and CLI tool, CI pipelines, Docker images, and reproducible research environments',
    variations: [
      'Run tools as `python -m pip` and `python -m pytest` so they belong to the active interpreter.',
      'Pin exact versions in a lock or requirements file for deployments; keep ranges such as `>=2.31` in pyproject.toml.',
      'Use a `src/` layout so tests import the installed package rather than the folder they happen to run from.',
      'Check `sys.prefix != sys.base_prefix` to tell whether code is running inside a virtual environment.',
    ],
    warning:
      'Running `pip install` without an active environment can modify the system or Homebrew Python, which newer distributions refuse as an externally managed environment. Create and activate a venv first.',
    keyPoints: [
      'A venv isolates one project\'s interpreter and installed packages.',
      'pyproject.toml declares how to build the project and what it needs.',
      'tomllib (3.11+) parses TOML into ordinary dictionaries and lists.',
    ],
  },
];
