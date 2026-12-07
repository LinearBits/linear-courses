import type { CourseIdiomTranslator } from '@linearbits/plugin-sdk/course-toolkit';

export const idiomTranslators: readonly CourseIdiomTranslator[] = [
    {
      id: 'go-production-idioms',
      title: 'Go Bug-Prone Patterns vs Idiomatic Production Go',
      summary:
        'Side-by-side translations of the classic Go 1.16+ runtime traps that bite in interviews, code reviews, and production services.',
      beforeLabel: 'Bug-Prone / Unidiomatic Go',
      afterLabel: 'Idiomatic Production Go',
      pairs: [
        {
          id: 'nil-map-init',
          title: 'Initialize maps before first write',
          category: 'Maps & Sets',
          beforeCode: `var counts map[string]int
counts["go"]++ // panic: assignment to entry in nil map`,
          afterCode: `counts := make(map[string]int)
counts["go"]++ // 1 — zero value read + safe bucket write`,
          whyItMatters:
            'A nil map behaves like an empty map on reads, len, and delete, lulling code into a runtime panic on the first write.',
          metric: 'Prevents runtime panic',
          itemId: 'go-tiny-map-crud-comma-ok',
        },
        {
          id: 'full-slice-cap',
          title: 'Cap subslice capacity before appending',
          category: 'Slices & Aliasing',
          beforeCode: `prefix := base[:2] // cap(prefix) == cap(base)
branch := append(prefix, 99) // overwrites base[2]!`,
          afterCode: `prefix := base[:2:2] // len == 2, cap == 2
branch := append(prefix, 99) // allocates fresh array`,
          whyItMatters:
            'Two-index slicing retains trailing capacity in the shared backing array, causing append on a subslice to clobber unrelated elements.',
          metric: 'Zero silent aliasing corruption',
          itemId: 'go-tiny-full-slice-capacity',
        },
        {
          id: 'loop-var-capture',
          title: 'Pass loop variables into goroutine closures (Go <=1.21)',
          category: 'Concurrency',
          beforeCode: `for _, job := range jobs {
	go func() {
		process(job) // races on single shared loop var in Go <=1.21!
	}()
}`,
          afterCode: `for _, job := range jobs {
	go func(j Job) {
		process(j) // owns an independent per-iteration copy
	}(job)
}`,
          whyItMatters:
            'Through Go 1.21, for-range reuses a single loop variable across iterations. Passing it as a parameter works identically in Go 1.16 through current Go.',
          metric: 'Eliminates data race across all Go versions',
          itemId: 'go-tiny-waitgroup-fan-in',
        },
        {
          id: 'strings-builder-loop',
          title: 'Replace loop string += with strings.Builder',
          category: 'Strings & Allocation',
          beforeCode: `out := ""
for _, token := range tokens {
	out += token + "," // copies all prior bytes every iteration
}`,
          afterCode: `var b strings.Builder
b.Grow(len(tokens) * 8)
for _, token := range tokens {
	b.WriteString(token)
	b.WriteByte(',')
}
out := b.String()`,
          whyItMatters:
            'Immutable string concatenation inside a loop turns linear text formatting into O(n²) allocations and GC pressure.',
          metric: 'O(n²) -> O(n) time & allocations',
          itemId: 'go-tiny-strings-builder',
        },
        {
          id: 'goroutine-leak-cancel',
          title: 'Buffer a single result when cancellation can end the receive',
          category: 'Concurrency',
          beforeCode: `ch := make(chan int)
go func() { ch <- compute(ctx) }()
select {
case value := <-ch:
	return value
case <-ctx.Done():
	return -1 // worker can get stuck sending
}`,
          afterCode: `ch := make(chan int, 1)
go func() { ch <- compute(ctx) }()
select {
case value := <-ch:
	return value
case <-ctx.Done():
	return -1
}`,
          whyItMatters:
            'One buffer slot lets the worker send its result and exit after cancellation ends the receive. The worker must also honor ctx to stop work that is still running.',
          metric: 'Prevents a blocked result send',
          itemId: 'go-tiny-waitgroup-fan-in',
        },
        {
          id: 'utf8-rune-range',
          title: 'Iterate UTF-8 runes instead of raw bytes',
          category: 'Strings & Unicode',
          beforeCode: `for i := 0; i < len(text); i++ {
	ch := text[i] // raw byte — splits multi-byte UTF-8 characters!
	_ = ch
}`,
          afterCode: `for byteIdx, r := range text {
	_, _ = byteIdx, r // decoded rune (int32 Unicode code point)
}`,
          whyItMatters:
            'len(s) and s[i] operate on UTF-8 bytes; non-ASCII characters span 2–4 bytes and corrupt character-level logic if indexed byte-by-byte.',
          metric: 'Full Unicode correctness',
          itemId: 'go-tiny-bytes-runes-parsing',
        },
        {
          id: 'scanner-err-check',
          title: 'Always inspect scanner.Err() after Scan() loops',
          category: 'I/O & Errors',
          beforeCode: `scanner := bufio.NewScanner(r)
for scanner.Scan() {
	handle(scanner.Text())
}
// silently treats >64KB token or read failure as clean EOF!`,
          afterCode: `scanner := bufio.NewScanner(r)
for scanner.Scan() {
	handle(scanner.Text())
}
if err := scanner.Err(); err != nil {
	return err
}`,
          whyItMatters:
            'scanner.Scan() returns false on both io.EOF and fatal read/token-too-long errors; only scanner.Err() distinguishes them.',
          metric: 'Catches truncated stream bugs',
          itemId: 'go-tiny-io-errors-tests',
        },
        {
          id: 'deterministic-sort-ties',
          title: 'Break ties explicitly inside sort.Slice',
          category: 'Sorting & Determinism',
          beforeCode: `sort.Slice(items, func(i, j int) bool {
	return items[i].Score > items[j].Score // equal scores reorder arbitrarily
})`,
          afterCode: `sort.Slice(items, func(i, j int) bool {
	if items[i].Score != items[j].Score {
		return items[i].Score > items[j].Score
	}
	return items[i].Name < items[j].Name
})`,
          whyItMatters:
            'sort.Slice uses non-stable introsort/pdqsort; adding an explicit tie-breaker guarantees reproducible order without extra stability overhead.',
          metric: '100% deterministic ordering',
          itemId: 'go-tiny-sort-apis',
        },
        {
          id: 'widen-before-multiply',
          title: 'Widen integer operands before arithmetic',
          category: 'Values & Types',
          beforeCode: `var price, qty int32 = 50000, 50000
total := int64(price * qty) // overflows int32 BEFORE conversion!`,
          afterCode: `var price, qty int32 = 50000, 50000
total := int64(price) * int64(qty) // 2500000000 in 64-bit arithmetic`,
          whyItMatters:
            'Go evaluates price * qty at the operand type width first; widening the already-wrapped 32-bit product cannot recover lost high bits.',
          metric: 'Prevents silent 32-bit wraparound',
          itemId: 'go-tiny-numeric-widths-conversions',
        },
      ],
    },
  ];
