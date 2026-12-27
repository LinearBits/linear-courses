import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for goLangTinyFoundationB lessons 1-6. */
export const GO_TINY_FOUNDATION_B1: Record<string, NotebookLessonContent> = {
  'go-tiny-if-switch-scope': {
    definition: {
      keyword: 'SCOPED BRANCHES',
      examples: [
        'if value := compute(); value < 0 { ... }',
        'switch value := expression; value {',
        'case 1, 2:',
      ],
    },
    anatomy: {
      title: 'Anatomy of a scoped branch',
      lines: [
        {
          code: 'func classify(number int) string {',
          note: 'one decision per function',
          tone: 'pink',
        },
        {
          code: '  if doubled := number * 2; doubled <= 0 {',
          note: 'declare + test in one line!',
          tone: 'blue',
        },
        { code: '    if doubled == 0 { return "zero" }', note: 'narrow check first', tone: 'green' },
        { code: '    return "negative"', note: 'early return, no else', tone: 'orange' },
        { code: '  }' },
        {
          code: '  switch rem := number % 3; rem {',
          note: 'rem lives only here',
          tone: 'purple',
        },
        { code: '  case 1, 2:', note: 'two values share one branch', tone: 'pink' },
      ],
      caption: 'Initializer names vanish the moment their branch statement ends.',
    },
    nestedCircles: {
      title: 'Where doubled can be seen',
      outer: 'func classify',
      chain: ['if statement', 'doubled'],
      aside: 'switch owns rem',
      caption: 'doubled is trapped inside its if; the switch keeps its own rem the exact same way.',
    },
    comic: {
      title: 'The vanishing variable',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'if d := n * 2; d > 0 { fmt.Print(d) }',
          output: '10',
          bubble: 'Declared d right where I test it — so tidy!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'fmt.Println(d)',
          output: 'undefined: d',
          bubble: 'd died at the closing brace — it never escaped the if!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Where can a name declared in an if initializer be used?',
          choices: [
            'Anywhere in the function',
            'Only inside that if/else chain',
            'Anywhere in the file',
            'Only in the else branch',
          ],
          answerIndex: 1,
          explanation:
            'Initializer scope ends with the statement — declare earlier only when later code needs it.',
        },
        {
          prompt: 'What happens after a Go switch case finishes running?',
          choices: [
            'It falls into the next case',
            'The switch restarts from the top',
            'The switch exits automatically',
            'The default case always runs too',
          ],
          answerIndex: 2,
          explanation:
            'Go cases stop on their own; falling through requires an explicit fallthrough.',
        },
        {
          prompt: 'How do several values share one case branch?',
          choices: [
            'case 1, 2:',
            'case 1 || 2:',
            'case 1: fallthrough into case 2',
            'Repeat the whole switch statement',
          ],
          answerIndex: 0,
          explanation: 'Comma-separated case values share a single branch body.',
        },
      ],
    },
  },
  'go-tiny-for-range-forms': {
    definition: {
      keyword: 'FOR FORMS',
      examples: [
        'for i := 0; i < n; i++ { ... }',
        'for condition { ... }',
        'for _, value := range values { ... }',
      ],
    },
    anatomy: {
      title: 'Anatomy of Go loops',
      lines: [
        {
          code: 'for i := 0; i < len(values); i++ {',
          note: 'classic three-clause counter',
          tone: 'pink',
        },
        { code: '  sum += values[i]' },
        { code: 'for countdown > 0 {', note: 'condition only — a while!', tone: 'blue' },
        { code: '  …' },
        {
          code: 'for index, value := range values {',
          note: 'range hands you both',
          tone: 'orange',
        },
        {
          code: '  fmt.Printf("%d:%d", index, value)',
          note: 'value is a copy!',
          tone: 'green',
        },
        { code: '}' },
      ],
      caption: 'Three spellings, one keyword — pick the form that shows your invariant.',
    },
    comic: {
      title: 'The copy that stayed home',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'for i := range nums { nums[i] *= 2 }',
          output: '[2 4 6]',
          bubble: 'Doubled every element right in place!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'for _, v := range nums { v *= 2 }',
          output: '[1 2 3]',
          bubble: 'v was a copy… my doubles never left the loop body!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Go has no while keyword. What do you write instead?',
          choices: [
            'while condition { ... }',
            'for condition { ... }',
            'loop condition { ... }',
            'do { ... } until condition',
          ],
          answerIndex: 1,
          explanation: 'A condition-only for is the while loop; for is the only loop keyword.',
        },
        {
          prompt: 'Inside for _, v := range nums, what does v += 1 change?',
          choices: [
            'The slice element',
            'The slice header',
            'Nothing — it fails to compile',
            'Only the local copy v',
          ],
          answerIndex: 3,
          explanation: 'Range values are copies; assign to values[index] to mutate the slice.',
        },
        {
          prompt: 'In for _, value := range values, what does _ discard?',
          choices: ['The index', 'The value', 'The slice itself', 'The loop condition'],
          answerIndex: 0,
          explanation: 'The blank identifier throws away the index when only values matter.',
        },
      ],
    },
  },
  'go-tiny-two-pointers-window': {
    definition: {
      keyword: 'TWO POINTERS',
      examples: ['for left < right { ... }', 'left++', 'for total > limit { left++ }'],
    },
    anatomy: {
      title: 'Anatomy of a two-pointer scan',
      lines: [
        {
          code: 'left, right := 0, len(sorted)-1',
          note: 'start at both ends',
          tone: 'pink',
        },
        { code: 'for left < right {', note: 'work remains between them', tone: 'blue' },
        {
          code: '  sum := sorted[left] + sorted[right]',
          note: 'probe the endpoint pair',
          tone: 'green',
        },
        {
          code: '  case sum < target: left++',
          note: 'too small — advance left',
          tone: 'orange',
        },
        {
          code: '  case sum > target: right--',
          note: 'too big — retreat right',
          tone: 'purple',
        },
        {
          code: '  default: return left, right, true',
          note: 'found it!',
          tone: 'pink',
        },
        { code: '}' },
      ],
      caption: 'Sorted order is what tells you which endpoint is safe to discard.',
    },
    comic: {
      title: 'Unsorted betrayal',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'pairSum([]int{1, 2, 4, 7, 11}, 9)',
          output: '1 3 true',
          bubble: 'Two pointers found 2+7 in a single pass!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'pairSum([]int{4, 11, 2, 1, 7}, 9)',
          output: '-1 -1 false',
          bubble: '2+7 is right there… unsorted input sent my pointers the wrong way!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'When is the converging pair scan actually valid?',
          choices: [
            'On any slice of ints',
            'Only on sorted input',
            'Only on even-length slices',
            'Only when all values are unique',
          ],
          answerIndex: 1,
          explanation: 'Ordering is what proves which endpoint can safely move.',
        },
        {
          prompt: 'Why does the sliding window run in O(n)?',
          choices: [
            'Each boundary advances at most n times',
            'The window never exceeds two elements',
            'A map makes every lookup constant',
            'The input is sorted first',
          ],
          answerIndex: 0,
          explanation: 'left and right only move forward, so total moves stay bounded by 2n.',
        },
        {
          prompt: 'The shrink-while-total-exceeds-limit rule assumes values are…',
          choices: ['Sorted', 'Unique', 'Nonnegative', 'Smaller than the limit'],
          answerIndex: 2,
          explanation:
            'A negative value could make a wider window valid again, breaking the shrink rule.',
        },
      ],
    },
  },
  'go-tiny-signatures-multi-return-slices': {
    definition: {
      keyword: 'MULTI-RETURN',
      examples: [
        'func divide(a, b int) (int, int)',
        'func sumAll(values ...int) int',
        'low, high, ok := minMax(values)',
      ],
    },
    anatomy: {
      title: 'Anatomy of a Go signature',
      lines: [
        {
          code: 'func minMax(v []int) (lo, hi int, ok bool)',
          note: 'the whole contract up front',
          tone: 'pink',
        },
        {
          code: '  if len(v) == 0 { return 0, 0, false }',
          note: 'guard before indexing!',
          tone: 'orange',
        },
        { code: '  …' },
        { code: '  return lo, hi, true', note: 'all three, every path', tone: 'blue' },
        {
          code: 'func sumAll(values ...int) int',
          note: 'variadic must come last',
          tone: 'green',
        },
        {
          code: 'lo, hi, ok := minMax(nums)',
          note: 'capture all the results',
          tone: 'purple',
        },
        { code: 'sumAll(nums...)', note: 'expand a slice!', tone: 'pink' },
      ],
      caption: 'Inputs, outputs, and the ok flag all live in the signature itself.',
    },
    comic: {
      title: 'Divide and panic',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'q, r := divideWithRemainder(17, 5)',
          output: '3 2',
          bubble: 'Quotient AND remainder from one call!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'divideWithRemainder(17, 0)',
          output: 'panic: runtime error: integer divide by zero',
          bubble: 'Nobody guarded the divisor… zero took the whole program down!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Inside func sumAll(values ...int), what is values?',
          choices: [
            'A pointer to an array',
            'An []int slice',
            'A map of arguments',
            'A single int',
          ],
          answerIndex: 1,
          explanation: 'A variadic parameter arrives as a slice holding the collected arguments.',
        },
        {
          prompt: 'What does divideWithRemainder(17, 0) do at runtime?',
          choices: ['Returns 0, 0', 'Returns an error value', 'Panics', 'Returns the largest int'],
          answerIndex: 2,
          explanation: 'Integer division by zero panics — guard the divisor first.',
        },
        {
          prompt: 'Why return (int, int, bool) instead of just two ints?',
          choices: [
            'The bool reports whether the results are valid',
            'Go requires an odd number of returns',
            'Booleans pad the return for alignment',
            'To satisfy a standard interface',
          ],
          answerIndex: 0,
          explanation: 'Multiple returns naturally pair results with metadata like a found flag.',
        },
      ],
    },
  },
  'go-tiny-closures-captured-state': {
    definition: {
      keyword: 'CLOSURES',
      examples: [
        'func(value int) int { ... }',
        'return func(delta int) int { ... }',
        'total += delta',
      ],
    },
    anatomy: {
      title: 'Anatomy of a closure factory',
      lines: [
        {
          code: 'func makeCounter(start int) func(int) int {',
          note: 'a factory returning behavior',
          tone: 'pink',
        },
        { code: '  total := start', note: 'private state per call', tone: 'blue' },
        {
          code: '  return func(delta int) int {',
          note: 'the closure is born',
          tone: 'orange',
        },
        { code: '    total += delta', note: 'reaches out and mutates!', tone: 'green' },
        { code: '    return total', note: 'state survives the call', tone: 'purple' },
        { code: '  }' },
        { code: '}' },
      ],
      caption: 'The returned function keeps total alive long after makeCounter returns.',
    },
    nestedCircles: {
      title: 'What a closure holds',
      outer: 'makeCounter(10)',
      chain: ['func(delta)', 'captured total'],
      aside: 'caller holds ref',
      caption: 'Each factory call wraps a fresh total inside a brand-new closure.',
    },
    comic: {
      title: 'No frozen snapshots',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'factor := 3; fmt.Println(scale(2))',
          output: '6',
          bubble: 'Locked in factor 3 the moment I created scale!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'factor = 4; fmt.Println(scale(2))',
          output: '8',
          bubble: 'It captured the VARIABLE — my snapshot never existed!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Do two counters from separate makeCounter calls share state?',
          choices: [
            'Yes — total is effectively global',
            'Only when both start values match',
            'No — each call captures its own total',
            'Only until garbage collection runs',
          ],
          answerIndex: 2,
          explanation: 'Every makeCounter call creates a distinct captured total variable.',
        },
        {
          prompt: 'factor is 3 when scale is created, then set to 4. scale(2)?',
          choices: ['6', '8', '12', 'It fails to compile'],
          answerIndex: 1,
          explanation: 'Closures see the live variable, so the mutation to 4 is visible.',
        },
        {
          prompt: 'Why pass transform func(int) int into mapValues?',
          choices: [
            'It separates the operation from traversal',
            'Go loops require callbacks',
            'It avoids allocating the result slice',
            'Named functions cannot be passed',
          ],
          answerIndex: 0,
          explanation: 'The helper owns iteration while callers plug in the behavior.',
        },
      ],
    },
  },
  'go-tiny-waitgroup-fan-in': {
    definition: {
      keyword: 'WAITGROUP FAN-IN',
      examples: ['var wg sync.WaitGroup', 'make(chan Result, n)', 'defer wg.Done()'],
    },
    anatomy: {
      title: 'Anatomy of bounded concurrent fan-in',
      lines: [
        { code: 'results := make(chan Result, len(inputs))', note: 'buffered for every worker', tone: 'pink' },
        { code: 'wg.Add(1)', note: 'count BEFORE launching go!', tone: 'orange' },
        { code: 'go func(idx, n int) {', note: 'pass loop vars by value', tone: 'blue' },
        { code: '  defer wg.Done()', note: 'always signal completion', tone: 'green' },
        { code: '  results <- Result{Index: idx, Value: n * n}', note: 'non-blocking send', tone: 'purple' },
        { code: '}(index, value)' },
        { code: 'wg.Wait(); close(results)', note: 'close after all sends finish', tone: 'pink' },
      ],
      caption: 'Register work before go, pass loop values explicitly, close after Wait, and place by Index.',
    },
    comic: {
      title: 'The shared loop-variable race',
      panels: [
        {
          speaker: 'a',
          mood: 'worried',
          code: '// Go 1.21 and earlier\nfor _, v := range []int{2, 5, 3} { go func() { ch <- v }() }',
          output: '3 3 3',
          bubble: 'Every goroutine read the SAME loop variable v after the loop finished!',
        },
        {
          speaker: 'b',
          mood: 'happy',
          code: 'for _, v := range []int{2, 5, 3} { go func(n int) { ch <- n }(v) }',
          output: '2 5 3 (all distinct)',
          bubble: 'Passing v into func(n int) gives every worker its own copy!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Where must wg.Add(1) run relative to go func() { ... }()?',
          choices: [
            'Inside the goroutine right before defer wg.Done()',
            'In the launching goroutine BEFORE the go statement',
            'After wg.Wait() returns',
            'Inside a separate monitor goroutine',
          ],
          answerIndex: 1,
          explanation: 'Calling wg.Add(1) before go ensures wg.Wait() cannot return before the worker registers.',
        },
        {
          prompt: 'Why pass (index, value) as parameters to the goroutine function literal?',
          choices: [
            'Goroutines cannot access outer variables at all',
            'It makes channels unbuffered automatically',
            'In Go <=1.21, range reuses one loop variable across iterations, causing data races',
            'sync.WaitGroup requires two integer arguments',
          ],
          answerIndex: 2,
          explanation: 'Passing arguments evaluates a fresh copy per iteration, safe in every Go version.',
        },
        {
          prompt: 'Who should call close(results) in a multi-worker fan-in?',
          choices: [
            'The coordinator after wg.Wait() confirms all senders finished',
            'Whichever worker finishes its job first',
            'Every worker inside defer close(results)',
            'The receiver before reading any items',
          ],
          answerIndex: 0,
          explanation: 'Sending on or re-closing a closed channel panics; close once after wg.Wait().',
        },
      ],
    },
  },
  'go-tiny-recursion-memo-base-cases': {
    definition: {
      keyword: 'MEMOIZATION',
      examples: [
        'var solve func(int) int',
        'if cached, ok := memo[key]; ok { … }',
        'memo[key] = solve(a) + solve(b)',
      ],
    },
    anatomy: {
      title: 'Anatomy of a memoized solver',
      lines: [
        {
          code: 'memo := map[int]int{0: 1, 1: 1}',
          note: 'base cases seeded first',
          tone: 'pink',
        },
        {
          code: 'var solve func(int) int',
          note: 'declare before self-reference!',
          tone: 'blue',
        },
        { code: 'solve = func(rem int) int {', note: 'now the body sees solve', tone: 'orange' },
        { code: '  if rem < 0 { return 0 }', note: 'dead branch? stop instantly', tone: 'green' },
        {
          code: '  if c, ok := memo[rem]; ok { return c }',
          note: 'solved before? just reuse',
          tone: 'purple',
        },
        {
          code: '  memo[rem] = solve(rem-1) + solve(rem-2)',
          note: 'store, then return',
          tone: 'pink',
        },
        { code: '}' },
      ],
      caption: 'Base cases stop the descent; the memo makes each state a one-time job.',
    },
    nestedCircles: {
      title: 'The shrinking call tree',
      outer: 'solve(5)',
      chain: ['solve(4)', 'base cases'],
      aside: 'memo map',
      caption:
        'Every call wraps smaller calls until a base case answers; the memo remembers beside them.',
    },
    comic: {
      title: 'The bottomless descent',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'fmt.Println(climbWays(8))',
          output: '34',
          bubble: 'Memo makes 8 steps instant — one solve per state!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'fmt.Println(climbWays(100000000))',
          output: 'fatal error: stack overflow',
          bubble: 'Memo or not, a hundred million frames crushed the call stack!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why write var solve func(int) int before assigning the literal?',
          choices: [
            'Go needs the hint to size the stack',
            'So the literal body can call solve',
            'Map values require declared types',
            'It is only a style convention',
          ],
          answerIndex: 1,
          explanation: 'A recursive function literal must see its own name declared first.',
        },
        {
          prompt: 'When is it safe to write a state into the memo?',
          choices: [
            'As soon as the call starts',
            'Only for base cases',
            'After the state is fully computed',
            'Never — maps cannot memoize',
          ],
          answerIndex: 2,
          explanation:
            'Storing in-progress states corrupts results; cycles need an extra marker too.',
        },
        {
          prompt: 'What does memoization change about overlapping subproblems?',
          choices: [
            'Each distinct state computes once, then lookups',
            'They run concurrently instead',
            'They stop needing base cases',
            'They use less stack per call',
          ],
          answerIndex: 0,
          explanation: 'The exponential call tree collapses to one computation per state.',
        },
      ],
    },
  },
};
