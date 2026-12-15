import type { CoursePractice } from '@linearbits/sdk/course-practice';

export const concurrencyTestingPractice = [
  {
    topicId: "go-concurrency-testing",
    meta: {
      id: "ext-go-bounded-mailbox",
      title: "Bounded Mailbox",
      difficulty: "Easy",
      summary: "Model a size-limited mailbox with a buffered channel and select default.",
      tags: ["go-micro","channels","select"],
      timeComplexity: "O(n)",
      spaceComplexity: "O(c)",
    },
    statement: "A mailbox holds at most c letters. Read c and n, then n operations, each either send x with an integer letter x, or recv. Nobody ever waits: a send into a full mailbox is dropped, and a recv on an empty mailbox prints empty. Otherwise recv prints the oldest letter still in the mailbox. After the last operation print dropped d, where d is the number of dropped sends. 0 ≤ c ≤ 1,000, 1 ≤ n ≤ 100,000, and letters fit in signed 32 bits. Model the mailbox with make(chan int, c) and a select with a default case; with c = 0 the channel is unbuffered and no receiver is waiting, so every send is dropped.",
    sample: { stdin: "2 8\nsend 5\nsend 8\nsend 9\nrecv\nsend 4\nrecv\nrecv\nrecv\n", stdout: "5\n8\n4\nempty\ndropped 1\n" },
    trace: [
      {
        label: "Make the mailbox",
        explanation: "make(chan int, 2) creates a buffered channel with room for two letters. Nothing has been sent or dropped yet.",
        rows: [["cap",[2]],["dropped",[0]]],
      },
      {
        label: "Two sends fit",
        explanation: "send 5 and send 8 each take the select case mailbox <- letter, because the buffer still has room.",
        rows: [["box",[5,8]],["dropped",[0]]],
      },
      {
        label: "Drop when full",
        explanation: "The buffer already holds two letters, so the send case would block. select runs default instead and counts 9 as dropped.",
        rows: [["send",[9]],["box",[5,8]],["dropped",[1]]],
      },
      {
        label: "Receive the oldest",
        explanation: "recv takes the receive case. A channel is first in, first out, so it prints 5 and frees one slot.",
        rows: [["printed",[5]],["box",[8]]],
      },
      {
        label: "Refill, then drain",
        explanation: "send 4 fits into the freed slot. The next two recv calls print 8 and then 4, in the order they arrived.",
        rows: [["send",[4]],["printed",[5,8,4]],["box",["none"]]],
      },
      {
        label: "Empty means default",
        explanation: "The last recv finds no letter. The receive case would block, so default prints empty. Finally print dropped 1.",
        rows: [["printed",[5,8,4]],["dropped",[1]]],
      },
    ],
    similar: ["ext-go-word-tally-workers","ext-go-batch-checksums"],
  },
  {
    topicId: "go-concurrency-testing",
    meta: {
      id: "ext-go-word-tally-workers",
      title: "Word Tally Workers",
      difficulty: "Medium",
      summary: "Fan words out to worker goroutines and count them in one mutex-guarded map.",
      tags: ["go-micro","goroutines","mutex"],
      timeComplexity: "O(n + d log d)",
      spaceComplexity: "O(n)",
    },
    statement: "Read n, w and k, then n lowercase words. Send every word on one jobs channel, start w worker goroutines that receive from it and count each word in a single map guarded by a sync.Mutex, close the channel once every word is sent, and wait for the workers with a sync.WaitGroup. Then print the k most frequent words, one word count pair per line, most frequent first and ties in alphabetical order; print every distinct word if there are fewer than k. 1 ≤ n ≤ 200,000, 1 ≤ w ≤ 8, 1 ≤ k ≤ n, and each word has 1 to 20 letters from a to z.",
    sample: { stdin: "9 3 2\nred blue red jade blue red teal blue gold\n", stdout: "blue 3\nred 3\n" },
    trace: [
      {
        label: "Start the workers",
        explanation: "Three goroutines range over the unbuffered jobs channel. Each one blocks until main hands it a word.",
        rows: [["workers",[3]],["words",[9]]],
      },
      {
        label: "Feed every word",
        explanation: "main sends the nine words in order. Whichever worker is idle receives the next one, so the split between workers can change from run to run.",
        rows: [["jobs",["red","blue","red","jade","blue","red","teal","blue","gold"]]],
      },
      {
        label: "Count under the lock",
        explanation: "Each worker locks the shared mutex, adds one to the word's count and unlocks. The totals never depend on which worker counted which word.",
        rows: [["word",["red","blue","jade","teal","gold"]],["count",[3,3,1,1,1]]],
      },
      {
        label: "Close and wait",
        explanation: "close(jobs) ends every worker's range loop, and wg.Wait() returns after the last Done. Only now is it safe to read the map without the lock.",
        rows: [["done",[3]],["distinct",[5]]],
      },
      {
        label: "Sort count, then word",
        explanation: "Higher counts come first. blue and red tie at 3, so they sort alphabetically, and the three words seen once follow.",
        rows: [["word",["blue","red","gold","jade","teal"]],["count",[3,3,1,1,1]]],
      },
      {
        label: "Print the top two",
        explanation: "k is 2, so print the first two sorted words with their counts: blue 3, then red 3.",
        rows: [["k",[2]],["answer",["blue","red"]]],
      },
    ],
    similar: ["ext-go-batch-checksums","ext-go-top-request","ext-go-bounded-mailbox"],
  },
  {
    topicId: "go-concurrency-testing",
    meta: {
      id: "ext-go-cancel-cascade",
      title: "Cancel Cascade",
      difficulty: "Medium",
      summary: "Cancel nodes of a context tree and report which contexts stay active.",
      tags: ["go-micro","context","trees"],
      timeComplexity: "O(n + m)",
      spaceComplexity: "O(n)",
    },
    statement: "Build n contexts numbered 0 to n − 1. Context 0 is context.WithCancel(context.Background()), and every later context i is context.WithCancel of a parent context whose index is smaller than i. Then call the cancel functions of m contexts in the given order. Cancelling a context also cancels every context derived from it, directly or indirectly, but never its parent or its siblings, and cancelling a context twice changes nothing. Print the number of cancelled contexts, then the indices of the contexts still active in increasing order, or none. The input is n and m, then the parents of contexts 1 to n − 1, then the m indices to cancel. 1 ≤ n ≤ 2,000 and 0 ≤ m ≤ 2,000.",
    sample: { stdin: "7 2\n0 0 1 1 2 5\n1 5\n", stdout: "5\n0 2\n" },
    trace: [
      {
        label: "Build the tree",
        explanation: "Context 0 comes from WithCancel(Background()). Every other context is WithCancel of its parent, so the parents 0 0 1 1 2 5 form a tree.",
        rows: [["ctx",[0,1,2,3,4,5,6]],["parent",["root",0,0,1,1,2,5]]],
      },
      {
        label: "Cancel context 1",
        explanation: "Calling the cancel function of context 1 closes it and, before the call returns, every context derived from it: 3 and 4.",
        rows: [["ctx",[0,1,2,3,4,5,6]],["state",["on","off","on","off","off","on","on"]]],
      },
      {
        label: "Parents stay active",
        explanation: "Context 0 is the parent of 1, yet it stays active. Cancellation only flows down the tree, never up to a parent or across to a sibling such as 2.",
        rows: [["ctx",[0,1,2]],["state",["on","off","on"]]],
      },
      {
        label: "Cancel context 5",
        explanation: "Cancelling 5 closes it and its child 6. Context 2, the parent of 5, is untouched.",
        rows: [["ctx",[0,1,2,3,4,5,6]],["state",["on","off","on","off","off","off","off"]]],
      },
      {
        label: "Count and list",
        explanation: "Five contexts now report a non-nil Err(). Print 5, then the active indices 0 2.",
        rows: [["cancelled",[5]],["active",[0,2]]],
      },
    ],
    similar: ["ext-go-price-tag-tree","ext-go-word-tally-workers","ext-go-subtest-names"],
  },
  {
    topicId: "go-concurrency-testing",
    meta: {
      id: "ext-go-subtest-names",
      title: "Subtest Names",
      difficulty: "Easy",
      summary: "Predict the full subtest names go test prints, including #01 suffixes.",
      tags: ["go-micro","testing","maps"],
      timeComplexity: "O(L)",
      spaceComplexity: "O(L)",
    },
    statement: "Inside a test function, t.Run(name, f) runs a subtest whose full name is the parent test name, a slash, then name with every space replaced by an underscore. When the same full name is used again, the testing package appends #01, then #02, #03 and so on, at least two digits wide, so every subtest name stays unique. Read the parent test name and n on the first line, then n subtest names, one per line, and print the full name go test -v reports for each, in order. Each subtest name has 1 to 40 characters drawn from letters, digits, spaces and underscores, and does not start or end with a space. 1 ≤ n ≤ 100,000.",
    sample: { stdin: "TestClamp 5\nbelow range\nabove range\nbelow range\nbelow_range\nedge\n", stdout: "TestClamp/below_range\nTestClamp/above_range\nTestClamp/below_range#01\nTestClamp/below_range#02\nTestClamp/edge\n" },
    trace: [
      {
        label: "Rewrite the spaces",
        explanation: "t.Run turns every space into an underscore, so the first line, below range, runs as TestClamp/below_range. That full name is new.",
        rows: [["line",[1]],["count",[1]],["suffix",["none"]]],
      },
      {
        label: "A fresh name",
        explanation: "above range becomes TestClamp/above_range. It is also new, so it prints unchanged.",
        rows: [["line",[2]],["count",[1]],["suffix",["none"]]],
      },
      {
        label: "A repeat gets #01",
        explanation: "below range again: that full name has been used once, so the testing package appends #01 to keep subtest names unique.",
        rows: [["line",[3]],["count",[2]],["suffix",["#01"]]],
      },
      {
        label: "Underscore collides",
        explanation: "The fourth line already has an underscore. After rewriting it equals the first full name a third time, so it gets #02.",
        rows: [["line",[4]],["count",[3]],["suffix",["#02"]]],
      },
      {
        label: "Last name is new",
        explanation: "edge has no spaces and has not been used, so it prints as TestClamp/edge.",
        rows: [["line",[5]],["count",[1]],["suffix",["none"]]],
      },
    ],
    similar: ["ext-go-duplicate-parcel","ext-go-sensor-log","ext-go-cancel-cascade"],
  },
] satisfies readonly CoursePractice[];
