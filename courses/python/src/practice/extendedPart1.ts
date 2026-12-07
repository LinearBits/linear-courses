import type { CoursePractice } from '@linearbits/plugin-sdk/course-practice';

export const extendedPart1Practice = [
  {
    topicId: "python-lists-grids",
    meta: {
      id: "ext-python-splice-commands",
      title: "In-Place Buffer Splices",
      difficulty: "Medium",
      summary: "Apply slice replacement and reversal commands to a token list in place.",
      tags: ["python-micro", "slicing", "lists"],
      timeComplexity: "O(q × n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n followed by n signed integers forming an initial list, then q followed by q commands. SPLICE l r k v1 ... vk replaces items[l:r] with the k given integers (where k may be 0). REV l r reverses the half-open slice items[l:r] in place. All slice bounds satisfy 0 ≤ l ≤ r ≤ len(items). Print the final list separated by spaces, or empty when no items remain. n and q are at most 2,000.",
    sample: {
      stdin: "5\n10 20 30 40 50\n3\nSPLICE 1 4 2 99 88\nREV 0 3\nSPLICE 2 3 0\n",
      stdout: "88 99 50\n",
    },
    trace: [
      {
        label: "Load five items",
        explanation: "Start with the five integers in a mutable Python list.",
        rows: [["items", [10, 20, 30, 40, 50]]],
      },
      {
        label: "Splice indices 1..4",
        explanation: "Assigning [99, 88] to items[1:4] replaces the three middle elements [20, 30, 40] with two values in place.",
        rows: [["items", [10, 99, 88, 50]]],
      },
      {
        label: "Reverse indices 0..3",
        explanation: "Assigning items[0:3][::-1] back into items[0:3] flips [10, 99, 88] to [88, 99, 10].",
        rows: [["items", [88, 99, 10, 50]]],
      },
      {
        label: "Delete index 2",
        explanation: "Assigning an empty list to items[2:3] removes 10 cleanly, leaving [88, 99, 50].",
        rows: [["items", [88, 99, 50]]],
      },
    ],
    similar: ["ext-python-independent-grid", "ext-python-orchard-harvest"],
  },
  {
    topicId: "python-dicts-sets",
    meta: {
      id: "ext-python-badge-kits",
      title: "Assemble Complete Badge Kits",
      difficulty: "Easy",
      summary: "Count full recipe kits and leftover parts from a bin with Counter math.",
      tags: ["python-micro", "counter", "multiset"],
      timeComplexity: "O(r + s)",
      spaceComplexity: "O(u) unique part names",
    },
    statement: "Read r and s, then r part names required to assemble one badge kit (with repeats when one kit needs multiple copies of a part), followed by s part names currently in the supply bin. r is at least 1 and r, s are at most 100,000. Build as many complete kits as possible and print two integers separated by a space: the number of complete kits built and the total number of unused parts left in the bin.",
    sample: {
      stdin: "4 9\npin pin clip cord\npin pin pin pin pin clip clip cord cord\n",
      stdout: "2 1\n",
    },
    trace: [
      {
        label: "Count recipe needs",
        explanation: "Tally the four recipe tokens with Counter: each kit requires 2 pins, 1 clip, and 1 cord.",
        rows: [["part", ["pin", "clip", "cord"]], ["need", [2, 1, 1]]],
      },
      {
        label: "Count bin stock",
        explanation: "Tally the nine supply tokens: 5 pins, 2 clips, and 2 cords.",
        rows: [["part", ["pin", "clip", "cord"]], ["bin", [5, 2, 2]]],
      },
      {
        label: "Find bottleneck ratio",
        explanation: "Floor-divide stock[p] // need[p] for every required part: min(5 // 2, 2 // 1, 2 // 1) = 2 full kits.",
        rows: [["ratios", [2, 2, 2]], ["kits", [2]]],
      },
      {
        label: "Subtract used parts",
        explanation: "Two kits consume 4 pins, 2 clips, and 2 cords. Multiset subtraction stock - used leaves 1 leftover pin.",
        rows: [["left", [1, 0, 0]], ["ans", [2, 1]]],
      },
    ],
    similar: ["ext-python-supply-shortages", "ext-python-anagram-groups"],
  },
  {
    topicId: "python-control-flow",
    meta: {
      id: "ext-python-longest-flat-stretch",
      title: "Longest Plateau Run",
      difficulty: "Easy",
      summary: "Scan consecutive equal elevation runs with groupby to find the widest plateau.",
      tags: ["python-micro", "itertools", "groupby"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n) including input",
    },
    statement: "Read n (1 ≤ n ≤ 100,000) followed by n signed integers giving elevations along a trail. A plateau is a maximal contiguous run of equal elevations. Print the elevation and length of the longest plateau, separated by a space. Break ties in favor of the earliest plateau.",
    sample: {
      stdin: "9\n4 4 7 7 7 2 5 5 5\n",
      stdout: "7 3\n",
    },
    trace: [
      {
        label: "First run of fours",
        explanation: "groupby yields key 4 with two items, setting the initial best plateau to value 4 of length 2.",
        rows: [["run", [4, 4]], ["best", [4, 2]]],
      },
      {
        label: "Wider run of sevens",
        explanation: "The next contiguous group has three 7s. Because 3 > 2, update best to value 7 of length 3.",
        rows: [["run", [7, 7, 7]], ["best", [7, 3]]],
      },
      {
        label: "Single two",
        explanation: "A lone 2 has width 1, which does not beat 3.",
        rows: [["run", [2]], ["best", [7, 3]]],
      },
      {
        label: "Tie keeps earliest",
        explanation: "Three 5s match length 3, and strict > comparison preserves the earlier plateau 7 3.",
        rows: [["run", [5, 5, 5]], ["best", [7, 3]]],
      },
    ],
    similar: ["ext-python-run-length", "ext-python-shortest-target-run"],
  },
  {
    topicId: "python-heaps-union-find",
    meta: {
      id: "ext-python-topk-rolling-floor",
      title: "Rolling Top-K Cutoff",
      difficulty: "Medium",
      summary: "Maintain a bounded min-heap of size k to report the k-th highest score live.",
      tags: ["python-micro", "heap", "top-k"],
      timeComplexity: "O(n log k)",
      spaceComplexity: "O(n) including output",
    },
    statement: "Read n and k (1 ≤ k ≤ n ≤ 100,000), followed by n signed integer scores arriving in stream order. After each arrival from the k-th score onward, record the k-th highest score seen so far. Print all n − k + 1 recorded cutoffs on one line separated by single spaces.",
    sample: {
      stdin: "6 3\n12 30 8 25 40 19\n",
      stdout: "8 12 25 25\n",
    },
    trace: [
      {
        label: "Fill initial k = 3",
        explanation: "Push 12, 30, and 8 into the min-heap. Once size reaches 3, heap[0] = 8 is the first cutoff.",
        rows: [["heap", [8, 30, 12]], ["out", [8]]],
      },
      {
        label: "Score 25 evicts 8",
        explanation: "25 > 8, so heapreplace pops 8 and sifts 25 in. The weakest top-3 survivor at heap[0] is now 12.",
        rows: [["heap", [12, 30, 25]], ["out", [8, 12]]],
      },
      {
        label: "Score 40 evicts 12",
        explanation: "40 > 12, so heapreplace pops 12 and inserts 40. The new cutoff at heap[0] rises to 25.",
        rows: [["heap", [25, 30, 40]], ["out", [8, 12, 25]]],
      },
      {
        label: "Score 19 stays out",
        explanation: "19 is below heap[0] = 25, so the top-3 heap stays untouched and the cutoff remains 25.",
        rows: [["heap", [25, 30, 40]], ["out", [8, 12, 25, 25]]],
      },
    ],
    similar: ["ext-python-priority-alerts", "ext-python-window-coolest"],
  },
  {
    topicId: "python-values-types",
    meta: {
      id: "ext-python-recipe-scaling",
      title: "Scale the Recipe Exactly",
      difficulty: "Easy",
      summary: "Multiply fractional amounts exactly with Fraction and print mixed numbers.",
      tags: ["python-micro", "fractions", "divmod"],
      timeComplexity: "O(n log M) for values up to M",
      spaceComplexity: "O(n) including output",
    },
    statement: "Read n and a scale factor, then n lines each holding a lowercase ingredient name and its amount. The factor and every amount are written as a whole number such as 2 or as a fraction such as 3/4. Multiply every amount by the factor exactly, without rounding, and print each ingredient with its new amount in lowest terms: a whole number such as 3, a proper fraction such as 1/4, or a whole number followed by a proper fraction, such as 1 1/8. n is between 1 and 1,000, numerators are between 0 and 1,000,000, and denominators are between 1 and 1,000,000.",
    sample: {
      stdin: "3 3/2\nflour 3/4\nsugar 2\nsalt 1/6\n",
      stdout: "flour 1 1/8\nsugar 3\nsalt 1/4\n",
    },
    trace: [
      {
        label: "Parse exact fractions",
        explanation: "Fraction reads 3/4, 2 and 1/6 as exact ratios of integers, and the factor 3/2 the same way. A float cannot store 1/6 exactly, so every later step would carry a rounding error.",
        rows: [["amount", ["3/4", "2", "1/6"]], ["factor", ["3/2"]]],
      },
      {
        label: "Multiply exactly",
        explanation: "3/4 × 3/2 is 9/8 and 2 × 3/2 is 3. 1/6 × 3/2 is 3/12, which Fraction reduces to lowest terms, 1/4, as soon as it is created.",
        rows: [["scaled", ["9/8", "3", "1/4"]]],
      },
      {
        label: "Split with divmod",
        explanation: "divmod(numerator, denominator) returns the whole part and the leftover numerator: 9/8 gives 1 and 1, 3 gives 3 and 0, and 1/4 gives 0 and 1.",
        rows: [["whole", [1, 3, 0]], ["left", [1, 0, 1]]],
      },
      {
        label: "Format mixed numbers",
        explanation: "A zero leftover prints only the whole part, a zero whole part prints only the fraction, and anything else prints both: 1 1/8, 3 and 1/4.",
        rows: [["flour", ["1", "1/8"]], ["sugar", ["3"]], ["salt", ["1/4"]]],
      },
    ],
    similar: ["ext-python-clock-offsets", "ext-python-missing-readings"],
  },
  {
    topicId: "python-lists-grids",
    meta: {
      id: "ext-python-stamp-turns",
      title: "Rotate and Flip the Stamp",
      difficulty: "Easy",
      summary: "Turn and mirror a character grid with zip, slices and list comprehensions.",
      tags: ["python-micro", "grid", "comprehension"],
      timeComplexity: "O(q × r × c) for q commands",
      spaceComplexity: "O(r × c)",
    },
    statement: "Read r and c, then r rows of c characters describing a stamp design, then one line of commands made of the letters R and F; the line may be empty. R turns the design 90 degrees clockwise, which swaps its numbers of rows and columns, and F flips it left to right by reversing every row. Apply the commands in order and print the final design, one row per line. Every character is a letter, a digit, . or #; r and c are between 1 and 100, and there are at most 100 commands.",
    sample: {
      stdin: "2 3\nab#\nc..\nRRF\n",
      stdout: "c..\nab#\n",
    },
    trace: [
      {
        label: "Read the stamp",
        explanation: "The design is a list of two row strings, each three characters wide.",
        rows: [["row 0", ["a", "b", "#"]], ["row 1", ["c", ".", "."]]],
      },
      {
        label: "Turn clockwise",
        explanation: "design[::-1] puts the bottom row first, and zip(*rows) then reads down each column. Every column, read from the bottom up, becomes a new row, so the 2 by 3 stamp becomes 3 by 2.",
        rows: [["row 0", ["c", "a"]], ["row 1", [".", "b"]], ["row 2", [".", "#"]]],
      },
      {
        label: "Turn again",
        explanation: "The second R rebuilds the rows the same way. Two quarter turns make a half turn, so the stamp is 2 by 3 again with its rows swapped and each row reversed.",
        rows: [["row 0", [".", ".", "c"]], ["row 1", ["#", "b", "a"]]],
      },
      {
        label: "Flip left to right",
        explanation: "F builds row[::-1] for every row. After a half turn, the flip leaves the original rows in reverse order, so the printed stamp is the original turned upside down.",
        rows: [["row 0", ["c", ".", "."]], ["row 1", ["a", "b", "#"]]],
      },
    ],
    similar: ["ext-python-independent-grid", "ext-python-splice-commands"],
  },
  {
    topicId: "python-functions-recursion",
    meta: {
      id: "ext-python-assembly-costs",
      title: "Roll Up Assembly Costs",
      difficulty: "Medium",
      summary: "Memoize a recursive bill-of-materials total so shared parts are costed once.",
      tags: ["python-micro", "memoization", "recursion"],
      timeComplexity: "O(n + p) calls for p child pairs",
      spaceComplexity: "O(n + p)",
    },
    statement: "Read n, then one line for each part from 0 to n − 1: the part's own cost, a count k, and k pairs child quantity, meaning one unit of the part uses quantity units of that child part. A part's full cost is its own cost plus, for every pair, quantity times the child's full cost. No part contains itself directly or indirectly, and parts nest at most 200 levels deep. Print the full cost of every part in order, separated by spaces. Costs can be far larger than 64 bits, so print them exactly. n is at most 300, each part has at most 10 pairs, own costs are between 0 and 1,000, and quantities are between 1 and 1,000.",
    sample: {
      stdin: "4\n5 2 1 2 2 1\n3 1 3 4\n7 1 3 2\n2 0\n",
      stdout: "38 11 11 2\n",
    },
    trace: [
      {
        label: "Read the parts",
        explanation: "Part 0 costs 5 itself and uses 2 of part 1 and 1 of part 2. Parts 1 and 2 both use part 3, which has no children.",
        rows: [["part", [0, 1, 2, 3]], ["own", [5, 3, 7, 2]], ["pairs", [2, 1, 1, 0]]],
      },
      {
        label: "Reach the base case",
        explanation: "full_cost(0) calls full_cost(1), which calls full_cost(3). Part 3 has no pairs, so its loop adds nothing and it returns its own cost, 2.",
        rows: [["calls", [0, 1, 3]], ["cost 3", [2]]],
      },
      {
        label: "Unwind part 1",
        explanation: "Part 1 adds 4 × 2 to its own 3 and returns 11. The cache decorator has now stored the results for parts 3 and 1 under their arguments.",
        rows: [["cached", [3, 1]], ["cost", [2, 11]]],
      },
      {
        label: "Hit the cache",
        explanation: "Part 2 asks for part 3 again. The stored 2 comes back without running the body, so part 2 costs 7 + 2 × 2 = 11.",
        rows: [["cached", [3, 1, 2]], ["cost", [2, 11, 11]]],
      },
      {
        label: "Total every part",
        explanation: "Part 0 costs 5 + 2 × 11 + 1 × 11 = 38. The calls for parts 1, 2 and 3 in the print loop are cache hits, so each body runs exactly once.",
        rows: [["part", [0, 1, 2, 3]], ["cost", [38, 11, 11, 2]]],
      },
    ],
    similar: ["ext-python-nested-box-weights", "ext-python-sheet-recalc"],
  },
  {
    topicId: "python-classes-references",
    meta: {
      id: "ext-python-shelf-paths",
      title: "Shelf Search Paths",
      difficulty: "Easy",
      summary: "Insert call numbers into a binary search tree of nodes and spell search paths.",
      tags: ["python-micro", "binary-tree", "references"],
      timeComplexity: "O((n + q) × h) for tree height h",
      spaceComplexity: "O(n + q × h) including output",
    },
    statement: "Read n distinct call numbers and insert them in order into an initially empty binary search tree of node objects. A new number starts at the root and moves to the left child when it is smaller than the current node or to the right child when it is larger, until it reaches an empty link, where it becomes a new node. Then read q query numbers. For each query, print on its own line the turns from the root to the node that holds it as a string of L and R, root if it is the root, or missing if it was never inserted. n is between 1 and 300, so the tree is never more than 300 levels deep; q is between 1 and 1,000, and every number is between 1 and 1,000,000.",
    sample: {
      stdin: "6\n50 30 70 40 35 80\n4\n35 50 60 80\n",
      stdout: "LRL\nroot\nmissing\nRR\n",
    },
    trace: [
      {
        label: "Plant the root",
        explanation: "The first number becomes the root node, whose left and right links start as None. 30 is smaller, so it fills the empty left link; 70 is larger and fills the right link.",
        rows: [["value", [50, 30, 70]], ["path", ["root", "L", "R"]]],
      },
      {
        label: "Walk down to insert",
        explanation: "40 goes left at 50 and right at 30. 35 goes left, right, then left at 40, and 80 goes right twice. Each new node hangs from the None link where its walk stopped.",
        rows: [["value", [50, 30, 70, 40, 35, 80]], ["path", ["root", "L", "R", "LR", "LRL", "RR"]]],
      },
      {
        label: "Search for 35",
        explanation: "A query repeats the same comparisons from the root, appending L or R at every step, and stops at the node holding 35 after the turns LRL.",
        rows: [["visited", [50, 30, 40, 35]], ["turns", ["L", "R", "L"]]],
      },
      {
        label: "Root and missing",
        explanation: "50 matches the root before any turn, so its empty path prints root. 60 goes right to 70 and then left into None, so it prints missing. 80 prints RR.",
        rows: [["query", [35, 50, 60, 80]], ["answer", ["LRL", "root", "miss", "RR"]]],
      },
    ],
    similar: ["ext-python-prefix-word-counts", "ext-python-class-day-plan"],
  },
] satisfies readonly CoursePractice[];
