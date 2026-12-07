import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for goLangTinyFoundationA lessons 6-10. */
export const GO_TINY_FOUNDATION_A2: Record<string, NotebookLessonContent> = {
  'go-tiny-slice-make-append-copy': {
    definition: {
      keyword: 'SLICE GROWTH',
      examples: ['make([]int, 2, 4)', 'values = append(values, 30)', 'copy(destination, source)'],
    },
    anatomy: {
      title: 'Anatomy of a growing slice',
      lines: [
        {
          code: 'values := make([]int, 2, 4)',
          note: 'length 2, room for 4',
          tone: 'pink',
        },
        { code: 'values[0], values[1] = 10, 20' },
        {
          code: 'values = append(values, 30, 40)',
          note: 'keep the returned slice!',
          tone: 'orange',
        },
        {
          code: 'clone := make([]int, len(values))',
          note: 'destination needs real length',
          tone: 'blue',
        },
        {
          code: 'copied := copy(clone, values)',
          note: 'copies the shorter length',
          tone: 'green',
        },
        {
          code: 'clone[0] = 99',
          note: 'clone is independent!',
          tone: 'purple',
        },
      ],
      caption:
        'make sets the shape, append grows the view, copy makes a snapshot you can safely scribble on.',
    },
    comic: {
      title: 'The unassigned append',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'grown := append(values, 30)',
          output: 'grown: [10 20 30]',
          bubble: 'Appended! So values must have 30 now too.',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'fmt.Println(values)',
          output: '[10 20]',
          bubble: 'Still two! append returned the longer header to grown, not to values.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: "What does a slice's capacity control?",
          choices: [
            'How far append can grow before reallocating',
            'The number of valid indexes',
            'The element type',
            'How many times copy may run',
          ],
          answerIndex: 0,
          explanation:
            'Length bounds valid indexes; capacity bounds growth before a new backing array is needed.',
        },
        {
          prompt: 'Why must you keep the slice returned by append?',
          choices: [
            'append always frees the old slice',
            'append sorts the elements first',
            'append may point at a brand-new backing array',
            'The compiler requires it only for strings',
          ],
          answerIndex: 2,
          explanation:
            'When capacity runs out, append allocates fresh storage and hands back a new header.',
        },
        {
          prompt: 'How many elements does copy(dst, src) transfer?',
          choices: [
            'Always len(src)',
            'Up to the shorter of the two lengths',
            'Up to cap(dst)',
            'Exactly one per call',
          ],
          answerIndex: 1,
          explanation: 'copy stops at the shorter slice length and returns that count.',
        },
      ],
    },
  },
  'go-tiny-full-slice-capacity': {
    definition: {
      keyword: 'FULL-SLICE CAP',
      examples: ['base[:2:2]', 's[low:high:max]', 'append(base[:n:n], v)'],
    },
    anatomy: {
      title: 'Anatomy of a capacity-capped prefix',
      lines: [
        { code: 'base := []int{10, 20, 30, 40}', note: 'len 4, cap 4 backing array', tone: 'pink' },
        { code: 'prefix := base[:2:2]', note: 'caps cap=2 to match len=2!', tone: 'blue' },
        { code: 'branchA := append(prefix, 99)', note: 'allocates fresh storage', tone: 'green' },
        { code: 'branchB := append(prefix, 77)', note: 'allocates its own array too', tone: 'orange' },
        { code: 'fmt.Println(base)', note: 'still [10 20 30 40]!', tone: 'purple' },
      ],
      caption: 'Matching max to high removes spare capacity so append forks cleanly instead of overwriting.',
    },
    comic: {
      title: 'The silent append clobber',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'p := base[:2]; a := append(p, 99)',
          output: 'a: [10 20 99]',
          bubble: 'Sliced a tidy prefix and appended 99 for branch A!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'fmt.Println(base)',
          output: '[10 20 99 40]',
          bubble: 'p still had cap 4 — your append scribbled right over base[2]! Use base[:2:2].',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'For s := make([]int, 5), what are len and cap of s[1:3:3]?',
          choices: [
            'len 2, cap 4',
            'len 2, cap 2',
            'len 3, cap 3',
            'len 1, cap 3',
          ],
          answerIndex: 1,
          explanation: 'In s[low:high:max], length is high - low (2) and capacity is max - low (2).',
        },
        {
          prompt: 'What happens on the very next append to base[:2:2]?',
          choices: [
            'append allocates a brand-new backing array',
            'It overwrites base[2] in place',
            'It panics because capacity was capped',
            'It grows base itself to length 3',
          ],
          answerIndex: 0,
          explanation: 'With len == cap == 2, zero spare slots remain, so append must allocate new storage.',
        },
        {
          prompt: 'Which operation can STILL mutate base through prefix := base[:2:2]?',
          choices: [
            'append(prefix, 99)',
            'len(prefix)',
            'cap(prefix)',
            'prefix[0] = 55 before any append',
          ],
          answerIndex: 3,
          explanation: 'Before reallocation, prefix[0] still points into base; use copy for full isolation.',
        },
      ],
    },
  },
  'go-tiny-range-index-mutation': {
    definition: {
      keyword: 'RANGE COPIES',
      examples: [
        'for _, value := range values',
        'for index := range values',
        'values[index] *= 10',
      ],
    },
    anatomy: {
      title: 'Anatomy of a range loop',
      lines: [
        { code: 'values := []int{1, 2, 3}' },
        {
          code: 'for _, value := range values {',
          note: 'value is a copy!',
          tone: 'pink',
        },
        {
          code: '  value *= 10',
          note: 'changes the copy only',
          tone: 'orange',
        },
        { code: '}' },
        {
          code: 'for index := range values {',
          note: 'indexes reach the slice',
          tone: 'blue',
        },
        {
          code: '  values[index] *= 10',
          note: 'this mutation sticks!',
          tone: 'green',
        },
        { code: '}' },
      ],
      caption: 'Read through range values; write through indexes.',
    },
    comic: {
      title: 'The copy that ate my update',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'for _, v := range vs { v *= 10 }',
          output: '[10 20 30]?',
          bubble: 'Multiplied every element in the loop. Ten-x day!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'fmt.Println(vs)',
          output: '[1 2 3]',
          bubble: 'Untouched! v was only a copy — the slice never felt a thing.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What happens when you assign to the range value variable?',
          choices: [
            'The slice element updates in place',
            'A compile error is reported',
            'Only the loop-local copy changes',
            'The loop restarts from index zero',
          ],
          answerIndex: 2,
          explanation:
            'The range value is a copy — even when the element is a struct — so the source stays put.',
        },
        {
          prompt: 'How do you mutate a slice element inside a range loop?',
          choices: [
            'Assign through values[index]',
            'Assign to the value variable',
            'Call a helper with the copied value',
            'Range loops cannot coexist with mutation',
          ],
          answerIndex: 0,
          explanation: 'Index-based assignment writes into the backing array itself.',
        },
        {
          prompt: 'What is the blank identifier _ for in a range loop?',
          choices: [
            'It deletes the current element',
            'It skips one iteration',
            'It zeroes the value',
            'It discards an index or value you do not need',
          ],
          answerIndex: 3,
          explanation:
            'The blank identifier keeps the loop declaration focused on values that matter.',
        },
      ],
    },
  },
  'go-tiny-prefix-accumulation': {
    definition: {
      keyword: 'PREFIX SUMS',
      examples: [
        'make([]int, len(values)+1)',
        'prefix[i+1] = prefix[i] + value',
        'prefix[right] - prefix[left]',
      ],
    },
    anatomy: {
      title: 'Anatomy of a prefix table',
      lines: [
        {
          code: 'prefix := make([]int, len(values)+1)',
          note: 'one extra leading zero',
          tone: 'pink',
        },
        { code: 'for index, value := range values {' },
        {
          code: '  prefix[index+1] = prefix[index] + value',
          note: 'carry the total forward',
          tone: 'blue',
        },
        { code: '}' },
        { code: '  …' },
        {
          code: 'return prefix[right] - prefix[left]',
          note: 'range sum = one subtraction!',
          tone: 'green',
        },
        {
          code: 'rangeSum(prefix, 2, 5)',
          note: 'half-open [2,5) gives 10',
          tone: 'orange',
        },
      ],
      caption: 'Pay O(n) once to build, then answer every range sum with a subtraction.',
    },
    verbFlow: {
      title: 'One range sum, traced',
      format: 'rangeSum(prefix, 2, 5)',
      verbs: [
        {
          verb: 'prefix[5]',
          value: 'total before index 5',
          render: '14',
          tone: 'pink',
        },
        {
          verb: 'prefix[2]',
          value: 'total before index 2',
          render: '4',
          tone: 'blue',
        },
        { verb: 'subtract', value: '14 - 4', render: '10', tone: 'green' },
      ],
      output: '10',
      caption: 'Two prefix reads and one subtraction answer the half-open range [2, 5).',
    },
    comic: {
      title: 'The off-by-one boundary',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'rangeSum(prefix, 0, 5)',
          output: '14',
          bubble: 'right == len(values)? Fine — half-open ranges love the far edge!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'rangeSum(prefix, 0, 6)',
          output: 'panic: index out of range [6]',
          bubble: 'One past len and prefix[6] bites. Pick a convention and keep it!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why does the prefix slice get one extra leading zero?',
          choices: [
            'To avoid integer overflow',
            'So ranges starting at index 0 need no special case',
            'To store the final total twice',
            'Because make requires n+1 elements',
          ],
          answerIndex: 1,
          explanation: 'The leading zero lets prefix[right] - prefix[0] work like any other range.',
        },
        {
          prompt: 'With half-open ranges, what is the largest legal right bound?',
          choices: ['len(values) - 1', 'cap(values)', 'len(values)', 'Any positive int'],
          answerIndex: 2,
          explanation:
            'right may equal len(values), but neither boundary may be negative or exceed it.',
        },
        {
          prompt: 'After the O(n) build, what does each range-sum query cost?',
          choices: [
            'O(1) — one subtraction',
            'O(n) — rescan the range',
            'O(log n) — binary search',
            'O(n²) — all pairs',
          ],
          answerIndex: 0,
          explanation: 'Every query is two reads and a subtraction, no matter how wide the range.',
        },
      ],
    },
  },
  'go-tiny-map-crud-comma-ok': {
    definition: {
      keyword: 'COMMA-OK',
      examples: ['age, ok := ages["Ada"]', 'make(map[string]int)', 'delete(ages, "Ada")'],
    },
    anatomy: {
      title: 'Anatomy of map CRUD',
      lines: [
        {
          code: 'ages := make(map[string]int)',
          note: 'initialize before writing!',
          tone: 'pink',
        },
        {
          code: 'ages["Ada"] = 36',
          note: 'insert or update, same syntax',
          tone: 'blue',
        },
        {
          code: 'ages["Ada"]++',
          note: 'reads 36, writes 37',
          tone: 'orange',
        },
        {
          code: 'age, exists := ages["Ada"]',
          note: 'value plus presence bit',
          tone: 'green',
        },
        {
          code: 'missing, found := ages["Grace"]',
          note: 'absent key gives 0, false',
          tone: 'purple',
        },
        {
          code: 'delete(ages, "Lin")',
          note: 'missing keys are harmless',
          tone: 'pink',
        },
      ],
      caption: 'One index syntax covers CRUD; comma-ok tells a stored zero from an absent key.',
    },
    comic: {
      title: 'The nil map ambush',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'fmt.Println(ages["Ada"])',
          output: '0',
          bubble: 'A nil map answers reads with zero values. So chill!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'ages["Ada"] = 36',
          output: 'panic: assignment to entry in nil map',
          bubble: 'One write and it explodes. make(map[string]int) first!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Reading ages["Grace"] when Grace is absent returns…',
          choices: ['a panic', 'nil', '0 — the value type zero', '-1'],
          answerIndex: 2,
          explanation: 'Map indexing yields the value type zero for any missing key.',
        },
        {
          prompt: 'What does the comma-ok second result tell you?',
          choices: [
            'Whether the key actually exists',
            'Whether the value is nonzero',
            'Whether the map is full',
            'Whether delete succeeded',
          ],
          answerIndex: 0,
          explanation:
            'The presence bit separates an absent key from a present key whose value is zero.',
        },
        {
          prompt: 'Which map operation panics?',
          choices: [
            'Reading from a nil map',
            'Writing to a nil map',
            'delete on a missing key',
            'len on an empty map',
          ],
          answerIndex: 1,
          explanation:
            'A nil map is safe to read and delete from, but inserts require make or a literal.',
        },
      ],
    },
  },
  'go-tiny-deterministic-map-keys': {
    definition: {
      keyword: 'SORTED & STRUCT KEYS',
      examples: ['keys := make([]string, 0, len(m))', 'sort.Strings(keys)', 'map[RouteKey]int{}'],
    },
    anatomy: {
      title: 'Anatomy of deterministic & composite maps',
      lines: [
        { code: 'keys := make([]string, 0, len(quotas))', note: 'one exact allocation', tone: 'pink' },
        { code: 'for zone := range quotas { keys = append(keys, zone) }', note: 'harvest unordered keys', tone: 'blue' },
        { code: 'sort.Strings(keys)', note: 'lock in canonical order!', tone: 'green' },
        { code: 'type RouteKey struct { Zone string; Priority int }', note: 'comparable value key', tone: 'orange' },
        { code: 'hits[RouteKey{Zone: "east", Priority: 1}]++', note: 'hashes fields directly', tone: 'purple' },
      ],
      caption: 'Sort keys when emitting map entries; group multi-field keys in a comparable struct.',
    },
    comic: {
      title: 'The flaky snapshot test',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'for k, v := range quotas { fmt.Println(k, v) }',
          output: 'east 9⏎north 6⏎west 4',
          bubble: 'Passed locally on the first try — ship it!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'for k, v := range quotas { fmt.Println(k, v) }',
          output: 'west 4⏎east 9⏎north 6',
          bubble: 'Go randomizes map range every run! Sort the keys before printing.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why does Go randomize for k, v := range m iteration order?',
          choices: [
            'To make hash lookups faster on multi-core CPUs',
            'To prevent programs from depending on accidental bucket order',
            'Because garbage collection moves map keys every millisecond',
            'Only string keys are randomized; int keys stay sorted',
          ],
          answerIndex: 1,
          explanation: 'Randomized start offsets ensure code explicitly sorts keys whenever order matters.',
        },
        {
          prompt: 'Which struct definition is INVALID as a Go map key?',
          choices: [
            'struct { Row, Col int }',
            'struct { Name string; Active bool }',
            'struct { Tags []string; ID int }',
            'struct { Coords [2]int }',
          ],
          answerIndex: 2,
          explanation: 'Slices are not comparable, so any struct containing a slice cannot be a map key.',
        },
        {
          prompt: 'Why prefer map[RouteKey]int over map[string]int with fmt.Sprintf("%s:%d", z, p)?',
          choices: [
            'Struct keys avoid string formatting allocations and delimiter collisions',
            'fmt.Sprintf cannot format integers in Go',
            'String keys are capped at 8 bytes in maps',
            'Struct keys keep the map sorted automatically',
          ],
          answerIndex: 0,
          explanation: 'Value structs hash directly in memory and never confuse ("a:1", 2) with ("a", 12).',
        },
      ],
    },
  },
  'go-tiny-sets-frequency-nested-maps': {
    definition: {
      keyword: 'MAPS AS SETS',
      examples: ['map[string]struct{}{}', 'frequency[value]++', '_, ok := set[key]'],
    },
    anatomy: {
      title: 'Anatomy of maps wearing three hats',
      lines: [
        {
          code: 'seen["go"] = struct{}{}',
          note: 'zero-size value = set!',
          tone: 'pink',
        },
        {
          code: '_, hasGo := seen["go"]',
          note: 'comma-ok tests membership',
          tone: 'blue',
        },
        { code: '  …' },
        {
          code: 'frequency[letter]++',
          note: 'counts start from zero',
          tone: 'green',
        },
        { code: '  …' },
        {
          code: 'scores["Ada"] = make(map[string]int)',
          note: 'inner map first!',
          tone: 'orange',
        },
        {
          code: 'scores["Ada"]["arrays"] = 9',
          note: 'now nested writes land',
          tone: 'purple',
        },
      ],
      caption: 'Sets, counters, and sparse tables are all maps with the right value type.',
    },
    nestedCircles: {
      title: 'Inside a nested score table',
      outer: 'scores map',
      chain: ['inner map for "Ada"', '"arrays" → 9'],
      aside: 'other learners',
      caption:
        "Each learner key owns an initialized inner map, and each inner map owns that learner's topic scores.",
    },
    comic: {
      title: 'The nil inner map',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'scores["Lin"]["maps"]',
          output: '0',
          bubble: 'Missing inner map? Reads fall through to zero. Harmless!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'scores["Lin"]["maps"] = 7',
          output: 'panic: assignment to entry in nil map',
          bubble: 'Same path, one write — panic! Initialize the inner map first.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why use map[T]struct{} for a set?',
          choices: [
            'struct{} values take no storage',
            'It keeps the keys sorted',
            'It allows duplicate keys',
            'comma-ok only works on struct values',
          ],
          answerIndex: 0,
          explanation:
            'The empty struct is the conventional allocation-light way to store membership only.',
        },
        {
          prompt: 'Why does frequency[letter]++ work on a brand-new key?',
          choices: [
            'The compiler pre-registers every rune',
            'Missing int values read as zero, so ++ starts at 1',
            'Maps auto-run make on first use',
            'It panics unless the key was initialized',
          ],
          answerIndex: 1,
          explanation: 'Frequency maps need no explicit zero initialization for each new key.',
        },
        {
          prompt: 'Before scores["Ada"]["arrays"] = 9 succeeds, what must happen?',
          choices: [
            'The outer map must be sorted',
            'delete(scores, "Ada") must run first',
            '"arrays" must already exist in the inner map',
            'scores["Ada"] must hold an initialized inner map',
          ],
          answerIndex: 3,
          explanation:
            'Reading through a missing inner map is safe, but assigning through nil panics.',
        },
      ],
    },
  },
};
