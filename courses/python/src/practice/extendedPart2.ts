import type { CoursePractice } from '@linearbits/plugin-sdk/course-practice';

export const extendedPart2Practice = [
  {
    topicId: "python-classes-references",
    meta: {
      id: "ext-python-parcel-runs",
      title: "Reverse the Parcel Runs",
      difficulty: "Medium",
      summary: "Reverse each same-destination run of a linked list by rewiring its links.",
      tags: ["python-micro", "linked-list", "pointers"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n, then n parcel labels. Each label is an uppercase destination letter followed by digits, such as A12. Consecutive parcels with the same destination letter form a run. Reverse the order of the parcels inside every run, keep the runs in their original order, and print the labels separated by spaces. Store the parcels in a singly linked list of node objects and reverse each run in place by rewiring next links. n is between 1 and 100,000.",
    sample: {
      stdin: "8\nA1 A2 B3 B4 B5 A6 C7 C8\n",
      stdout: "A2 A1 B5 B4 B3 A6 C8 C7\n",
    },
    trace: [
      {
        label: "Link the parcels",
        explanation: "Build the list from the last label backward so each new node points at the one after it. A dummy node in front gives the first run a predecessor too.",
        rows: [["list", ["A1", "A2", "B3", "B4", "B5", "A6", "C7", "C8"]]],
      },
      {
        label: "Reverse the A run",
        explanation: "Save current.next before pointing current back at previous. After A1 and A2 flip, previous holds A2 and current stops at B3, the first parcel of the next run.",
        rows: [["run", ["A2", "A1"]], ["rest", ["B3", "B4", "B5", "A6", "C7", "C8"]]],
      },
      {
        label: "Reconnect the run",
        explanation: "The dummy now links to A2, and A1, the old start, links to B3. A1 is the tail of the finished prefix, ready to receive the next reversed run.",
        rows: [["list", ["A2", "A1", "B3", "B4", "B5", "A6", "C7", "C8"]], ["tail", ["A1"]]],
      },
      {
        label: "Reverse the B run",
        explanation: "The same save, redirect and advance loop flips B3, B4 and B5. A1 now links to B5, and B3, the new tail, links to A6.",
        rows: [["list", ["A2", "A1", "B5", "B4", "B3", "A6", "C7", "C8"]], ["tail", ["B3"]]],
      },
      {
        label: "Finish the last runs",
        explanation: "A6 is a run of one, so it stays put. C7 and C8 flip, and walking from the dummy prints the final order.",
        rows: [["list", ["A2", "A1", "B5", "B4", "B3", "A6", "C8", "C7"]]],
      },
    ],
    similar: ["ext-python-prefix-word-counts", "ext-python-longest-flat-stretch"],
  },
  {
    topicId: "python-stacks-queues",
    meta: {
      id: "ext-python-undo-redo",
      title: "Undo and Redo the Draft",
      difficulty: "Medium",
      summary: "Keep two list stacks so undo and redo replay word edits in the right order.",
      tags: ["python-micro", "stack", "undo-redo"],
      timeComplexity: "O(q) for q commands",
      spaceComplexity: "O(q)",
    },
    statement: "Read q, then q commands, one per line. TYPE w adds the word w to the end of the draft. ERASE removes the last word and is ignored when the draft is empty. UNDO reverses the most recent edit that is still in effect, and REDO restores the most recently undone edit; each is ignored when there is nothing to undo or redo. A TYPE or an ERASE that changes the draft discards every edit that could still be redone. Print the final draft as words separated by single spaces, or empty if it has no words. q is at most 100,000 and every word is a lowercase token.",
    sample: {
      stdin: "8\nTYPE fix\nTYPE the\nTYPE bug\nERASE\nUNDO\nUNDO\nREDO\nTYPE now\n",
      stdout: "fix the bug now\n",
    },
    trace: [
      {
        label: "Type three words",
        explanation: "Each TYPE appends to the draft and pushes the edit onto the done stack, shown here as +word. The redo stack stays empty.",
        rows: [["draft", ["fix", "the", "bug"]], ["done", ["+fix", "+the", "+bug"]]],
      },
      {
        label: "Erase a word",
        explanation: "ERASE pops bug from the draft and records the removal as -bug, so an undo knows which word to put back.",
        rows: [["draft", ["fix", "the"]], ["done", ["+fix", "+the", "+bug", "-bug"]]],
      },
      {
        label: "Undo twice",
        explanation: "The first UNDO pops -bug and appends bug again; the second pops +bug and removes it. Each undone edit is pushed onto the redo stack, newest last.",
        rows: [["draft", ["fix", "the"]], ["done", ["+fix", "+the"]], ["redo", ["-bug", "+bug"]]],
      },
      {
        label: "Redo once",
        explanation: "REDO pops the newest undone edit, +bug, applies it again and pushes it back onto the done stack. The older -bug is still waiting below it.",
        rows: [["draft", ["fix", "the", "bug"]], ["done", ["+fix", "+the", "+bug"]], ["redo", ["-bug"]]],
      },
      {
        label: "New edits clear redo",
        explanation: "TYPE now is a fresh edit, so the stale -bug can no longer apply and the redo stack is cleared. The draft prints as fix the bug now.",
        rows: [["draft", ["fix", "the", "bug", "now"]], ["done", ["+fix", "+the", "+bug", "+now"]]],
      },
    ],
    similar: ["ext-python-bracket-strings", "ext-python-splice-commands"],
  },
  {
    topicId: "python-stacks-queues",
    meta: {
      id: "ext-python-ski-tickets",
      title: "Fewest Lift Tickets",
      difficulty: "Hard",
      summary: "Run a 0-1 BFS: free glides join the deque front and paid climbs join the back.",
      tags: ["python-micro", "0-1-bfs", "deque"],
      timeComplexity: "O(r × c)",
      spaceComplexity: "O(r × c)",
    },
    statement: "Read r and c, then r rows of c characters, then four integers sr sc fr fc giving the zero-based row and column of the start and of the finish. A digit from 0 to 9 is the height of a snow square, and # is a cliff that cannot be entered. A skier moves up, down, left or right. Moving onto a square that is not higher than the current one is free, but moving onto a higher square uses one lift ticket. Print the fewest tickets needed to get from the start to the finish, or −1 if the finish cannot be reached. The start and the finish are snow squares, and r and c are between 1 and 300.",
    sample: {
      stdin: "3 4\n5691\n4##2\n3323\n0 0 0 3\n",
      stdout: "1\n",
    },
    trace: [
      {
        label: "Read the slope",
        explanation: "The start is the 5 in the top-left corner and the finish is the 1 in the top-right corner. Two cliffs block the middle row.",
        rows: [["row 0", [5, 6, 9, 1]], ["row 1", [4, "#", "#", 2]], ["row 2", [3, 3, 2, 3]]],
      },
      {
        label: "Sort moves by cost",
        explanation: "From the 5, the 4 below is not higher, so appendleft puts it at the front with 0 tickets. The 6 to the right is higher, so append puts it at the back with 1 ticket. A ? marks a square not reached yet.",
        rows: [["row 0", [0, 1, "?", "?"]], ["row 1", [0, "#", "#", "?"]], ["row 2", ["?", "?", "?", "?"]]],
      },
      {
        label: "Glide before climbing",
        explanation: "Front entries leave first, so the free run 4, 3, 3, 2 is settled at 0 tickets before any paid square is popped. Beside the last 2, the 3 is a climb and joins the back with 1 ticket.",
        rows: [["row 0", [0, 1, "?", "?"]], ["row 1", [0, "#", "#", "?"]], ["row 2", [0, 0, 0, 1]]],
      },
      {
        label: "Pop paid squares",
        explanation: "The deque now holds only 1-ticket entries, oldest first. The 6 comes off and queues the higher 9 behind them with 2 tickets; then the bottom-right 3 comes off.",
        rows: [["row 0", [0, 1, 2, "?"]], ["row 1", [0, "#", "#", "?"]], ["row 2", [0, 0, 0, 1]]],
      },
      {
        label: "Glide to the finish",
        explanation: "From that 3, the 2 above and then the finish 1 are downhill, so appendleft settles both at 1 ticket ahead of the waiting 9. The route along the top would need 2, so print 1.",
        rows: [["row 0", [0, 1, 2, 1]], ["row 1", [0, "#", "#", 1]], ["row 2", [0, 0, 0, 1]]],
      },
    ],
    similar: ["ext-python-signal-spread", "ext-python-largest-field"],
  },
  {
    topicId: "python-sorting-searching",
    meta: {
      id: "ext-python-leaderboard-ranks",
      title: "Rank the Leaderboard",
      difficulty: "Easy",
      summary: "Sort with a tuple key that mixes directions, then share ranks such as 1 2 2 4.",
      tags: ["python-micro", "sort-key", "ranking"],
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n, then n lines of name points penalty. Rank the players by points from high to low, then by penalty from low to high, then by name in lexicographic order. Players with equal points and equal penalty share a rank, and the next different result skips the shared places, so ranks can read 1 2 2 4. Print one line per player in ranked order with the rank and the name. Names are distinct lowercase words, points and penalty are between 0 and 1,000,000, and n is between 1 and 100,000.",
    sample: {
      stdin: "5\ncyd 300 40\nana 300 25\nbo 280 10\neli 300 40\ndan 280 10\n",
      stdout: "1 ana\n2 cyd\n2 eli\n4 bo\n4 dan\n",
    },
    trace: [
      {
        label: "Read the results",
        explanation: "Each line becomes a (name, points, penalty) tuple. cyd and eli tie exactly, and so do bo and dan.",
        rows: [["name", ["cyd", "ana", "bo", "eli", "dan"]], ["points", [300, 300, 280, 300, 280]], ["penalty", [40, 25, 10, 40, 10]]],
      },
      {
        label: "Sort by one key",
        explanation: "The key (−points, penalty, name) compares left to right. Negating points puts high scores first, a lower penalty breaks equal points, and the name breaks full ties.",
        rows: [["name", ["ana", "cyd", "eli", "bo", "dan"]], ["points", [300, 300, 300, 280, 280]], ["penalty", [25, 40, 40, 10, 10]]],
      },
      {
        label: "Number the places",
        explanation: "enumerate(players, start=1) counts places 1 to 5 down the sorted list. A place is where a player would stand if there were no ties.",
        rows: [["name", ["ana", "cyd", "eli", "bo", "dan"]], ["place", [1, 2, 3, 4, 5]]],
      },
      {
        label: "Share tied ranks",
        explanation: "The rank changes only when (points, penalty) differs from the previous player. eli ties cyd and keeps rank 2; bo starts a new result at place 4, and dan ties bo.",
        rows: [["name", ["ana", "cyd", "eli", "bo", "dan"]], ["place", [1, 2, 3, 4, 5]], ["rank", [1, 2, 2, 4, 4]]],
      },
    ],
    similar: ["ext-python-delivery-window", "ext-python-priority-alerts"],
  },
  {
    topicId: "python-graphs-traversal",
    meta: {
      id: "ext-python-metro-route",
      title: "Fewest-Stop Metro Route",
      difficulty: "Medium",
      summary: "BFS over sorted neighbors with parent links finds the smallest shortest route.",
      tags: ["python-micro", "bfs", "shortest-path"],
      timeComplexity: "O(n + m log m)",
      spaceComplexity: "O(n + m)",
    },
    statement: "Read n and m, then m lines a b, each a two-way tunnel between different stations a and b numbered 0 through n − 1, then the start s and the target t. Print the stations along a route from s to t that uses the fewest tunnels, separated by spaces. If several routes use the fewest tunnels, print the one with the smaller station number at the first position where the routes differ. Print unreachable if no route exists. n is between 1 and 100,000 and m is at most 100,000.",
    sample: {
      stdin: "6 7\n0 2\n0 1\n1 3\n2 3\n2 4\n3 5\n4 5\n0 5\n",
      stdout: "0 1 3 5\n",
    },
    trace: [
      {
        label: "Sort the neighbors",
        explanation: "Store both directions of every tunnel, then sort each list. Station 0 links to 1 and 2, station 2 to 0, 3 and 4, and station 3 to 1, 2 and 5.",
        rows: [["from 0", [1, 2]], ["from 2", [0, 3, 4]], ["from 3", [1, 2, 5]]],
      },
      {
        label: "Discover level one",
        explanation: "BFS pops 0 and discovers 1 before 2 because the lists are sorted. A newly discovered station records the station it came from; the start is its own parent.",
        rows: [["station", [0, 1, 2]], ["parent", [0, 0, 0]]],
      },
      {
        label: "Keep the first parent",
        explanation: "Station 1 is popped first and discovers 3, so 3 keeps parent 1 even though 2 also links to it. Station 2 then discovers 4.",
        rows: [["station", [0, 1, 2, 3, 4]], ["parent", [0, 0, 0, 1, 2]]],
      },
      {
        label: "Reach the target",
        explanation: "3 leaves the queue before 4 and discovers 5 first, so 5 records parent 3. Every station now sits at its fewest-tunnel distance from 0.",
        rows: [["station", [0, 1, 2, 3, 4, 5]], ["parent", [0, 0, 0, 1, 2, 3]], ["tunnels", [0, 1, 1, 2, 2, 3]]],
      },
      {
        label: "Walk the parents back",
        explanation: "Follow parents from 5 to 3, 1 and 0, then reverse to print 0 1 3 5. The FIFO queue and sorted neighbor lists keep each level in the order of its smallest routes, so the first parent found lies on the smallest route. Never re-sort a level by station number.",
        rows: [["route", [0, 1, 3, 5]]],
      },
    ],
    similar: ["ext-python-signal-spread", "ext-python-workshop-order"],
  },
  {
    topicId: "python-graphs-traversal",
    meta: {
      id: "ext-python-sheet-recalc",
      title: "Recalculate the Sheet",
      difficulty: "Medium",
      summary: "Evaluate formula cells by DFS with active and done states to flag cycles.",
      tags: ["python-micro", "dfs", "cycle-detection"],
      timeComplexity: "O(n + t) for t formula terms",
      spaceComplexity: "O(n + t)",
    },
    statement: "Read n, then n lines of the form NAME = term + term + ..., one cell per line, with a single space on each side of = and of every +. A name is an uppercase letter followed by digits, such as B12, and each term is a nonnegative integer or the name of a cell. Every cell is defined once and every name used is defined. Print each cell's name and value in input order. A cell that lies on a circular chain of references, or that depends directly or indirectly on such a cell, has no value: print #CYCLE for it. n is at most 300, each formula has at most 20 terms, and every value fits in a signed 64-bit integer.",
    sample: {
      stdin: "6\nA1 = 4\nB1 = A1 + A1 + 2\nC1 = B1 + D1\nD1 = C1 + 1\nE1 = B1 + 10\nF1 = A1 + D1\n",
      stdout: "A1 4\nB1 10\nC1 #CYCLE\nD1 #CYCLE\nE1 20\nF1 #CYCLE\n",
    },
    trace: [
      {
        label: "Parse the formulas",
        explanation: "Starred unpacking splits each line into the name, the = sign and the rest; formula[::2] keeps the terms and drops every plus sign.",
        rows: [["cell", ["A1", "B1", "C1", "D1", "E1", "F1"]], ["terms", [1, 3, 2, 2, 2, 2]]],
      },
      {
        label: "Evaluate in order",
        explanation: "The loop evaluates A1 first: it holds the constant 4 and is marked done. B1 then reads the stored 4 twice, so B1 = 4 + 4 + 2 = 10.",
        rows: [["done", ["A1", "B1"]], ["value", [4, 10]]],
      },
      {
        label: "Meet an active cell",
        explanation: "C1 is marked active and asks for B1, then D1. D1 becomes active and asks for C1, which is still active: that reference closes a cycle, so the call returns None.",
        rows: [["done", ["A1", "B1"]], ["active", ["C1", "D1"]]],
      },
      {
        label: "Propagate None",
        explanation: "A None term stops the sum, so D1 and then C1 finish as done with None. F1 later reads the stored None from D1, while E1 = 10 + 10 = 20 never touches the cycle.",
        rows: [["cell", ["C1", "D1", "E1", "F1"]], ["value", ["none", "none", 20, "none"]]],
      },
      {
        label: "Print in input order",
        explanation: "Each cell prints its value, or #CYCLE when its value is None. Every cell was evaluated once, so the work is linear in the number of terms.",
        rows: [["cell", ["A1", "B1", "C1", "D1", "E1", "F1"]], ["value", [4, 10, "none", "none", 20, "none"]]],
      },
    ],
    similar: ["ext-python-workshop-order", "ext-python-nested-box-weights"],
  },
  {
    topicId: "python-dp-backtracking",
    meta: {
      id: "ext-python-notice-layout",
      title: "Typeset the Notice Board",
      difficulty: "Hard",
      summary: "Minimize squared slack with a suffix DP, then rebuild lines from saved choices.",
      tags: ["python-micro", "dynamic-programming", "reconstruction"],
      timeComplexity: "O(n × w) for line width w",
      spaceComplexity: "O(n)",
    },
    statement: "Read the line width w and the number of words n, then n words. Break the words, in order, into lines: a line holds one or more consecutive words separated by single spaces and is at most w characters long. Every line except the last costs the square of its unused width, w minus its length; the last line is free. Print the smallest total cost, then the layout, one line of text per output line. If several layouts cost the same, put as many words as possible on the first line, then on the second line, and so on. Every word has between 1 and w lowercase letters, w is at most 100, and n is between 1 and 5,000.",
    sample: {
      stdin: "12 6\nbake sale at the main gate\n",
      stdout: "10\nbake sale\nat the main\ngate\n",
    },
    trace: [
      {
        label: "Measure the words",
        explanation: "A line's length is its letters plus one space between neighbors. With width 12, a line of length 9 leaves 3 columns unused and costs 3 × 3 = 9 unless it is the last line.",
        rows: [["word", ["bake", "sale", "at", "the", "main", "gate"]], ["letters", [4, 4, 2, 3, 4, 4]]],
      },
      {
        label: "Solve from the end",
        explanation: "best[i] is the cheapest layout of the words from i on, and end[i] is where its first line stops. main gate fits on the free last line, so best is 0 from main and from gate. From the, the best first line is the main, costing 4 × 4 = 16.",
        rows: [["word", ["the", "main", "gate"]], ["best", [16, 0, 0]], ["end", [5, 6, 6]]],
      },
      {
        label: "Fill backward",
        explanation: "From at, the line at the main has length 11 and costs 1 plus best[5] = 0. From sale, sale at the also has length 11 and costs 1 plus best[4] = 0. Comparing with <= keeps the longest line among equal totals.",
        rows: [["word", ["sale", "at", "the", "main", "gate"]], ["best", [1, 1, 16, 0, 0]], ["end", [4, 5, 5, 6, 6]]],
      },
      {
        label: "Beat the greedy fill",
        explanation: "From bake, the full line bake sale at costs 0 but leaves the main for 16. Ending the first line after one, two or three words totals 65, 10 or 16, so best[0] = 10 with end 2.",
        rows: [["words", [1, 2, 3]], ["total", [65, 10, 16]]],
      },
      {
        label: "Rebuild the lines",
        explanation: "Follow end from 0: words 0 and 1, then 2 to 4, then 5. Print the cost 10 and the three lines; filling each line greedily would have cost 16.",
        rows: [["line 1", ["bake", "sale"]], ["line 2", ["at", "the", "main"]], ["line 3", ["gate"]]],
      },
    ],
    similar: ["ext-python-garden-paths", "ext-python-load-trays"],
  },
  {
    topicId: "python-bits-math-strings",
    meta: {
      id: "ext-python-meter-log",
      title: "Import the Meter Log",
      difficulty: "Easy",
      summary: "Parse log lines in a helper that raises ValueError, then total good readings.",
      tags: ["python-micro", "exceptions", "parsing"],
      timeComplexity: "O(n + m log m) for m meters",
      spaceComplexity: "O(m)",
    },
    statement: "Read n, then n log lines. Fields are separated by one or more space characters; a tab is not a separator. An accepted line has exactly two fields: a meter name and a nonnegative whole-number reading. Reject every other line: one with a different number of fields, one whose reading is not written as ASCII digits 0 to 9 with an optional leading minus sign (such as 4.5, +5, 1_000 or abc), or one whose reading is negative. Print one line for each meter with at least one accepted reading, in lexicographic order of meter name, holding the name and the total of its accepted readings. Then print rejected and the number of rejected lines. n is at most 100,000 and every field has at most 30 characters.",
    sample: {
      stdin: "6\nm1 120\nm2 45\nm1 4.5\nm2 -3\nm1 30 kwh\nm2 15\n",
      stdout: "m1 120\nm2 60\nrejected 3\n",
    },
    trace: [
      {
        label: "Parse a good line",
        explanation: "parse splits m1 120 at spaces into two fields. re.fullmatch confirms the reading is digits with an optional minus, and int turns it into 120. No exception is raised, so the else branch adds it to the total for m1.",
        rows: [["meter", ["m1"]], ["total", [120]]],
      },
      {
        label: "Catch a bad number",
        explanation: "m2 45 is accepted next. m1 4.5 fails the digit pattern, so parse raises ValueError before calling int, and the except branch counts the line. The check comes first because int alone would also accept +5 and 1_000.",
        rows: [["meter", ["m1", "m2"]], ["total", [120, 45]], ["rejected", [1]]],
      },
      {
        label: "Raise for a rule",
        explanation: "-3 passes the pattern and int gives −3, but parse raises its own ValueError for a negative reading. m1 30 kwh has three fields and fails the length check. Both land in the same except branch.",
        rows: [["meter", ["m1", "m2"]], ["total", [120, 45]], ["rejected", [3]]],
      },
      {
        label: "Print sorted totals",
        explanation: "m2 15 brings m2 to 60. Print the meters in sorted name order, then rejected 3.",
        rows: [["meter", ["m1", "m2"]], ["total", [120, 60]], ["rejected", [3]]],
      },
    ],
    similar: ["ext-python-hex-checksum", "ext-python-missing-readings"],
  },
] satisfies readonly CoursePractice[];
