import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for the Iterators, Context Managers & Decorators and Async, Typing & Packaging chapters. */
export const PYTHON_MICRO_MODERN: Record<string, NotebookLessonContent> = {
  'python-micro-generators-iterators': {
    definition: {
      keyword: 'GENERATOR',
      examples: ['yield start', 'next(gen, "done")', '(n * n for n in range(1, 6))', 'yield from row'],
    },
    anatomy: {
      title: 'Anatomy of a generator',
      lines: [
        { code: 'def countdown(start: int):', note: 'yield inside = generator', tone: 'pink' },
        { code: '    print("start", start)', note: 'runs at the first next()', tone: 'blue' },
        { code: '    while start > 0:' },
        { code: '        yield start', note: 'hand over, then pause', tone: 'green' },
        { code: '        start -= 1', note: 'resumes here next time', tone: 'orange' },
        { code: 'gen = countdown(3)', note: 'nothing printed yet!', tone: 'purple' },
      ],
      caption: 'Calling the function only builds the generator; each next() runs it to the following yield.',
    },
    verbFlow: {
      title: 'Pulling values one at a time',
      format: 'build → next twice → drain',
      verbs: [
        { verb: 'build', value: 'countdown(3)', render: 'generator', tone: 'purple' },
        { verb: 'next twice', value: 'next(gen), next(gen)', render: 'start 3, then 3 2', tone: 'blue' },
        { verb: 'drain', value: 'list(gen)', render: '[1]', tone: 'orange' },
      ],
      output: '[1] []',
      caption: 'The second list(gen) is empty: the generator was already spent.',
    },
    comic: {
      title: 'The vanishing squares',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'squares = (n * n for n in range(1, 6))\nprint(sum(squares))',
          output: '55',
          bubble: 'A generator expression: no list, no memory, same total!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'print(max(squares))',
          output: 'ValueError: max() iterable argument is empty',
          bubble: 'The sum already drained it. A second pass needs a list or a new generator!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'gen = countdown(3) runs. Has "start 3" been printed yet?',
          choices: [
            'Yes, the call runs the body',
            'No, the body waits for the first next()',
            'Only if gen is assigned',
            'Only in Python 2',
          ],
          answerIndex: 1,
          explanation: 'Calling a generator function returns a paused generator; its body starts at the first next().',
        },
        {
          prompt: 'stream = iter([10, 20]). What does next(stream, "done") return on the third call?',
          choices: ['20', 'None', 'It raises StopIteration', '"done"'],
          answerIndex: 3,
          explanation: 'With a default argument, next returns the default instead of raising StopIteration.',
        },
        {
          prompt: 'What does yield from row do inside flatten?',
          choices: [
            'Yields each value of row in turn',
            'Yields the whole row as one list',
            'Returns row and ends the generator',
            'Copies row into a new list first',
          ],
          answerIndex: 0,
          explanation: 'yield from delegates to the inner iterable, passing its values out one by one.',
        },
      ],
    },
  },
  'python-micro-context-managers': {
    definition: {
      keyword: 'CONTEXT MANAGER',
      examples: ['with Tracker("a") as tracker:', 'def __exit__(self, exc_type, exc, tb)', '@contextmanager', 'with suppress(ZeroDivisionError):'],
    },
    anatomy: {
      title: 'Anatomy of a with statement',
      lines: [
        { code: 'with Tracker("a") as tracker:', note: '__enter__ runs first', tone: 'pink' },
        { code: '    print("inside", tracker.open)', note: 'the guarded block', tone: 'blue' },
        { code: '# leaving the block', note: '__exit__ runs on every exit', tone: 'green' },
        { code: '@contextmanager' },
        { code: 'def section(log, label):', note: 'one yield = one block', tone: 'purple' },
        { code: '    try: yield len(log)', note: 'value bound by as', tone: 'orange' },
        { code: '    finally: log.append(...)', note: 'cleanup even on errors' },
      ],
      caption: 'Setup happens on the way in and cleanup on the way out, however the block ends.',
    },
    nestedCircles: {
      title: 'Who closes first',
      outer: 'with section(log, "outer")',
      chain: ['with section(log, "inner")', 'log.append("work at 1")'],
      aside: 'exits run inside-out',
      caption: 'The inner manager closes before the outer one: < inner, then < outer.',
    },
    comic: {
      title: 'The skipped cleanup',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: '@contextmanager\ndef opened(log):\n    log.append("open")\n    yield\n    log.append("close")',
          output: "['open', 'close']",
          bubble: 'Setup above the yield, cleanup below it. Easy!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'with opened(log):\n    raise ValueError("bad row")',
          output: "['open']  ValueError: bad row",
          bubble: 'The error jumped straight past the cleanup! It belongs in a finally around the yield.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'The block inside with Tracker("b") raises ValueError and `__exit__` returns False. What happens?',
          choices: [
            'close b prints, then the ValueError continues',
            'The ValueError is swallowed',
            '__exit__ is skipped',
            'The block runs again',
          ],
          answerIndex: 0,
          explanation: '__exit__ always runs; returning a false value lets the exception keep propagating.',
        },
        {
          prompt: 'How does `__exit__` swallow the exception from its block?',
          choices: [
            'By printing it',
            'By calling exc.clear()',
            'By returning a true value',
            'By raising StopIteration',
          ],
          answerIndex: 2,
          explanation: 'A true return value from __exit__ tells Python the exception was handled.',
        },
        {
          prompt: 'In with section(log, "outer") as depth, what is bound to depth?',
          choices: [
            'The section function',
            'The value the generator yields',
            'The log list',
            'Always None',
          ],
          answerIndex: 1,
          explanation: 'For a @contextmanager generator, as binds the value of its single yield.',
        },
      ],
    },
  },
  'python-micro-decorators': {
    definition: {
      keyword: 'DECORATOR',
      examples: ['@counted', '@wraps(func)', '@retry(times=3)', 'add = counted(add)'],
    },
    anatomy: {
      title: 'Anatomy of a decorator',
      lines: [
        { code: 'def counted(func):', note: 'takes a function', tone: 'pink' },
        { code: '    @wraps(func)', note: 'keep name and docstring', tone: 'purple' },
        { code: '    def wrapper(*args, **kwargs):', note: 'accepts any call', tone: 'blue' },
        { code: '        wrapper.calls += 1', note: 'extra work first', tone: 'orange' },
        { code: '        return func(*args, **kwargs)', note: 'then the original', tone: 'green' },
        { code: '    return wrapper', note: 'the replacement' },
      ],
      caption: '@counted above def add means add = counted(add): every call now goes through wrapper.',
    },
    verbFlow: {
      title: 'Stacked decorators apply bottom-up',
      format: 'hello → @tag("i") → @tag("b")',
      verbs: [
        { verb: 'define', value: 'hello()', render: 'hi', tone: 'blue' },
        { verb: 'wrap', value: '@tag("i")', render: '<i>hi</i>', tone: 'orange' },
        { verb: 'wrap', value: '@tag("b")', render: '<b><i>hi</i></b>', tone: 'green' },
      ],
      output: '<b><i>hi</i></b>',
      caption: 'The decorator nearest def wraps first, so its tag ends up innermost.',
    },
    comic: {
      title: 'The nameless wrapper',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'def logged(func):\n    def wrapper(*args):\n        return func(*args)\n    return wrapper',
          output: 'add(2, 3) == 5',
          bubble: 'My decorator works and the answers are right. Ship it!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'print(add.__name__, add.__doc__)',
          output: 'wrapper None',
          bubble: 'Every decorated function is now called wrapper with no docs. Add @wraps(func)!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Which line does @counted above def add stand for?',
          choices: ['counted = add(counted)', 'add = counted(add)', 'add.counted = True', 'counted(add)()'],
          answerIndex: 1,
          explanation: 'The decorator receives the function and its return value is bound to the same name.',
        },
        {
          prompt: '@retry(times=3) decorates fetch. What is retry(times=3)?',
          choices: [
            'The final wrapper',
            'A call to fetch',
            'A decorator returned by a factory',
            'A syntax error',
          ],
          answerIndex: 2,
          explanation: 'Decorator arguments mean a factory call first; it returns the decorator that wraps fetch.',
        },
        {
          prompt: '@tag("b") sits above @tag("i") on hello. What does hello() return?',
          choices: ['<b><i>hi</i></b>', '<i><b>hi</b></i>', '<b>hi</b>', '<i>hi</i>'],
          answerIndex: 0,
          explanation: 'tag("i") wraps hello first; tag("b") then wraps that result, so b is outermost.',
        },
      ],
    },
  },
  'python-micro-async-await': {
    definition: {
      keyword: 'COROUTINE',
      examples: ['async def worker(...) -> int:', 'await asyncio.sleep(0)', 'await asyncio.gather(a(), b())', 'asyncio.run(main())'],
    },
    anatomy: {
      title: 'Anatomy of cooperative tasks',
      lines: [
        { code: 'async def worker(name, steps, log):', note: 'a coroutine function', tone: 'pink' },
        { code: '    log.append(f"{name}{step}")', note: 'runs until the await', tone: 'blue' },
        { code: '    await asyncio.sleep(0)', note: 'give every other task a turn', tone: 'green' },
        { code: 'await asyncio.gather(worker("a", 3, log), ...)', note: 'results in argument order', tone: 'orange' },
        { code: 'asyncio.run(main())', note: 'one loop, one thread', tone: 'purple' },
      ],
      caption: 'Tasks share one thread and switch only where they await.',
    },
    comic: {
      title: 'The sleepy task',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'async def poll():\n    time.sleep(1)\n    return "ready"',
          output: 'ready',
          bubble: 'It is async def, so it must be running in the background!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'await asyncio.gather(poll(), poll(), poll())',
          output: 'took 3 seconds',
          bubble: 'time.sleep blocks the only thread, so nothing overlaps. Await asyncio.sleep instead!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'pending = worker("c", 1, log). What has run so far?',
          choices: [
            'The whole worker',
            'The first append only',
            'Nothing: pending is a coroutine object',
            'A new thread',
          ],
          answerIndex: 2,
          explanation: 'Calling an async function only builds a coroutine; awaiting it or wrapping it in a task runs it.',
        },
        {
          prompt: 'Worker "a" takes 3 steps and "b" takes 2. In what order does gather return their results?',
          choices: [
            '[20, 30]: b finishes first',
            '[30, 20]: argument order',
            'A random order',
            'Only the result of a',
          ],
          answerIndex: 1,
          explanation: 'gather keeps results in the order the awaitables were passed, whatever order they finish.',
        },
        {
          prompt: 'Why does the log read a0 b0 a1 b1 a2?',
          choices: [
            'Each await sleep(0) hands the turn to the other ready task',
            'asyncio sorts the log by step',
            'The tasks run on two threads',
            'append is atomic in CPython',
          ],
          answerIndex: 0,
          explanation: 'A task runs until its next await, then the loop resumes the next ready task in turn.',
        },
      ],
    },
  },
  'python-micro-typing-generics': {
    definition: {
      keyword: 'TYPE VARIABLE',
      examples: ['T = TypeVar("T")', 'def first_or(items: list[T], default: T) -> T', 'class Stack(Generic[T]):', 'names: Stack[str] = Stack()'],
    },
    anatomy: {
      title: 'Anatomy of a generic function and class',
      lines: [
        { code: 'T = TypeVar("T")', note: 'one placeholder type', tone: 'pink' },
        { code: 'def first_or(items: list[T], default: T) -> T:', note: 'same T in and out', tone: 'blue' },
        { code: 'class Stack(Generic[T]):', note: 'T chosen per use', tone: 'purple' },
        { code: '    def pop(self) -> T | None:', note: 'may be missing', tone: 'orange' },
        { code: 'names: Stack[str] = Stack()', note: 'T is str here', tone: 'green' },
        { code: 'names.push(42)', note: 'checker error, runtime ok!' },
      ],
      caption: 'Hints describe the contract for checkers; Python stores them but never enforces them.',
    },
    comic: {
      title: 'The unchecked hint',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'def double(n: int) -> int:\n    return n * 2',
          output: 'double(4) == 8',
          bubble: 'Type hints! Now Python rejects anything that is not an int.',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'print(double("ab"))',
          output: 'abab',
          bubble: 'Python ran it anyway. Only mypy or pyright reads the hint before the program runs!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does first_or([], "none") return?',
          choices: ['None', 'An empty list', '"none"', 'It raises IndexError'],
          answerIndex: 2,
          explanation: 'The list is empty, so the default comes back; T is str for this call.',
        },
        {
          prompt: 'What happens at run time after names.push(42) on a Stack[str]?',
          choices: [
            'TypeError at the push',
            'The push succeeds; hints are not enforced',
            'The 42 is converted to "42"',
            'The program will not start',
          ],
          answerIndex: 1,
          explanation: 'Python stores annotations but never checks them; a static checker would flag the line.',
        },
        {
          prompt: 'Which Python 3.12 line declares the same generic function without a TypeVar?',
          choices: [
            'def first_or(items: list, default) -> any:',
            'def first_or<T>(items: list[T], default: T) -> T:',
            'def first_or(items: list[T], default: T) -> T: T',
            'def first_or[T](items: list[T], default: T) -> T:',
          ],
          answerIndex: 3,
          explanation: 'PEP 695 (Python 3.12) declares type parameters in square brackets after the name.',
        },
      ],
    },
  },
  'python-micro-packaging-venv': {
    definition: {
      keyword: 'VIRTUAL ENVIRONMENT',
      examples: ['python3 -m venv .venv', 'source .venv/bin/activate', 'python -m pip install -e .', 'tomllib.loads(text)'],
    },
    anatomy: {
      title: 'Anatomy of pyproject.toml',
      lines: [
        { code: '[build-system]', note: 'how to build it', tone: 'pink' },
        { code: 'build-backend = "setuptools.build_meta"' },
        { code: '[project]', note: 'what it is', tone: 'blue' },
        { code: 'requires-python = ">=3.12"', note: 'supported versions', tone: 'purple' },
        { code: 'dependencies = ["requests>=2.31", "rich"]', note: 'installed with it', tone: 'green' },
        { code: 'grid-tools = "grid_tools.cli:main"', note: 'command → module:function', tone: 'orange' },
      ],
      caption: 'One file names the project, its build tool, its dependencies and its commands.',
    },
    comic: {
      title: 'The shared site-packages',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'pip install requests==2.20',
          output: 'Successfully installed requests-2.20.0',
          bubble: 'Old project fixed. Global installs are so convenient!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'python new_app.py',
          output: 'ImportError: requires requests>=2.31',
          bubble: 'Both projects share one site-packages. Give each its own python3 -m venv .venv!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Which command creates a virtual environment in the .venv folder?',
          choices: [
            'pip install venv .venv',
            'python3 -m venv .venv',
            'source .venv',
            'python3 -m pip freeze .venv',
          ],
          answerIndex: 1,
          explanation: 'The standard-library venv module creates the environment; activate it before installing.',
        },
        {
          prompt: 'Where does a pyproject.toml list the packages a project needs at run time?',
          choices: [
            'dependencies in the [project] table',
            'requires in [build-system]',
            'A [scripts] table',
            'requirements in setup.cfg only',
          ],
          answerIndex: 0,
          explanation: 'build-system requires names build tools; project dependencies are installed with the package.',
        },
        {
          prompt: 'What does tomllib.loads(text) return for a pyproject file?',
          choices: [
            'A list of lines',
            'An installed package',
            'A dict of tables and values',
            'A virtual environment',
          ],
          answerIndex: 2,
          explanation: 'TOML tables become nested dictionaries, arrays become lists, and strings stay strings.',
        },
      ],
    },
  },
};
