import type { ChapterCheckpoint } from './types.js';

export const concurrencyTestingCheckpoints: ChapterCheckpoint[] = [
  {
    topicId: "go-concurrency-testing",
    id: "go-concurrency-testing-checkpoint",
    title: "Concurrency & Testing checkpoint",
    summary: "Predict channel, select, mutex and context behavior, and read table-driven test output.",
    contentVersion: "1.0.0",
    learningObjectives: [
      "Predict when channel operations block, what closed channels return, and which select case runs.",
      "Guard shared state with a mutex, stop goroutines with context, and name and report table-driven subtests.",
    ],
    questions: [
      {
        id: "go-concurrency-unbuffered-send",
        prompt: "main runs ch := make(chan int); ch <- 1; fmt.Println(<-ch) with no other goroutine. What happens?",
        choices: [
          { label: "It deadlocks: the send waits for a receiver", correct: true },
          { label: "It prints 1, since every channel holds one value until read" },
          { label: "It prints 0, because nothing was received in time" },
          { label: "It skips the send because no goroutine is listening" },
        ],
        explain: "An unbuffered channel has no storage, so a send blocks until another goroutine receives. main is the only goroutine, so the runtime stops with fatal error: all goroutines are asleep - deadlock!",
      },
      {
        id: "go-concurrency-closed-receive",
        prompt: "ch := make(chan int, 2); ch <- 7; close(ch); a, ok1 := <-ch; b, ok2 := <-ch. What does fmt.Println(a, ok1, b, ok2) print?",
        choices: [
          { label: "7 true 7 false" },
          { label: "7 true 0 false", correct: true },
          { label: "7 false 0 false" },
          { label: "It panics: you cannot receive from a closed channel" },
        ],
        explain: "Closing keeps values already buffered, so the first receive gets 7 with ok true. Once the channel is drained, every receive returns at once with the zero value and ok false. Only sending on a closed channel panics.",
      },
      {
        id: "go-concurrency-select-ready",
        prompt: "Two channels both hold a value when a select with one receive case for each of them starts. Which case runs?",
        choices: [
          { label: "The case written first in the select" },
          { label: "The case whose channel was filled first" },
          { label: "One of them, chosen pseudo-randomly", correct: true },
          { label: "Both of them, one after the other" },
        ],
        explain: "When several cases are ready, select picks one uniformly at random, so no channel can starve the others. Code that needs a priority checks the preferred channel in its own select first.",
      },
      {
        id: "go-concurrency-mutex-copy",
        prompt: "type Counter struct { mu sync.Mutex; n int } has func (c Counter) Inc() { c.mu.Lock(); c.n++; c.mu.Unlock() }. What goes wrong?",
        choices: [
          { label: "Nothing: the mutex makes Inc safe to call from goroutines" },
          { label: "Inc works on a copy, so the shared count never changes", correct: true },
          { label: "It deadlocks, because a method cannot lock its own mutex" },
          { label: "It fails to compile: a struct cannot embed a sync.Mutex" },
        ],
        explain: "A value receiver copies the whole struct, mutex included. Each call locks its own copy and increments a copy of n, so callers see no change and get no mutual exclusion. Use a pointer receiver; go vet's copylocks check reports the copy.",
      },
      {
        id: "go-concurrency-context-tree",
        prompt: "child, cancelChild := context.WithCancel(parent); cancelChild(). What do parent.Err() and child.Err() return?",
        choices: [
          { label: "context.Canceled for both" },
          { label: "nil for both until a deadline passes" },
          { label: "context.Canceled and nil" },
          { label: "nil and context.Canceled", correct: true },
        ],
        explain: "Cancellation flows down a context tree, never up. Cancelling the child closes its Done channel and sets its error to context.Canceled, while the parent and any siblings keep running.",
      },
      {
        id: "go-concurrency-timeout-error",
        prompt: "ctx, cancel := context.WithTimeout(context.Background(), 10*time.Millisecond); defer cancel(); then a select waits on ctx.Done() and on time.After(time.Second). What is ctx.Err() right after the select?",
        choices: [
          { label: "context.DeadlineExceeded", correct: true },
          { label: "context.Canceled, since defer cancel() has run" },
          { label: "nil, because the timer channel fired first" },
        ],
        explain: "The 10 ms deadline expires long before the one-second timer, so ctx.Done() is ready first and ctx.Err() reports context.DeadlineExceeded. The deferred cancel only runs when the function returns, and it releases the timer.",
      },
      {
        id: "go-testing-errorf-fatalf",
        prompt: "In a table-driven test, how do t.Errorf and t.Fatalf differ?",
        choices: [
          { label: "Errorf only logs a message; Fatalf is what marks the failure" },
          { label: "Errorf records a failure and continues; Fatalf also stops", correct: true },
          { label: "Errorf fails the whole package; Fatalf fails one subtest" },
          { label: "Both stop the test at once; Fatalf also exits the process" },
        ],
        explain: "Both mark the test as failed. Errorf lets the test keep checking the remaining rows, while Fatalf calls FailNow and ends the current test or subtest at once, so use it when later lines cannot run.",
      },
      {
        id: "go-testing-subtest-name",
        prompt: "Inside TestClamp, t.Run(\"above range\", f) runs a subtest. Which full name does go test -v report?",
        choices: [
          { label: "TestClamp/above range" },
          { label: "TestClamp/above_range", correct: true },
          { label: "TestClamp.above-range" },
          { label: "above range (TestClamp)" },
        ],
        explain: "A subtest's full name is the parent name, a slash, and the subtest name with every space turned into an underscore. That is the name go test -v prints and the one a -run pattern such as TestClamp/above selects.",
      },
    ],
  },
];
