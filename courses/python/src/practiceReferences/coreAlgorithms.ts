import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';

export const coreAlgorithmsPracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-python-window-coolest": {
    code: `from collections import deque
import sys

def main():
    tokens = iter(map(int, sys.stdin.read().split()))
    n = next(tokens)
    width = next(tokens)
    candidates = deque()
    result = []
    for index in range(n):
        value = next(tokens)
        if candidates and candidates[0][0] <= index - width:
            candidates.popleft()
        while candidates and candidates[-1][1] >= value:
            candidates.pop()
        candidates.append((index, value))
        if index + 1 >= width:
            result.append(candidates[0][1])
    print(*result)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3 1\n-2 -2 5\n", stdout: "-2 -2 5\n" },
      { stdin: "4 2\n2 2 3 4\n", stdout: "2 2 3\n" },
      { stdin: "4 4\n8 7 6 5\n", stdout: "5\n" },
    ],
  },
  "ext-python-signal-spread": {
    code: `from collections import deque
import sys

def main():
    rows, cols = map(int, sys.stdin.readline().split())
    grid = [sys.stdin.readline().strip() for _ in range(rows)]
    minutes = [[-1] * cols for _ in range(rows)]
    queue = deque()
    for row in range(rows):
        for col in range(cols):
            if grid[row][col] == "T":
                minutes[row][col] = 0
                queue.append((row, col))
    latest = 0
    while queue:
        row, col = queue.popleft()
        for next_row, next_col in ((row + 1, col), (row - 1, col), (row, col + 1), (row, col - 1)):
            if (
                0 <= next_row < rows and 0 <= next_col < cols
                and grid[next_row][next_col] == "."
                and minutes[next_row][next_col] == -1
            ):
                minutes[next_row][next_col] = minutes[row][col] + 1
                latest = minutes[next_row][next_col]
                queue.append((next_row, next_col))
    unreached = any(
        grid[row][col] == "." and minutes[row][col] == -1
        for row in range(rows)
        for col in range(cols)
    )
    print(-1 if unreached else latest)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 2\nT#\n", stdout: "0\n" },
      { stdin: "1 3\n.#T\n", stdout: "-1\n" },
      { stdin: "2 2\n..\n..\n", stdout: "-1\n" },
      { stdin: "2 3\nT..\n..T\n", stdout: "1\n" },
    ],
  },
  "ext-python-delivery-window": {
    code: `from bisect import bisect_left, bisect_right
import sys

def main():
    tokens = iter(map(int, sys.stdin.read().split()))
    n, q = next(tokens), next(tokens)
    times = [next(tokens) for _ in range(n)]
    counts = []
    for _ in range(q):
        low, high = next(tokens), next(tokens)
        counts.append(str(bisect_right(times, high) - bisect_left(times, low)))
    if counts:
        print("\\n".join(counts))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "0 2\n1 5\n8 9\n", stdout: "0\n0\n" },
      { stdin: "4 2\n-4 -1 0 2\n-4 0\n1 1\n", stdout: "3\n0\n" },
      { stdin: "3 2\n2 4 6\n-10 10\n7 9\n", stdout: "3\n0\n" },
    ],
  },
  "ext-python-truck-capacity": {
    code: `import sys

def days_needed(weights, capacity):
    days, load = 1, 0
    for weight in weights:
        if load + weight > capacity:
            days += 1
            load = 0
        load += weight
    return days

def main():
    tokens = iter(map(int, sys.stdin.read().split()))
    n, days = next(tokens), next(tokens)
    weights = [next(tokens) for _ in range(n)]
    left, right = max(weights), sum(weights)
    while left < right:
        middle = left + (right - left) // 2
        if days_needed(weights, middle) <= days:
            right = middle
        else:
            left = middle + 1
    print(left)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 1\n7\n", stdout: "7\n" },
      { stdin: "5 1\n3 1 4 1 5\n", stdout: "14\n" },
      { stdin: "4 4\n2 9 3 1\n", stdout: "9\n" },
      { stdin: "6 3\n1 2 3 1 1 4\n", stdout: "5\n" },
    ],
  },
  "ext-python-priority-alerts": {
    code: `from heapq import heappush, heapreplace
import sys

def main():
    tokens = iter(map(int, sys.stdin.read().split()))
    n, k = next(tokens), next(tokens)
    best = []
    for _ in range(n):
        score = next(tokens)
        if len(best) < k:
            heappush(best, score)
        elif score > best[0]:
            heapreplace(best, score)
    print(*sorted(best, reverse=True))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "4 1\n-3 -8 -2 -2\n", stdout: "-2\n" },
      { stdin: "4 4\n4 1 2 4\n", stdout: "4 4 2 1\n" },
      { stdin: "5 2\n7 7 7 1 7\n", stdout: "7 7\n" },
    ],
  },
  "ext-python-network-groups": {
    code: `import sys

def main():
    tokens = iter(map(int, sys.stdin.read().split()))
    n, m = next(tokens), next(tokens)
    parent = list(range(n))
    size = [1] * n

    def find(node):
        while node != parent[node]:
            parent[node] = parent[parent[node]]
            node = parent[node]
        return node

    groups = n
    counts = []
    for _ in range(m):
        root_a, root_b = find(next(tokens)), find(next(tokens))
        if root_a != root_b:
            if size[root_a] < size[root_b]:
                root_a, root_b = root_b, root_a
            parent[root_b] = root_a
            size[root_a] += size[root_b]
            groups -= 1
        counts.append(groups)
    print(*counts)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 1\n0 0\n", stdout: "1\n" },
      { stdin: "4 3\n0 1\n1 2\n2 0\n", stdout: "3 2 2\n" },
      { stdin: "6 5\n0 1\n2 3\n4 5\n1 3\n5 0\n", stdout: "5 4 3 2 1\n" },
    ],
  },
  "ext-python-workshop-order": {
    code: `from heapq import heapify, heappop, heappush
import sys

def main():
    n, m = map(int, sys.stdin.readline().split())
    after = [[] for _ in range(n)]
    remaining = [0] * n
    for _ in range(m):
        first, second = map(int, sys.stdin.readline().split())
        after[first].append(second)
        remaining[second] += 1
    ready = [workshop for workshop, count in enumerate(remaining) if count == 0]
    heapify(ready)
    order = []
    while ready:
        current = heappop(ready)
        order.append(current)
        for child in after[current]:
            remaining[child] -= 1
            if remaining[child] == 0:
                heappush(ready, child)
    if len(order) == n:
        print(*order)
    else:
        print("cycle")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3 3\n0 2\n2 1\n1 0\n", stdout: "cycle\n" },
      { stdin: "3 0\n", stdout: "0 1 2\n" },
      { stdin: "4 2\n2 0\n0 1\n", stdout: "2 0 1 3\n" },
    ],
  },
  "ext-python-largest-field": {
    code: `import sys

def main():
    rows, cols = map(int, sys.stdin.readline().split())
    grid = [list(sys.stdin.readline().strip()) for _ in range(rows)]
    best = 0
    for start_row in range(rows):
        for start_col in range(cols):
            if grid[start_row][start_col] != "#":
                continue
            grid[start_row][start_col] = "x"
            stack = [(start_row, start_col)]
            area = 0
            while stack:
                row, col = stack.pop()
                area += 1
                for next_row, next_col in ((row + 1, col), (row - 1, col), (row, col + 1), (row, col - 1)):
                    if 0 <= next_row < rows and 0 <= next_col < cols and grid[next_row][next_col] == "#":
                        grid[next_row][next_col] = "x"
                        stack.append((next_row, next_col))
            best = max(best, area)
    print(best)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "2 2\n#.\n.#\n", stdout: "1\n" },
      { stdin: "1 1\n.\n", stdout: "0\n" },
      { stdin: "2 3\n###\n###\n", stdout: "6\n" },
    ],
  },
  "ext-python-garden-paths": {
    code: `import sys

MODULUS = 1_000_000_007

def main():
    rows, cols = map(int, sys.stdin.readline().split())
    paths = [1] + [0] * (cols - 1)
    for _ in range(rows):
        cells = sys.stdin.readline().strip()
        for col, cell in enumerate(cells):
            if cell == "#":
                paths[col] = 0
            elif col:
                paths[col] = (paths[col] + paths[col - 1]) % MODULUS
    print(paths[-1])

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 1\n#\n", stdout: "0\n" },
      { stdin: "1 1\n.\n", stdout: "1\n" },
      { stdin: "2 3\n...\n...\n", stdout: "3\n" },
    ],
  },
  "ext-python-bracket-strings": {
    code: `import sys

def main():
    pairs = int(sys.stdin.readline())
    path = []
    found = []

    def search(opened, closed):
        if closed == pairs:
            found.append("".join(path))
            return
        if opened < pairs:
            path.append("(")
            search(opened + 1, closed)
            path.pop()
        if closed < opened:
            path.append(")")
            search(opened, closed + 1)
            path.pop()

    search(0, 0)
    print("\\n".join(found))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1\n", stdout: "()\n" },
      { stdin: "2\n", stdout: "(())\n()()\n" },
      { stdin: "4\n", stdout: "(((())))\n((()()))\n((())())\n((()))()\n(()(()))\n(()()())\n(()())()\n(())(())\n(())()()\n()((()))\n()(()())\n()(())()\n()()(())\n()()()()\n" },
    ],
  },
  "ext-python-hex-checksum": {
    code: `import sys

def main():
    data = bytes.fromhex(sys.stdin.readline().strip())
    checksum = 0
    for byte in data:
        checksum ^= byte
    print(f"{checksum:02x}")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "", stdout: "00\n" },
      { stdin: "10f010F0\n", stdout: "00\n" },
      { stdin: "01\n", stdout: "01\n" },
    ],
  },
  "ext-python-run-length": {
    code: `import sys

def main():
    text = sys.stdin.readline().strip()
    parts = []
    start = 0
    for index in range(1, len(text) + 1):
        if index == len(text) or text[index] != text[start]:
            run = index - start
            parts.append(text[start] + (str(run) if run > 1 else ""))
            start = index
    print("".join(parts))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "\n", stdout: "\n" },
      { stdin: "z\n", stdout: "z\n" },
      { stdin: "aaaaaaaaaaaa\n", stdout: "a12\n" },
      { stdin: "abab\n", stdout: "abab\n" },
    ],
  },
};
