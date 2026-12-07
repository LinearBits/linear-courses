import type { PracticeReference } from '@linearbits/plugin-sdk/course-practice';

export const extendedPart1PracticeReferences: Readonly<Record<string, PracticeReference>> = {
  "ext-python-splice-commands": {
    code: `import sys


def main() -> None:
    tokens = iter(sys.stdin.read().split())
    count = int(next(tokens))
    items = [int(next(tokens)) for _ in range(count)]
    queries = int(next(tokens))
    for _ in range(queries):
        op = next(tokens)
        left, right = int(next(tokens)), int(next(tokens))
        if op == "SPLICE":
            k = int(next(tokens))
            items[left:right] = [int(next(tokens)) for _ in range(k)]
        else:
            items[left:right] = items[left:right][::-1]
    print(" ".join(map(str, items)) if items else "empty")


if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3\n1 2 3\n1\nSPLICE 0 3 0\n", stdout: "empty\n" },
      { stdin: "4\n5 6 7 8\n0\n", stdout: "5 6 7 8\n" },
      { stdin: "2\n4 9\n2\nSPLICE 1 1 3 5 6 7\nREV 1 4\n", stdout: "4 7 6 5 9\n" },
      { stdin: "3\n-1 -2 -3\n2\nREV 0 3\nSPLICE 0 1 2 0 10\n", stdout: "0 10 -2 -1\n" },
    ],
  },
  "ext-python-badge-kits": {
    code: `from collections import Counter
import sys


def main() -> None:
    tokens = iter(sys.stdin.read().split())
    recipe_len = int(next(tokens))
    stock_len = int(next(tokens))
    recipe = Counter(next(tokens) for _ in range(recipe_len))
    stock = Counter(next(tokens) for _ in range(stock_len))
    kits = min(stock[part] // need for part, need in recipe.items())
    used = Counter({part: need * kits for part, need in recipe.items()})
    leftover = (stock - used).total()
    print(f"{kits} {leftover}")


if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "3 2\npin pin clip\npin clip\n", stdout: "0 2\n" },
      { stdin: "2 6\na b\na a b b c d\n", stdout: "2 2\n" },
      { stdin: "3 0\nx y z\n", stdout: "0 0\n" },
      { stdin: "1 5\nbolt\nbolt bolt bolt bolt bolt\n", stdout: "5 0\n" },
    ],
  },
  "ext-python-longest-flat-stretch": {
    code: `from itertools import groupby
import sys


def main() -> None:
    tokens = iter(map(int, sys.stdin.read().split()))
    count = next(tokens)
    values = [next(tokens) for _ in range(count)]
    best_val = values[0]
    best_len = 0
    for value, group in groupby(values):
        width = sum(1 for _ in group)
        if width > best_len:
            best_val = value
            best_len = width
    print(f"{best_val} {best_len}")


if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1\n-9\n", stdout: "-9 1\n" },
      { stdin: "6\n3 3 3 3 3 3\n", stdout: "3 6\n" },
      { stdin: "7\n1 2 1 2 1 1 2\n", stdout: "1 2\n" },
      { stdin: "5\n10 20 30 40 50\n", stdout: "10 1\n" },
    ],
  },
  "ext-python-topk-rolling-floor": {
    code: `import heapq
import sys


def main() -> None:
    tokens = iter(map(int, sys.stdin.read().split()))
    count, k = next(tokens), next(tokens)
    heap: list[int] = []
    cutoffs: list[str] = []
    for _ in range(count):
        score = next(tokens)
        if len(heap) < k:
            heapq.heappush(heap, score)
        elif score > heap[0]:
            heapq.heapreplace(heap, score)
        if len(heap) == k:
            cutoffs.append(str(heap[0]))
    print(" ".join(cutoffs))


if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "4 1\n5 2 9 9\n", stdout: "5 5 9 9\n" },
      { stdin: "3 3\n-5 -1 -10\n", stdout: "-10\n" },
      { stdin: "5 2\n10 10 10 20 5\n", stdout: "10 10 10 10\n" },
      { stdin: "5 4\n9 8 7 6 10\n", stdout: "6 7\n" },
    ],
  },
  "ext-python-recipe-scaling": {
    code: `from fractions import Fraction
import sys

def mixed(amount):
    whole, part = divmod(amount.numerator, amount.denominator)
    if part == 0:
        return str(whole)
    fraction = f"{part}/{amount.denominator}"
    return fraction if whole == 0 else f"{whole} {fraction}"

def main():
    count, factor_text = sys.stdin.readline().split()
    factor = Fraction(factor_text)
    lines = []
    for _ in range(int(count)):
        name, amount = sys.stdin.readline().split()
        lines.append(f"{name} {mixed(Fraction(amount) * factor)}")
    print("\\n".join(lines))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 2/4\nrice 3\n", stdout: "rice 1 1/2\n" },
      { stdin: "2 1\nwater 4/2\noil 0\n", stdout: "water 2\noil 0\n" },
      { stdin: "2 5/3\nmilk 7/2\nyeast 3/5\n", stdout: "milk 5 5/6\nyeast 1\n" },
      { stdin: "1 1000000\npepper 999999/1000000\n", stdout: "pepper 999999\n" },
    ],
  },
  "ext-python-stamp-turns": {
    code: `import sys

def main():
    rows, _ = map(int, sys.stdin.readline().split())
    design = [sys.stdin.readline().strip() for _ in range(rows)]
    for command in sys.stdin.readline().strip():
        if command == "R":
            design = ["".join(column) for column in zip(*design[::-1])]
        else:
            design = [row[::-1] for row in design]
    print("\\n".join(design))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1 3\nab.\n\n", stdout: "ab.\n" },
      { stdin: "1 4\nabcd\nR\n", stdout: "a\nb\nc\nd\n" },
      { stdin: "2 2\nab\ncd\nRRRR\n", stdout: "ab\ncd\n" },
      { stdin: "3 2\nab\ncd\nef\nFR\n", stdout: "fdb\neca\n" },
    ],
  },
  "ext-python-assembly-costs": {
    code: `from functools import cache
import sys

def main():
    tokens = iter(map(int, sys.stdin.read().split()))
    count = next(tokens)
    own = []
    children = []
    for _ in range(count):
        own.append(next(tokens))
        pairs = next(tokens)
        children.append([(next(tokens), next(tokens)) for _ in range(pairs)])

    @cache
    def full_cost(part):
        total = own[part]
        for child, quantity in children[part]:
            total += quantity * full_cost(child)
        return total

    print(*(full_cost(part) for part in range(count)))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1\n9 0\n", stdout: "9\n" },
      { stdin: "3\n0 1 1 3\n0 1 2 5\n4 0\n", stdout: "60 20 4\n" },
      { stdin: "2\n1 2 1 2 1 3\n5 0\n", stdout: "26 5\n" },
      { stdin: "8\n1 1 1 1000\n1 1 2 1000\n1 1 3 1000\n1 1 4 1000\n1 1 5 1000\n1 1 6 1000\n1 1 7 1000\n1000 0\n", stdout: "1000001001001001001001001 1000001001001001001001 1000001001001001001 1000001001001001 1000001001001 1000001001 1000001 1000\n" },
      { stdin: "60\n1 2 1 1 2 1\n1 2 2 1 3 1\n1 2 3 1 4 1\n1 2 4 1 5 1\n1 2 5 1 6 1\n1 2 6 1 7 1\n1 2 7 1 8 1\n1 2 8 1 9 1\n1 2 9 1 10 1\n1 2 10 1 11 1\n1 2 11 1 12 1\n1 2 12 1 13 1\n1 2 13 1 14 1\n1 2 14 1 15 1\n1 2 15 1 16 1\n1 2 16 1 17 1\n1 2 17 1 18 1\n1 2 18 1 19 1\n1 2 19 1 20 1\n1 2 20 1 21 1\n1 2 21 1 22 1\n1 2 22 1 23 1\n1 2 23 1 24 1\n1 2 24 1 25 1\n1 2 25 1 26 1\n1 2 26 1 27 1\n1 2 27 1 28 1\n1 2 28 1 29 1\n1 2 29 1 30 1\n1 2 30 1 31 1\n1 2 31 1 32 1\n1 2 32 1 33 1\n1 2 33 1 34 1\n1 2 34 1 35 1\n1 2 35 1 36 1\n1 2 36 1 37 1\n1 2 37 1 38 1\n1 2 38 1 39 1\n1 2 39 1 40 1\n1 2 40 1 41 1\n1 2 41 1 42 1\n1 2 42 1 43 1\n1 2 43 1 44 1\n1 2 44 1 45 1\n1 2 45 1 46 1\n1 2 46 1 47 1\n1 2 47 1 48 1\n1 2 48 1 49 1\n1 2 49 1 50 1\n1 2 50 1 51 1\n1 2 51 1 52 1\n1 2 52 1 53 1\n1 2 53 1 54 1\n1 2 54 1 55 1\n1 2 55 1 56 1\n1 2 56 1 57 1\n1 2 57 1 58 1\n1 2 58 1 59 1\n1 1 59 1\n1 0\n", stdout: "4052739537880 2504730781960 1548008755919 956722026040 591286729878 365435296161 225851433716 139583862444 86267571271 53316291172 32951280098 20365011073 12586269024 7778742048 4807526975 2971215072 1836311902 1134903169 701408732 433494436 267914295 165580140 102334154 63245985 39088168 24157816 14930351 9227464 5702886 3524577 2178308 1346268 832039 514228 317810 196417 121392 75024 46367 28656 17710 10945 6764 4180 2583 1596 986 609 376 232 143 88 54 33 20 12 7 4 2 1\n" },
    ],
  },
  "ext-python-shelf-paths": {
    code: `import sys

class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(root, value):
    node = root
    while True:
        if value < node.value:
            if node.left is None:
                node.left = Node(value)
                return
            node = node.left
        else:
            if node.right is None:
                node.right = Node(value)
                return
            node = node.right

def path_to(root, value):
    turns = []
    node = root
    while node is not None:
        if value == node.value:
            return "".join(turns) or "root"
        if value < node.value:
            turns.append("L")
            node = node.left
        else:
            turns.append("R")
            node = node.right
    return "missing"

def main():
    tokens = iter(map(int, sys.stdin.read().split()))
    count = next(tokens)
    root = Node(next(tokens))
    for _ in range(count - 1):
        insert(root, next(tokens))
    queries = next(tokens)
    print("\\n".join(path_to(root, next(tokens)) for _ in range(queries)))

if __name__ == "__main__":
    main()
`,
    cases: [
      { stdin: "1\n7\n2\n7 8\n", stdout: "root\nmissing\n" },
      { stdin: "4\n1 2 3 4\n2\n4 5\n", stdout: "RRR\nmissing\n" },
      { stdin: "3\n9 5 1\n3\n1 5 9\n", stdout: "LL\nL\nroot\n" },
      { stdin: "5\n10 5 8 6 7\n2\n7 6\n", stdout: "LRLR\nLRL\n" },
      {
        stdin: `300\n${Array.from({ length: 300 }, (_, i) => i + 1).join(" ")}\n3\n300 1 301\n`,
        stdout: `${"R".repeat(299)}\nroot\nmissing\n`,
      },
    ],
  },
};
