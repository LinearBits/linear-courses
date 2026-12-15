import type { PracticeReference } from '@linearbits/sdk/course-practice';

export const modernPythonPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-python-sensor-batches": {
    code: `import sys
from itertools import islice

def batches(values, size):
    iterator = iter(values)
    while True:
        batch = list(islice(iterator, size))
        if not batch:
            return
        yield batch

def main():
    tokens = iter(sys.stdin.read().split())
    count, size = int(next(tokens)), int(next(tokens))
    readings = (int(next(tokens)) for _ in range(count))
    sums = [sum(batch) for batch in batches(readings, size)]
    print(*sums)
    print(sums.index(max(sums)) + 1)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 1\n-3\n", stdout: "-3\n1\n" },
      { stdin: "4 2\n1 2 3 0\n", stdout: "3 3\n1\n" },
      { stdin: "5 5\n1 1 1 1 1\n", stdout: "5\n1\n" },
      { stdin: "3 10\n1 2 3\n", stdout: "6\n1\n" },
      { stdin: "6 2\n-5 -1 -2 -2 -9 4\n", stdout: "-6 -4 -5\n2\n" },
    ],
  },
  "ext-python-nested-rollback": {
    code: `import sys
from contextlib import contextmanager

class Abort(Exception):
    pass

@contextmanager
def transaction(store):
    snapshot = dict(store)
    try:
        yield
    except Abort:
        store.clear()
        store.update(snapshot)

def run_block(commands, store):
    for parts in commands:
        if parts[0] == "SET":
            store[parts[1]] = int(parts[2])
        elif parts[0] == "BEGIN":
            with transaction(store):
                run_block(commands, store)
        elif parts[0] == "END":
            return
        else:
            raise Abort

def main():
    lines = sys.stdin.read().splitlines()
    commands = (line.split() for line in lines[1:1 + int(lines[0])])
    store = {}
    run_block(commands, store)
    print(" ".join(f"{key}={store[key]}" for key in sorted(store)) or "empty")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3\nSET x 1\nSET x 4\nSET y 0\n", stdout: "x=4 y=0\n" },
      { stdin: "3\nBEGIN\nSET k 9\nFAIL\n", stdout: "empty\n" },
      { stdin: "6\nSET a 1\nBEGIN\nBEGIN\nSET a 5\nEND\nFAIL\n", stdout: "a=1\n" },
      { stdin: "3\nBEGIN\nSET m 2\nSET b 3\n", stdout: "b=3 m=2\n" },
      { stdin: "7\nSET t -4\nBEGIN\nSET s 10\nFAIL\nBEGIN\nSET s 2\nEND\n", stdout: "s=2 t=-4\n" },
    ],
  },
  "ext-python-traced-power": {
    code: `import sys
from functools import wraps

MOD = 1_000_000_007

def traced(func):
    depth = 0

    @wraps(func)
    def wrapper(*args):
        nonlocal depth
        indent = "  " * depth
        print(f"{indent}{func.__name__}({', '.join(map(str, args))})")
        depth += 1
        try:
            result = func(*args)
        finally:
            depth -= 1
        print(f"{indent}= {result}")
        return result

    return wrapper

@traced
def power(base, exponent):
    if exponent == 0:
        return 1
    if exponent % 2 == 0:
        half = power(base, exponent // 2)
        return half * half % MOD
    return base * power(base, exponent - 1) % MOD

def main():
    base, exponent = map(int, sys.stdin.read().split())
    power(base, exponent)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "7 0\n", stdout: "power(7, 0)\n= 1\n" },
      { stdin: "0 3\n", stdout: "power(0, 3)\n  power(0, 2)\n    power(0, 1)\n      power(0, 0)\n      = 1\n    = 0\n  = 0\n= 0\n" },
      { stdin: "2 10\n", stdout: "power(2, 10)\n  power(2, 5)\n    power(2, 4)\n      power(2, 2)\n        power(2, 1)\n          power(2, 0)\n          = 1\n        = 2\n      = 4\n    = 16\n  = 32\n= 1024\n" },
      { stdin: "1000000000 2\n", stdout: "power(1000000000, 2)\n  power(1000000000, 1)\n    power(1000000000, 0)\n    = 1\n  = 1000000000\n= 49\n" },
    ],
  },
  "ext-python-cooperative-downloads": {
    code: `import asyncio
import sys

async def download(name, chunks, log, finished):
    for _ in chunks:
        log.append(name)
        await asyncio.sleep(0)
    finished.append(name)
    return sum(chunks)

async def main():
    jobs = [line.split() for line in sys.stdin.read().splitlines()[1:] if line.strip()]
    log, finished = [], []
    totals = await asyncio.gather(
        *(download(name, [int(size) for size in sizes], log, finished) for name, *sizes in jobs)
    )
    print(*log)
    print(*totals)
    print(*finished)

if __name__ == "__main__":
    asyncio.run(main())
`,
    cases: [
      { stdin: "1\nsolo 4 4 4\n", stdout: "solo solo solo\n12\nsolo\n" },
      { stdin: "2\nx 7\ny 1\n", stdout: "x y\n7 1\nx y\n" },
      { stdin: "3\np 1 1 1 1\nq 2 2\nr 3\n", stdout: "p q r p q p p\n4 4 3\nr q p\n" },
    ],
  },
  "ext-python-typed-min-stacks": {
    code: `import sys
from typing import Generic, TypeVar

T = TypeVar("T", int, str)

class MinStack(Generic[T]):
    def __init__(self) -> None:
        self._items: list[tuple[T, T]] = []

    def push(self, item: T) -> None:
        low = min(item, self._items[-1][1]) if self._items else item
        self._items.append((item, low))

    def pop(self) -> T | None:
        return self._items.pop()[0] if self._items else None

    def smallest(self) -> T | None:
        return self._items[-1][1] if self._items else None

def main():
    lines = sys.stdin.read().splitlines()
    numbers: MinStack[int] = MinStack()
    words: MinStack[str] = MinStack()
    out = []
    for line in lines[1:1 + int(lines[0])]:
        which, command, *argument = line.split()
        if command == "push":
            if which == "i":
                numbers.push(int(argument[0]))
            else:
                words.push(argument[0])
            continue
        stack = numbers if which == "i" else words
        value = stack.pop() if command == "pop" else stack.smallest()
        out.append("empty" if value is None else str(value))
    print("\\n".join(out))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3\ni pop\ns min\ni min\n", stdout: "empty\nempty\nempty\n" },
      { stdin: "6\ni push -5\ni push 3\ni pop\ni min\ni pop\ni pop\n", stdout: "3\n-5\n-5\nempty\n" },
      { stdin: "7\ns push kiwi\ns push fig\ns push zucchini\ns min\ns pop\ns pop\ns min\n", stdout: "fig\nzucchini\nfig\nkiwi\n" },
    ],
  },
  "ext-python-install-order": {
    code: `import heapq
import sys
import tomllib

def main():
    packages = tomllib.loads(sys.stdin.read())["packages"]
    missing = sorted({dep for deps in packages.values() for dep in deps if dep not in packages})
    if missing:
        print("missing", missing[0])
        return
    waiting = {name: len(deps) for name, deps in packages.items()}
    dependents = {name: [] for name in packages}
    for name, deps in packages.items():
        for dep in deps:
            dependents[dep].append(name)
    ready = [name for name, count in waiting.items() if count == 0]
    heapq.heapify(ready)
    order = []
    while ready:
        name = heapq.heappop(ready)
        order.append(name)
        for user in dependents[name]:
            waiting[user] -= 1
            if waiting[user] == 0:
                heapq.heappush(ready, user)
    if len(order) == len(packages):
        print(*order)
    else:
        print("cycle")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "[packages]\ncli-tool = [\"json-kit\", \"arg-parse\"]\narg-parse = []\njson-kit = [\"arg-parse\"]\n", stdout: "arg-parse json-kit cli-tool\n" },
      { stdin: "[packages]\nsolo = []\n", stdout: "solo\n" },
      { stdin: "[packages]\na = [\"b\"]\nb = [\"c\"]\nc = [\"a\"]\nd = []\n", stdout: "cycle\n" },
      { stdin: "[packages]\napp = [\"zlib\", \"core\"]\ncore = [\"log\"]\n", stdout: "missing log\n" },
      { stdin: "[packages]\nb = []\na = []\nc = [\"a\", \"b\"]\n", stdout: "a b c\n" },
      { stdin: "[packages]\nloop = [\"loop\"]\n", stdout: "cycle\n" },
    ],
  },
};
