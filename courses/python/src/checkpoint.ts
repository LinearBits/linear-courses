import type { CheckpointDef } from './types.js';
import { checkpointMetadata } from './checkpointMeta.js';

export const pythonMicroCheckpoint: CheckpointDef = {
  ...checkpointMetadata,
  questions: [
  {
    "id": "python-micro-midpoint",
    "prompt": "Which expression gives the integer midpoint index of left = 3 and right = 8?",
    "choices": [
      {
        "label": "left + (right - left) // 2",
        "correct": true
      },
      {
        "label": "(left + right) / 2"
      },
      {
        "label": "left + right // 2"
      },
      {
        "label": "(right - left) // 2"
      }
    ],
    "explain": "Floor division keeps the result an int: 3 + 5 // 2 = 5. The / operator returns the float 5.5, which cannot index a list; precedence makes left + right // 2 equal 3 + 4 = 7; and (right - left) // 2 is an offset, 2, not a position."
  },
  {
    "id": "python-micro-extend-alias",
    "prompt": "values = [1, 2, 3]; copy = values; copy += [4]. What does print(values) write?",
    "choices": [
      {
        "label": "[1, 2, 3, 4]",
        "correct": true
      },
      {
        "label": "[1, 2, 3]"
      },
      {
        "label": "It raises TypeError"
      }
    ],
    "explain": "copy is a second name for the same list, and += on a list extends that object in place. copy = copy + [4] would build a new list and leave values unchanged."
  },
  {
    "id": "python-micro-range",
    "prompt": "What indices does range(len(values)) produce for a non-empty list?",
    "choices": [
      {
        "label": "0 through len(values) - 1",
        "correct": true
      },
      {
        "label": "1 through len(values)"
      },
      {
        "label": "0 through len(values), including the upper bound"
      }
    ],
    "explain": "Python ranges include the start and exclude the stop value."
  },
  {
    "id": "python-micro-dict-count",
    "prompt": "Which statement safely increments a count for a possibly unseen key?",
    "choices": [
      {
        "label": "counts[key] = counts.get(key, 0) + 1",
        "correct": true
      },
      {
        "label": "counts[key] += 1 without initializing it"
      },
      {
        "label": "counts.append(key)"
      }
    ],
    "explain": "dict.get supplies the zero default before the increment is assigned."
  },
  {
    "id": "python-micro-two-pointer-move",
    "prompt": "nums is sorted ascending, and two pointers start at both ends to find a pair whose sum is target. When nums[left] + nums[right] < target, which move is correct?",
    "choices": [
      {
        "label": "left += 1, since only a larger left value can raise the sum",
        "correct": true
      },
      {
        "label": "right -= 1, since the right value is too large"
      },
      {
        "label": "Move both pointers inward"
      }
    ],
    "explain": "Every pair that uses the current left value with an index up to right sums to at most this total, so that left value can be discarded. Moving right inward can only lower the sum, and moving both can skip the answer."
  },
  {
    "id": "python-micro-empty-star-args",
    "prompt": "def total(*values): return sum(values). What does total() return?",
    "choices": [
      {
        "label": "0",
        "correct": true
      },
      {
        "label": "None"
      },
      {
        "label": "It raises TypeError for the missing argument"
      }
    ],
    "explain": "*values collects zero or more positional arguments into a tuple, so total() receives an empty tuple, and the sum of no numbers is 0."
  },
  {
    "id": "python-micro-rebind-parameter",
    "prompt": "advance(node) runs node = node.next and returns nothing. After advance(head), what does head refer to?",
    "choices": [
      {
        "label": "The same first node as before",
        "correct": true
      },
      {
        "label": "The second node"
      },
      {
        "label": "None"
      }
    ],
    "explain": "The parameter is a separate name for the same object. Rebinding it to node.next moves only the local name, not the caller's head. Mutating an attribute, such as node.value = 0, would be visible to the caller."
  },
  {
    "id": "python-micro-queue",
    "prompt": "Which deque operations implement a FIFO queue?",
    "choices": [
      {
        "label": "append to enqueue and popleft to dequeue",
        "correct": true
      },
      {
        "label": "append and pop from the right"
      },
      {
        "label": "appendleft and popleft from the left"
      }
    ],
    "explain": "Appending on the right and removing on the left preserves arrival order."
  },
  {
    "id": "python-micro-monotonic-stack",
    "prompt": "A next-greater scan keeps a stack of indexes whose values decrease. Reading [2, 1, 5] left to right, which indexes pop when 5 arrives?",
    "choices": [
      {
        "label": "1, then 0",
        "correct": true
      },
      {
        "label": "Only 1"
      },
      {
        "label": "Only 0"
      },
      {
        "label": "None, because 5 is pushed on top"
      }
    ],
    "explain": "Before 5 arrives the stack holds indexes 0 and 1, with values 2 and 1. Five is greater than both, so it is the next greater value for each: index 1 pops first from the top, then index 0."
  },
  {
    "id": "python-micro-lower-bound-tool",
    "prompt": "In a sorted list of a million numbers, which call finds the first index whose value is at least target in O(log n)?",
    "choices": [
      {
        "label": "bisect_left(values, target)",
        "correct": true
      },
      {
        "label": "values.index(target)"
      },
      {
        "label": "sorted(values).index(target)"
      }
    ],
    "explain": "The bisect call binary-searches the insertion point and also works when target is absent. index scans linearly and raises ValueError for a missing value, and sorting again first adds O(n log n) work."
  },
  {
    "id": "python-micro-union-cycle",
    "prompt": "Undirected edges are added one at a time with union(u, v), and union returns False for one edge. What does that mean?",
    "choices": [
      {
        "label": "u and v were already connected, so the edge closes a cycle",
        "correct": true
      },
      {
        "label": "u or v has not been added to the structure yet"
      },
      {
        "label": "The edge merged the two largest components"
      }
    ],
    "explain": "union returns False only when find gives both endpoints the same root. A path already connects them, so the new edge adds a second route between them and closes a cycle."
  },
  {
    "id": "python-micro-flood-fill-cost",
    "prompt": "A grid has rows × cols cells with four-direction moves, and each cell is marked before its neighbors are explored. What is the total time to flood-fill every island?",
    "choices": [
      {
        "label": "O(rows × cols)",
        "correct": true
      },
      {
        "label": "O((rows × cols)²)"
      },
      {
        "label": "O(rows + cols)"
      }
    ],
    "explain": "Marking before exploring means each cell is visited at most once, and each visit checks four neighbors, a constant amount of work. The total is proportional to the number of cells."
  },
  {
    "id": "python-micro-memo-signal",
    "prompt": "When does adding @cache to a recursive function make it much faster?",
    "choices": [
      {
        "label": "When the same arguments recur across different call paths",
        "correct": true
      },
      {
        "label": "When the recursion depth exceeds the interpreter limit"
      },
      {
        "label": "When every call receives unique arguments"
      }
    ],
    "explain": "Memoization pays off when identical subproblems repeat, turning an exponential call tree into one computation per distinct state. It does not reduce recursion depth, and with all-unique arguments it only adds storage."
  },
  {
    "id": "python-micro-power-of-two",
    "prompt": "For n > 0, which expression is True exactly when n is a power of two?",
    "choices": [
      {
        "label": "n & (n - 1) == 0",
        "correct": true
      },
      {
        "label": "n % 2 == 0"
      },
      {
        "label": "n.bit_count() == 2"
      },
      {
        "label": "n & 1 == 1"
      }
    ],
    "explain": "A power of two has exactly one set bit. Subtracting 1 clears that bit and sets every lower bit, so the AND is 0. Python's & binds tighter than comparisons, so no extra parentheses are needed. The remainder test only checks evenness, and the low-bit test checks oddness."
  },
  {
    "id": "python-micro-read-tokens",
    "prompt": "Standard input holds integers separated by spaces and newlines. Which line reads all of them as ints?",
    "choices": [
      {
        "label": "values = list(map(int, sys.stdin.read().split()))",
        "correct": true
      },
      {
        "label": "values = int(sys.stdin.read())"
      },
      {
        "label": "values = sys.stdin.read().split(\" \")"
      },
      {
        "label": "values = list(map(int, sys.stdin.readline().split()))"
      }
    ],
    "explain": "read() returns the whole stream, split() with no argument splits on any run of whitespace including newlines, and map(int, ...) converts each token. int on the whole text fails at the first space, split(\" \") keeps newlines inside tokens and leaves text, and readline() reads only the first line."
  }
],
};

/** The lesson chapter each final-checkpoint question reviews. */
export const finalCheckpointChapters: Readonly<Record<string, string>> = {
  "python-micro-midpoint": "python-values-types",
  "python-micro-extend-alias": "python-lists-grids",
  "python-micro-range": "python-control-flow",
  "python-micro-dict-count": "python-dicts-sets",
  "python-micro-two-pointer-move": "python-control-flow",
  "python-micro-empty-star-args": "python-functions-recursion",
  "python-micro-rebind-parameter": "python-classes-references",
  "python-micro-queue": "python-stacks-queues",
  "python-micro-monotonic-stack": "python-stacks-queues",
  "python-micro-lower-bound-tool": "python-sorting-searching",
  "python-micro-union-cycle": "python-heaps-union-find",
  "python-micro-flood-fill-cost": "python-graphs-traversal",
  "python-micro-memo-signal": "python-dp-backtracking",
  "python-micro-power-of-two": "python-bits-math-strings",
  "python-micro-read-tokens": "python-bits-math-strings",
};
