import type { CourseDecisionTree } from '@linearbits/plugin-sdk/course-toolkit';

export const decisionTree: CourseDecisionTree = {
    id: 'go-shape-selector',
    title: 'Go Data, Receiver & Concurrency Shape Selector',
    summary:
      'Answer 2–4 concrete invariant questions to pick the exact idiomatic Go type, allocation shape, method receiver, or concurrency primitive.',
    rootId: 'root',
    nodes: {
      root: {
        prompt: 'What kind of Go design decision are you making right now?',
        context: 'Start from the state or coordination boundary your code must uphold.',
        options: [
          { label: 'Sequential collection (array vs slice vs sub-view)', nextId: 'seq-kind' },
          { label: 'Keyed lookup, set membership, or text assembly', nextId: 'lookup-or-text' },
          { label: 'Struct method receiver or error contract', nextId: 'type-or-error' },
          { label: 'Concurrency, cancellation, or shared state', nextId: 'concurrency-root' },
        ],
      },
      'seq-kind': {
        prompt: 'Is the element count a small compile-time constant that should copy by value?',
        context: 'For example: 4 cardinal grid directions or 26 ASCII letter counts.',
        options: [
          {
            label: 'Yes — fixed compile-time size, value copy or map key',
            result: {
              title: 'Fixed Array [N]T',
              recommendation:
                'Use a fixed-size array such as [4][2]int or [26]int. Arrays live inline without a separate heap header, copy by value, and are comparable map keys when T is comparable.',
              complexity: 'O(1) index · 0 heap allocs when stack-bound',
              snippet: 'directions := [4][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}',
              itemIds: ['go-tiny-arrays-grids', 'ext-go-studio-peak-hours'],
            },
          },
          { label: 'No — length varies at runtime or grows dynamically', nextId: 'slice-alloc' },
        ],
      },
      'slice-alloc': {
        prompt: 'How will this dynamic slice be populated or shared?',
        context: 'A 24-byte slice header stores (ptr, len, cap); spare capacity controls aliasing.',
        options: [
          {
            label: 'Appending up to a known or estimated upper bound n',
            result: {
              title: 'Pre-sized Empty Slice make([]T, 0, n)',
              recommendation:
                'Reserve capacity up front with length 0 so append fills contiguous slots with a single backing allocation and zero element-copying churn.',
              complexity: 'O(1) amortized append · 1 allocation',
              snippet: 'out := make([]int, 0, n)\nfor _, v := range src {\n\tout = append(out, v)\n}',
              itemIds: ['go-tiny-slice-make-append-copy'],
            },
          },
          {
            label: 'Handing a subslice prefix to code that may call append',
            result: {
              title: 'Full-Slice Expression s[low:high:high]',
              recommendation:
                'Match the third index to high so cap equals len. Any subsequent append allocates a fresh backing array instead of silently overwriting sibling elements.',
              complexity: 'O(1) slice view · isolates future appends',
              snippet: 'prefix := base[:k:k]\nbranch := append(prefix, nextEvent)',
              itemIds: ['go-tiny-full-slice-capacity', 'ext-go-forked-timeline'],
            },
          },
          {
            label: 'FIFO queue popped repeatedly from the front',
            result: {
              title: 'Head-Index Slice Queue',
              recommendation:
                'Advance an integer head cursor instead of reslicing queue = queue[1:] inside a tight loop, or compact periodically when head crosses half the slice.',
              complexity: 'O(1) push & pop',
              snippet: 'for head := 0; head < len(queue); head++ {\n\tcur := queue[head]\n\t_ = cur\n}',
              itemIds: ['go-tiny-head-index-queue', 'ext-go-wifi-reach'],
            },
          },
        ],
      },
      'lookup-or-text': {
        prompt: 'Are you indexing keys/sets in memory or assembling formatted text?',
        options: [
          { label: 'Membership set or key-value hash table', nextId: 'map-shape' },
          { label: 'Building or scanning strings in a loop', nextId: 'text-shape' },
        ],
      },
      'map-shape': {
        prompt: 'What payload and ordering invariant does the lookup require?',
        options: [
          {
            label: 'Pure membership test with minimal memory overhead',
            result: {
              title: 'Zero-Byte Set map[K]struct{}',
              recommendation:
                'Store struct{}{} values so bucket slots spend zero bytes on payload, and test presence with _, ok := seen[key].',
              complexity: 'O(1) expected lookup · 0B value payload',
              snippet: 'seen := make(map[string]struct{})\nseen[id] = struct{}{}\n_, exists := seen[id]',
              itemIds: ['go-tiny-sets-frequency-nested-maps'],
            },
          },
          {
            label: 'Composite multi-field lookup key (e.g., zone + priority, row + col)',
            result: {
              title: 'Comparable Value-Struct Map Key',
              recommendation:
                'Define a small struct whose fields are all comparable (numbers, strings, bools, pointers, fixed arrays). It hashes directly with zero string-formatting allocations or delimiter collisions.',
              complexity: 'O(1) expected lookup · 0 key-format allocs',
              snippet: 'type Key struct {\n\tZone string\n\tTier int\n}\nhits := make(map[Key]int)',
              itemIds: ['go-tiny-deterministic-map-keys'],
            },
          },
          {
            label: 'Reproducible output or canonical fold over map entries',
            result: {
              title: 'Extract Keys Slice + sort Before Iteration',
              recommendation:
                'Go randomizes map range order on every run. Collect keys into make([]K, 0, len(m)), sort them explicitly, and index m[k] in sorted order.',
              complexity: 'O(k log k) sort + O(k) lookups',
              snippet: 'keys := make([]string, 0, len(m))\nfor k := range m {\n\tkeys = append(keys, k)\n}\nsort.Strings(keys)',
              itemIds: ['go-tiny-deterministic-map-keys', 'ext-go-sorted-ledger'],
            },
          },
        ],
      },
      'text-shape': {
        prompt: 'Are you assembling output pieces or traversing input characters?',
        options: [
          {
            label: 'Appending tokens, delimiters, or digits across loop iterations',
            result: {
              title: 'Pre-sized strings.Builder',
              recommendation:
                'Use var b strings.Builder with optional b.Grow(n). Unlike += on immutable strings (O(n²) copies), WriteString and WriteByte append in O(n) total work.',
              complexity: 'O(n) time · O(n) single buffer',
              snippet: 'var b strings.Builder\nb.Grow(64)\nb.WriteString(prefix)\nb.WriteByte(\':\')\nreturn b.String()',
              itemIds: ['go-tiny-strings-builder', 'ext-go-run-length-banner'],
            },
          },
          {
            label: 'Walking Unicode characters that may span multi-byte UTF-8 sequences',
            result: {
              title: 'Rune Range Loop for idx, r := range s',
              recommendation:
                'Range over the string to decode full UTF-8 runes rather than byte-indexing s[i], which splits multi-byte code points.',
              complexity: 'O(byte length) streaming decode',
              snippet: 'for bytePos, r := range text {\n\t_, _ = bytePos, r\n}',
              itemIds: ['go-tiny-bytes-runes-parsing', 'ext-go-unicode-stamps'],
            },
          },
        ],
      },
      'type-or-error': {
        prompt: 'Are you choosing a method receiver or designing error propagation?',
        options: [
          { label: 'Choosing value receiver (t T) vs pointer receiver (t *T)', nextId: 'receiver-choice' },
          { label: 'Propagating and inspecting recoverable errors', nextId: 'error-choice' },
        ],
      },
      'receiver-choice': {
        prompt: 'Does the method mutate fields, hold sync locks, or wrap a large struct?',
        options: [
          {
            label: 'Yes — mutates state, contains sync.Mutex, or struct is large',
            result: {
              title: 'Pointer Receiver func (s *Store) Mutate()',
              recommendation:
                'Use a pointer receiver so field updates persist and locks are never copied. Keep all methods on the type consistent on *Store when any method needs a pointer receiver.',
              complexity: 'O(1) 8-byte pointer pass',
              snippet: 'func (c *Counter) Add(delta int) {\n\tc.total += delta\n}',
              itemIds: ['go-tiny-method-sets-interfaces', 'go-tiny-struct-node-pointers'],
            },
          },
          {
            label: 'No — small immutable value (pair, coordinate, key, time-like value)',
            result: {
              title: 'Value Receiver func (p Point) Distance() int',
              recommendation:
                'Value receivers cannot mutate the caller’s struct and belong to the method sets of both T and *T, making interface satisfaction effortless.',
              complexity: 'O(sizeof(T)) stack copy',
              snippet: 'func (p Point) Manhattan() int {\n\treturn p.X + p.Y\n}',
              itemIds: ['go-tiny-method-sets-interfaces', 'ext-go-parking-tariffs'],
            },
          },
        ],
      },
      'error-choice': {
        prompt: 'How will callers react to a returned error?',
        options: [
          {
            label: 'Match a specific sentinel condition or typed error across wrapped layers',
            result: {
              title: 'Wrap with fmt.Errorf("%w", err) + errors.Is / errors.As',
              recommendation:
                'Preserve the underlying cause chain with %w so callers can branch with errors.Is(err, ErrNotFound) or extract structured details via errors.As without brittle string matching.',
              complexity: 'O(chain depth) unwrap',
              snippet: 'if errors.Is(err, io.EOF) {\n\treturn nil\n}',
              itemIds: ['go-tiny-io-errors-tests'],
            },
          },
          {
            label: 'Guarantee file/lock/writer cleanup across early error returns',
            result: {
              title: 'Immediate defer Close / Flush After Acquisition',
              recommendation:
                'Register defer right after verifying acquisition succeeded. Stacked defers unwind LIFO when the surrounding function returns — never at loop iteration boundaries.',
              complexity: 'O(1) deferred frame registration',
              snippet: 'f, err := os.Open(path)\nif err != nil {\n\treturn err\n}\ndefer f.Close()',
              itemIds: ['go-tiny-io-errors-tests'],
            },
          },
        ],
      },
      'concurrency-root': {
        prompt: 'Are goroutines transferring ownership of work/results or guarding in-memory state?',
        options: [
          {
            label: 'Guarding an in-memory map, cache, or counter inside one struct',
            result: {
              title: 'sync.Mutex (or sync.RWMutex for read-heavy caches)',
              recommendation:
                'Keep the mutex unexported right above the fields it protects, lock, and defer mu.Unlock() on small critical sections.',
              complexity: 'O(1) uncontended fast-path atomic',
              snippet: 'mu.Lock()\ndefer mu.Unlock()\ncache[key] = val',
              itemIds: ['go-tiny-waitgroup-fan-in'],
            },
          },
          { label: 'Coordinating worker goroutines, pipelines, or timeouts', nextId: 'channel-kind' },
        ],
      },
      'channel-kind': {
        prompt: 'How are producers, consumers, and early-exit cancellation coupled?',
        options: [
          {
            label: 'Fixed batch of N independent tasks collected into ordered output',
            result: {
              title: 'sync.WaitGroup + Buffered Channel / Indexed Slice',
              recommendation:
                'Call wg.Add(1) before go, pass loop variables explicitly as func parameters, send into make(chan Result, len(jobs)) (or write distinct out[idx] slots), then wg.Wait() and close.',
              complexity: 'O(N) fan-in · zero sender block',
              snippet: 'results := make(chan Result, len(jobs))\n// wg.Add(1) -> go worker(i, job) -> wg.Wait() -> close(results)',
              itemIds: ['go-tiny-waitgroup-fan-in', 'ext-go-batch-checksums'],
            },
          },
          {
            label: 'Caller may time out or cancel before slow workers finish sending',
            result: {
              title: 'context.WithCancel + Buffered Size-1 Channel or ctx.Done() Select',
              recommendation:
                'Never let a background goroutine block forever on an unbuffered channel nobody reads. Buffer size 1 for single-shot results or select on <-ctx.Done().',
              complexity: 'O(1) non-leaking exit path',
              snippet: 'ctx, cancel := context.WithCancel(parent)\ndefer cancel()\nselect {\ncase out <- res:\ncase <-ctx.Done():\n}',
              itemIds: ['go-tiny-waitgroup-fan-in'],
            },
          },
          {
            label: 'Strict step-by-step handoff / backpressure between producer and consumer',
            result: {
              title: 'Unbuffered Rendezvous Channel make(chan T)',
              recommendation:
                'An unbuffered send blocks until a receiver is ready, giving instant backpressure and a happens-before synchronization edge.',
              complexity: 'O(1) direct goroutine handoff',
              snippet: 'handoff := make(chan Task)\n// sender and receiver synchronize at each transfer',
              itemIds: ['go-tiny-waitgroup-fan-in'],
            },
          },
        ],
      },
    },
  };
