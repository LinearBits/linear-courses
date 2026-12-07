import type { CoursePractice } from '@linearbits/plugin-sdk/course-practice';

export const extendedPart1Practice = [
  {
    topicId: "java-maps-sets",
    meta: {
      id: "ext-java-window-distinct",
      title: "Distinct Window Kinds",
      difficulty: "Easy",
      summary: "Slide a fixed window and prune zero counts with Map.merge.",
      tags: ["java-micro", "hash-map", "sliding-window"],
      timeComplexity: "O(n) expected",
      spaceComplexity: "O(k)",
    },
    statement: "Read n and k with 1 ≤ k ≤ n ≤ 20,000, followed by n lowercase ASCII tags. For every contiguous window of length k from left to right, print how many distinct tags appear in that window, separated by single spaces.",
    sample: { stdin: "6 3\nred blue red red green blue\n", stdout: "2 2 2 3\n" },
    trace: [
      {
        label: "Fill the first window",
        explanation: "Insert the first three tags with merge. Red appears twice and blue once, so map.size() is 2.",
        rows: [["win", ["red", "blue", "red"]], ["cnt", [2, 1]], ["ans", [2]]],
      },
      {
        label: "Slide to index 3",
        explanation: "Add red and decrement the outgoing red. Red still has count 2, so two keys remain.",
        rows: [["win", ["blue", "red", "red"]], ["cnt", [1, 2]], ["ans", [2, 2]]],
      },
      {
        label: "Evict a zeroed key",
        explanation: "Add green and decrement blue to 0. Returning null from merge deletes blue so size stays 2.",
        rows: [["win", ["red", "red", "grn"]], ["cnt", [2, 1]], ["ans", [2, 2, 2]]],
      },
      {
        label: "Finish the last window",
        explanation: "Add blue and decrement red from 2 to 1. Red, green, and blue are all active, giving 3.",
        rows: [["win", ["red", "grn", "blue"]], ["cnt", [1, 1, 1]], ["ans", [2, 2, 2, 3]]],
      },
    ],
    similar: ["ext-java-exhibit-votes", "ext-java-budget-window"],
  },
  {
    topicId: "java-maps-sets",
    meta: {
      id: "ext-java-shuttle-departures",
      title: "Next Shuttle Departure",
      difficulty: "Medium",
      summary: "Track active shuttle minutes in a TreeSet and answer ceiling queries.",
      tags: ["java-micro", "treeset", "navigable-bounds"],
      timeComplexity: "O(q log q)",
      spaceComplexity: "O(q)",
    },
    statement: "Read q with 1 ≤ q ≤ 20,000, followed by q events. Each event gives an operator (+, -, or ?) and a minute t with 0 ≤ t ≤ 1,000,000,000. Event + t adds a shuttle at minute t, - t cancels minute t if present, and ? t asks for the earliest active shuttle at or after minute t, or -1 when none exists. At least one ? event appears. Print all query answers separated by single spaces.",
    sample: { stdin: "7\n+ 15\n+ 40\n? 20\n+ 25\n? 20\n- 25\n? 41\n", stdout: "40 25 -1\n" },
    trace: [
      {
        label: "Add 15 and 40",
        explanation: "TreeSet stores active shuttle minutes in sorted order: 15 then 40.",
        rows: [["set", [15, 40]]],
      },
      {
        label: "Query ceiling of 20",
        explanation: "ceiling(20) skips 15 and returns 40, the earliest shuttle at or after 20.",
        rows: [["set", [15, 40]], ["ask", [20]], ["out", [40]]],
      },
      {
        label: "Insert 25 and re-query",
        explanation: "Adding 25 updates the sorted tree, so ceiling(20) now returns 25.",
        rows: [["set", [15, 25, 40]], ["out", [40, 25]]],
      },
      {
        label: "Cancel 25 and ask 41",
        explanation: "Removing 25 leaves 15 and 40. ceiling(41) finds nothing and returns null, printed as -1.",
        rows: [["set", [15, 40]], ["ask", [41]], ["out", [40, 25, -1]]],
      },
    ],
    similar: ["ext-java-delivery-windows", "ext-java-exhibit-votes"],
  },
  {
    topicId: "java-sorting-searching",
    meta: {
      id: "ext-java-dock-schedule",
      title: "Merge Dock Reservations",
      difficulty: "Medium",
      summary: "Sort signed intervals with Integer.compare and merge overlapping spans.",
      tags: ["java-micro", "comparator", "intervals"],
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n with 1 ≤ n ≤ 20,000, followed by n inclusive dock intervals start end where start ≤ end and both endpoints fit in a signed 32-bit int. Two intervals [a, b] and [c, d] with a ≤ c merge into [a, max(b, d)] whenever c ≤ b. Print the merged intervals in ascending order as start:end tokens separated by single spaces.",
    sample: { stdin: "4\n8 10\n1 4\n3 6\n12 15\n", stdout: "1:6 8:10 12:15\n" },
    trace: [
      {
        label: "Sort safely by start",
        explanation: "Comparator.comparingInt orders starts without subtraction overflow, breaking ties by end.",
        rows: [["beg", [1, 3, 8, 12]], ["end", [4, 6, 10, 15]]],
      },
      {
        label: "Seed with [1, 4]",
        explanation: "Start the merged list with the earliest reservation [1, 4].",
        rows: [["cur", [1, 4]]],
      },
      {
        label: "Extend on overlap",
        explanation: "Next interval [3, 6] has 3 <= 4, so extend the active end to max(4, 6) = 6.",
        rows: [["cur", [1, 6]]],
      },
      {
        label: "Append disjoint spans",
        explanation: "[8, 10] starts after 6 and [12, 15] starts after 10, so both start new merged spans.",
        rows: [["beg", [1, 8, 12]], ["end", [6, 10, 15]]],
      },
    ],
    similar: ["ext-java-rank-stations", "ext-java-delivery-windows"],
  },
  {
    topicId: "java-bits-math-strings",
    meta: {
      id: "ext-java-sensor-overlap",
      title: "Shared Sensor Channels",
      difficulty: "Easy",
      summary: "Intersect two channel sets with BitSet and report shared channels.",
      tags: ["java-micro", "bitset", "bitwise"],
      timeComplexity: "O(a + b + W)",
      spaceComplexity: "O(W) 64-bit words",
    },
    statement: "Two receivers monitor channels numbered 0 through 4,095. Read a and b (each between 0 and 5,000), followed by a channel IDs for receiver A and b channel IDs for receiver B (duplicates allowed). Print count low:high when at least one channel is monitored by both receivers, or 0 when no channel is shared.",
    sample: { stdin: "5 4\n12 3 9 3 20\n7 20 3 9\n", stdout: "3 3:20\n" },
    trace: [
      {
        label: "Set receiver A bits",
        explanation: "BitSet deduplicates repeated channel 3 automatically, leaving bits {3, 9, 12, 20}.",
        rows: [["setA", [3, 9, 12, 20]]],
      },
      {
        label: "Set receiver B bits",
        explanation: "Receiver B sets bits {3, 7, 9, 20} in a second BitSet.",
        rows: [["setB", [3, 7, 9, 20]]],
      },
      {
        label: "Word-level AND",
        explanation: "first.and(second) intersects every 64-bit word in place, leaving {3, 9, 20}.",
        rows: [["both", [3, 9, 20]], ["cnt", [3]]],
      },
      {
        label: "Read extreme set bits",
        explanation: "nextSetBit(0) finds 3 and previousSetBit(length - 1) finds 20.",
        rows: [["cnt", [3]], ["span", [3, 20]]],
      },
    ],
    similar: ["ext-java-shift-flags", "ext-java-meter-tokens"],
  },
  {
    topicId: "java-values-types",
    meta: {
      id: "ext-java-gauge-gap-fill",
      title: "Gauge Gap Fill",
      difficulty: "Easy",
      summary: "Carry the latest reading forward in an Integer that starts as null.",
      tags: ["java-micro", "wrappers", "null"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n) output",
    },
    statement: "A river gauge logs n readings. Each token is a single dash for a missed reading or an integer reading: digits 0 to 9 with an optional + or - sign, possibly with leading zeros. Replace every dash with the latest reading before it; dashes before the first reading stay dashes. Print the filled log with single spaces, writing each reading in plain form without a + sign or leading zeros, so +4 prints as 4 and -0 as 0. n is between 1 and 20,000, and every reading fits in a signed 32-bit int. Hold the latest reading in an Integer that stays null until a reading arrives.",
    sample: { stdin: "6\n- 4 - - -2 -\n", stdout: "- 4 4 4 -2 -2\n" },
    trace: [
      {
        label: "Read the log",
        explanation: "A lone dash marks a missed reading. The token -2 is a real reading below zero.",
        rows: [["log", ["-", 4, "-", "-", -2, "-"]]],
      },
      {
        label: "Start from null",
        explanation: "No reading has arrived yet, so latest is still null and the first dash stays a dash. Checking latest == null before calling toString avoids a NullPointerException.",
        rows: [["latest", ["null"]], ["filled", ["-"]]],
      },
      {
        label: "Carry 4 forward",
        explanation: "Integer.valueOf boxes the reading 4 into latest, and the next two dashes print it again. Printing the parsed Integer instead of the token writes +4 or 004 in the plain form 4.",
        rows: [["latest", [4]], ["filled", ["-", 4, 4, 4]]],
      },
      {
        label: "Switch to -2",
        explanation: "The reading -2 replaces latest, so the last dash prints -2. A primitive int would need a separate flag to say that no reading has arrived.",
        rows: [["latest", [-2]], ["filled", ["-", 4, 4, 4, -2, -2]]],
      },
    ],
    similar: ["ext-java-telemetry-gap", "ext-java-rover-heading"],
  },
  {
    topicId: "java-arrays-lists",
    meta: {
      id: "ext-java-frost-spread",
      title: "Frost Spread",
      difficulty: "Easy",
      summary: "Spread cold through a grid each hour by writing into a second grid.",
      tags: ["java-micro", "grid", "double-buffer"],
      timeComplexity: "O(rows × cols × hours)",
      spaceComplexity: "O(rows × cols)",
    },
    statement: "A farm is a grid of plots, each with a signed temperature. Every hour all plots change at once: each plot takes the lowest temperature among itself and its up to four orthogonal neighbors. Read rows, cols and hours, then rows lines of cols temperatures. Print how many plots are at or below 0 after the given hours. Each side is between 1 and 50, 0 ≤ hours ≤ 100, and every temperature is between −50 and 50. Write each hour into a second grid so no plot reads a value from the same hour.",
    sample: { stdin: "2 5 2\n3 7 9 4 6\n8 5 -2 6 1\n", stdout: "8\n" },
    trace: [
      {
        label: "Read the plots",
        explanation: "Only the plot at -2 starts frozen. Cold can move one plot up, down, left or right per hour.",
        rows: [["row 0", [3, 7, 9, 4, 6]], ["row 1", [8, 5, -2, 6, 1]]],
      },
      {
        label: "Hour 1 into next",
        explanation: "Each cell of next takes the minimum of its old cell and old neighbors. Updating in place would let a freshly written -2 keep spreading within the same hour and freeze the 4 and both 1s too early.",
        rows: [["row 0", [3, 3, -2, 4, 1]], ["row 1", [3, -2, -2, -2, 1]]],
      },
      {
        label: "Swap and repeat",
        explanation: "Swapping the two grid references makes next the current grid without copying a cell. Hour 2 moves the cold one more step in every direction.",
        rows: [["row 0", [3, -2, -2, -2, 1]], ["row 1", [-2, -2, -2, -2, -2]]],
      },
      {
        label: "Count frozen plots",
        explanation: "Eight plots are at or below 0. The 3 and the 1 at the ends of row 0 are three steps from the first frozen plot, so two hours cannot reach them.",
        rows: [["row 0", [3, -2, -2, -2, 1]], ["row 1", [-2, -2, -2, -2, -2]], ["frozen", [8]]],
      },
    ],
    similar: ["ext-java-trail-elevation", "ext-java-rescue-zones"],
  },
  {
    topicId: "java-control-flow",
    meta: {
      id: "ext-java-garage-tariff",
      title: "Garage Tariff",
      difficulty: "Easy",
      summary: "Price parking stays with a guard clause, a switch expression and a cap.",
      tags: ["java-micro", "switch-expression", "guard-clause"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
    },
    statement: "A parking garage bills each stay by vehicle class. Read n, then n stays, each a class letter and a whole number of minutes. A stay of at most 15 minutes is free. Every other stay pays for each started hour: 1 for a bike (B), 3 for a car (C) and 5 for a van (V), and no stay pays for more than 8 hours. Print the total fee and the number of free stays, separated by a space. n is at most 20,000, and every stay lasts 1 to 1,440 minutes.",
    sample: { stdin: "5\nC 70\nB 15\nV 600\nC 16\nB 200\n", stdout: "53 1\n" },
    trace: [
      {
        label: "Guard the free stay",
        explanation: "The bike that stayed 15 minutes pays nothing. A guard clause counts it and continues, so the pricing code below never sees a free stay.",
        rows: [["minutes", [70, 15, 600, 16, 200]], ["free", [0, 1, 0, 0, 0]]],
      },
      {
        label: "Switch on the class",
        explanation: "A switch expression maps each remaining class letter to its hourly rate. Arrow cases never fall through, and default rejects an unknown letter.",
        rows: [["class", ["C", "V", "C", "B"]], ["rate", [3, 5, 3, 1]]],
      },
      {
        label: "Round hours up",
        explanation: "(minutes + 59) / 60 counts started hours with integer division, so 16 minutes is 1 hour and 200 minutes is 4. Math.min caps the van's 10 hours at 8.",
        rows: [["minutes", [70, 600, 16, 200]], ["hours", [2, 8, 1, 4]]],
      },
      {
        label: "Add the fees",
        explanation: "Each fee is charged hours times the rate: 6 + 40 + 3 + 4 = 53, and one stay was free.",
        rows: [["fee", [6, 40, 3, 4]], ["answer", [53, 1]]],
      },
    ],
    similar: ["ext-java-rover-heading", "ext-java-price-rule-chain"],
  },
  {
    topicId: "java-methods-recursion",
    meta: {
      id: "ext-java-price-rule-chain",
      title: "Price Rule Chain",
      difficulty: "Medium",
      summary: "Compose pricing lambdas with andThen and apply the chain to every price.",
      tags: ["java-micro", "lambda", "function-composition"],
      timeComplexity: "O(r + q · r)",
      spaceComplexity: "O(r)",
    },
    statement: "A store runs every price through the same chain of r rules, in the order given. Each rule is a word and a nonnegative amount: fee adds the amount, off subtracts it but never goes below 0, pct takes that many percent off and rounds down, and cap lowers any higher price to the amount. Read r and the rules, then q and q base prices. Print the q final prices, separated by spaces. 0 ≤ r ≤ 20, 1 ≤ q ≤ 20,000, every amount and base price is at most 1,000,000,000, and a pct amount is at most 100, so prices need a long. Compose the rules into one LongUnaryOperator before reading any price.",
    sample: { stdin: "4\noff 20\nfee 5\npct 25\ncap 60\n4\n100 10 50 0\n", stdout: "60 3 26 3\n" },
    trace: [
      {
        label: "One lambda per rule",
        explanation: "A switch expression returns a small lambda for each rule. The lambda captures the rule's amount, a parameter that is never reassigned, so it is effectively final.",
        rows: [["rule", ["off", "fee", "pct", "cap"]], ["amount", [20, 5, 25, 60]]],
      },
      {
        label: "Compose with andThen",
        explanation: "Start from LongUnaryOperator.identity() and call andThen once per rule. The result is one operator that runs off, fee, pct and cap in reading order.",
        rows: [["step", [1, 2, 3, 4]], ["rule", ["off", "fee", "pct", "cap"]]],
      },
      {
        label: "Price 100",
        explanation: "100 − 20 = 80, plus 5 is 85, and 25 percent off gives 85 × 75 / 100 = 63 after integer division rounds down. The cap lowers 63 to 60.",
        rows: [["rule", ["off", "fee", "pct", "cap"]], ["price", [80, 85, 63, 60]]],
      },
      {
        label: "Price the rest",
        explanation: "10 drops to 0 before the fee because off stops at 0, and 0 follows the same path to 3. Order matters: running the fee before off would turn 10 into 0.",
        rows: [["base", [100, 10, 50, 0]], ["final", [60, 3, 26, 3]]],
      },
    ],
    similar: ["ext-java-rank-stations", "ext-java-stepping-stones"],
  },
] satisfies readonly CoursePractice[];
