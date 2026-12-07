import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';

export const extendedPart2PracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-python-parcel-runs": {
    code: `import sys

class Node:
    def __init__(self, label, next_node=None):
        self.label = label
        self.next = next_node

def reverse_runs(head):
    dummy = Node("", head)
    tail = dummy
    while tail.next is not None:
        start = tail.next
        destination = start.label[0]
        previous = None
        current = start
        while current is not None and current.label[0] == destination:
            next_node = current.next
            current.next = previous
            previous = current
            current = next_node
        tail.next = previous
        start.next = current
        tail = start
    return dummy.next

def main():
    tokens = sys.stdin.read().split()
    head = None
    for label in reversed(tokens[1:1 + int(tokens[0])]):
        head = Node(label, head)
    node = reverse_runs(head)
    order = []
    while node is not None:
        order.append(node.label)
        node = node.next
    print(*order)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1\nZ9\n", stdout: "Z9\n" },
      { stdin: "4\nB1 B2 B3 B4\n", stdout: "B4 B3 B2 B1\n" },
      { stdin: "4\nA1 B2 A3 B4\n", stdout: "A1 B2 A3 B4\n" },
      { stdin: "5\nD10 D200 E3 E4 D5\n", stdout: "D200 D10 E4 E3 D5\n" },
    ],
  },
  "ext-python-undo-redo": {
    code: `import sys

def main():
    draft = []
    done = []
    undone = []
    for _ in range(int(sys.stdin.readline())):
        command, *argument = sys.stdin.readline().split()
        if command == "TYPE":
            draft.append(argument[0])
            done.append(("TYPE", argument[0]))
            undone.clear()
        elif command == "ERASE" and draft:
            done.append(("ERASE", draft.pop()))
            undone.clear()
        elif command == "UNDO" and done:
            kind, word = done.pop()
            if kind == "TYPE":
                draft.pop()
            else:
                draft.append(word)
            undone.append((kind, word))
        elif command == "REDO" and undone:
            kind, word = undone.pop()
            if kind == "TYPE":
                draft.append(word)
            else:
                draft.pop()
            done.append((kind, word))
    print(" ".join(draft) if draft else "empty")

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3\nERASE\nUNDO\nREDO\n", stdout: "empty\n" },
      { stdin: "4\nTYPE a\nUNDO\nUNDO\nREDO\n", stdout: "a\n" },
      { stdin: "5\nTYPE a\nTYPE b\nUNDO\nTYPE c\nREDO\n", stdout: "a c\n" },
      { stdin: "6\nTYPE x\nERASE\nERASE\nUNDO\nUNDO\nREDO\n", stdout: "x\n" },
    ],
  },
  "ext-python-ski-tickets": {
    code: `from collections import deque
import sys

def main():
    rows, cols = map(int, sys.stdin.readline().split())
    grid = [sys.stdin.readline().strip() for _ in range(rows)]
    start_row, start_col, finish_row, finish_col = map(int, sys.stdin.readline().split())
    unreached = float("inf")
    best = [[unreached] * cols for _ in range(rows)]
    best[start_row][start_col] = 0
    queue = deque([(0, start_row, start_col)])
    while queue:
        tickets, row, col = queue.popleft()
        if tickets > best[row][col]:
            continue
        for next_row, next_col in ((row + 1, col), (row - 1, col), (row, col + 1), (row, col - 1)):
            if not (0 <= next_row < rows and 0 <= next_col < cols):
                continue
            if grid[next_row][next_col] == "#":
                continue
            climb = int(grid[next_row][next_col]) > int(grid[row][col])
            cost = tickets + 1 if climb else tickets
            if cost >= best[next_row][next_col]:
                continue
            best[next_row][next_col] = cost
            if climb:
                queue.append((cost, next_row, next_col))
            else:
                queue.appendleft((cost, next_row, next_col))
    answer = best[finish_row][finish_col]
    print(-1 if answer == unreached else answer)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 1\n7\n0 0 0 0\n", stdout: "0\n" },
      { stdin: "1 3\n1#1\n0 0 0 2\n", stdout: "-1\n" },
      { stdin: "1 4\n0123\n0 0 0 3\n", stdout: "3\n" },
      { stdin: "2 3\n555\n555\n1 2 0 0\n", stdout: "0\n" },
      { stdin: "2 4\n4217\n4300\n1 3 1 0\n", stdout: "2\n" },
    ],
  },
  "ext-python-leaderboard-ranks": {
    code: `import sys

def main():
    players = []
    for _ in range(int(sys.stdin.readline())):
        name, points, penalty = sys.stdin.readline().split()
        players.append((name, int(points), int(penalty)))
    players.sort(key=lambda player: (-player[1], player[2], player[0]))
    lines = []
    rank = 0
    previous = None
    for place, (name, points, penalty) in enumerate(players, start=1):
        if (points, penalty) != previous:
            rank = place
            previous = (points, penalty)
        lines.append(f"{rank} {name}")
    print("\\n".join(lines))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1\nzed 0 0\n", stdout: "1 zed\n" },
      { stdin: "3\nc 5 5\na 5 5\nb 5 5\n", stdout: "1 a\n1 b\n1 c\n" },
      { stdin: "3\nx 10 30\ny 10 20\nz 9 0\n", stdout: "1 y\n2 x\n3 z\n" },
      { stdin: "4\nd 0 5\nc 7 1\nb 0 5\na 0 9\n", stdout: "1 c\n2 b\n2 d\n4 a\n" },
    ],
  },
  "ext-python-metro-route": {
    code: `from collections import deque
import sys

def main():
    tokens = iter(map(int, sys.stdin.read().split()))
    stations, tunnels = next(tokens), next(tokens)
    graph = [[] for _ in range(stations)]
    for _ in range(tunnels):
        first, second = next(tokens), next(tokens)
        graph[first].append(second)
        graph[second].append(first)
    start, target = next(tokens), next(tokens)
    for neighbors in graph:
        neighbors.sort()
    parent = [-1] * stations
    parent[start] = start
    queue = deque([start])
    while queue:
        station = queue.popleft()
        for neighbor in graph[station]:
            if parent[neighbor] == -1:
                parent[neighbor] = station
                queue.append(neighbor)
    if parent[target] == -1:
        print("unreachable")
        return
    route = [target]
    while route[-1] != start:
        route.append(parent[route[-1]])
    print(*reversed(route))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 0\n0 0\n", stdout: "0\n" },
      { stdin: "4 2\n0 1\n2 3\n0 3\n", stdout: "unreachable\n" },
      { stdin: "6 6\n0 1\n0 2\n1 4\n2 3\n3 5\n4 5\n0 5\n", stdout: "0 1 4 5\n" },
      { stdin: "5 4\n4 3\n3 2\n2 1\n1 0\n4 0\n", stdout: "4 3 2 1 0\n" },
    ],
  },
  "ext-python-sheet-recalc": {
    code: `import sys

def main():
    names = []
    terms = {}
    for _ in range(int(sys.stdin.readline())):
        name, _, *formula = sys.stdin.readline().split()
        names.append(name)
        terms[name] = formula[::2]
    state = {}
    values = {}

    def evaluate(name):
        if state.get(name) == "active":
            return None
        if state.get(name) == "done":
            return values[name]
        state[name] = "active"
        total = 0
        for term in terms[name]:
            value = int(term) if term.isdigit() else evaluate(term)
            if value is None:
                total = None
                break
            total += value
        state[name] = "done"
        values[name] = total
        return total

    for name in names:
        value = evaluate(name)
        print(name, "#CYCLE" if value is None else value)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "2\nA1 = A1 + 1\nB1 = 7\n", stdout: "A1 #CYCLE\nB1 7\n" },
      { stdin: "3\nC3 = B2 + 1\nB2 = A1 + A1\nA1 = 5\n", stdout: "C3 11\nB2 10\nA1 5\n" },
      { stdin: "4\nA1 = B1\nB1 = C1\nC1 = A1\nD1 = 0 + 0\n", stdout: "A1 #CYCLE\nB1 #CYCLE\nC1 #CYCLE\nD1 0\n" },
      { stdin: "3\nZ9 = Y9 + 1\nY9 = X9\nX9 = Y9\n", stdout: "Z9 #CYCLE\nY9 #CYCLE\nX9 #CYCLE\n" },
      { stdin: "2\nA1 = 1000000000000000000\nB1 = A1 + 1\n", stdout: "A1 1000000000000000000\nB1 1000000000000000001\n" },
      {
        stdin: `300\n${Array.from({ length: 300 }, (_, i) => (i < 299 ? `C${i} = C${i + 1} + 1\n` : "C299 = 7\n")).join("")}`,
        stdout: Array.from({ length: 300 }, (_, i) => `C${i} ${306 - i}\n`).join(""),
      },
    ],
  },
  "ext-python-notice-layout": {
    code: `import sys

def main():
    tokens = sys.stdin.read().split()
    width, count = int(tokens[0]), int(tokens[1])
    words = tokens[2:2 + count]
    best = [0] * (count + 1)
    line_end = [count] * (count + 1)
    for start in range(count - 1, -1, -1):
        best[start] = float("inf")
        length = -1
        for end in range(start + 1, count + 1):
            length += len(words[end - 1]) + 1
            if length > width:
                break
            cost = 0 if end == count else (width - length) ** 2 + best[end]
            if cost <= best[start]:
                best[start] = cost
                line_end[start] = end
    lines = [str(best[0])]
    start = 0
    while start < count:
        lines.append(" ".join(words[start:line_end[start]]))
        start = line_end[start]
    print("\\n".join(lines))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "5 1\nhello\n", stdout: "0\nhello\n" },
      { stdin: "6 4\naaa bb cc ddddd\n", stdout: "10\naaa\nbb cc\nddddd\n" },
      { stdin: "8 6\nwe go up to my car\n", stdout: "9\nwe go up\nto my\ncar\n" },
      { stdin: "20 3\nall on one\n", stdout: "0\nall on one\n" },
    ],
  },
  "ext-python-meter-log": {
    code: `import re
import sys

def parse(line):
    fields = [field for field in line.rstrip("\\n").split(" ") if field]
    if len(fields) != 2:
        raise ValueError(f"expected 2 fields, found {len(fields)}")
    meter, text = fields
    if not re.fullmatch(r"-?[0-9]+", text):
        raise ValueError(f"not a whole number: {text}")
    reading = int(text)
    if reading < 0:
        raise ValueError(f"negative reading {reading}")
    return meter, reading

def main():
    totals = {}
    rejected = 0
    for _ in range(int(sys.stdin.readline())):
        try:
            meter, reading = parse(sys.stdin.readline())
        except ValueError:
            rejected += 1
        else:
            totals[meter] = totals.get(meter, 0) + reading
    for meter in sorted(totals):
        print(meter, totals[meter])
    print("rejected", rejected)

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "2\nm1\nm2 x\n", stdout: "rejected 2\n" },
      { stdin: "3\na 5\n\nb 0\n", stdout: "a 5\nb 0\nrejected 1\n" },
      { stdin: "4\nz9 7\na1 3\nz9 8\na1 -1\n", stdout: "a1 3\nz9 15\nrejected 1\n" },
      { stdin: "2\nm 99999999999999999999\nm 1\n", stdout: "m 100000000000000000000\nrejected 0\n" },
      { stdin: "3\nm1 +5\nm1 1_000\nm2 7\n", stdout: "m2 7\nrejected 2\n" },
      { stdin: "4\nm1\t5\nm2 ５\nm3 007\nm3  2\n", stdout: "m3 9\nrejected 2\n" },
    ],
  },
};
