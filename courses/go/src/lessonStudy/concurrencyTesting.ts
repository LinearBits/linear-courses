import type { CourseLessonStudy } from '@linearbits/sdk/course-practice';

export const concurrencyTestingLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  'go-tiny-channels-select': {
    game: 'state-machine',
    animation: {
      id: 'animate',
      label: 'Fill the buffer',
      title: 'Non-blocking sends into a cap-2 channel',
      tone: 'blue',
      body: [
        '`slots := make(chan string, 2)` has room for two values. Each `select` tries the send; once the buffer is [[orange|full]], `default` drops the job instead of waiting.',
        'After `close(slots)`, the range loop drains [[green|a then b]], and one more receive returns `""` with ok false.',
      ],
      note: 'A buffered send blocks only when the buffer is full.',
      scene: {
        kind: 'array',
        headline: 'slots := make(chan string, 2)',
        rows: [
          { label: 'jobs', values: ['a', 'b', 'c'] },
          { label: 'slots', values: ['-', '-'] },
        ],
        frames: [
          {
            hint: 'The buffer starts empty: len(slots) is 0 and cap(slots) is 2.',
            board: [{ label: 'len / cap', value: '0 / 2', tone: 'blue' }],
          },
          {
            hint: 'select sends a. The buffer has room, so that case runs and prints queued a.',
            values: [
              ['a', 'b', 'c'],
              ['a', '-'],
            ],
            marks: [{ row: 1, from: 0, tone: 'green', style: 'fill' }],
            board: [{ label: 'len / cap', value: '1 / 2', tone: 'green' }],
          },
          {
            hint: 'b fits too, and now the buffer is full: len 2 equals cap 2.',
            values: [
              ['a', 'b', 'c'],
              ['a', 'b'],
            ],
            marks: [{ row: 1, from: 0, to: 1, tone: 'green', style: 'fill' }],
            board: [{ label: 'len / cap', value: '2 / 2', tone: 'orange' }],
          },
          {
            hint: 'Sending c would block, so select takes default and prints full, dropped c.',
            values: [
              ['a', 'b', 'c'],
              ['a', 'b'],
            ],
            marks: [{ row: 0, from: 2, tone: 'orange', style: 'ring' }],
            say: { text: 'default runs instead of waiting.', tone: 'orange' },
          },
          {
            hint: 'close(slots), and range receives a then b; the next receive gets "" and false.',
            values: [
              ['a', 'b', 'c'],
              ['-', '-'],
            ],
            board: [
              { label: 'drained', value: '[a b]', tone: 'green' },
              { label: 'ok', value: 'false', tone: 'purple' },
            ],
            say: { text: 'Closed and empty: zero value, ok false.', tone: 'green' },
          },
        ],
      },
    },
  },
  'go-tiny-mutex-shared-state': {
    game: 'frequency-count',
    animation: {
      id: 'animate',
      label: 'Take turns',
      title: 'Four workers, one mutex, no lost updates',
      tone: 'purple',
      body: [
        'Every worker calls `counter.Add(page)` on the same `*HitCounter`. [[purple|Lock]] admits one goroutine at a time; the others wait instead of racing.',
        'The deferred [[green|Unlock]] hands the lock on, so after `wg.Wait()` all 1000 increments are in the map.',
      ],
      note: 'Read the totals only after every writer has finished.',
      scene: {
        kind: 'array',
        headline: 'counts guarded by c.mu',
        rows: [
          { label: 'page', values: ['home', 'docs', 'blog'] },
          { label: 'count', values: [0, 0, 0] },
        ],
        frames: [
          {
            hint: 'Four workers share one HitCounter through a pointer; every count starts at 0.',
            board: [{ label: 'lock', value: 'free', tone: 'green' }],
          },
          {
            hint: 'Worker 0 calls Add("home"). Lock succeeds, so only w0 may touch counts now.',
            values: [
              ['home', 'docs', 'blog'],
              [1, 0, 0],
            ],
            marks: [{ row: 1, from: 0, tone: 'purple', style: 'fill' }],
            board: [{ label: 'lock', value: 'held by w0', tone: 'purple' }],
          },
          {
            hint: 'Worker 2 also calls Add("home"), but Lock makes it wait until w0 unlocks.',
            values: [
              ['home', 'docs', 'blog'],
              [1, 0, 0],
            ],
            board: [
              { label: 'lock', value: 'held by w0', tone: 'purple' },
              { label: 'waiting', value: 'w2', tone: 'orange' },
            ],
            say: { text: 'Lock waits, so no update is lost.', tone: 'orange' },
          },
          {
            hint: 'The deferred Unlock frees the lock; w2 takes it and home becomes 2.',
            values: [
              ['home', 'docs', 'blog'],
              [2, 0, 0],
            ],
            marks: [{ row: 1, from: 0, tone: 'green', style: 'fill' }],
            board: [{ label: 'lock', value: 'held by w2', tone: 'purple' }],
          },
          {
            hint: 'After wg.Wait(), the snapshot holds home 500, docs 250 and blog 250.',
            values: [
              ['home', 'docs', 'blog'],
              [500, 250, 250],
            ],
            marks: [{ row: 1, from: 0, to: 2, tone: 'green', style: 'fill' }],
            board: [{ label: 'total', value: '1000', tone: 'green' }],
            say: { text: 'All 1000 Add calls landed.', tone: 'green' },
          },
        ],
      },
    },
  },
  'go-tiny-context-cancellation': {
    game: 'design-lab',
    animation: {
      id: 'animate',
      label: 'Stop on Done',
      title: 'A worker that always has a way out',
      tone: 'orange',
      body: [
        'The worker waits in one `select` on two things: the next job and [[orange|ctx.Done()]]. Jobs keep it busy; cancellation ends it.',
        'A `WithTimeout` context closes Done by itself, so the slow lookup returns [[purple|context.DeadlineExceeded]] instead of waiting a full second.',
      ],
      note: 'Every select that can wait forever also selects on ctx.Done().',
      scene: {
        kind: 'array',
        headline: 'worker(ctx, jobs, results)',
        rows: [
          { label: 'jobs', values: [1, 2] },
          { label: 'results', values: ['-', '-'] },
        ],
        frames: [
          {
            hint: 'The worker waits in select on ctx.Done() and on jobs; neither is ready yet.',
            board: [{ label: 'ctx', value: 'active', tone: 'green' }],
          },
          {
            hint: 'main sends job 1, the jobs case runs, and the worker sends back 10.',
            values: [
              [1, 2],
              [10, '-'],
            ],
            marks: [{ row: 1, from: 0, tone: 'green', style: 'fill' }],
            board: [{ label: 'ctx', value: 'active', tone: 'green' }],
          },
          {
            hint: 'Job 2 comes back as 20, and the worker loops back to wait in select.',
            values: [
              [1, 2],
              [10, 20],
            ],
            marks: [{ row: 1, from: 1, tone: 'green', style: 'fill' }],
          },
          {
            hint: 'cancel() closes ctx.Done(), so that case wins and the worker returns ctx.Err().',
            values: [
              [1, 2],
              [10, 20],
            ],
            board: [
              { label: 'ctx', value: 'canceled', tone: 'orange' },
              { label: 'err', value: 'context.Canceled', tone: 'orange' },
            ],
            say: { text: 'Cancellation ends the wait at once.', tone: 'orange' },
          },
          {
            hint: 'A 20 ms WithTimeout beats the 1 s lookup, so ctx.Err() is DeadlineExceeded.',
            values: [
              [1, 2],
              [10, 20],
            ],
            board: [
              { label: 'deadline', value: '20 ms', tone: 'purple' },
              { label: 'err', value: 'DeadlineExceeded', tone: 'purple' },
            ],
            say: { text: 'The deadline cancels the context for you.', tone: 'purple' },
          },
        ],
      },
    },
  },
  'go-tiny-table-driven-tests': {
    game: 'running-scan',
    animation: {
      id: 'animate',
      label: 'Run each row',
      title: 'One loop checks every row of the table',
      tone: 'green',
      body: [
        'Each column is one row of the test table: an input value, with low 0 and high 10, and the [[blue|want]] it should clamp to.',
        '`t.Run` checks the rows one by one. Every [[green|got]] matches its want, so no `t.Errorf` runs and the test reports PASS.',
      ],
      note: 'A new case is one new row; the loop stays the same.',
      scene: {
        kind: 'array',
        headline: 'clamp(value, 0, 10) for each row',
        rows: [
          { label: 'value', values: [-5, 7, 42, 10] },
          { label: 'want', values: [0, 7, 10, 10] },
          { label: 'got', values: ['-', '-', '-', '-'] },
        ],
        frames: [
          {
            hint: 'Four rows: below range, inside range, above range and on the edge.',
            board: [{ label: 'failures', value: '0', tone: 'green' }],
          },
          {
            hint: 'Subtest below_range clamps -5 up to 0, which matches want.',
            values: [
              [-5, 7, 42, 10],
              [0, 7, 10, 10],
              [0, '-', '-', '-'],
            ],
            marks: [{ row: 2, from: 0, tone: 'green', style: 'fill' }],
          },
          {
            hint: 'inside_range keeps 7, and above_range clamps 42 down to 10.',
            values: [
              [-5, 7, 42, 10],
              [0, 7, 10, 10],
              [0, 7, 10, '-'],
            ],
            marks: [{ row: 2, from: 1, to: 2, tone: 'green', style: 'fill' }],
          },
          {
            hint: 'on_the_edge: 10 is inside the closed range, so it stays 10. Every row passed.',
            values: [
              [-5, 7, 42, 10],
              [0, 7, 10, 10],
              [0, 7, 10, 10],
            ],
            marks: [{ row: 2, from: 0, to: 3, tone: 'green', style: 'fill' }],
            board: [
              { label: 'failures', value: '0', tone: 'green' },
              { label: 'result', value: 'PASS', tone: 'green' },
            ],
            say: { text: 'No t.Errorf ran, so the test prints PASS.', tone: 'green' },
          },
        ],
      },
    },
  },
};
