import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for the Concurrency & Testing chapter. */
export const GO_TINY_CONCURRENCY: Record<string, NotebookLessonContent> = {
  'go-tiny-channels-select': {
    definition: {
      keyword: 'CHANNELS + SELECT',
      examples: [
        'ch := make(chan int, 2)',
        'for value := range ch { ... }',
        'select { case ch <- v: default: }',
      ],
    },
    anatomy: {
      title: 'Anatomy of channels and select',
      lines: [
        { code: 'out := make(chan int)', note: 'unbuffered: a hand-off', tone: 'pink' },
        { code: 'defer close(out)', note: 'the sender closes, once', tone: 'orange' },
        { code: 'for value := range in {', note: 'ends when in closes', tone: 'green' },
        { code: '  out <- value * value', note: 'waits for a receiver', tone: 'purple' },
        { code: 'slots := make(chan string, 2)', note: 'room for two values', tone: 'blue' },
        { code: 'case slots <- job:', note: 'runs only if there is room', tone: 'green' },
        { code: 'default:', note: 'taken instead of waiting', tone: 'orange' },
        { code: 'value, ok := <-slots', note: 'closed and empty: "", false', tone: 'pink' },
      ],
      caption: 'A pipeline stage closes what it sends on, so range downstream ends; a select with default never waits.',
    },
    comic: {
      title: 'The send nobody heard',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'done := make(chan bool)\ndone <- true',
          output: '(main waits here…)',
          bubble: 'I just drop the flag in the channel and move on!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'fmt.Println(<-done)',
          output: 'fatal error: all goroutines are asleep - deadlock!',
          bubble: 'An unbuffered send waits for a receiver, and the only receiver is stuck behind it!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'No case of a select is ready, and it has a default case. What happens?',
          choices: [
            'It blocks until a case is ready',
            'It runs default immediately',
            'It panics',
            'It picks a random case anyway',
          ],
          answerIndex: 1,
          explanation: 'default runs whenever no other case can proceed, which makes the select non-blocking.',
        },
        {
          prompt: 'What does value, ok := <-ch give once ch is closed and drained?',
          choices: [
            'The last value sent, and true',
            'A panic',
            'The zero value, and false',
            'It blocks forever',
          ],
          answerIndex: 2,
          explanation: 'A closed, empty channel answers every receive at once with the zero value and ok false.',
        },
        {
          prompt: 'Who should close a channel?',
          choices: [
            'The sender, once, after its last send',
            'Every receiver when it finishes',
            'Nobody: Go closes channels for you',
            'The garbage collector',
          ],
          answerIndex: 0,
          explanation: 'Only the sender knows no more values are coming; closing twice or sending after close panics.',
        },
      ],
    },
  },
  'go-tiny-mutex-shared-state': {
    definition: {
      keyword: 'MUTEX',
      examples: [
        'c.mu.Lock(); defer c.mu.Unlock()',
        'func (c *HitCounter) Add(page string)',
        'var mu sync.RWMutex',
      ],
    },
    anatomy: {
      title: 'Anatomy of a guarded counter',
      lines: [
        { code: 'type HitCounter struct {' },
        { code: '  mu     sync.Mutex', note: 'the lock beside its data', tone: 'pink' },
        { code: '  counts map[string]int', note: 'touched only under mu', tone: 'blue' },
        { code: '}' },
        { code: 'func (c *HitCounter) Add(page string) {', note: 'pointer receiver!', tone: 'orange' },
        { code: '  c.mu.Lock()', note: 'one goroutine at a time', tone: 'purple' },
        { code: '  defer c.mu.Unlock()', note: 'released on every path', tone: 'green' },
        { code: '  c.counts[page]++' },
      ],
      caption: 'Every read or write of counts happens between Lock and Unlock on the same mutex.',
    },
    comic: {
      title: 'The lock that was copied',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'func (c Counter) Inc() {\n  c.mu.Lock(); c.n++; c.mu.Unlock()\n}',
          output: 'compiles fine',
          bubble: 'Locked and unlocked, so it is perfectly thread-safe!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'c.Inc(); c.Inc()\nfmt.Println(c.n)',
          output: '0',
          bubble: 'A value receiver locks and bumps a copy. Use *Counter, and let go vet catch it.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why does Add use a pointer receiver?',
          choices: [
            'Pointer receivers run faster',
            'So every call shares one mutex and one map',
            'Value receivers cannot call Lock',
            'Go requires it for every method',
          ],
          answerIndex: 1,
          explanation: 'A value receiver copies the struct, mutex included, so each call would lock its own copy.',
        },
        {
          prompt: 'What does defer c.mu.Unlock() guarantee?',
          choices: [
            'The lock is released on every return path',
            'Unlock runs before the next line',
            'The same goroutine may lock twice',
            'Other goroutines skip the lock',
          ],
          answerIndex: 0,
          explanation: 'Deferred calls run when the method returns, whichever return or panic ends it.',
        },
        {
          prompt: 'Which tool reports unsynchronized access to shared memory?',
          choices: ['gofmt', 'go doc', 'The race detector: go run -race', 'go mod tidy'],
          answerIndex: 2,
          explanation: 'The race detector instruments memory accesses and reports conflicting ones at run time.',
        },
      ],
    },
  },
  'go-tiny-context-cancellation': {
    definition: {
      keyword: 'CONTEXT',
      examples: [
        'ctx, cancel := context.WithCancel(parent)',
        'case <-ctx.Done(): return ctx.Err()',
        'context.WithTimeout(ctx, time.Second)',
      ],
    },
    anatomy: {
      title: 'Anatomy of a cancellable worker',
      lines: [
        { code: 'func worker(ctx context.Context, …) error {', note: 'the context comes first', tone: 'pink' },
        { code: '  select { // in a for loop' },
        { code: '  case <-ctx.Done():', note: 'closes on cancel or deadline', tone: 'blue' },
        { code: '    return ctx.Err()', note: 'Canceled or DeadlineExceeded', tone: 'orange' },
        { code: '  case job, ok := <-jobs:', note: 'the ordinary work', tone: 'green' },
        { code: 'ctx, cancel := context.WithTimeout(ctx, d)', note: 'Done closes by itself', tone: 'purple' },
        { code: 'defer cancel()', note: 'always release the timer', tone: 'blue' },
      ],
      caption: 'Any wait that could last forever shares its select with ctx.Done(), and every cancel is called.',
    },
    comic: {
      title: 'The goroutines that never left',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'go func() {\n  for job := range jobs { work(job) }\n}()',
          output: 'request finished',
          bubble: 'The handler returned, so the worker will tidy itself up.',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'runtime.NumGoroutine()',
          output: '1042',
          bubble: 'Nobody closed jobs or cancelled a context, so every worker still waits. Select on ctx.Done()!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'child, cancel := context.WithCancel(parent); cancel(). What happens to parent?',
          choices: [
            'It is cancelled too',
            'Nothing: cancellation never flows upward',
            'It gets a new deadline',
            'It panics',
          ],
          answerIndex: 1,
          explanation: 'Cancelling a context stops it and everything derived from it, never its parent.',
        },
        {
          prompt: 'What does ctx.Err() return after a WithTimeout deadline passes?',
          choices: ['nil', 'context.Canceled', 'context.DeadlineExceeded', 'io.EOF'],
          answerIndex: 2,
          explanation: 'An expired deadline reports context.DeadlineExceeded; an explicit cancel reports context.Canceled.',
        },
        {
          prompt: 'Why call cancel even when the work finished first?',
          choices: [
            'It releases the context and its timer',
            'It restarts the work',
            'It is optional and does nothing',
            'It closes the parent context',
          ],
          answerIndex: 0,
          explanation: 'Until cancel runs, the context stays registered with its parent and its timer stays alive.',
        },
      ],
    },
  },
  'go-tiny-table-driven-tests': {
    definition: {
      keyword: 'TABLE-DRIVEN TEST',
      examples: [
        'tests := []struct{ name string; want int }',
        't.Run(tc.name, func(t *testing.T) {',
        't.Errorf("got %d; want %d", got, want)',
      ],
    },
    anatomy: {
      title: 'Anatomy of a table-driven test',
      lines: [
        { code: 'func TestClamp(t *testing.T) {', note: 'TestXxx in a _test.go file', tone: 'pink' },
        { code: '  tests := []struct{ name string; value, low, high, want int }{', note: 'one row per case', tone: 'blue' },
        { code: '    {"above range", 42, 0, 10, 10}, …' },
        { code: '  for _, tc := range tests {' },
        { code: '    t.Run(tc.name, func(t *testing.T) {', note: 'a named subtest per row', tone: 'orange' },
        { code: '      got := clamp(tc.value, tc.low, tc.high)' },
        { code: '      if got != tc.want {' },
        { code: '        t.Errorf("got %d; want %d", got, tc.want)', note: 'fail and keep going', tone: 'green' },
      ],
      caption: 'A new case is one new row; the loop and the failure message stay the same.',
    },
    comic: {
      title: 'The loop variable that moved on',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'for _, tc := range tests {\n  t.Run(tc.name, func(t *testing.T) {\n    t.Parallel(); check(t, tc)\n  })\n}',
          output: 'PASS',
          bubble: 'Parallel subtests: my whole table runs in a flash!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: '// Go 1.21 and earlier\ncheck(t, tc) // every subtest sees the last row',
          output: 'only the last row was checked',
          bubble: 'Paused subtests resume after the loop, all sharing one tc. Copy it first: tc := tc.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Inside TestClamp, which full name does t.Run("above range", ...) get?',
          choices: [
            'TestClamp.above range',
            'TestClamp/above_range',
            'above_range/TestClamp',
            'TestClamp-above-range',
          ],
          answerIndex: 1,
          explanation: 'Subtest names join with a slash, and t.Run turns each space into an underscore.',
        },
        {
          prompt: 'Which call records a failure but lets the test keep checking rows?',
          choices: ['t.Errorf', 't.Fatalf', 't.Skip', 't.Helper'],
          answerIndex: 0,
          explanation: 'Errorf marks the test failed and continues; Fatalf also stops the current test.',
        },
        {
          prompt: 'Which command reruns only the subtests whose names contain "above"?',
          choices: [
            'go vet ./...',
            'go test -bench .',
            'go test -run TestClamp/above',
            'go run clamp_test.go',
          ],
          answerIndex: 2,
          explanation: '-run takes one pattern per name level, split at the slash, and matches each level.',
        },
      ],
    },
  },
};
