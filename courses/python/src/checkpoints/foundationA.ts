import type { ChapterCheckpoint } from './types.js';

export const foundationACheckpoints = [
  {
    topicId: "python-values-types",
    id: "python-values-types-checkpoint",
    title: "Values & Types checkpoint",
    summary: "Predict floor division, parsing, sentinels, type hints, and return values in small scripts.",
    passPct: 80,
    contentVersion: "1.0.0",
    estimatedMinutes: 5,
    learningObjectives: [
      "Predict integer, float, and floor-division results, including negative operands.",
      "Choose conversions and sentinels that keep parsed, missing, and annotated values honest.",
    ],
    questions: [
      {
        id: "python-values-types-floor-negative-divisor",
        prompt: "What does print(7 // -2, 7 % -2) write?",
        choices: [
          { label: "-4 -1", correct: true },
          { label: "-3 1" },
          { label: "-3 -1" },
          { label: "-4 1" },
        ],
        explain: "Floor division rounds toward negative infinity, so 7 / -2 = -3.5 becomes -4. The remainder takes the divisor's sign so that (7 // -2) * -2 + 7 % -2 is 7 again: 8 + (-1) = 7.",
      },
      {
        id: "python-values-types-parse-line",
        prompt: 'A line of input holds the text "7 3". Which code prints the floor quotient 2?',
        choices: [
          { label: "a, b = map(int, line.split()); print(a // b)", correct: true },
          { label: "a, b = line.split(); print(a // b)" },
          { label: "print(int(line) // 3)" },
          { label: "a, b = map(int, line.split()); print(a / b)" },
        ],
        explain: 'split() yields the text tokens "7" and "3", and int converts each before the division. Floor-dividing the raw strings raises TypeError, int("7 3") raises ValueError because of the space, and / returns about 2.33 instead of 2.',
      },
      {
        id: "python-values-types-max-sentinel",
        prompt: "best tracks the largest score seen, and every score may be negative. Which start value is correct before best = max(best, score) runs for each score?",
        choices: [
          { label: 'best = -float("inf")', correct: true },
          { label: "best = 0" },
          { label: "best = None" },
          { label: 'best = float("inf")' },
        ],
        explain: "Negative infinity is below every real score, so the first max replaces it. Starting at 0 reports 0 when all scores are negative, None makes max raise TypeError when it meets an int, and positive infinity is never replaced.",
      },
      {
        id: "python-values-types-hints-runtime",
        prompt: 'def double(x: int) -> int: return x * 2. What does print(double("ab")) write?',
        choices: [
          { label: "abab", correct: true },
          { label: "It raises TypeError because x is hinted as int" },
          { label: "4" },
          { label: "ab2" },
        ],
        explain: "Python does not check annotations when a function runs. The body multiplies a str by 2, which repeats the text. A static checker such as mypy would flag the call before the program runs.",
      },
      {
        id: "python-values-types-none-return",
        prompt: 'main is defined as def main() -> None: print("hi"). What does print(main()) write?',
        choices: [
          { label: "hi, then None on the next line", correct: true },
          { label: "hi only" },
          { label: "None only" },
          { label: "None, then hi on the next line" },
        ],
        explain: "Calling main() runs its body first, which prints hi. A function that ends without return gives back None, and the outer print writes that value. The -> None annotation documents the result; it does not suppress it.",
      },
    ],
  },
  {
    topicId: "python-lists-grids",
    id: "python-lists-grids-checkpoint",
    title: "Lists & Grids checkpoint",
    summary: "Check grid allocation, shallow copies, slices, prefix sums, and safe edits during a loop.",
    passPct: 80,
    contentVersion: "1.0.0",
    estimatedMinutes: 5,
    learningObjectives: [
      "Allocate grids and copies whose rows change only when intended.",
      "Read slices and prefix-sum differences, and edit a list without skipping elements.",
    ],
    questions: [
      {
        id: "python-lists-grids-allocate-rows",
        prompt: "Which expression builds a grid with 3 rows and 4 columns of zeros whose rows change independently?",
        choices: [
          { label: "[[0] * 4 for _ in range(3)]", correct: true },
          { label: "[[0] * 4] * 3" },
          { label: "[[0] * 3 for _ in range(4)]" },
          { label: "[0] * 12" },
        ],
        explain: "The comprehension evaluates [0] * 4 once per row, so each of the 3 rows is a new list of 4 cells. Multiplying the outer list repeats one row reference three times, swapping the counts gives 4 rows of 3, and a flat list has no rows to index.",
      },
      {
        id: "python-lists-grids-shallow-copy",
        prompt: "a = [[1, 2], [3]]; b = a.copy(); b.append([4]); b[0].append(9). What does print(len(a), a[0]) write?",
        choices: [
          { label: "2 [1, 2, 9]", correct: true },
          { label: "3 [1, 2, 9]" },
          { label: "2 [1, 2]" },
          { label: "3 [1, 2]" },
        ],
        explain: "copy() builds a new outer list, so appending [4] to b leaves a with two rows. The inner lists are not copied: b[0] and a[0] are the same list, so the 9 shows through both names.",
      },
      {
        id: "python-lists-grids-index-slice",
        prompt: "values = [4, 8, 15, 16]. What does print(values[-1], values[1:3]) write?",
        choices: [
          { label: "16 [8, 15]", correct: true },
          { label: "16 [8, 15, 16]" },
          { label: "4 [8, 15]" },
          { label: "15 [4, 8, 15]" },
        ],
        explain: "Index -1 counts from the end, giving 16. A slice includes its start index and stops before its end index, so values[1:3] holds positions 1 and 2.",
      },
      {
        id: "python-lists-grids-prefix-difference",
        prompt: "prefix = [0, 5, 3, 10, 11] was built from values = [5, -2, 7, 1]. What is prefix[3] - prefix[1]?",
        choices: [
          { label: "5, the sum of values[1] and values[2]", correct: true },
          { label: "6, the sum of values[1] through values[3]" },
          { label: "10, the sum of values[0] through values[2]" },
          { label: "3, the sum of values[0] and values[1]" },
        ],
        explain: "prefix[i] stores the sum of the values before index i. prefix[3] covers indexes 0 to 2 and prefix[1] covers index 0, so the difference leaves -2 + 7 = 5. In general prefix[right + 1] - prefix[left] sums an inclusive range.",
      },
      {
        id: "python-lists-grids-pop-while-enumerating",
        prompt: "nums = [-1, -2, 3]. This loop should delete every negative value: for i, v in enumerate(nums): if v < 0: nums.pop(i). What is nums afterward?",
        choices: [
          { label: "[-2, 3]", correct: true },
          { label: "[3]" },
          { label: "[-1, 3]" },
          { label: "It raises IndexError" },
        ],
        explain: "Popping index 0 shifts -2 into index 0, but enumerate moves on to index 1 and reads 3, so -2 is never checked. Build a new list instead: nums = [v for v in nums if v >= 0].",
      },
    ],
  },
  {
    topicId: "python-dicts-sets",
    id: "python-dicts-sets-checkpoint",
    title: "Dictionaries & Sets checkpoint",
    summary: "Check key order, safe removal, Counter defaults, hashable keys, and grouping.",
    passPct: 80,
    contentVersion: "1.0.0",
    estimatedMinutes: 5,
    learningObjectives: [
      "Predict how dictionaries, sets, and Counter treat missing, repeated, and replaced keys.",
      "Choose the lookup or grouping call that stores exactly the intended values.",
    ],
    questions: [
      {
        id: "python-dicts-sets-insertion-order",
        prompt: 'd = {"b": 1, "a": 2}; d["b"] = 3; d["c"] = 0. What does print(list(d)) write?',
        choices: [
          { label: "['b', 'a', 'c']", correct: true },
          { label: "['a', 'b', 'c']" },
          { label: "['a', 'c', 'b']" },
          { label: "[3, 2, 0]" },
        ],
        explain: 'Dictionaries remember the order in which keys were first inserted, and list(d) lists keys, not values. Replacing the value for "b" keeps its position; only the new key "c" goes to the end.',
      },
      {
        id: "python-dicts-sets-pop-fallback",
        prompt: 'stock = {"pen": 2}. What does print(stock.pop("ink", 0), stock.pop("pen"), stock) write?',
        choices: [
          { label: "0 2 {}", correct: true },
          { label: "It raises KeyError for ink" },
          { label: "None 2 {}" },
          { label: "0 2 {'pen': 2}" },
        ],
        explain: 'With a fallback, pop returns it for a missing key instead of raising KeyError. pop("pen") removes the key and returns its value 2, leaving an empty dictionary.',
      },
      {
        id: "python-dicts-sets-counter-missing",
        prompt: 'c = Counter(["x", "y", "x"]); c["z"] += 1. What does print(c["x"], c["z"], len(c)) write?',
        choices: [
          { label: "2 1 3", correct: true },
          { label: "It raises KeyError for z" },
          { label: "2 1 2" },
          { label: "2 0 2" },
        ],
        explain: "Counter reads a missing key as 0 without storing it, so the += computes 0 + 1 and then stores z with count 1. The counter now holds three keys: x with 2, y with 1, and z with 1.",
      },
      {
        id: "python-dicts-sets-hashable-member",
        prompt: "Which line raises TypeError?",
        choices: [
          { label: "seen = {[1, 2]}", correct: true },
          { label: "seen = {(1, 2)}" },
          { label: "seen = {frozenset([1, 2])}" },
          { label: "seen = set([1, 2])" },
        ],
        explain: "Set members and dictionary keys must be hashable. A list can change after insertion, so it is unhashable. Tuples and frozensets of hashable values work, and set([1, 2]) stores the two integers rather than the list.",
      },
      {
        id: "python-dicts-sets-group-setdefault",
        prompt: "groups = {} is a plain dict. Which loop body adds each word to the list for its first letter?",
        choices: [
          { label: "groups.setdefault(word[0], []).append(word)", correct: true },
          { label: "groups[word[0]].append(word)" },
          { label: "groups.get(word[0], []).append(word)" },
          { label: "groups[word[0]] = [word]" },
        ],
        explain: "setdefault inserts an empty list the first time a letter appears and returns the stored list every time, so append lands in the dictionary. Bracket access raises KeyError for a new letter, get returns a temporary list that is never stored, and assignment replaces earlier words.",
      },
    ],
  },
] satisfies readonly ChapterCheckpoint[];
