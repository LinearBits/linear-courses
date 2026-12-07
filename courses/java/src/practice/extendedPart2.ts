import type { CoursePractice } from '@linearbits/plugin-sdk/course-practice';

export const extendedPart2Practice = [
  {
    topicId: "java-classes-references",
    meta: {
      id: "ext-java-archive-drawers",
      title: "Archive Drawer Tree",
      difficulty: "Easy",
      summary: "File numbers into a bare binary search tree and count lookup comparisons.",
      tags: ["java-micro", "binary-search-tree", "references"],
      timeComplexity: "O((n + q) · h) for tree height h",
      spaceComplexity: "O(n)",
    },
    statement: "An archivist files n distinct folder numbers into a binary search tree in arrival order. The first folder becomes the root. Each later folder starts at the root, moves to the left child when its number is smaller and to the right child when it is larger, and fills the first empty child slot it reaches. Then answer q lookups: for each number, print how many folders the search compares it with, stopping at a match or after the last folder on its path. Separate the counts by spaces. n and q are each between 1 and 2,000, and every number fits in a signed 32-bit int. Give each folder node its own left and right references.",
    sample: { stdin: "6 3\n50 30 70 20 40 60\n40 75 50\n", stdout: "3 2 1\n" },
    trace: [
      {
        label: "Plant the root",
        explanation: "The first folder, 50, becomes the root. Both of its child references start as null.",
        rows: [["filed", [50]], ["depth", [1]]],
      },
      {
        label: "File the rest",
        explanation: "30 fills the empty left slot under 50 and 70 the right one. 20 and 40 settle under 30, and 60 goes left of 70. Each recursive call returns the node it was given, so every parent keeps its link.",
        rows: [["folder", [30, 70, 20, 40, 60]], ["depth", [2, 2, 3, 3, 3]]],
      },
      {
        label: "Look up 40",
        explanation: "40 is smaller than 50, then larger than 30, and matches on the third comparison.",
        rows: [["path", [50, 30, 40]], ["count", [3]]],
      },
      {
        label: "Miss 75, hit 50",
        explanation: "75 passes 50 and 70, then meets a null right child, so the search stops after 2 comparisons. 50 matches the root at once.",
        rows: [["path", [50, 70]], ["answer", [3, 2, 1]]],
      },
    ],
    similar: ["ext-java-prefix-counter", "ext-java-delivery-windows"],
  },
  {
    topicId: "java-classes-references",
    meta: {
      id: "ext-java-rail-yard",
      title: "Rail Yard Turnaround",
      difficulty: "Medium",
      summary: "Unlink heavy cars behind a dummy head, then reverse the train's links.",
      tags: ["java-micro", "linked-list", "dummy-head"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
    },
    statement: "A freight train arrives as a chain of n cars, front to back, and each car has an ID and a weight in tonnes. Before the train turns back over a weak bridge, the yard uncouples every car heavier than the limit; the other cars keep their order. The train then reverses, so its last car leads. Read n and the limit, then n lines of car ID and weight. Print the car IDs from the new front to the back, separated by spaces, or the word empty if no car remains. n is between 1 and 20,000, and every ID, weight and the limit are positive and fit in a signed 32-bit int. Model the train as a singly linked list: unlink cars behind a dummy head node, then reverse the links.",
    sample: { stdin: "5 40\n11 30\n12 55\n13 20\n14 41\n15 10\n", stdout: "15 13 11\n" },
    trace: [
      {
        label: "Couple the cars",
        explanation: "A dummy node sits in front of car 11, so removing the front car needs no special case.",
        rows: [["id", [11, 12, 13, 14, 15]], ["weight", [30, 55, 20, 41, 10]]],
      },
      {
        label: "Unlink heavy cars",
        explanation: "When before.next is too heavy, point before.next past it. Cars 12 and 14 drop out. before advances only past cars that stay, so two heavy cars in a row would both go.",
        rows: [["id", [11, 13, 15]], ["weight", [30, 20, 10]]],
      },
      {
        label: "Flip the first link",
        explanation: "Save current.next before rewiring, then point car 11 at null. previous now heads the reversed part, and current moves on to 13.",
        rows: [["reversed", [11]], ["rest", [13, 15]]],
      },
      {
        label: "Finish the reversal",
        explanation: "Each step moves one car to the front of the reversed chain. When current reaches null, previous is the new front: 15, 13, 11.",
        rows: [["reversed", [15, 13, 11]]],
      },
    ],
    similar: ["ext-java-odometer-snapshot", "ext-java-active-tickets"],
  },
  {
    topicId: "java-stacks-queues",
    meta: {
      id: "ext-java-whiteboard-undo",
      title: "Whiteboard Undo",
      difficulty: "Easy",
      summary: "Move strokes between undo and redo stacks kept in two ArrayDeques.",
      tags: ["java-micro", "stack", "array-deque"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
    },
    statement: "A shared whiteboard logs n actions. Each action is draw followed by a stroke ID, undo or redo. draw puts the stroke on top, undo removes the newest visible stroke, and redo restores the stroke undone most recently. An undo with nothing visible or a redo with nothing undone does nothing, and every draw discards the strokes still waiting to be redone. Print the visible strokes from oldest to newest, separated by spaces, or the word empty when none remain. n is between 1 and 20,000, and every stroke ID is a positive int. Keep the visible and undone strokes in two ArrayDeque stacks.",
    sample: { stdin: "7\ndraw 4\ndraw 9\nundo\ndraw 2\nredo\nundo\nredo\n", stdout: "4 2\n" },
    trace: [
      {
        label: "Draw two strokes",
        explanation: "push adds each stroke on top of the visible stack, so 9 sits above 4. Nothing has been undone yet.",
        rows: [["visible", [4, 9]], ["undone", ["—"]]],
      },
      {
        label: "Undo moves the top",
        explanation: "undo pops 9 from visible and pushes it onto undone, where a redo could find it.",
        rows: [["visible", [4]], ["undone", [9]]],
      },
      {
        label: "Draw clears redo",
        explanation: "Drawing 2 starts a new history. Clearing undone discards 9, so the redo that follows finds nothing and does nothing.",
        rows: [["visible", [4, 2]], ["undone", ["—"]]],
      },
      {
        label: "Undo, redo, print",
        explanation: "undo moves 2 across and redo moves it back. push adds at the front of the deque, so descendingIterator reads from the bottom and prints the oldest stroke first.",
        rows: [["visible", [4, 2]], ["answer", [4, 2]]],
      },
    ],
    similar: ["ext-java-dispatch-desk", "ext-java-coldest-window"],
  },
  {
    topicId: "java-heaps-union-find",
    meta: {
      id: "ext-java-carry-on-bins",
      title: "Carry-On Bins",
      difficulty: "Medium",
      summary: "Gate-check the heaviest stowed bag from a max heap when the bins overflow.",
      tags: ["java-micro", "max-heap", "greedy"],
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
    },
    statement: "Passengers board one at a time, each with one bag, and the overhead bins hold at most W kilograms in total. Each boarding bag goes into the bins. While the total is above W, the crew gate-checks the heaviest bag in the bins, which may be the bag just stowed. Read n and W, then n bag weights in boarding order. Print the number of gate-checked bags and the final weight in the bins, separated by a space. n is between 1 and 20,000, and W and every weight are between 1 and 2,147,483,647, so a total can exceed int.",
    sample: { stdin: "6 20\n12 5 6 4 9 3\n", stdout: "2 18\n" },
    trace: [
      {
        label: "Stow 12 and 5",
        explanation: "A PriorityQueue built with Comparator.reverseOrder() is a max heap: its head is always the heaviest bag in the bins.",
        rows: [["bins", [12, 5]], ["total", [17]]],
      },
      {
        label: "Overflow at 6",
        explanation: "23 is above the limit of 20. poll removes the head, the earlier 12, and the total drops to 11.",
        rows: [["bins", [12, 5, 6]], ["total", [23]], ["checked", [12]]],
      },
      {
        label: "Check the new bag",
        explanation: "4 brings the total to 15. Then 9 makes it 24, and 9 is now the heaviest, so the bag just stowed is the one checked.",
        rows: [["bins", [5, 6, 4, 9]], ["total", [24]], ["checked", [12, 9]]],
      },
      {
        label: "Board the last bag",
        explanation: "3 fits under the limit. Two bags were gate-checked and the bins hold 18. The total is a long because two bags near the int limit would overflow an int sum.",
        rows: [["bins", [5, 6, 4, 3]], ["answer", [2, 18]]],
      },
    ],
    similar: ["ext-java-rope-splicing", "ext-java-budget-window"],
  },
  {
    topicId: "java-graphs-traversal",
    meta: {
      id: "ext-java-build-critical-path",
      title: "Build Critical Path",
      difficulty: "Medium",
      summary: "Find the longest dependency chain in DFS postorder and catch cycles.",
      tags: ["java-micro", "topological-sort", "dfs"],
      timeComplexity: "O(n + m)",
      spaceComplexity: "O(n + m)",
    },
    statement: "A release builds n modules numbered 0 through n − 1. Read n and m, then n build times in minutes, one per module in order, then m dependencies a b, each meaning module a must finish before module b starts. Any number of modules can build at once. Print the fewest minutes until every module is built, or CYCLE if circular dependencies make that impossible. 1 ≤ n ≤ 1,000 and m ≤ 20,000. A dependency may repeat, and one with a equal to b is a cycle. Every build time is between 1 and 1,000,000,000, so the answer needs a long. Mark modules on the active DFS path so a back edge reveals a cycle.",
    sample: { stdin: "5 5\n3 2 4 1 5\n0 1\n0 2\n1 3\n2 3\n4 3\n", stdout: "8\n" },
    trace: [
      {
        label: "Read the modules",
        explanation: "Module 3 waits for 1, 2 and 4, and modules 1 and 2 wait for 0. A module's chain is its own time plus the longest chain among the modules that wait for it.",
        rows: [["module", [0, 1, 2, 3, 4]], ["minutes", [3, 2, 4, 1, 5]]],
      },
      {
        label: "Finish 3, then 1",
        explanation: "DFS from 0 descends to 1 and then 3. Module 3 has nothing after it, so its chain is 1. Module 1 finishes next in postorder with 2 + 1 = 3.",
        rows: [["module", [0, 1, 2, 3, 4]], ["state", ["act", "done", "new", "done", "new"]], ["chain", ["?", 3, "?", 1, "?"]]],
      },
      {
        label: "Finish 2, then 0",
        explanation: "Module 2 reads the finished chain of 3: 4 + 1 = 5. Module 0 finishes last on this path with 3 + max(3, 5) = 8.",
        rows: [["module", [0, 1, 2, 3, 4]], ["state", ["done", "done", "done", "done", "new"]], ["chain", [8, 3, 5, 1, "?"]]],
      },
      {
        label: "Check the last root",
        explanation: "Module 4 adds 5 + 1 = 6. No edge reached an active module, so there is no cycle, and the longest chain, 0 then 2 then 3, takes 8 minutes.",
        rows: [["module", [0, 1, 2, 3, 4]], ["chain", [8, 3, 5, 1, 6]], ["answer", [8]]],
      },
    ],
    similar: ["ext-java-station-distances", "ext-java-stepping-stones"],
  },
  {
    topicId: "java-graphs-traversal",
    meta: {
      id: "ext-java-snowed-in-courier",
      title: "Snowed-In Courier",
      difficulty: "Hard",
      summary: "Find the fewest snowdrifts to shovel with a 0-1 BFS over a grid and a deque.",
      tags: ["java-micro", "zero-one-bfs", "grid", "array-deque"],
      timeComplexity: "O(rows × cols)",
      spaceComplexity: "O(rows × cols)",
    },
    statement: "A courier crosses a city grid from S to T, moving up, down, left or right. A \".\" is a cleared street, a \"#\" is a snowdrift that costs one shovel load to enter, and an \"X\" is a building the courier cannot enter. S and T are cleared streets. Read rows and cols, then rows strings of cols characters. Print the fewest shovel loads that bring the courier from S to T, or -1 if T cannot be reached. Each side is between 1 and 200, and S and T each appear exactly once.",
    sample: { stdin: "3 5\nS#..#\n.#X#T\n...#.\n", stdout: "1\n" },
    trace: [
      {
        label: "Read the city",
        explanation: "The short way east crosses two drifts. The longer way around the building crosses only one, so the path with the fewest moves is not the answer.",
        rows: [["row 0", ["S", "#", ".", ".", "#"]], ["row 1", [".", "#", "X", "#", "T"]], ["row 2", [".", ".", ".", "#", "."]]],
      },
      {
        label: "Free cells go first",
        explanation: "A move onto a street costs 0 and joins the front with addFirst; a move onto a drift costs 1 and joins the back with addLast. The streets down the west side and along row 2 settle at 0 before any 1 is popped.",
        rows: [["row 0", [0, 1, "?", "?", "?"]], ["row 1", [0, 1, "X", "?", "?"]], ["row 2", [0, 0, 0, 1, "?"]]],
      },
      {
        label: "Spend one load",
        explanation: "The deque now pops cost-1 cells. The drift right of S opens two streets on row 0, and they cost no more than the drift that reached them.",
        rows: [["row 0", [0, 1, 1, 1, "?"]], ["row 1", [0, 1, "X", "?", "?"]], ["row 2", [0, 0, 0, 1, "?"]]],
      },
      {
        label: "Reach T with one load",
        explanation: "Going around through the drift on row 2 reaches T with 1 load. The short route along row 0 needs 2, and a cell only changes when its load drops, so T keeps 1.",
        rows: [["row 0", [0, 1, 1, 1, 2]], ["row 1", [0, 1, "X", 2, 1]], ["row 2", [0, 0, 0, 1, 1]]],
      },
    ],
    similar: ["ext-java-rescue-zones", "ext-java-coldest-window"],
  },
  {
    topicId: "java-dp-backtracking",
    meta: {
      id: "ext-java-greenhouse-modes",
      title: "Greenhouse Climate Plan",
      difficulty: "Medium",
      summary: "Roll three named mode totals forward one hour at a time.",
      tags: ["java-micro", "rolling-dp", "state-machine"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
    },
    statement: "A greenhouse runs exactly one climate mode each hour: vent, heat or mist. Read n and a switch fee, then n lines with that hour's vent, heat and mist costs. Running a different mode from the hour before adds the switch fee; the first hour has no fee. Print the least total cost of all n hours. n is between 1 and 20,000, and every cost and the fee are between 0 and 1,000,000,000, so totals need a long. Keep only the best total that ends in each mode after the previous hour.",
    sample: { stdin: "4 5\n2 9 4\n8 1 7\n3 9 2\n9 2 9\n", stdout: "19\n" },
    trace: [
      {
        label: "Price the first hour",
        explanation: "The first hour has no earlier mode, so each best total is just that mode's cost.",
        rows: [["mode", ["vent", "heat", "mist"]], ["best", [2, 9, 4]]],
      },
      {
        label: "Stay or switch",
        explanation: "Heat can stay from 9 or switch from the cheapest total, vent's 2, for 2 + 5 = 7. It adds its own cost of 1 to the smaller option, giving 8.",
        rows: [["mode", ["vent", "heat", "mist"]], ["cost", [8, 1, 7]], ["best", [10, 8, 11]]],
      },
      {
        label: "Roll the states",
        explanation: "Compute all three new totals from the old ones before assigning any, or a new value would leak into another mode's choice. Heat stays: 8 + 9 = 17.",
        rows: [["mode", ["vent", "heat", "mist"]], ["cost", [3, 9, 2]], ["best", [13, 17, 13]]],
      },
      {
        label: "Take the cheapest",
        explanation: "The cheapest plan runs vent, then heat for three hours: 2 + 5 + 1 + 9 + 2 = 19. Only three totals were stored at any time.",
        rows: [["mode", ["vent", "heat", "mist"]], ["best", [22, 19, 22]], ["answer", [19]]],
      },
    ],
    similar: ["ext-java-robot-routes", "ext-java-stepping-stones"],
  },
  {
    topicId: "java-bits-math-strings",
    meta: {
      id: "ext-java-drone-zones",
      title: "Drone Zone Assignment",
      difficulty: "Hard",
      summary: "Assign drones to zones with a bit-mask DP over the set of used zones.",
      tags: ["java-micro", "bitmask-dp", "bit-mask"],
      timeComplexity: "O(2ⁿ · n)",
      spaceComplexity: "O(2ⁿ)",
    },
    statement: "A depot sends n drones to n delivery zones, one drone per zone. Read n, then n lines of n battery costs: the j-th number on drone i's line is the drain when drone i serves zone j, counting both from 0. Print the least total drain over all assignments. n is between 1 and 16, and every cost is between 0 and 1,000,000,000, so the total needs a long. Track the zones already taken as a bit mask; its bit count says which drone is next.",
    sample: { stdin: "3\n1 2 9\n1 9 9\n9 2 3\n", stdout: "6\n" },
    trace: [
      {
        label: "Read the drain table",
        explanation: "Giving each drone its cheapest free zone in turn costs 1 + 9 + 3 = 13. Swapping the first two drones' zones costs less, so every set of used zones must be compared.",
        rows: [["drone 0", [1, 2, 9]], ["drone 1", [1, 9, 9]], ["drone 2", [9, 2, 3]]],
      },
      {
        label: "One zone taken",
        explanation: "Bit j of a mask means zone j is taken, written with zone 0 rightmost. Integer.bitCount gives the next drone, so every one-bit mask belongs to drone 0.",
        rows: [["mask", ["001", "010", "100"]], ["best", [1, 2, 9]]],
      },
      {
        label: "Two zones taken",
        explanation: "Drone 1 extends each one-bit mask. 011 is cheapest through 010 plus zone 0: 2 + 1 = 3, which beats 1 + 9 through 001.",
        rows: [["mask", ["011", "101", "110"]], ["best", [3, 10, 11]]],
      },
      {
        label: "Fill the full mask",
        explanation: "Drone 2 takes the last free zone. From 011 that is zone 2: 3 + 3 = 6, against 10 + 2 and 11 + 9. Masks only grow, so an upward loop finishes each one before reading it.",
        rows: [["mask", ["111"]], ["best", [6]]],
      },
    ],
    similar: ["ext-java-shift-flags", "ext-java-choose-demos"],
  },
] satisfies readonly CoursePractice[];
