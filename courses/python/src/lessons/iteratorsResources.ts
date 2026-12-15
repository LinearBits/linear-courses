import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/sdk/micro-coding-authoring';

export const iteratorsResourcesTopic: MicroCodingTopicSpec = {
    id: 'python-iterators-resources',
    title: 'Iterators, Context Managers & Decorators',
    summary: 'Lazy generators, the iterator protocol, with-statement cleanup, and function wrappers.',
  };

export const iteratorsResourcesLessons: MicroCodingLessonSpec[] = [
  {
    id: 'python-micro-generators-iterators',
    topicId: 'python-iterators-resources',
    title: 'Generators hand out values one next() at a time',
    summary: 'Pause a function at each yield, pull values with next, and notice when a one-pass stream is spent.',
    estimatedMinutes: 9,
    tags: ['generators', 'iterators', 'yield', 'lazy-evaluation'],
    intro:
      'An iterator is any object that returns its next value from `next()` and raises `StopIteration` when it runs out. A function containing `yield` builds one for you: calling it runs none of its body, and each `next()` resumes the body until the following `yield`. Generators therefore produce values lazily and only once.',
    syntax: [
      ['`yield value`', 'Hand one value to the caller and pause here.'],
      ['`next(gen)` / `next(gen, default)`', 'Resume to the next yield; the default replaces StopIteration.'],
      ['`(n * n for n in values)`', 'Build a lazy generator expression.'],
      ['`yield from rows`', 'Delegate to another iterable, value by value.'],
      ['`islice(gen, k)`', 'Take at most k values without building a list.'],
      ['`iter(values)`', 'Get a fresh one-pass iterator over a collection.'],
    ],
    code: `from itertools import islice


def countdown(start: int):
    print("start", start)
    while start > 0:
        yield start
        start -= 1


def running_totals(values):
    total = 0
    for value in values:
        total += value
        yield total


def flatten(rows):
    for row in rows:
        yield from row


gen = countdown(3)
print(type(gen).__name__)
print(next(gen), next(gen))
print(list(gen), list(gen))

squares = (n * n for n in range(1, 6))
print(sum(squares), sum(squares))

print(list(running_totals([3, 1, 4])))
print(list(islice(flatten([[1, 2], [], [3, 4, 5]]), 4)))

stream = iter([10, 20])
print(next(stream), next(stream), next(stream, "done"))
`,
    expectedStdout: 'generator\nstart 3\n3 2\n[1] []\n55 0\n[3, 4, 8]\n[1, 2, 3, 4]\n10 20 done\n',
    challenge:
      'Write `def pairs(values)` that yields `(values[i], values[i + 1])` for neighbouring items, then print `list(pairs([1, 4, 9]))`.',
    seenIn:
      'streaming input parsers, running totals, chunked batches, tree and graph walks, and pipelines over large files',
    variations: [
      'Wrap a generator in `list()` only when you really need every value at once, or need to read it twice.',
      'Use `enumerate`, `zip`, `itertools.accumulate` and `itertools.chain` before writing a generator by hand.',
      'Return early from a generator to end the stream; the caller sees StopIteration, not the returned value.',
      'Implement `__iter__` and `__next__` on a class when the iterator needs extra methods or state that callers inspect.',
    ],
    warning:
      'A generator is spent after one pass: a second `sum`, `list` or `for` over it silently sees nothing. Rebuild it, or store the values in a list first.',
    keyPoints: [
      'Calling a generator function runs none of its body until the first next().',
      'Each next() resumes after the previous yield and stops at the following one.',
      'Generators and iterators are one-pass: once exhausted they stay empty.',
    ],
  },
  {
    id: 'python-micro-context-managers',
    topicId: 'python-iterators-resources',
    title: 'Context managers pair setup with guaranteed cleanup',
    summary: 'Use with to run __enter__ and __exit__ around a block, even when the block raises.',
    estimatedMinutes: 9,
    tags: ['context-managers', 'with', 'contextlib', 'cleanup'],
    intro:
      'A `with` statement calls the manager\'s `__enter__` before the block and its `__exit__` after it, whether the block finishes, returns, or raises. `__exit__` receives the exception, if any, and returning a true value swallows it. `contextlib.contextmanager` turns a generator with one `yield` into a manager: code before the yield is setup, code after it is cleanup.',
    syntax: [
      ['`with manager as value:`', 'Bind what `__enter__` returns, run the block, then call `__exit__`.'],
      ['`def __exit__(self, exc_type, exc, tb)`', 'Receive the exception type, value and traceback, or three Nones.'],
      ['`return False` from `__exit__`', 'Let any exception continue after cleanup.'],
      ['`@contextmanager` + `yield`', 'Setup before the yield, cleanup after it.'],
      ['`try: yield ... finally: cleanup`', 'Run the cleanup even when the block raises.'],
      ['`with suppress(ZeroDivisionError):`', 'Ignore one named exception type on purpose.'],
    ],
    code: `from contextlib import contextmanager, suppress


class Tracker:
    def __init__(self, name: str) -> None:
        self.name = name
        self.open = False

    def __enter__(self) -> "Tracker":
        self.open = True
        print("open", self.name)
        return self

    def __exit__(self, exc_type, exc, tb) -> bool:
        self.open = False
        print("close", self.name, exc_type.__name__ if exc_type else None)
        return False


@contextmanager
def section(log: list[str], label: str):
    log.append(f"> {label}")
    try:
        yield len(log)
    finally:
        log.append(f"< {label}")


with Tracker("a") as tracker:
    print("inside", tracker.open)
print("after", tracker.open)

try:
    with Tracker("b"):
        raise ValueError("bad row")
except ValueError as error:
    print("caught", error)

log: list[str] = []
with section(log, "outer") as depth:
    with section(log, "inner"):
        log.append(f"work at {depth}")
print(log)

with suppress(ZeroDivisionError):
    print(1 / 0)
print("suppressed")
`,
    expectedStdout: 'open a\ninside True\nclose a None\nafter False\nopen b\nclose b ValueError\ncaught bad row\n[\'> outer\', \'> inner\', \'work at 1\', \'< inner\', \'< outer\']\nsuppressed\n',
    challenge:
      'Make `Tracker.__exit__` return True, run the "b" block again without the try, and predict which lines print.',
    seenIn:
      'files and sockets, locks, database transactions, temporary settings, timers, and test fixtures',
    variations: [
      'Open files with `with open(path) as handle:` so the file closes even when parsing fails.',
      'Stack several managers in one statement: `with lock, open(path) as handle:` exits them in reverse order.',
      'Use `contextlib.ExitStack` when the number of resources is only known at run time.',
      'Restore temporary state in the cleanup, such as a saved setting or a snapshot of a dictionary.',
    ],
    warning:
      'In a @contextmanager generator, cleanup written after a bare `yield` is skipped when the block raises. Put it in `finally`, as `section` does.',
    keyPoints: [
      'with always calls __exit__, on success and on failure.',
      '__exit__ swallows the exception only when it returns a true value.',
      'A @contextmanager generator needs try/finally around its yield to clean up after errors.',
    ],
  },
  {
    id: 'python-micro-decorators',
    topicId: 'python-iterators-resources',
    title: 'Decorators wrap a function and return its replacement',
    summary: 'Write wrappers with *args, keep metadata with wraps, pass decorator arguments, and stack them.',
    estimatedMinutes: 10,
    tags: ['decorators', 'closures', 'functools', 'higher-order-functions'],
    intro:
      'A decorator is a function that takes a function and returns another one. `@counted` above `def add` is shorthand for `add = counted(add)`, so every later call goes through the wrapper. The wrapper is a closure: it remembers the original function and can run code before and after it. A decorator that takes arguments is a factory that returns the real decorator.',
    syntax: [
      ['`@decorator` above `def f`', 'Same as `f = decorator(f)` after the definition.'],
      ['`def wrapper(*args, **kwargs):`', 'Accept any call and forward it unchanged.'],
      ['`@wraps(func)`', 'Copy `__name__`, `__doc__` and more onto the wrapper.'],
      ['`@retry(times=3)`', 'Call the factory first; its result decorates the function.'],
      ['Two stacked decorators', 'The one nearest `def` wraps first and ends up innermost.'],
    ],
    code: `from functools import wraps


def counted(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return func(*args, **kwargs)

    wrapper.calls = 0
    return wrapper


def retry(times: int):
    def decorate(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return func(*args, **kwargs)
                except ValueError as error:
                    print(f"attempt {attempt} failed: {error}")
            return None

        return wrapper

    return decorate


def tag(label: str):
    def decorate(func):
        @wraps(func)
        def wrapper():
            return f"<{label}>{func()}</{label}>"

        return wrapper

    return decorate


@counted
def add(left: int, right: int) -> int:
    """Return the sum."""
    return left + right


replies = ["busy", "busy", "ok"]


@retry(times=3)
def fetch() -> str:
    reply = replies.pop(0)
    if reply != "ok":
        raise ValueError(reply)
    return reply


@tag("b")
@tag("i")
def hello() -> str:
    return "hi"


print(add(2, 3), add(4, 5), add.calls)
print(add.__name__, add.__doc__)
print(fetch())
print(hello())
`,
    expectedStdout: '5 9 2\nadd Return the sum.\nattempt 1 failed: busy\nattempt 2 failed: busy\nok\n<b><i>hi</i></b>\n',
    challenge:
      'Remove `@wraps(func)` from `counted` and predict what `print(add.__name__, add.__doc__)` writes.',
    seenIn:
      'memoization with functools.cache, retries, logging and tracing, timing, access checks, and route registration in web frameworks',
    variations: [
      'Use `functools.cache` or `functools.lru_cache` instead of writing a memoizing decorator by hand.',
      'Store per-function state on the wrapper, as `calls` does, or in a variable captured by the closure.',
      'Use `@staticmethod`, `@classmethod` and `@property`: they are decorators from the standard library too.',
      'Keep decorators thin: when a wrapper needs many options, a plain helper function is often clearer.',
    ],
    warning:
      'Without `@wraps(func)`, the decorated function reports the wrapper\'s name and loses its docstring, which confuses tracebacks, logs and tools that look functions up by name.',
    keyPoints: [
      '@decorator rebinds the name to whatever the decorator returns.',
      'A wrapper forwards *args and **kwargs and returns the wrapped result.',
      'The decorator nearest the def is applied first and runs innermost.',
    ],
  },
];
