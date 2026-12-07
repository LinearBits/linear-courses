import type { CoursePractice } from '@linearbits/plugin-sdk/course-practice';

export const foundationAPractice = [
  {
    topicId: "go-values-types",
    meta: {
      id: "ext-go-invoice-in-cents",
      title: "Invoice in Cents",
      difficulty: "Easy",
      summary: "Widen the unit price before calculating the invoice total.",
      tags: ["go-micro","numeric-width"],
      timeComplexity: "O(1)",
      spaceComplexity: "O(1)",
    },
    statement: "Read a nonnegative unit price in cents, a quantity, and a delivery fee, in that order. Print the total in cents as an integer. The unit price and fee each fit in signed 32 bits. The quantity is at most 1,000,000,000, so the total may need signed 64 bits.",
    sample: { stdin: "240 3 75\n", stdout: "795\n" },
    trace: [
      {
        label: "Read the fields",
        explanation: "Separate the price, quantity and fee before performing any arithmetic.",
        rows: [["cents",[240]],["units",[3]],["fee",[75]]],
      },
      {
        label: "Widen first",
        explanation: "Convert the price to int64 while it still fits. Widening after multiplication cannot recover lost bits.",
        rows: [["price32",[240]],["price64",[240]]],
      },
      {
        label: "Multiply",
        explanation: "Multiply the widened price by the quantity. The subtotal omits delivery.",
        rows: [["subtotal",[720]]],
      },
      {
        label: "Add delivery",
        explanation: "Add the fee once, then print the resulting number of cents.",
        rows: [["total",[795]]],
      },
    ],
    similar: ["ext-go-temperature-window","ext-go-unicode-stamps"],
  },
  {
    topicId: "go-values-types",
    meta: {
      id: "ext-go-stopwatch-readout",
      title: "Stopwatch Readout",
      difficulty: "Easy",
      summary: "Split elapsed seconds with named constants and zero-padded format verbs.",
      tags: ["go-micro","formatting","constants"],
      timeComplexity: "O(1)",
      spaceComplexity: "O(1)",
    },
    statement: "Read a nonnegative number of elapsed seconds, at most 1,000,000,000,000. Print it as H:MM:SS: hours use as many digits as needed, while minutes and seconds always use exactly two digits. Name the unit sizes as constants and let a format verb add the padding.",
    sample: { stdin: "3725\n", stdout: "1:02:05\n" },
    trace: [
      {
        label: "Read the seconds",
        explanation: "The total can exceed the 32-bit range, so read it into an int64.",
        rows: [["seconds",[3725]]],
      },
      {
        label: "Take whole hours",
        explanation: "Integer division by secondsPerHour, 3,600, gives one hour. The remainder of 125 seconds is still unplaced.",
        rows: [["hours",[1]],["rest",[125]]],
      },
      {
        label: "Split the rest",
        explanation: "Divide the remainder by secondsPerMinute for minutes, and keep total % 60 as the seconds.",
        rows: [["minutes",[2]],["seconds",[5]]],
      },
      {
        label: "Pad two fields",
        explanation: "The verb %02d pads minutes and seconds to two digits, while %d prints the hours unpadded.",
        rows: [["fields",[1,"02","05"]]],
      },
    ],
    similar: ["ext-go-invoice-in-cents","ext-go-packet-halves"],
  },
  {
    topicId: "go-values-types",
    meta: {
      id: "ext-go-courier-quote",
      title: "Cheapest Courier Quote",
      difficulty: "Easy",
      summary: "Scan quotes from a wide sentinel, keeping IDs and cents as distinct types.",
      tags: ["go-micro","defined-types","sentinels"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
    },
    statement: "Read a parcel weight w in kilograms and a courier count n, then n quotes. Each quote is a courier ID, a rate in cents per kilogram, and the heaviest parcel in kilograms that courier accepts. Print the ID and total cost in cents of the cheapest courier that accepts the parcel, preferring the smaller ID on a tie, or print none. 1 ≤ w ≤ 1,000,000 and 0 ≤ n ≤ 100,000. IDs are distinct and between 0 and 2,000,000,000, rates are between 0 and 10^9, weight limits are between 1 and 1,000,000, and a total can need 64 bits. Keep IDs and cents as separate defined types, and start the search from a wide sentinel constant.",
    sample: { stdin: "12 4\n7 120 20\n3 110 10\n5 120 15\n8 200 50\n", stdout: "5 1440\n" },
    trace: [
      {
        label: "Read the quotes",
        explanation: "The parcel weighs 12 kg. Each of the four quotes gives a courier ID, a rate in cents per kilogram, and the heaviest parcel that courier accepts.",
        rows: [["id",[7,3,5,8]],["rate",[120,110,120,200]],["limit",[20,10,15,50]]],
      },
      {
        label: "Start at the sentinel",
        explanation: "best starts at noQuote, the constant 1 << 62, far above any real cost. bestID keeps its zero value until a quote wins.",
        rows: [["best",["∞"]],["bestID",[0]]],
      },
      {
        label: "Price courier 7",
        explanation: "12 ≤ 20, so courier 7 accepts. Cents(weight) converts the kilograms explicitly before the multiply, and 120 × 12 = 1440 replaces the sentinel.",
        rows: [["cost",[1440]],["best",[1440]],["bestID",[7]]],
      },
      {
        label: "Skip courier 3",
        explanation: "Courier 3 carries at most 10 kg. Its lower rate never matters because the weight check rejects it before any cost is computed.",
        rows: [["weight",[12]],["limit",[10]]],
      },
      {
        label: "Break the cost tie",
        explanation: "Courier 5 also costs 120 × 12 = 1440. The costs tie, so the smaller ID wins and 5 replaces 7. Courier 8 costs 2400 and loses.",
        rows: [["id",[7,5,8]],["cost",[1440,1440,2400]],["bestID",[5]]],
      },
      {
        label: "Print the winner",
        explanation: "best has moved off the sentinel, so some courier accepted the parcel. Print its ID and cost.",
        rows: [["answer",[5,1440]]],
      },
    ],
    similar: ["ext-go-invoice-in-cents","ext-go-stopwatch-readout"],
  },
  {
    topicId: "go-arrays-slices",
    meta: {
      id: "ext-go-temperature-window",
      title: "Temperature Window",
      difficulty: "Easy",
      summary: "Query a half-open window of signed temperature changes.",
      tags: ["go-micro","prefix-sum","slices"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n, l, r, then n signed temperature changes. Print the sum of the zero-based half-open window [l, r), where 0 ≤ l ≤ r ≤ n ≤ 100,000. Each change is between −10,000 and 10,000. Build a prefix slice so the same data could serve further queries.",
    sample: { stdin: "4 1 3\n3 -2 7 5\n", stdout: "5\n" },
    trace: [
      {
        label: "Read the slice",
        explanation: "The changes have indices 0 through 3. The right boundary excludes the final 5.",
        rows: [["changes",[3,-2,7,5]],["bounds",[1,3]]],
      },
      {
        label: "Build prefixes",
        explanation: "Write a zero at index 0. Prefix index k holds the sum of the first k changes.",
        rows: [["prefix",[0,3,1,8,13]]],
      },
      {
        label: "Pick boundaries",
        explanation: "The prefix at r contains too much. The prefix at l contains exactly the changes to remove.",
        rows: [["prefix[r]",[8]],["prefix[l]",[3]]],
      },
      {
        label: "Subtract",
        explanation: "Subtract the two totals. The negative change inside the window is preserved.",
        rows: [["window",[-2,7]],["answer",[5]]],
      },
    ],
    similar: ["ext-go-invoice-in-cents","ext-go-battery-ledger"],
  },
  {
    topicId: "go-arrays-slices",
    meta: {
      id: "ext-go-playlist-rotation",
      title: "Rotate the Playlist",
      difficulty: "Easy",
      summary: "Reduce a huge shift, then copy the tail and head into a new slice.",
      tags: ["go-micro","slices","copy"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n and k, then n integer track IDs in play order. Rotate the playlist right by k places, where one place moves the last track to the front. Print the rotated IDs separated by spaces, or print empty when n is 0. n is at most 100,000 and 0 ≤ k ≤ 10^18, so reduce k before moving anything.",
    sample: { stdin: "5 2\n1 2 3 4 5\n", stdout: "4 5 1 2 3\n" },
    trace: [
      {
        label: "Read the playlist",
        explanation: "Five tracks and a shift of two. Rotating right moves tracks from the end to the front.",
        rows: [["tracks",[1,2,3,4,5]],["k",[2]]],
      },
      {
        label: "Reduce the shift",
        explanation: "Every n places bring the playlist back to its start, so only k % n = 2 places matter. Handle n = 0 before taking the remainder.",
        rows: [["shift",[2]]],
      },
      {
        label: "Copy the tail first",
        explanation: "copy(rotated, tracks[n-shift:]) places the last two tracks at the front of a new slice.",
        rows: [["rotated",[4,5,0,0,0]]],
      },
      {
        label: "Copy the head after",
        explanation: "copy(rotated[shift:], tracks[:n-shift]) fills the remaining positions in their original order.",
        rows: [["rotated",[4,5,1,2,3]]],
      },
    ],
    similar: ["ext-go-temperature-window","ext-go-checkpoint-stack"],
  },
  {
    topicId: "go-arrays-slices",
    meta: {
      id: "ext-go-forked-timeline",
      title: "Forked Timeline",
      difficulty: "Easy",
      summary: "Cap a shared prefix with s[:k:k] so two appended branches stay independent.",
      tags: ["go-micro","slices","capacity"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n and k, then n integer event IDs, followed by two branch event IDs a and b (0 ≤ k ≤ n ≤ 100,000). Take the first k events as a capacity-capped prefix base[:k:k], then build branchA = append(prefix, a) and branchB = append(prefix, b). Print branchA on line 1, branchB on line 2, and the untouched base slice on line 3, separating elements on each line by spaces or printing empty when a slice has length 0.",
    sample: { stdin: "4 2\n10 20 30 40\n99 77\n", stdout: "10 20 99\n10 20 77\n10 20 30 40\n" },
    trace: [
      {
        label: "Read base events",
        explanation: "Four events sit in base, and the fork length k is 2.",
        rows: [["base",[10,20,30,40]],["k",[2]]],
      },
      {
        label: "Cap prefix capacity",
        explanation: "base[:2:2] sets both length and capacity to 2 so neither branch can overwrite index 2 of base.",
        rows: [["prefix",[10,20]],["cap",[2]]],
      },
      {
        label: "Append branch A",
        explanation: "With zero spare capacity, append allocates a fresh array for branchA containing 10, 20, 99.",
        rows: [["branchA",[10,20,99]],["base",[10,20,30,40]]],
      },
      {
        label: "Append branch B",
        explanation: "Appending 77 to the same capped prefix allocates a second independent array without touching branchA.",
        rows: [["branchB",[10,20,77]],["branchA",[10,20,99]]],
      },
      {
        label: "Verify base intact",
        explanation: "Print branchA, branchB, and the unchanged base timeline.",
        rows: [["base",[10,20,30,40]]],
      },
    ],
    similar: ["ext-go-playlist-rotation","ext-go-temperature-window"],
  },
  {
    topicId: "go-arrays-slices",
    meta: {
      id: "ext-go-studio-peak-hours",
      title: "Studio Peak Hours",
      difficulty: "Easy",
      summary: "Fill a fixed [7][24]int week grid by index, then read each row's peak.",
      tags: ["go-micro","arrays","grids"],
      timeComplexity: "O(24·n)",
      spaceComplexity: "O(1), a fixed 7×24 grid",
    },
    statement: "A dance studio takes bookings by the hour across one week. Read n bookings, each a day d from 0 to 6 and a half-open hour range [start, end) with 0 ≤ start < end ≤ 24; a booking occupies one room during every hour of its range. Print seven numbers: for each day from 0 to 6, the largest number of bookings that overlap in any single hour of that day, or 0 for a day without bookings. n is at most 100,000. Both dimensions of the week are fixed, so store it in a [7][24]int array.",
    sample: { stdin: "5\n0 9 12\n0 11 13\n0 11 12\n3 20 22\n3 21 24\n", stdout: "3 0 0 2 0 0 0\n" },
    trace: [
      {
        label: "Start from zeros",
        explanation: "var load [7][24]int holds 168 zero-valued cells, and both lengths are part of its type. The rows here show hours 9 to 12 of day 0.",
        rows: [["hour",[9,10,11,12]],["day 0",[0,0,0,0]]],
      },
      {
        label: "Mark hours by index",
        explanation: "Booking 0 9 12 increments load[0][9], load[0][10] and load[0][11] in place. The end hour 12 is excluded.",
        rows: [["hour",[9,10,11,12]],["day 0",[1,1,1,0]]],
      },
      {
        label: "Stack the overlaps",
        explanation: "0 11 13 adds hours 11 and 12, and 0 11 12 adds hour 11 once more, so three bookings overlap at 11.",
        rows: [["hour",[9,10,11,12]],["day 0",[1,1,3,1]]],
      },
      {
        label: "Fill day 3",
        explanation: "The two evening bookings on day 3 cover hours 20 to 23 and overlap only at hour 21.",
        rows: [["hour",[20,21,22,23]],["day 3",[1,2,1,1]]],
      },
      {
        label: "Read row copies",
        explanation: "for day, hours := range load hands each [24]int row to the loop as a copy. Reading the copy is all a peak needs; writing to it would not change load.",
        rows: [["day",[0,1,2,3,4,5,6]],["peak",[3,0,0,2,0,0,0]]],
      },
    ],
    similar: ["ext-go-temperature-window","ext-go-pond-count"],
  },
  {
    topicId: "go-maps-sets",
    meta: {
      id: "ext-go-duplicate-parcel",
      title: "Duplicate Parcel Scan",
      difficulty: "Easy",
      summary: "Use a map to locate the first scan that repeats an ID.",
      tags: ["go-micro","membership","maps"],
      timeComplexity: "O(n) expected",
      spaceComplexity: "O(n)",
    },
    statement: "Read n followed by n case-sensitive parcel IDs. Each ID is a whitespace-delimited string. Print the zero-based index of the first ID already seen earlier. Print −1 if all IDs are distinct. There are at most 100,000 scans.",
    sample: { stdin: "5\nGX AX GX Q AX\n", stdout: "2\n" },
    trace: [
      {
        label: "Start empty",
        explanation: "The map has no entries before the first scan.",
        rows: [["scans",["GX","AX","GX","Q","AX"]],["seen",["—"]]],
      },
      {
        label: "Store GX",
        explanation: "The comma-ok lookup reports that GX is missing. Store its first position.",
        rows: [["seen",["GX"]],["position",[0]]],
      },
      {
        label: "Store AX",
        explanation: "AX is also missing. The two distinct keys now occupy the map.",
        rows: [["seen",["GX","AX"]],["position",[1]]],
      },
      {
        label: "Stop at repeat",
        explanation: "The next GX is already present. Return the position of this scan rather than the position of its original.",
        rows: [["repeat",["GX"]],["answer",[2]]],
      },
    ],
    similar: ["ext-go-checkpoint-stack","ext-go-unicode-stamps"],
  },
  {
    topicId: "go-maps-sets",
    meta: {
      id: "ext-go-top-request",
      title: "Most Requested Song",
      difficulty: "Easy",
      summary: "Count requests in a map and break ties without trusting map order.",
      tags: ["go-micro","maps","frequency"],
      timeComplexity: "O(n) expected",
      spaceComplexity: "O(k) distinct codes",
    },
    statement: "Read n ≥ 1 followed by n case-sensitive song codes separated by whitespace. Print the most requested code and its count. When several codes tie, print the one that sorts first in byte order. There are at most 100,000 requests. Map iteration order is unspecified, so the tie-break must not depend on it.",
    sample: { stdin: "6\nsun moon sun star moon sky\n", stdout: "moon 2\n" },
    trace: [
      {
        label: "Read the requests",
        explanation: "Six requests name four distinct codes.",
        rows: [["songs",["sun","moon","sun","star","moon","sky"]]],
      },
      {
        label: "Count each code",
        explanation: "counts[code]++ starts every new key at zero. The diagram lists the keys alphabetically, but the map itself has no order.",
        rows: [["code",["moon","sky","star","sun"]],["count",[2,1,1,2]]],
      },
      {
        label: "Scan every key",
        explanation: "Ranging over the map may visit sun before or after moon, so compare each entry with the best so far by count and then by code.",
        rows: [["best",[2]],["tied",["moon","sun"]]],
      },
      {
        label: "Break the tie",
        explanation: "moon sorts before sun, so it wins the tie in every visiting order.",
        rows: [["answer",["moon",2]]],
      },
    ],
    similar: ["ext-go-duplicate-parcel","ext-go-unicode-stamps"],
  },
  {
    topicId: "go-maps-sets",
    meta: {
      id: "ext-go-sorted-ledger",
      title: "Sorted Category Ledger",
      difficulty: "Easy",
      summary: "Sum signed ledger deltas in a map and print nonzero categories in key order.",
      tags: ["go-micro","maps","sorting"],
      timeComplexity: "O(n + k log k)",
      spaceComplexity: "O(k)",
    },
    statement: "Read n (0 ≤ n ≤ 100,000), followed by n pairs of a lowercase category name and a signed 64-bit integer delta. Sum each category's net balance in a map, discard categories whose final balance is 0, and print the remaining categories in lexicographical key order as category:balance, one per line. Print empty if no category has a nonzero balance.",
    sample: { stdin: "5\nops 10\ndb -4\nops -10\napi 7\ndb 9\n", stdout: "api:7\ndb:5\n" },
    trace: [
      {
        label: "Scan ledger pairs",
        explanation: "Five updates arrive across three category names.",
        rows: [["cats",["ops","db","ops","api","db"]],["delta",[10,-4,-10,7,9]]],
      },
      {
        label: "Accumulate totals",
        explanation: "Each category starts implicitly at zero in map[string]int64; ops cancels back to 0.",
        rows: [["ops",[0]],["db",[5]],["api",[7]]],
      },
      {
        label: "Drop zero balances",
        explanation: "Collect only keys whose final balance is nonzero.",
        rows: [["kept",["db","api"]],["vals",[5,7]]],
      },
      {
        label: "Sort category keys",
        explanation: "sort.Strings orders the surviving category names alphabetically regardless of bucket layout.",
        rows: [["keys",["api","db"]]],
      },
      {
        label: "Emit sorted lines",
        explanation: "Walk the sorted keys slice and print each category:balance pair.",
        rows: [["keys",["api","db"]],["net",[7,5]]],
      },
    ],
    similar: ["ext-go-top-request","ext-go-duplicate-parcel"],
  },
] satisfies readonly CoursePractice[];
