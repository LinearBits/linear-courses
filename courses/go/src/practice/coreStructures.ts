import type { CoursePractice } from '@linearbits/plugin-sdk/course-practice';

export const coreStructuresPractice = [
  {
    topicId: "go-stacks-queues",
    meta: {
      id: "ext-go-checkpoint-stack",
      title: "Checkpoint Stack",
      difficulty: "Easy",
      summary: "Maintain the most recent checkpoint through pushes and undos.",
      tags: ["go-micro","stack","slices"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n commands. A positive integer records that checkpoint, and 0 undoes the latest checkpoint still recorded. Undo on an empty stack has no effect. Print the latest remaining checkpoint or 0 if none remains. There are at most 100,000 commands.",
    sample: { stdin: "5\n10 20 0 30 0\n", stdout: "10\n" },
    trace: [
      {
        label: "Push twice",
        explanation: "Append 10 and 20. The right end of the slice is the stack top.",
        rows: [["stack",[10,20]]],
      },
      {
        label: "Undo 20",
        explanation: "Shorten the slice by one. The previous checkpoint becomes the top.",
        rows: [["stack",[10]],["removed",[20]]],
      },
      {
        label: "Record 30",
        explanation: "Append the next positive command at the same end.",
        rows: [["stack",[10,30]]],
      },
      {
        label: "Undo and report",
        explanation: "The last command removes 30. Print the value still at the top.",
        rows: [["stack",[10]],["answer",[10]]],
      },
    ],
    similar: ["ext-go-cancel-first-stop","ext-go-paint-batches"],
  },
  {
    topicId: "go-stacks-queues",
    meta: {
      id: "ext-go-warmer-day",
      title: "Wait for a Warmer Day",
      difficulty: "Medium",
      summary: "Keep waiting days on a stack and resolve them when a warmer day arrives.",
      tags: ["go-micro","monotonic-stack","stack"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n ≥ 1 and n daily temperatures. For each day, print how many days pass until a strictly warmer temperature, or 0 if none follows. Separate the answers with spaces. n is at most 100,000 and every temperature is between −100 and 100.",
    sample: { stdin: "6\n73 74 75 71 69 76\n", stdout: "1 1 3 2 1 0\n" },
    trace: [
      {
        label: "Push waiting days",
        explanation: "The stack holds the indexes of days still waiting for a warmer one. Day 0 waits first.",
        rows: [["temps",[73,74,75,71,69,76]],["stack",[0]]],
      },
      {
        label: "Pop cooler days",
        explanation: "74 is warmer than day 0, so pop it and record 1 − 0 = 1. Day 2 resolves day 1 the same way.",
        rows: [["wait",[1,1,0,0,0,0]],["stack",[2]]],
      },
      {
        label: "Keep falling temps",
        explanation: "71 and 69 are cooler than the top, so they wait above day 2. Temperatures on the stack fall from bottom to top.",
        rows: [["stack",[2,3,4]],["temps",[75,71,69]]],
      },
      {
        label: "Release at 76",
        explanation: "Day 5 pops days 4, 3 and 2, recording 1, 2 and 3. Nothing warmer follows day 5, so it keeps 0.",
        rows: [["wait",[1,1,3,2,1,0]]],
      },
    ],
    similar: ["ext-go-checkpoint-stack","ext-go-battery-ledger"],
  },
  {
    topicId: "go-stacks-queues",
    meta: {
      id: "ext-go-steady-signal",
      title: "Steady Signal Stretch",
      difficulty: "Hard",
      summary: "Two monotonic deques track the window spread for the longest steady run.",
      tags: ["go-micro","monotonic-deque","sliding-window"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n ≥ 1 and a tolerance d, then n signed signal readings. Find the longest run of consecutive readings whose largest and smallest values differ by at most d. Print its length and its zero-based start index, choosing the earliest start when several runs share the longest length. n is at most 200,000, readings are between −10^9 and 10^9, and 0 ≤ d ≤ 2·10^9. Keep the window maximum and minimum in two monotonic deques of indexes.",
    sample: { stdin: "8 3\n5 7 6 9 8 8 12 10\n", stdout: "5 1\n" },
    trace: [
      {
        label: "Grow while steady",
        explanation: "Each reading's index is pushed onto a max deque and a min deque. 5, 7 and 6 spread by only 2, within d = 3, so the window grows to length 3.",
        rows: [["signal",[5,7,6,9,8,8,12,10]],["window",[5,7,6]],["best",[3,0]]],
      },
      {
        label: "Prune both backs",
        explanation: "Before 9 joins, the max deque pops 6 and 7, which can never be a maximum again. The min deque keeps 5 and 6 below 9. The rows show values; the deques hold indexes.",
        rows: [["max deque",[9]],["min deque",[5,6,9]]],
      },
      {
        label: "Expire the old front",
        explanation: "The fronts give a spread of 9 − 5 = 4, over 3. left advances to 1, and index 0 leaves the min front. Now 9 − 6 = 3 fits.",
        rows: [["window",[7,6,9]],["max deque",[9]],["min deque",[6,9]]],
      },
      {
        label: "Record length five",
        explanation: "Both 8s join without breaking the spread of 3. The window 7 6 9 8 8 starts at index 1, the best so far.",
        rows: [["window",[7,6,9,8,8]],["max deque",[9,8]],["best",[5,1]]],
      },
      {
        label: "Spike forces a reset",
        explanation: "12 pops every max candidate. Its spread against the min front stays over 3 until left passes every older reading, leaving the window 12.",
        rows: [["window",[12]],["max deque",[12]],["min deque",[12]]],
      },
      {
        label: "Finish the scan",
        explanation: "10 joins 12 with a spread of 2, a window of length 2. Nothing beats length 5, so print 5 1.",
        rows: [["window",[12,10]],["answer",[5,1]]],
      },
    ],
    similar: ["ext-go-warmer-day","ext-go-quiet-hours"],
  },
  {
    topicId: "go-sorting-searching",
    meta: {
      id: "ext-go-first-thermostat",
      title: "First Thermostat Match",
      difficulty: "Easy",
      summary: "Use a lower bound to find the first matching reading.",
      tags: ["go-micro","binary-search","lower-bound"],
      timeComplexity: "O(n) read, O(log n) search",
      spaceComplexity: "O(n)",
    },
    statement: "Read n and a target, then n integers already sorted in nondecreasing order. Print the zero-based position of the first target or −1 if absent. n may be zero and is at most 100,000. Use sort.Search for the lookup.",
    sample: { stdin: "6 18\n1 8 18 18 26 40\n", stdout: "2\n" },
    trace: [
      {
        label: "Keep duplicate order",
        explanation: "Two adjacent entries equal 18. The first matching position is required.",
        rows: [["readings",[1,8,18,18,26,40]]],
      },
      {
        label: "Define the test",
        explanation: "Every reading at least 18 passes, including 18 and all larger values.",
        rows: [["passes",[0,0,1,1,1,1]]],
      },
      {
        label: "Take the boundary",
        explanation: "The first passing index is 2. Returning any passing entry would be too loose.",
        rows: [["index",[2]],["value",[18]]],
      },
      {
        label: "Confirm equality",
        explanation: "The boundary can point to a strictly larger value on other inputs. Check equality before printing.",
        rows: [["target",[18]],["answer",[2]]],
      },
    ],
    similar: ["ext-go-packet-halves","ext-go-temperature-window"],
  },
  {
    topicId: "go-sorting-searching",
    meta: {
      id: "ext-go-leaderboard",
      title: "Leaderboard Order",
      difficulty: "Easy",
      summary: "Sort entries by score, then by name, with one consistent comparator.",
      tags: ["go-micro","sorting","tie-breakers"],
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n ≥ 1, then n entries, each a player name and an integer score. Print the leaderboard with one name and score per line: higher scores first, and equal scores ordered by name in byte order. Names contain no whitespace. n is at most 100,000 and scores fit in signed 32 bits.",
    sample: { stdin: "4\nkai 30\nada 45\nbo 30\nzed 12\n", stdout: "ada 45\nbo 30\nkai 30\nzed 12\n" },
    trace: [
      {
        label: "Read the entries",
        explanation: "Store each name with its score in a slice of structs.",
        rows: [["name",["kai","ada","bo","zed"]],["score",[30,45,30,12]]],
      },
      {
        label: "Compare scores first",
        explanation: "When scores differ, the larger one sorts first, so ada leads and zed is last.",
        rows: [["score",[45,30,30,12]]],
      },
      {
        label: "Break the tie",
        explanation: "kai and bo both have 30. The comparator falls through to the names, and bo sorts before kai.",
        rows: [["tied",["bo","kai"]]],
      },
      {
        label: "Print the board",
        explanation: "Every pair of entries now has one consistent order, so the output does not depend on the input order.",
        rows: [["name",["ada","bo","kai","zed"]],["score",[45,30,30,12]]],
      },
    ],
    similar: ["ext-go-first-thermostat","ext-go-duplicate-parcel"],
  },
  {
    topicId: "go-sorting-searching",
    meta: {
      id: "ext-go-delivery-windows",
      title: "Delivery Window Counts",
      difficulty: "Medium",
      summary: "Sort once, then count each inclusive window with lower and upper bounds.",
      tags: ["go-micro","binary-search","upper-bound"],
      timeComplexity: "O((n + q) log n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n delivery times in log order, which is not sorted, then q query windows. Each window is a pair from to; print how many deliveries happened at a time t with from ≤ t ≤ to, one answer per line. A window with from > to contains nothing. 1 ≤ n, q ≤ 100,000 and every time and bound is between 0 and 10^9. Sort the times once, then answer each window with a lower bound and an upper bound.",
    sample: { stdin: "7 3\n9 14 3 12 14 20 17\n12 14\n15 30\n10 5\n", stdout: "3\n2\n0\n" },
    trace: [
      {
        label: "Sort once",
        explanation: "sort.Ints orders the seven times in place. Every window is now a contiguous stretch of this slice.",
        rows: [["log",[9,14,3,12,14,20,17]],["sorted",[3,9,12,14,14,17,20]]],
      },
      {
        label: "Lower bound at 12",
        explanation: "For the window 12 to 14, sort.SearchInts returns the first index whose time is at least 12: index 2.",
        rows: [["sorted",[3,9,12,14,14,17,20]],["t ≥ 12",[0,0,1,1,1,1,1]]],
      },
      {
        label: "Upper bound past 14",
        explanation: "sort.Search with times[j] > 14 returns 5, one past the last 14. Both duplicates sit inside [2, 5), so the count is 5 − 2 = 3.",
        rows: [["t > 14",[0,0,0,0,0,1,1]],["bounds",[2,5]],["count",[3]]],
      },
      {
        label: "Bound at the end",
        explanation: "For 15 to 30 the bounds are 5 and 7. An index equal to len(times) is a valid half-open end, so the count is 2.",
        rows: [["bounds",[5,7]],["count",[2]]],
      },
      {
        label: "Guard from > to",
        explanation: "In 10 to 5, from exceeds to. The bounds would be 2 and 1, a negative count, so the guard prints 0 before searching.",
        rows: [["bounds",[2,1]],["count",[0]]],
      },
    ],
    similar: ["ext-go-first-thermostat","ext-go-temperature-window"],
  },
  {
    topicId: "go-heaps-union-find",
    meta: {
      id: "ext-go-paint-batches",
      title: "Mix the Paint Batches",
      difficulty: "Medium",
      summary: "Track the cost of repeatedly combining the two smallest batches.",
      tags: ["go-micro","min-heap","greedy"],
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n followed by n positive batch sizes. While two or more batches remain, remove the two smallest, pay their total size, and put the combined batch back. Print the sum paid, or 0 when no merge is needed. n is at most 100,000 and each size is at most 1,000,000.",
    sample: { stdin: "4\n2 5 6 9\n", stdout: "42\n" },
    trace: [
      {
        label: "Prepare a min-heap",
        explanation: "The heap makes each next minimum available. The diagram sorts the contents for readability.",
        rows: [["batches",[2,5,6,9]],["paid",[0]]],
      },
      {
        label: "Merge 2 and 5",
        explanation: "Insert size seven. The remaining candidates include this new batch.",
        rows: [["batches",[6,7,9]],["paid",[7]]],
      },
      {
        label: "Merge 6 and 7",
        explanation: "The next two minima include the previously merged batch. Add thirteen to the ledger.",
        rows: [["batches",[9,13]],["paid",[20]]],
      },
      {
        label: "Merge the last two",
        explanation: "Pay twenty-two for the final batch and report the running sum.",
        rows: [["batch",[22]],["answer",[42]]],
      },
    ],
    similar: ["ext-go-checkpoint-stack","ext-go-streetlight-hops"],
  },
  {
    topicId: "go-heaps-union-find",
    meta: {
      id: "ext-go-urgent-dispatch",
      title: "Dispatch the Urgent Call",
      difficulty: "Medium",
      summary: "Pop the highest-priority call from a max-heap, breaking ties by arrival.",
      tags: ["go-micro","max-heap","priority-queue"],
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n events. call ID P opens an emergency call with priority P, and send dispatches the next crew to the open call with the highest priority, choosing the call that opened first when priorities tie. For each send print the dispatched ID, or idle when no call is open. 1 ≤ n ≤ 200,000, IDs are distinct tokens without spaces, 1 ≤ P ≤ 10^9, and at least one event is a send. Keep the open calls in a container/heap max-heap ordered by priority, then by arrival.",
    sample: { stdin: "9\ncall A7 3\ncall B2 5\nsend\ncall C9 5\ncall D4 3\nsend\nsend\nsend\nsend\n", stdout: "B2\nC9\nA7\nD4\nidle\n" },
    trace: [
      {
        label: "Open two calls",
        explanation: "Each call is pushed as a struct with its ID, priority and arrival order. Less ranks a higher priority first.",
        rows: [["id",["A7","B2"]],["priority",[3,5]],["order",[0,1]]],
      },
      {
        label: "Send the top call",
        explanation: "heap.Pop returns B2, whose priority 5 sits at the root of the max-heap. A7 stays open.",
        rows: [["sent",["B2"]],["open",["A7"]]],
      },
      {
        label: "Queue two more",
        explanation: "C9 arrives with priority 5 and D4 with 3. C9 rises to the root because 5 beats both 3s.",
        rows: [["id",["C9","A7","D4"]],["priority",[5,3,3]],["order",[3,0,4]]],
      },
      {
        label: "Break the tie",
        explanation: "After C9 is sent, A7 and D4 both have priority 3. Less falls through to arrival order, so A7, opened first, goes next.",
        rows: [["sent",["B2","C9","A7"]],["open",["D4"]]],
      },
      {
        label: "Report an idle send",
        explanation: "D4 goes out, and the last send finds an empty heap. Check Len before popping, then print idle.",
        rows: [["sent",["B2","C9","A7","D4","idle"]]],
      },
    ],
    similar: ["ext-go-paint-batches","ext-go-leaderboard"],
  },
  {
    topicId: "go-heaps-union-find",
    meta: {
      id: "ext-go-ferry-network",
      title: "Ferry Networks",
      difficulty: "Medium",
      summary: "Union islands by size and track the number and largest of the networks.",
      tags: ["go-micro","union-find","components"],
      timeComplexity: "O((n + m) α(n))",
      spaceComplexity: "O(n)",
    },
    statement: "Read n islands numbered 0 through n−1 and m two-way ferry routes, each a pair a b. Islands linked by any chain of routes form one network. Print the number of networks and the number of islands in the largest one. 1 ≤ n ≤ 100,000 and 0 ≤ m ≤ 200,000. A route may repeat or connect an island to itself.",
    sample: { stdin: "6 4\n0 1\n1 2\n3 4\n2 0\n", stdout: "3 3\n" },
    trace: [
      {
        label: "Start as singletons",
        explanation: "Every island is its own root, so there are six networks of size one.",
        rows: [["parent",[0,1,2,3,4,5]],["networks",[6]]],
      },
      {
        label: "Join 0-1, then 1-2",
        explanation: "Each successful union attaches the smaller root under the larger one and removes one network.",
        rows: [["parent",[0,0,0,3,4,5]],["networks",[4]]],
      },
      {
        label: "Join 3-4",
        explanation: "Island 4 joins root 3. The largest network is still {0, 1, 2} with three islands.",
        rows: [["parent",[0,0,0,3,3,5]],["networks",[3]]],
      },
      {
        label: "Skip a cycle route",
        explanation: "Route 2-0 finds root 0 at both ends, so Union changes nothing. Island 5 stays alone.",
        rows: [["networks",[3]],["largest",[3]]],
      },
    ],
    similar: ["ext-go-paint-batches","ext-go-streetlight-hops"],
  },
] satisfies readonly CoursePractice[];
