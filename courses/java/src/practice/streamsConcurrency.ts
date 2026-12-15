import type { CoursePractice } from '@linearbits/sdk/course-practice';

export const streamsConcurrencyPractice = [
  {
    topicId: "java-streams-generics-concurrency",
    meta: {
      id: "ext-java-length-buckets",
      title: "Word Length Buckets",
      difficulty: "Easy",
      summary: "Group words by length with a stream collector that keeps keys sorted.",
      tags: ["java-micro", "streams", "collectors", "grouping"],
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n, then n lowercase words separated by spaces or line breaks. Group the words by length. For every length that occurs, from shortest to longest, print one line: the length, then the words of that length in their input order, all separated by single spaces. Repeated words are printed every time they occur. n is between 1 and 100,000 and every word has 1 to 20 letters. Build the groups with one stream: collect with groupingBy, a TreeMap for the keys and a list for each group.",
    sample: { stdin: "6\nsun ox tree sky go moon\n", stdout: "2 ox go\n3 sun sky\n4 tree moon\n" },
    trace: [
      {
        label: "Read the words",
        explanation: "Six words arrive in one line. Their lengths are the grouping keys.",
        rows: [["words", ["sun", "ox", "tree", "sky", "go", "moon"]], ["length", [3, 2, 4, 3, 2, 4]]],
      },
      {
        label: "Key each word",
        explanation: "groupingBy(String::length, ...) asks every word for its key. The stream visits the words in input order, so each group's list also fills in input order.",
        rows: [["key", [3, 2, 4, 3, 2, 4]], ["first at", [0, 1, 2]]],
      },
      {
        label: "Fill the buckets",
        explanation: "TreeMap::new keeps the keys 2, 3 and 4 sorted, and the toList downstream collector appends each word to its own key's list.",
        rows: [["len 2", ["ox", "go"]], ["len 3", ["sun", "sky"]], ["len 4", ["tree", "moon"]]],
      },
      {
        label: "Print in key order",
        explanation: "Walking the TreeMap prints the shortest length first. A HashMap would have no promised order, so the TreeMap is what makes the output fixed.",
        rows: [["answer", [2, 3, 4]]],
      },
    ],
    similar: ["ext-java-tag-tally", "ext-java-anagram-shelves", "ext-java-exhibit-votes"],
  },
  {
    topicId: "java-streams-generics-concurrency",
    meta: {
      id: "ext-java-shard-sums",
      title: "Parallel Shard Sums",
      difficulty: "Medium",
      summary: "Sum contiguous shards on a thread pool and read the futures in order.",
      tags: ["java-micro", "concurrency", "executor-service", "futures"],
      timeComplexity: "O(n + k)",
      spaceComplexity: "O(n + k)",
    },
    statement: "A batch job splits n sensor readings into k contiguous shards as evenly as possible: every shard gets n / k readings (integer division), and the first n mod k shards get one more. A shard may be empty when n is smaller than k. Read n and k, then the n readings in order. Sum each shard in its own task on a fixed thread pool, then print the k shard sums in shard order on one line, separated by spaces, and the total of all readings on the next line. 0 ≤ n ≤ 200,000, 1 ≤ k ≤ 8, and every reading fits in a signed 32-bit int; use 64-bit sums.",
    sample: { stdin: "7 3\n4 -1 6 2 8 3 5\n", stdout: "9 10 8\n27\n" },
    trace: [
      {
        label: "Size the shards",
        explanation: "7 / 3 is 2 with remainder 1, so shard 0 takes three readings and shards 1 and 2 take two each.",
        rows: [["readings", [4, -1, 6, 2, 8, 3, 5]], ["shard", [0, 0, 0, 1, 1, 2, 2]]],
      },
      {
        label: "Submit three tasks",
        explanation: "Each submit captures its own from and to bounds and returns a Future at once. The tasks may run and finish in any order.",
        rows: [["shard", [0, 1, 2]], ["from", [0, 3, 5]], ["to", [3, 5, 7]]],
      },
      {
        label: "Read futures in order",
        explanation: "get() on shard 0 waits for 4 - 1 + 6 = 9, then shard 1 gives 2 + 8 = 10 and shard 2 gives 3 + 5 = 8. Reading in submission order fixes the printed order.",
        rows: [["shard", [0, 1, 2]], ["sum", [9, 10, 8]]],
      },
      {
        label: "Add the total",
        explanation: "The caller adds each sum as it reads it, prints 27, and shuts the pool down in finally so the program can exit.",
        rows: [["sum", [9, 10, 8]], ["total", [27]]],
      },
    ],
    similar: ["ext-java-tag-tally", "ext-java-trail-elevation", "ext-java-length-buckets"],
  },
  {
    topicId: "java-streams-generics-concurrency",
    meta: {
      id: "ext-java-tag-tally",
      title: "Concurrent Tag Tally",
      difficulty: "Medium",
      summary: "Count tags from many tasks with ConcurrentHashMap.merge, then rank the top k.",
      tags: ["java-micro", "concurrency", "concurrent-hash-map", "streams"],
      timeComplexity: "O(t + d log d) for t tags and d distinct tags",
      spaceComplexity: "O(t)",
    },
    statement: "A feed has n posts. Each post line starts with its tag count m ≥ 1, followed by m lowercase tags; a tag repeated inside one post counts every time. Process each post as a separate task on a thread pool, and let every task add its tags to one shared ConcurrentHashMap. When all tasks have finished, print the k most frequent tags, one per line as the tag and its count: higher counts first, and equal counts in alphabetical order. Print every tag when there are fewer than k distinct tags. 1 ≤ n ≤ 10,000, 1 ≤ k ≤ 100,000, there are at most 200,000 tags in total, and each tag has 1 to 20 letters.",
    sample: { stdin: "4 3\n3 java go java\n2 rust go\n1 java\n2 go zig\n", stdout: "go 3\njava 3\nrust 1\n" },
    trace: [
      {
        label: "One task per post",
        explanation: "Four posts become four tasks. Workers may run them in any order, and several can update the map at the same moment.",
        rows: [["post 0", ["java", "go", "java"]], ["post 1", ["rust", "go"]], ["post 3", ["go", "zig"]]],
      },
      {
        label: "Merge each tag",
        explanation: "merge(tag, 1, Integer::sum) inserts 1 or adds 1 in a single atomic step, so no count is lost whatever the order. A get followed by a put could lose one.",
        rows: [["tag", ["java", "go", "rust", "zig"]], ["count", [3, 3, 1, 1]]],
      },
      {
        label: "Wait for every task",
        explanation: "shutdown() stops new work and awaitTermination waits until every task is done, so the counts are final before anything is printed.",
        rows: [["tasks", [4]], ["done", [4]]],
      },
      {
        label: "Rank by count, name",
        explanation: "Sort the entries by count, highest first, and break the go-java tie alphabetically. rust beats zig the same way.",
        rows: [["order", ["go", "java", "rust", "zig"]], ["count", [3, 3, 1, 1]]],
      },
      {
        label: "Keep the top three",
        explanation: "limit(3) keeps go, java and rust. The printed order comes from the sort, not from which task finished first.",
        rows: [["answer", ["go", "java", "rust"]], ["count", [3, 3, 1]]],
      },
    ],
    similar: ["ext-java-length-buckets", "ext-java-shard-sums", "ext-java-exhibit-votes"],
  },
] satisfies readonly CoursePractice[];
