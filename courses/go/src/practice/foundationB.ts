import type { CoursePractice } from '@linearbits/plugin-sdk/course-practice';

export const foundationBPractice = [
  {
    topicId: "go-control-flow",
    meta: {
      id: "ext-go-battery-ledger",
      title: "Battery Ledger",
      difficulty: "Easy",
      summary: "Stop before the first operation that would overdraw a battery.",
      tags: ["go-micro","loops","invariants"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
    },
    statement: "Read n and the battery's initial nonnegative charge, then n signed charge changes. Apply them in order. Stop immediately before a change that would make the charge negative, even if a later change would restore it. Print the number accepted. n is at most 100,000 and all charges and changes fit in signed 32 bits.",
    sample: { stdin: "4 5\n-2 4 -8 3\n", stdout: "2\n" },
    trace: [
      {
        label: "Start with five",
        explanation: "Keep the current charge and the number of accepted changes.",
        rows: [["charge",[5]],["accepted",[0]]],
      },
      {
        label: "Take the drain",
        explanation: "Subtract two. The new charge is still nonnegative, so count the change.",
        rows: [["delta",[-2]],["charge",[3]]],
      },
      {
        label: "Take the refill",
        explanation: "The refill raises the running charge to seven.",
        rows: [["delta",[4]],["charge",[7]]],
      },
      {
        label: "Reject the next",
        explanation: "The third change would make the charge negative. Leave the later refill unread and report two.",
        rows: [["delta",[-8]],["proposed",[-1]],["answer",[2]]],
      },
    ],
    similar: ["ext-go-temperature-window","ext-go-toll-stairs"],
  },
  {
    topicId: "go-control-flow",
    meta: {
      id: "ext-go-gift-card-pair",
      title: "Gift Card Pair",
      difficulty: "Easy",
      summary: "Converge two pointers over sorted prices to spend the most within a balance.",
      tags: ["go-micro","two-pointers","switch"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n and a gift card balance b, then n gadget prices in nondecreasing order. Buy exactly two different gadgets whose total price is as large as possible without exceeding b. Print that total, or −1 when no two gadgets fit. 0 ≤ n ≤ 100,000, and every price and b are between 1 and 10^9. Move two pointers inward from the ends of the sorted prices, and stop early on an exact match.",
    sample: { stdin: "6 44\n5 12 19 26 34 41\n", stdout: "39\n" },
    trace: [
      {
        label: "Open both ends",
        explanation: "left starts at the cheapest gadget and right at the priciest. Their total, 5 + 41 = 46, is over the balance of 44.",
        rows: [["prices",[5,12,19,26,34,41]],["pair",[5,41]],["total",[46]]],
      },
      {
        label: "Drop the priciest",
        explanation: "Over budget means 41 cannot pair with anything at or after left, so right moves in. 5 + 34 = 39 fits and becomes the best.",
        rows: [["pair",[5,34]],["total",[39]],["best",[39]]],
      },
      {
        label: "Advance on a fit",
        explanation: "A fitting pair means 5 has met its best partner, so left moves to 12. 12 + 34 = 46 is over, so right steps to 26, and 38 fits but does not beat 39.",
        rows: [["pair",[12,26]],["total",[38]],["best",[39]]],
      },
      {
        label: "Stop when they meet",
        explanation: "left moves to 19. 19 + 26 = 45 is over, so right steps onto left and the loop ends. No pair equaled 44, so print the best, 39.",
        rows: [["pair",[19,26]],["total",[45]],["answer",[39]]],
      },
    ],
    similar: ["ext-go-quiet-hours","ext-go-first-thermostat"],
  },
  {
    topicId: "go-control-flow",
    meta: {
      id: "ext-go-quiet-hours",
      title: "Quiet Hours",
      difficulty: "Medium",
      summary: "Grow and shrink a window to find the longest run under a noise limit.",
      tags: ["go-micro","sliding-window","two-pointers"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n ≥ 1 and a limit, then n nonnegative hourly noise readings. Print the length of the longest run of consecutive hours whose total noise is at most the limit, or 0 if no single hour qualifies. n is at most 100,000, the limit is between 0 and 10^14, and each reading is at most 10^9.",
    sample: { stdin: "6 7\n3 1 4 1 5 9\n", stdout: "3\n" },
    trace: [
      {
        label: "Grow the window",
        explanation: "Add readings at the right edge. Three plus one totals four, which fits the limit of seven.",
        rows: [["window",[3,1]],["total",[4]]],
      },
      {
        label: "Shrink until valid",
        explanation: "Adding 4 makes eight. Subtract the leftmost reading and advance left until the total fits again.",
        rows: [["window",[1,4]],["total",[5]]],
      },
      {
        label: "Record the best",
        explanation: "Adding 1 keeps the total at six. This three-hour window is the longest so far.",
        rows: [["window",[1,4,1]],["best",[3]]],
      },
      {
        label: "Shrink past a spike",
        explanation: "Adding 5 forces two removals. The 9 alone exceeds the limit, so the shrink loop empties the window and best stays three.",
        rows: [["total",[0]],["answer",[3]]],
      },
    ],
    similar: ["ext-go-battery-ledger","ext-go-temperature-window"],
  },
  {
    topicId: "go-functions-recursion",
    meta: {
      id: "ext-go-packet-halves",
      title: "Halve the Packet",
      difficulty: "Easy",
      summary: "Count calls until integer halving fits a size limit.",
      tags: ["go-micro","recursion","base-case"],
      timeComplexity: "O(log n)",
      spaceComplexity: "O(log n) call stack",
    },
    statement: "Read a nonnegative packet size n and a positive limit. If n exceeds the limit, replace it with floor(n/2) and count one cut. Repeat until the size fits. Print the number of cuts. Both numbers are at most 1,000,000,000. Use a recursive function with a base case.",
    sample: { stdin: "9 2\n", stdout: "2\n" },
    trace: [
      {
        label: "Compare with limit",
        explanation: "Nine exceeds the limit of two. This call must make a cut.",
        rows: [["packet",[9]],["limit",[2]]],
      },
      {
        label: "Cut toward zero",
        explanation: "Integer division changes an odd size of nine to four.",
        rows: [["cut to",[4]],["pending",[1]]],
      },
      {
        label: "Reach base case",
        explanation: "A second cut reaches exactly two, which fits without another cut.",
        rows: [["packet",[2]],["limit",[2]],["base",[0]]],
      },
      {
        label: "Return through calls",
        explanation: "Each unfinished call adds one to the result returned by its smaller input.",
        rows: [["returns",[0,1,2]]],
      },
    ],
    similar: ["ext-go-first-thermostat","ext-go-toll-stairs"],
  },
  {
    topicId: "go-functions-recursion",
    meta: {
      id: "ext-go-amplifier-chain",
      title: "Amplifier Chain",
      difficulty: "Medium",
      summary: "Halve the exponent recursively to compute a large power modulo m.",
      tags: ["go-micro","recursion","modular-arithmetic"],
      timeComplexity: "O(log e)",
      spaceComplexity: "O(log e) call stack",
    },
    statement: "Read b, e and m. A signal of strength 1 passes through e amplifiers, and each one multiplies it by b. Print the final strength modulo m. 0 ≤ b ≤ 10^18, 0 ≤ e ≤ 10^18 and 1 ≤ m ≤ 10^9. Write a recursive function whose base case is e = 0 and whose recursive call halves e, so the call depth stays O(log e).",
    sample: { stdin: "3 13 1000\n", stdout: "323\n" },
    trace: [
      {
        label: "Halve the exponent",
        explanation: "Reduce b modulo m first so every product of two remainders fits in int64. Each call recurses on floor(e/2), so 13 needs five calls.",
        rows: [["exponent",[13,6,3,1,0]]],
      },
      {
        label: "Return the base case",
        explanation: "e = 0 returns 1 % m. On the way back, square the half result, then multiply by 3 once more when e is odd.",
        rows: [["exponent",[0,1,3]],["value",[1,3,27]]],
      },
      {
        label: "Square at six",
        explanation: "27 squared is 729. Six is even, so no extra factor of 3 is needed.",
        rows: [["exponent",[6]],["value",[729]]],
      },
      {
        label: "Finish at thirteen",
        explanation: "729 squared mod 1000 is 441. Thirteen is odd, so 441 × 3 mod 1000 gives 323.",
        rows: [["square",[441]],["answer",[323]]],
      },
    ],
    similar: ["ext-go-packet-halves","ext-go-invoice-in-cents"],
  },
  {
    topicId: "go-functions-recursion",
    meta: {
      id: "ext-go-batch-checksums",
      title: "Parallel Batch Checksums",
      difficulty: "Medium",
      summary: "Fan out batch checksum workers with WaitGroup and collect ordered results.",
      tags: ["go-micro","concurrency","closures"],
      timeComplexity: "O(total elements)",
      spaceComplexity: "O(total elements)",
    },
    statement: "Read b (1 ≤ b ≤ 50,000), the number of batches. Each batch begins with a count m (0 ≤ m ≤ 100,000, sum of m ≤ 200,000) followed by m signed integers x_1 … x_m. The checksum of a batch is 1·x_1 + 2·x_2 + … + m·x_m (0 when m = 0) in signed 64-bit arithmetic. Score the batches with a sync.WaitGroup worker pool writing each batch checksum to its original index, then print all b checksums separated by spaces.",
    sample: { stdin: "3\n3 4 1 5\n0\n2 -3 10\n", stdout: "21 0 17\n" },
    trace: [
      {
        label: "Read three batches",
        explanation: "Batch 0 has three numbers, batch 1 is empty, and batch 2 has two numbers.",
        rows: [["b0",[4,1,5]],["b2",[-3,10]]],
      },
      {
        label: "Queue batch indices",
        explanation: "Send batch indices 0, 1, 2 into a buffered jobs channel and close it for the worker pool.",
        rows: [["jobs",[0,1,2]]],
      },
      {
        label: "Score batch zero",
        explanation: "Multiply each element by its 1-based position: 1×4 + 2×1 + 3×5 = 21.",
        rows: [["pos",[1,2,3]],["prod",[4,2,15]]],
      },
      {
        label: "Score other batches",
        explanation: "Empty batch 1 scores 0, while batch 2 scores 1×(−3) + 2×10 = 17.",
        rows: [["idx",[1,2]],["sum",[0,17]]],
      },
      {
        label: "Join and print",
        explanation: "After wg.Wait() returns, results holds every checksum in original batch order.",
        rows: [["out",[21,0,17]]],
      },
    ],
    similar: ["ext-go-packet-halves","ext-go-amplifier-chain"],
  },
  {
    topicId: "go-structs-pointers",
    meta: {
      id: "ext-go-cancel-first-stop",
      title: "Cancel the First Stop",
      difficulty: "Easy",
      summary: "Remove only the first matching stop by rewiring a link.",
      tags: ["go-micro","linked-list","pointers"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n) including the list",
    },
    statement: "Read n and the canceled stop code, then n integer stop codes. Build a singly linked list in that order. Remove exactly the first node carrying the canceled code. Print the remaining codes separated by spaces, or print empty for an empty route. n is at most 100,000.",
    sample: { stdin: "5 8\n3 8 4 8 9\n", stdout: "3 4 8 9\n" },
    trace: [
      {
        label: "Build the route",
        explanation: "Two distinct nodes carry the code 8. Keep their order in the list.",
        rows: [["route",[3,8,4,8,9]]],
      },
      {
        label: "Keep a predecessor",
        explanation: "A dummy head gives the first real stop a predecessor. Advance until the next node matches.",
        rows: [["previous",[3]],["next",[8]]],
      },
      {
        label: "Bypass one node",
        explanation: "Redirect the link from code 3 to the saved successor at code 4.",
        rows: [["from",[3]],["to",[4]]],
      },
      {
        label: "Keep the later match",
        explanation: "Stop after the first rewrite. The second 8 remains part of the route.",
        rows: [["result",[3,4,8,9]]],
      },
    ],
    similar: ["ext-go-checkpoint-stack","ext-go-streetlight-hops"],
  },
  {
    topicId: "go-structs-pointers",
    meta: {
      id: "ext-go-parking-tariffs",
      title: "Parking Tariff Rules",
      difficulty: "Easy",
      summary: "Satisfy one Tariff interface with three rule types, then total every stay.",
      tags: ["go-micro","interfaces","methods"],
      timeComplexity: "O(t + s) expected",
      spaceComplexity: "O(t)",
    },
    statement: "Read t tariff lines, then s parking stays. A tariff line is flat NAME RATE, grace NAME FREE RATE, or capped NAME RATE CAP: flat charges RATE cents per hour, grace charges RATE for each hour after the first FREE hours, and capped charges RATE per hour but never more than CAP in total. Each stay is NAME HOURS and names a defined tariff. Print every stay's charge on its own line, then the total of all charges. Make each rule a type whose Charge method satisfies one Tariff interface. 1 ≤ t ≤ 100, 0 ≤ s ≤ 100,000, names are distinct words, and every number is between 0 and 1,000,000.",
    sample: { stdin: "3 4\nflat car 300\ngrace bike 2 100\ncapped van 400 2000\ncar 3\nbike 1\nvan 7\nbike 5\n", stdout: "900\n0\n2000\n300\n3200\n" },
    trace: [
      {
        label: "Store three rules",
        explanation: "Each tariff line becomes a Flat, Grace or Capped value stored in map[string]Tariff. bike gets two free hours and van a cap of 2000.",
        rows: [["name",["car","bike","van"]],["rate",[300,100,400]]],
      },
      {
        label: "Charge a flat stay",
        explanation: "car holds a Flat, whose value-receiver Charge multiplies the rate of 300 by 3 hours.",
        rows: [["hours",[3]],["charge",[900]]],
      },
      {
        label: "Use the free hours",
        explanation: "bike holds a Grace value. Its single hour is inside the two free hours, so Charge returns 0.",
        rows: [["hours",[1]],["free",[2]],["charge",[0]]],
      },
      {
        label: "Hit the cap",
        explanation: "van would cost 400 × 7 = 2800, but Capped.Charge returns its limit of 2000 instead.",
        rows: [["uncapped",[2800]],["charge",[2000]]],
      },
      {
        label: "Bill past the grace",
        explanation: "The second bike stay lasts 5 hours. Three of them come after the free hours, so it costs 300.",
        rows: [["hours",[5]],["billed",[3]],["charge",[300]]],
      },
      {
        label: "Record into the ledger",
        explanation: "Record has a pointer receiver, so each call adds to the one ledger in main. Print the four charges, then the total.",
        rows: [["charges",[900,0,2000,300]],["total",[3200]]],
      },
    ],
    similar: ["ext-go-urgent-dispatch","ext-go-invoice-in-cents"],
  },
  {
    topicId: "go-structs-pointers",
    meta: {
      id: "ext-go-price-tag-tree",
      title: "Price Tag Tree",
      difficulty: "Medium",
      summary: "Build a pointer BST in arrival order, then walk it for each budget's floor.",
      tags: ["go-micro","binary-search-tree","pointers"],
      timeComplexity: "O((n + q)·h), h = tree height",
      spaceComplexity: "O(n)",
    },
    statement: "A boutique files price tags in a binary search tree: each new tag starts at the root, goes left at every node with a larger tag and right at every node with a smaller tag, and settles in the first empty child it reaches. Read n distinct tags in arrival order, then q budgets. For each budget print the highest tag that does not exceed it and that tag's depth in the tree, where the root has depth 0, or print −1 when every tag is over budget. 1 ≤ n, q ≤ 5,000 and every tag and budget is between 1 and 10^9. The tree is never rebalanced, so its height can reach n.",
    sample: { stdin: "6 3\n40 20 60 10 30 50\n35 5 99\n", stdout: "30 2\n-1\n60 1\n" },
    trace: [
      {
        label: "Plant the root",
        explanation: "The first tag, 40, becomes the root at depth 0. root starts as a nil *TreeNode, and insert returns the new node.",
        rows: [["tags",[40,20,60,10,30,50]],["depth 0",[40]]],
      },
      {
        label: "Branch by comparison",
        explanation: "20 is smaller than 40 and becomes its Left child; 60 is larger and becomes its Right child. Both sit at depth 1.",
        rows: [["depth 0",[40]],["depth 1",[20,60]]],
      },
      {
        label: "Grow the third level",
        explanation: "10 and 30 walk to 20, then go left and right. 50 walks right to 60, then left. Every step reads a child pointer that may be nil.",
        rows: [["depth 0",[40]],["depth 1",[20,60]],["depth 2",[10,30,50]]],
      },
      {
        label: "Walk budget 35",
        explanation: "40 is over 35, so go left. 20 fits, so remember it and go right for something larger. 30 fits too, and its Right child is nil.",
        rows: [["path",[40,20,30]],["fits",["no","yes","yes"]],["answer",[30,2]]],
      },
      {
        label: "Fall off for budget 5",
        explanation: "40, 20 and 10 are all over 5, so the walk only turns left and falls off a nil child without a candidate. Print −1.",
        rows: [["path",[40,20,10]],["fits",["no","no","no"]],["answer",[-1]]],
      },
      {
        label: "Walk budget 99",
        explanation: "40 fits, so go right. 60 fits at depth 1 and has no Right child, so the last fitting tag is 60.",
        rows: [["path",[40,60]],["fits",["yes","yes"]],["answer",[60,1]]],
      },
    ],
    similar: ["ext-go-prefix-directory","ext-go-first-thermostat"],
  },
  {
    topicId: "go-structs-pointers",
    meta: {
      id: "ext-go-prefix-directory",
      title: "Prefix Directory",
      difficulty: "Medium",
      summary: "Store a word count on every trie node to answer prefix queries.",
      tags: ["go-micro","trie","pointers"],
      timeComplexity: "O(total characters) expected",
      spaceComplexity: "O(total characters)",
    },
    statement: "Read n and q, then n directory words and q query prefixes, all whitespace-delimited and case-sensitive. For each prefix, print on its own line how many of the n words start with it. A repeated word counts once per occurrence. Words and prefixes total at most 200,000 characters. Build a trie whose nodes count the words passing through them.",
    sample: { stdin: "4 3\ncar cart cat dog\nca cart do\n", stdout: "3\n1\n1\n" },
    trace: [
      {
        label: "Insert car",
        explanation: "Each letter follows or creates one child pointer and increments that child's count.",
        rows: [["path",["c","a","r"]],["count",[1,1,1]]],
      },
      {
        label: "Share the prefix",
        explanation: "cart and cat walk the same c and a nodes, raising both counts to three.",
        rows: [["path",["c","a"]],["count",[3,3]]],
      },
      {
        label: "Branch below ca",
        explanation: "cart extends the r node with a t, and cat creates a new t child under a. dog starts a separate branch.",
        rows: [["node",["car","cart","cat"]],["count",[2,1,1]]],
      },
      {
        label: "Answer by walking",
        explanation: "Follow each query's letters and print the count on its last node, or 0 when an edge is missing.",
        rows: [["prefix",["ca","cart","do"]],["answer",[3,1,1]]],
      },
    ],
    similar: ["ext-go-cancel-first-stop","ext-go-duplicate-parcel"],
  },
] satisfies readonly CoursePractice[];
