import type { CheckpointDef } from './types.js';
import { checkpointMetadata } from './checkpointMeta.js';

export const javaMicroCheckpoint: CheckpointDef = {
  ...checkpointMetadata,
  questions: [
  {
    "id": "java-micro-entrypoint",
    "prompt": "Which method signature can launch a Java command-line program?",
    "choices": [
      {
        "label": "public static void main(String[] args)",
        "correct": true
      },
      {
        "label": "public void start(List<String> args)"
      },
      {
        "label": "static int main(String args)"
      }
    ],
    "explain": "The JVM looks for a public static void main method that accepts a String array."
  },
  {
    "id": "java-micro-array-copy",
    "prompt": "What does this print? int[] a = {1, 2, 3}; int[] b = a; int[] c = Arrays.copyOf(a, a.length); b[0] = 7; c[1] = 8; System.out.println(Arrays.toString(a));",
    "choices": [
      {
        "label": "[1, 2, 3]"
      },
      {
        "label": "[7, 8, 3]"
      },
      {
        "label": "[7, 2, 3]",
        "correct": true
      },
      {
        "label": "[1, 8, 3]"
      }
    ],
    "explain": "b is an alias of a, so b[0] = 7 changes a. Arrays.copyOf builds a separate array, so c[1] = 8 leaves a untouched."
  },
  {
    "id": "java-micro-map-count",
    "prompt": "Which expression increments a frequency stored in a Map<String, Integer>?",
    "choices": [
      {
        "label": "counts.put(key, counts.getOrDefault(key, 0) + 1)",
        "correct": true
      },
      {
        "label": "counts[key]++"
      },
      {
        "label": "counts.add(key, 1)"
      }
    ],
    "explain": "getOrDefault supplies zero for an unseen key before put stores the incremented count."
  },
  {
    "id": "java-micro-loop-advance",
    "prompt": "What does this print? int i = 0, sum = 0; while (i < 5) { if (i % 2 == 0) { i++; continue; } sum += i; i++; } System.out.println(sum);",
    "choices": [
      {
        "label": "6"
      },
      {
        "label": "4",
        "correct": true
      },
      {
        "label": "10"
      },
      {
        "label": "Nothing, because the loop never ends"
      }
    ],
    "explain": "continue skips the rest of the body, so the even branch advances i itself before skipping. Only the odd values 1 and 3 are added. Without that i++, i would stay at 0 and the loop would never end."
  },
  {
    "id": "java-micro-primitive-arguments",
    "prompt": "static void swap(int a, int b) { int t = a; a = b; b = t; } What does int x = 1, y = 2; swap(x, y); System.out.println(x + \" \" + y); print?",
    "choices": [
      {
        "label": "2 1"
      },
      {
        "label": "2 2"
      },
      {
        "label": "1 2",
        "correct": true
      },
      {
        "label": "1 1"
      }
    ],
    "explain": "swap receives copies of the two values and exchanges only its own parameters. A method cannot reassign the caller's primitive variables, so return the new values instead."
  },
  {
    "id": "java-micro-int-lambda",
    "prompt": "Which variable type can hold the lambda value -> value * 2 for int values without boxing?",
    "choices": [
      {
        "label": "Function<Integer, Integer>"
      },
      {
        "label": "IntUnaryOperator",
        "correct": true
      },
      {
        "label": "Supplier<Integer>"
      },
      {
        "label": "Runnable"
      }
    ],
    "explain": "IntUnaryOperator declares int applyAsInt(int), so the values stay primitive. Function<Integer, Integer> also fits the lambda but boxes every value, and Supplier and Runnable take no argument."
  },
  {
    "id": "java-micro-reference-reassign",
    "prompt": "ListNode a = new ListNode(1); ListNode b = a; b.value = 4; b = new ListNode(9); What does System.out.println(a.value + \" \" + b.value); print?",
    "choices": [
      {
        "label": "1 9"
      },
      {
        "label": "4 9",
        "correct": true
      },
      {
        "label": "9 9"
      },
      {
        "label": "4 4"
      }
    ],
    "explain": "b.value = 4 writes through the shared reference and changes the node that a names. Assigning a new node to b only redirects b, so a still refers to the original node."
  },
  {
    "id": "java-micro-trie-prefix",
    "prompt": "A trie stores \"app\" and \"apple\". What do search(\"appl\") and startsWith(\"appl\") return?",
    "choices": [
      {
        "label": "true and true"
      },
      {
        "label": "false and false"
      },
      {
        "label": "true and false"
      },
      {
        "label": "false and true",
        "correct": true
      }
    ],
    "explain": "The path a, p, p, l exists, so startsWith is true. No stored word ends at that node, so it has no end marker and search is false."
  },
  {
    "id": "java-micro-queue",
    "prompt": "Which ArrayDeque operations form a FIFO queue?",
    "choices": [
      {
        "label": "offerLast to enqueue and pollFirst to dequeue",
        "correct": true
      },
      {
        "label": "push to enqueue and pop to dequeue from the same end"
      },
      {
        "label": "addFirst to enqueue and pollFirst to dequeue"
      }
    ],
    "explain": "Adding at the tail and removing at the head preserves first-in, first-out order."
  },
  {
    "id": "java-micro-string-order",
    "prompt": "What does this print? String[] words = {\"b\", \"B\", \"a\"}; Arrays.sort(words); System.out.println(Arrays.toString(words));",
    "choices": [
      {
        "label": "[a, b, B]"
      },
      {
        "label": "[B, a, b]",
        "correct": true
      },
      {
        "label": "[a, B, b]"
      },
      {
        "label": "[b, B, a]"
      }
    ],
    "explain": "Natural String order compares UTF-16 code units, and every uppercase ASCII letter comes before every lowercase one: B is 66 and a is 97. Sort with String.CASE_INSENSITIVE_ORDER to ignore case."
  },
  {
    "id": "java-micro-lower-bound",
    "prompt": "lowerBound returns the first index whose value is at least the target. What does it return for {1, 3, 5} and target 4?",
    "choices": [
      {
        "label": "1"
      },
      {
        "label": "3"
      },
      {
        "label": "2",
        "correct": true
      },
      {
        "label": "-1"
      }
    ],
    "explain": "Index 2 holds 5, the first value that is at least 4, so 4 would be inserted there. A lower bound always returns an insertion point, never -1."
  },
  {
    "id": "java-micro-union-count",
    "prompt": "Stations 0 to 4 receive cables 0-1, 1-2, 3-4, then 2-0. A union-find count starts at 5 and drops by one for each union that joins two roots. What is the final count?",
    "choices": [
      {
        "label": "1"
      },
      {
        "label": "2",
        "correct": true
      },
      {
        "label": "3"
      },
      {
        "label": "4"
      }
    ],
    "explain": "The first three cables each join two separate groups, taking the count from 5 to 2. Cable 2-0 connects nodes that already share a root, so the count stays at 2."
  },
  {
    "id": "java-micro-bfs-distance",
    "prompt": "Which traversal finds the fewest moves from a start cell to every open cell of an unweighted grid?",
    "choices": [
      {
        "label": "DFS that records each cell's depth on its first visit"
      },
      {
        "label": "DFS that keeps the largest depth seen for each cell"
      },
      {
        "label": "BFS that records each cell's distance when it is first enqueued",
        "correct": true
      },
      {
        "label": "A row-by-row scan that counts steps from the start"
      }
    ],
    "explain": "BFS expands cells in nondecreasing distance, so the first time it reaches a cell is along a shortest path. DFS can reach a cell first through a long detour."
  },
  {
    "id": "java-micro-subset-count",
    "prompt": "A backtracking search makes one skip call and one include call at each of 3 positions. How many completed subsets reach the base case?",
    "choices": [
      {
        "label": "3"
      },
      {
        "label": "6"
      },
      {
        "label": "7"
      },
      {
        "label": "8",
        "correct": true
      }
    ],
    "explain": "Each position doubles the number of paths, so 3 positions give 2 × 2 × 2 = 8 subsets, including the empty one."
  },
  {
    "id": "java-micro-long-accumulator",
    "prompt": "What does this print? long total = 0; for (int x : new int[]{2000000000, 2000000000}) total += x; System.out.println(total);",
    "choices": [
      {
        "label": "-294967296"
      },
      {
        "label": "4000000000",
        "correct": true
      },
      {
        "label": "It fails to compile"
      },
      {
        "label": "2000000000"
      }
    ],
    "explain": "total is a long, so each int x is widened before it is added and the sum never passes through int. Overflow happens only when two ints are combined before widening."
  }
],
};
