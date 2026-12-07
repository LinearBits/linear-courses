import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';

export const coreFoundationsPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-python-missing-readings": {
    code: `import sys

def main():
    tokens = iter(sys.stdin.read().split())
    count = int(next(tokens))
    minimum = None
    recorded = 0
    for _ in range(count):
        token = next(tokens)
        if token == "NA":
            continue
        value = int(token)
        if minimum is None or value < minimum:
            minimum = value
        recorded += 1
    print("empty" if minimum is None else f"{minimum} {recorded}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3\nNA NA NA\n", stdout: "empty\n" },
      { stdin: "4\n0 NA -2 -1\n", stdout: "-2 3\n" },
      { stdin: "0\n", stdout: "empty\n" },
    ],
  },
  "ext-python-clock-offsets": {
    code: `import sys

MINUTES_PER_DAY = 24 * 60

def main():
    tokens = sys.stdin.read().split()
    hours, minutes = map(int, tokens[0].split(":"))
    count = int(tokens[1])
    clock = hours * 60 + minutes
    for token in tokens[2:2 + count]:
        clock = (clock + int(token)) % MINUTES_PER_DAY
    hours, minutes = divmod(clock, 60)
    print(f"{hours:02d}:{minutes:02d}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "00:00\n0\n", stdout: "00:00\n" },
      { stdin: "00:00\n1\n-1\n", stdout: "23:59\n" },
      { stdin: "12:05\n2\n1440 -1441\n", stdout: "12:04\n" },
      { stdin: "06:00\n1\n-1000000000\n", stdout: "19:20\n" },
    ],
  },
  "ext-python-independent-grid": {
    code: `import sys

def main():
    rows, cols, updates = map(int, sys.stdin.readline().split())
    grid = [[0] * cols for _ in range(rows)]
    for _ in range(updates):
        row, col, value = map(int, sys.stdin.readline().split())
        grid[row][col] = value
    print(*(sum(row) for row in grid))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "2 2 2\n1 0 9\n1 0 4\n", stdout: "0 4\n" },
      { stdin: "1 3 0\n", stdout: "0\n" },
      { stdin: "3 1 3\n0 0 -5\n2 0 7\n0 0 2\n", stdout: "2 0 7\n" },
    ],
  },
  "ext-python-orchard-harvest": {
    code: `import sys

def main():
    tokens = iter(map(int, sys.stdin.read().split()))
    rows, cols = next(tokens), next(tokens)
    prefix = [[0] * (cols + 1) for _ in range(rows + 1)]
    for row in range(rows):
        for col in range(cols):
            prefix[row + 1][col + 1] = (
                next(tokens) + prefix[row][col + 1] + prefix[row + 1][col] - prefix[row][col]
            )
    sums = []
    for _ in range(next(tokens)):
        top, left, bottom, right = next(tokens), next(tokens), next(tokens), next(tokens)
        sums.append(
            prefix[bottom + 1][right + 1] - prefix[top][right + 1]
            - prefix[bottom + 1][left] + prefix[top][left]
        )
    if sums:
        print("\\n".join(map(str, sums)))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 1\n-5\n1\n0 0 0 0\n", stdout: "-5\n" },
      { stdin: "2 3\n1 -2 3\n-4 5 -6\n3\n0 0 1 2\n1 0 1 2\n0 2 1 2\n", stdout: "-3\n-5\n-3\n" },
      { stdin: "2 2\n1 1\n1 1\n0\n", stdout: "" },
    ],
  },
  "ext-python-supply-shortages": {
    code: `from collections import Counter
import sys

def main():
    tokens = iter(sys.stdin.read().split())
    requested_count = int(next(tokens))
    stock_count = int(next(tokens))
    requested = Counter(next(tokens) for _ in range(requested_count))
    stock = Counter(next(tokens) for _ in range(stock_count))
    shortage = requested - stock
    print(" ".join(f"{item}={shortage[item]}" for item in sorted(shortage)) or "stocked")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "2 3\npin pin\npin pin tag\n", stdout: "stocked\n" },
      { stdin: "2 0\nz a\n", stdout: "a=1 z=1\n" },
      { stdin: "0 1\n\nclip\n", stdout: "stocked\n" },
    ],
  },
  "ext-python-anagram-groups": {
    code: `from collections import defaultdict
import sys

def main():
    tokens = sys.stdin.read().split()
    groups = defaultdict(list)
    for word in tokens[1:1 + int(tokens[0])]:
        groups["".join(sorted(word))].append(word)
    print("\\n".join(" ".join(words) for words in groups.values()))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1\nsolo\n", stdout: "solo\n" },
      { stdin: "4\nab ba ab c\n", stdout: "ab ba ab\nc\n" },
      { stdin: "3\nabc def ghi\n", stdout: "abc\ndef\nghi\n" },
    ],
  },
  "ext-python-load-trays": {
    code: `import sys

def main():
    tokens = iter(map(int, sys.stdin.read().split()))
    n = next(tokens)
    capacity = next(tokens)
    used = int(n > 0)
    load = 0
    for _ in range(n):
        weight = next(tokens)
        if weight > capacity:
            print(-1)
            return
        if load + weight > capacity:
            used += 1
            load = 0
        load += weight
    print(used)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3 5\n3 6 1\n", stdout: "-1\n" },
      { stdin: "0 7\n", stdout: "0\n" },
      { stdin: "3 4\n4 4 4\n", stdout: "3\n" },
    ],
  },
  "ext-python-shortest-target-run": {
    code: `import sys

def main():
    tokens = iter(map(int, sys.stdin.read().split()))
    n, target = next(tokens), next(tokens)
    values = [next(tokens) for _ in range(n)]
    best = n + 1
    total = 0
    left = 0
    for right, value in enumerate(values):
        total += value
        while total >= target:
            best = min(best, right - left + 1)
            total -= values[left]
            left += 1
    print(best if best <= n else 0)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3 100\n1 2 3\n", stdout: "0\n" },
      { stdin: "4 5\n1 5 1 1\n", stdout: "1\n" },
      { stdin: "4 10\n1 2 3 4\n", stdout: "4\n" },
    ],
  },
  "ext-python-two-counters": {
    code: `import sys

def counter():
    total = 0

    def change(delta=0):
        nonlocal total
        total += delta
        return total

    return change

def main():
    channels = {"A": counter(), "B": counter()}
    for _ in range(int(sys.stdin.readline())):
        name, delta = sys.stdin.readline().split()
        channels[name](int(delta))
    print(channels["A"](), channels["B"]())

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "0\n", stdout: "0 0\n" },
      { stdin: "3\nB -3\nB 0\nB 1\n", stdout: "0 -2\n" },
      { stdin: "2\nA 1000000000\nA 1000000000\n", stdout: "2000000000 0\n" },
    ],
  },
  "ext-python-nested-box-weights": {
    code: `import json
import sys

def weigh(items, depth):
    total = 0
    for item in items:
        if isinstance(item, list):
            total += weigh(item, depth + 1)
        else:
            total += item * depth
    return total

def main():
    print(weigh(json.loads(sys.stdin.read()), 1))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "[]\n", stdout: "0\n" },
      { stdin: "[[1,1],2,[1,1]]\n", stdout: "10\n" },
      { stdin: "[-2,[3,[]]]\n", stdout: "4\n" },
    ],
  },
  "ext-python-class-day-plan": {
    code: `from dataclasses import dataclass, field
import sys

@dataclass
class DayPlan:
    minutes: list[int] = field(default_factory=list)

def main():
    days, updates = map(int, sys.stdin.readline().split())
    plans = [DayPlan() for _ in range(days)]
    for _ in range(updates):
        day, minutes = map(int, sys.stdin.readline().split())
        plans[day].minutes.append(minutes)
    print(*(sum(plan.minutes) for plan in plans))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3 0\n", stdout: "0 0 0\n" },
      { stdin: "2 2\n1 5\n1 5\n", stdout: "0 10\n" },
      { stdin: "1 3\n0 0\n0 7\n0 0\n", stdout: "7\n" },
    ],
  },
  "ext-python-prefix-word-counts": {
    code: `import sys

class TrieNode:
    def __init__(self):
        self.children = {}
        self.count = 0

def main():
    tokens = sys.stdin.read().split()
    n, q = int(tokens[0]), int(tokens[1])
    root = TrieNode()
    for word in tokens[2:2 + n]:
        node = root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
            node.count += 1
    answers = []
    for prefix in tokens[2 + n:2 + n + q]:
        node = root
        for char in prefix:
            node = node.children.get(char)
            if node is None:
                break
        answers.append(0 if node is None else node.count)
    if answers:
        print("\\n".join(map(str, answers)))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3 2\ngo go gone\ngo gon\n", stdout: "3\n1\n" },
      { stdin: "1 2\nab\nabc ab\n", stdout: "0\n1\n" },
      { stdin: "2 1\na b\nab\n", stdout: "0\n" },
    ],
  },
};
