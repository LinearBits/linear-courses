import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for javaMicroCoding core lessons: lists, loops, prefix sums, maps, sets. */
export const JAVA_MICRO_CORE_2: Record<string, NotebookLessonContent> = {
  'java-micro-arraylist-operations': {
    definition: {
      keyword: 'GROWABLE LIST',
      examples: [
        'values.add(2)',
        'values.add(1, 3)',
        'new ArrayList<>(values)',
        'values.remove(values.size() - 1)',
      ],
    },
    anatomy: {
      title: 'Anatomy of a working ArrayList',
      lines: [
        {
          code: 'List<Integer> values = new ArrayList<>();',
          note: 'starts empty, grows itself',
          tone: 'pink',
        },
        { code: 'values.add(2);', note: 'append — the fast path', tone: 'blue' },
        { code: 'values.add(4);', note: 'append again — [2, 4]' },
        { code: 'values.add(1, 3);', note: 'insert shifts 4 right!', tone: 'orange' },
        { code: 'values.set(0, 1);', note: 'replace, nothing shifts', tone: 'green' },
        {
          code: 'var snapshot = new ArrayList<>(values);',
          note: 'independent shallow copy',
          tone: 'purple',
        },
        {
          code: 'int removed = values.remove(values.size() - 1);',
          note: 'by index — returns 4',
          tone: 'pink',
        },
      ],
      caption: 'One growable list covers append, insert, replace, snapshot, and pop.',
    },
    verbFlow: {
      title: 'Three edits, watched closely',
      format: '[2, 4] → insert → replace → remove',
      verbs: [
        { verb: 'add(1, 3)', value: '[2, 4]', render: '[2, 3, 4]', tone: 'pink' },
        { verb: 'set(0, 1)', value: '[2, 3, 4]', render: '[1, 3, 4]', tone: 'blue' },
        { verb: 'remove(2)', value: '[1, 3, 4]', render: '[1, 3]', tone: 'green' },
      ],
      output: '[1, 3]',
      caption: 'Insert shifts neighbors right, set swaps in place, remove closes the gap.',
    },
    comic: {
      title: 'The overload trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'nums.remove(1); // nums: [5, 1, 7]',
          output: '[5, 7]',
          bubble: 'remove(1) hunted down the value 1. Flawless!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'nums.remove(1); // nums: [1, 5, 7]',
          output: '[1, 7]',
          bubble: 'It ate the 5! remove(int) is an INDEX — I needed Integer.valueOf(1)!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'values holds [2, 4]. What does values.add(1, 3) leave behind?',
          choices: ['[2, 3, 4]', '[2, 4, 3]', '[3, 2, 4]', '[1, 3, 2, 4]'],
          answerIndex: 0,
          explanation:
            'add(index, item) inserts at the index and shifts every later element right.',
        },
        {
          prompt: 'nums is a List<Integer> holding just [7]. Which call removes the VALUE 7?',
          choices: [
            'nums.remove(7)',
            'nums.removeValue(7)',
            'nums.remove(Integer.valueOf(7))',
            'nums.pop(7)',
          ],
          answerIndex: 2,
          explanation:
            'Boxing selects remove(Object); the bare 7 picks remove(int) and throws IndexOutOfBoundsException here.',
        },
        {
          prompt:
            'After List<Integer> snap = new ArrayList<>(values), values.add(9) runs. And snap?',
          choices: [
            'snap also ends with 9',
            'snap is unchanged — it copied into its own backing array',
            'snap throws ConcurrentModificationException',
            'snap becomes empty',
          ],
          answerIndex: 1,
          explanation:
            'The copy constructor takes a shallow snapshot; later edits to either list stay invisible to the other.',
        },
      ],
    },
  },
  'java-micro-indexed-foreach-mutation': {
    definition: {
      keyword: 'LOOP CHOICE',
      examples: [
        'for (int value : values)',
        'for (int i = 0; i < values.length; i++)',
        'values[i] *= 2',
        'iterator.remove()',
      ],
    },
    anatomy: {
      title: 'Anatomy of three traversals',
      lines: [
        { code: 'for (int value : values) {', note: 'value is only a copy', tone: 'pink' },
        { code: '  value *= 10;', note: 'the array never notices!', tone: 'blue' },
        {
          code: 'for (int i = 0; i < values.length; i++) {',
          note: 'index = real position',
          tone: 'orange',
        },
        { code: '  values[i] *= 2;', note: 'writes the actual slot', tone: 'green' },
        {
          code: 'Iterator<Integer> it = odds.iterator();',
          note: 'the licensed remover',
          tone: 'purple',
        },
        {
          code: 'if (it.next() % 2 == 0) it.remove();',
          note: 'safe structural change',
          tone: 'pink',
        },
      ],
      caption: 'Read with for-each, write with an index, remove with an iterator.',
    },
    nestedCircles: {
      title: 'What hides inside a for-each',
      outer: 'for (Integer n : list)',
      chain: ['hidden list.iterator()', 'your loop body'],
      aside: 'modCount watchdog inside',
      caption:
        'A collection for-each secretly drives an iterator — modify the list behind it and it throws.',
    },
    verbFlow: {
      title: 'One array, three jobs',
      format: 'read → write → remove',
      verbs: [
        { verb: 'for-each', value: 'before += value', render: 'before = 6', tone: 'pink' },
        { verb: 'indexed for', value: 'values[i] *= 2', render: '[2, 4, 6]', tone: 'blue' },
        { verb: 'iterator', value: 'drop the evens', render: '[1, 3]', tone: 'green' },
      ],
      output: '6 · [2, 4, 6] · [1, 3]',
      caption: 'Three traversals, each holding exactly the power the job needs.',
    },
    comic: {
      title: 'The hidden iterator',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'for (int n : nums) sum += n;',
          output: 'sum = 6',
          bubble: 'Enhanced-for and I are best friends — it handles everything!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'for (Integer n : list) list.remove(n);',
          output: 'ConcurrentModificationException',
          bubble: 'One remove and my best friend called the exception police?!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'int[] a = {1, 2, 3}; for (int v : a) v *= 10; — what is a afterwards?',
          choices: ['[10, 20, 30]', '[1, 2, 3]', '[0, 0, 0]', 'It does not compile'],
          answerIndex: 1,
          explanation:
            'The loop variable is a copy of each element; assigning to it never touches the array.',
        },
        {
          prompt: 'You must double every element of an int[] in place. Which loop does the job?',
          choices: [
            'for (int v : values) v *= 2;',
            'for (int v : values.clone()) v *= 2;',
            'Any loop — arrays update through their loop variable',
            'for (int i = 0; i < values.length; i++) values[i] *= 2;',
          ],
          answerIndex: 3,
          explanation: 'Only an indexed loop names the storage slot values[i] that must change.',
        },
        {
          prompt:
            'While walking an ArrayList you must drop some elements. What keeps traversal legal?',
          choices: [
            'An explicit Iterator plus iterator.remove()',
            'list.remove(value) inside enhanced-for',
            'Catching ConcurrentModificationException and continuing',
            'Setting unwanted slots to null during the loop',
          ],
          answerIndex: 0,
          explanation:
            "iterator.remove() updates the iterator's own bookkeeping, so the traversal contract survives.",
        },
      ],
    },
  },
  'java-micro-prefix-accumulation': {
    definition: {
      keyword: 'RUNNING TOTALS',
      examples: [
        'long[] prefix = new long[n + 1]',
        'prefix[i + 1] = prefix[i] + values[i]',
        'prefix[right] - prefix[left]',
      ],
    },
    anatomy: {
      title: 'Anatomy of a prefix array',
      lines: [
        { code: 'long[] prefix = new long[n + 1];', note: 'one extra boundary slot', tone: 'pink' },
        { code: 'for (int i = 0; i < n; i++) {', note: 'one linear pass', tone: 'blue' },
        {
          code: '  prefix[i + 1] = prefix[i] + values[i];',
          note: 'total before each boundary',
          tone: 'orange',
        },
        { code: '}' },
        {
          code: 'long middle = prefix[4] - prefix[1];',
          note: 'range sum, zero loops!',
          tone: 'green',
        },
        { code: '// prefix = [0, 2, 7, 6, 10]', note: 'boundaries, not elements', tone: 'purple' },
      ],
      caption: 'Pay one pass up front; every later range sum is a single subtraction.',
    },
    nestedCircles: {
      title: 'Prefixes nest like dolls',
      outer: 'prefix[4] = 10 — covers [0, 4)',
      chain: ['prefix[2] = 7 — covers [0, 2)', 'prefix[1] = 2 — covers [0, 1)'],
      aside: 'prefix[0] = 0, the empty head',
      caption: 'Longer prefixes swallow shorter ones, so one subtraction peels a range clean.',
    },
    verbFlow: {
      title: 'From values to one range sum',
      format: 'sum of [1, 4) = prefix[4] - prefix[1]',
      verbs: [
        { verb: 'seed', value: 'new long[5]', render: '[0, 0, 0, 0, 0]', tone: 'pink' },
        { verb: 'accumulate', value: '{2, 5, -1, 4}', render: '[0, 2, 7, 6, 10]', tone: 'blue' },
        { verb: 'subtract', value: 'prefix[4] - prefix[1]', render: '10 - 2', tone: 'green' },
      ],
      output: '8',
      caption: 'Linear once, constant forever — ranges collapse to two lookups and a minus.',
    },
    comic: {
      title: 'The fencepost trap',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'long firstThree = prefix[3] - prefix[0];',
          output: '6',
          bubble: 'The first three values, zero loops. I am unstoppable!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'long oneToThree = prefix[3] - prefix[1];',
          output: '4',
          bubble: '5 + (-1) + 4 is 8! My INCLUSIVE right end needed prefix[3 + 1]!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why allocate n + 1 slots and keep prefix[0] = 0?',
          choices: [
            'It avoids ArrayIndexOutOfBoundsException on the right end',
            'Java requires power-of-two array lengths',
            'Ranges starting at index 0 use the same subtraction as every other range',
            'It doubles the precision of long totals',
          ],
          answerIndex: 2,
          explanation:
            'With the leading zero, [0, right) is prefix[right] - prefix[0] — no special case.',
        },
        {
          prompt: 'values is {3, 1, 4}. What does prefixSums produce?',
          choices: ['[0, 3, 4, 8]', '[3, 4, 8]', '[0, 3, 1, 4]', '[3, 1, 4, 8]'],
          answerIndex: 0,
          explanation:
            'Each slot holds the total before its boundary: one more slot than there are values.',
        },
        {
          prompt: 'Which expression sums the INCLUSIVE range [left, right]?',
          choices: [
            'prefix[right] - prefix[left]',
            'prefix[right + 1] - prefix[left]',
            'prefix[right] - prefix[left + 1]',
            'prefix[right + 1] - prefix[left + 1]',
          ],
          answerIndex: 1,
          explanation:
            'Inclusive [left, right] is half-open [left, right + 1), so the right lookup moves one past.',
        },
      ],
    },
  },
  'java-micro-map-crud-defaults': {
    definition: {
      keyword: 'MAP TOOLKIT',
      examples: [
        'counts.merge(key, 1, Integer::sum)',
        'map.getOrDefault(key, 0)',
        'map.computeIfAbsent(k, x -> new ArrayList<>())',
        'map.remove(key)',
      ],
    },
    anatomy: {
      title: 'Anatomy of map CRUD',
      lines: [
        {
          code: 'Map<String, Integer> counts = new HashMap<>();',
          note: 'the frequency table',
          tone: 'pink',
        },
        {
          code: 'counts.merge("java", 1, Integer::sum);',
          note: 'insert or add, one call',
          tone: 'blue',
        },
        {
          code: 'byLength.computeIfAbsent(4, k -> new ArrayList<>())',
          note: 'makes the list once',
          tone: 'orange',
        },
        { code: '    .add("java");', note: 'then append safely', tone: 'green' },
        {
          code: 'int missing = counts.getOrDefault("python", 0);',
          note: 'read with a fallback',
          tone: 'purple',
        },
        { code: 'counts.remove("go");', note: 'mapping fully gone', tone: 'pink' },
      ],
      caption: 'Five small verbs cover counting, grouping, reading, and deleting.',
    },
    nestedCircles: {
      title: 'A map of lists, grown lazily',
      outer: 'byLength : Map<Integer, List<String>>',
      chain: ['key 4 → List<String>', '"java", "code"'],
      aside: 'computeIfAbsent built it',
      caption: 'The inner list exists only because key 4 appeared — created once, reused after.',
    },
    verbFlow: {
      title: 'merge, called twice',
      format: 'counts.merge("java", 1, Integer::sum)',
      verbs: [
        { verb: 'first call', value: '"java" absent', render: 'stores 1', tone: 'pink' },
        {
          verb: 'second call',
          value: 'old value 1 found',
          render: 'Integer.sum(1, 1) → 2',
          tone: 'blue',
        },
        { verb: 'get("java")', value: 'counts lookup', render: '2', tone: 'green' },
      ],
      output: '2',
      caption: 'Absent means store the 1; present means fold the old and new together.',
    },
    comic: {
      title: 'The two faces of null',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'scores.get("ada")',
          output: 'null',
          bubble: 'null — so "ada" was never added. Maps never lie!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'scores.put("ada", null); scores.get("ada")',
          output: 'null',
          bubble: 'She was in there all along — only containsKey tells the truth!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: "Which single call bumps a word's count whether or not the key exists yet?",
          choices: [
            'counts.put(word, counts.get(word) + 1)',
            'counts.getOrDefault(word, 0) + 1',
            'counts.add(word, 1)',
            'counts.merge(word, 1, Integer::sum)',
          ],
          answerIndex: 3,
          explanation:
            'merge stores the 1 for a new key and folds with Integer::sum otherwise; get-then-put unboxes null and throws.',
        },
        {
          prompt:
            'computeIfAbsent(4, k -> new ArrayList<>()) runs twice for key 4. How many lists exist?',
          choices: [
            'Two — the second replaces the first',
            'One — the second call returns the existing list',
            'Two — they are merged lazily',
            'Zero until the first add',
          ],
          answerIndex: 1,
          explanation:
            'computeIfAbsent only runs the mapping function when the key has no value yet.',
        },
        {
          prompt: 'counts.get(key) returns null. What do you actually know?',
          choices: [
            'The key is absent — or present and mapped to null',
            'The key is definitely absent',
            'The value was present once and expired',
            'The map rejected the key type',
          ],
          answerIndex: 0,
          explanation:
            'HashMap allows null values, so use containsKey when absent-versus-null matters — and mind unboxing NPEs.',
        },
      ],
    },
  },
  'java-micro-sets-frequency-groups': {
    definition: {
      keyword: 'PRESENCE ONLY',
      examples: ['seen.add(value)', 'seen.contains(value)', 'counts.merge(value, 1, Integer::sum)'],
    },
    anatomy: {
      title: 'Anatomy of one loop, three shapes',
      lines: [
        { code: 'Set<String> seen = new HashSet<>();', note: 'presence, no payload', tone: 'pink' },
        { code: 'seen.add(word);', note: 'duplicate? returns false', tone: 'blue' },
        {
          code: 'counts.merge(word, 1, Integer::sum);',
          note: 'duplicates become counts',
          tone: 'orange',
        },
        { code: 'char c = word.charAt(0);' },
        { code: 'groups.computeIfAbsent(c,', note: 'bucket appears on demand', tone: 'green' },
        {
          code: '    k -> new ArrayList<>()).add(word);',
          note: 'every word kept!',
          tone: 'purple',
        },
      ],
      caption: 'One loop feeds three shapes: yes/no, how many, and which ones.',
    },
    verbFlow: {
      title: 'The second "go" arrives',
      format: 'words = {"go", "java", "go", "goal"}',
      verbs: [
        { verb: 'seen.add', value: '"go" again', render: 'false — already in', tone: 'pink' },
        { verb: 'counts.merge', value: '1 + 1', render: '"go" → 2', tone: 'orange' },
        { verb: 'groups add', value: "'g' bucket", render: '[go, go, goal]', tone: 'green' },
      ],
      output: 'set: 3 · counts: 2 · group: 3',
      caption: 'The set shrugs, the map counts, and the group keeps every copy.',
    },
    comic: {
      title: 'The key that moved away',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'paths.add(path); paths.contains(path)',
          output: 'true',
          bubble: 'Stored my path. A HashSet never loses anything!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'path.add(9); paths.contains(path)',
          output: 'false',
          bubble: 'Its hash moved house and nobody forwarded the mail!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'A DFS must record visited nodes — presence only. Which shape fits best?',
          choices: [
            'Map<Node, Integer> with counts of visits',
            'List<Node> checked with contains',
            'Set<Node>',
            'A String of node names searched with indexOf',
          ],
          answerIndex: 2,
          explanation:
            'Membership needs no payload — a set is the smallest shape that keeps the invariant.',
        },
        {
          prompt: 'seen already holds "go". What does seen.add("go") do?',
          choices: [
            'Returns false and leaves the set unchanged',
            'Throws an exception on the duplicate',
            'Returns true and stores a second copy',
            'Replaces the stored "go" and returns it',
          ],
          answerIndex: 0,
          explanation:
            'A set stores at most one of each element; add reports whether the set changed.',
        },
        {
          prompt:
            'A mutable list goes into a HashSet, then mutates. What does contains(sameList) return?',
          choices: [
            'true — it is the very same reference',
            'true — HashSet rehashes on every read',
            'The element is silently removed first',
            'Almost certainly false — it was filed under the old hash',
          ],
          answerIndex: 3,
          explanation:
            'The set filed the key under its old hash; after mutation, lookups compute a new one and miss.',
        },
      ],
    },
  },
  'java-micro-compute-merge-maps': {
    definition: {
      keyword: 'SINGLE-PROBE MAP',
      examples: [
        'computeIfAbsent(u, k -> list)',
        'map.merge(v, 1, Integer::sum)',
        'putIfAbsent(u, 0)',
      ],
    },
    anatomy: {
      title: 'Anatomy of single-lookup grouping and pruning',
      lines: [
        {
          code: 'graph.computeIfAbsent(edge[0], k -> new ArrayList<>())',
          note: 'create bucket once on miss',
          tone: 'pink',
        },
        { code: '  .add(edge[1]);', note: 'append neighbor immediately', tone: 'blue' },
        { code: 'indegree.putIfAbsent(edge[0], 0);', note: 'keep zero-indegree roots!', tone: 'orange' },
        { code: 'indegree.merge(edge[1], 1, Integer::sum);', note: '1st time = 1, later +1', tone: 'green' },
        {
          code: 'window.merge("db", -1, (a, b) -> a + b == 0 ? null : a + b);',
          note: 'null return deletes key!',
          tone: 'purple',
        },
      ],
      caption:
        'computeIfAbsent builds nested buckets lazily while merge updates and auto-prunes counts.',
    },
    verbFlow: {
      title: 'Increment then auto-evict on zero',
      format: 'window.merge("db", delta, remapper)',
      verbs: [
        { verb: 'enter +1', value: 'key absent → stores 1', render: '{db=1}', tone: 'pink' },
        { verb: 'leave -1', value: '1 + (-1) == 0 → null', render: '{}', tone: 'purple' },
        { verb: 'size()', value: 'zeroed keys already gone', render: '0', tone: 'green' },
      ],
      output: 'window.size() == 0',
      caption: 'Returning null from merge removes the key so map.size() stays exact.',
    },
    comic: {
      title: 'The ghost counter',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'window.put("db", window.get("db") - 1);',
          output: 'window = {db=0}, size = 1',
          bubble: 'Decremented db to zero — now window.size() counts my active distinct tags!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'window.merge("db", -1, (a, b) -> a + b == 0 ? null : a + b);',
          output: 'window = {}, size = 0',
          bubble: 'A zero value is still a key! Return null from merge so ghosts leave the map!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt:
            'What does window.merge("db", -1, (a, b) -> a + b == 0 ? null : a + b) do when "db" had count 1?',
          choices: [
            'Removes "db" from the map and returns null',
            'Stores "db" mapped to null',
            'Throws NullPointerException',
            'Leaves "db" mapped to 0',
          ],
          answerIndex: 0,
          explanation:
            'When the remapping function of Map.merge returns null, the entry is removed rather than stored.',
        },
        {
          prompt: 'Why call indegree.putIfAbsent(edge[0], 0) when building a labeled directed graph?',
          choices: [
            'To overwrite existing positive counts back to zero',
            'To ensure source vertices with no incoming edges still appear in the map',
            'Because merge throws if a key was not pre-inserted',
            'To sort the map keys alphabetically',
          ],
          answerIndex: 1,
          explanation:
            'A pure source never appears as edge[1], so putIfAbsent registers it at 0 without clobbering existing counts.',
        },
        {
          prompt: 'Inside graph.computeIfAbsent(u, k -> ...), the lambda also inserts another key into graph. Result?',
          choices: [
            'Both keys are inserted cleanly',
            'The inner insert is ignored',
            'HashMap throws ConcurrentModificationException',
            'Only the inner key survives',
          ],
          answerIndex: 2,
          explanation:
            'HashMap forbids structural edits to the same map from inside computeIfAbsent.',
        },
      ],
    },
  },
  'java-micro-treemap-navigable-bounds': {
    definition: {
      keyword: 'NAVIGABLE BOUNDS',
      examples: [
        'map.floorEntry(target)',
        'map.ceilingEntry(target)',
        'map.subMap(lo, true, hi, true)',
      ],
    },
    anatomy: {
      title: 'Anatomy of dynamic sorted neighbor queries',
      lines: [
        {
          code: 'NavigableMap<Integer, String> schedule = new TreeMap<>();',
          note: 'red-black tree by key',
          tone: 'pink',
        },
        { code: 'schedule.put(630, "design");', note: 'O(log n) sorted insert', tone: 'blue' },
        {
          code: 'schedule.floorEntry(650);',
          note: 'greatest key <= 650 (630)',
          tone: 'orange',
        },
        {
          code: 'schedule.ceilingEntry(650);',
          note: 'smallest key >= 650 (780)',
          tone: 'green',
        },
        {
          code: 'schedule.subMap(600, true, 800, true);',
          note: 'live [600, 800] range view',
          tone: 'purple',
        },
      ],
      caption:
        'TreeMap keeps dynamic keys ordered so neighbor and range lookups never re-sort.',
    },
    verbFlow: {
      title: 'Querying minute 650 against {540, 630, 780}',
      format: 'floorEntry(650) vs ceilingEntry(650)',
      verbs: [
        { verb: 'floorEntry', value: 'greatest <= 650', render: '630:design', tone: 'orange' },
        { verb: 'ceilingEntry', value: 'least >= 650', render: '780:review', tone: 'green' },
        { verb: 'subMap', value: '[600, 800] inclusive', render: '[630, 780]', tone: 'purple' },
      ],
      output: '630:design · 780:review',
      caption: 'Inclusive bounds match exact keys; lowerEntry and higherEntry step strictly past them.',
    },
    comic: {
      title: 'Off the edge of the calendar',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'schedule.ceilingEntry(900).getValue()',
          output: 'NullPointerException',
          bubble: 'Asked for the next meeting after 900 — surely TreeMap wraps to tomorrow!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'var next = schedule.ceilingEntry(900); // null!',
          output: 'next == null',
          bubble: 'Nothing >= 900 exists, so ceilingEntry returns null — check before dereferencing!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'TreeMap holds keys {540, 630, 780}. What do floorKey(630) and lowerKey(630) return?',
          choices: [
            '540 and 540',
            '630 and 540',
            '630 and 780',
            '540 and 630',
          ],
          answerIndex: 1,
          explanation:
            'floorKey allows equality (<= 630 gives 630), whereas lowerKey requires strict inequality (< 630 gives 540).',
        },
        {
          prompt: 'What happens when schedule.ceilingEntry(999) finds no key >= 999?',
          choices: [
            'It returns null',
            'It throws NoSuchElementException',
            'It returns lastEntry()',
            'It returns firstEntry()',
          ],
          answerIndex: 0,
          explanation:
            'All NavigableMap bound methods (floor, ceiling, lower, higher) return null when no matching key exists.',
        },
        {
          prompt: 'What is the time complexity of floorEntry(target) on a TreeMap of n keys?',
          choices: ['O(1)', 'O(n)', 'O(n log n)', 'O(log n)'],
          answerIndex: 3,
          explanation:
            'TreeMap walks one root-to-leaf path of a balanced red-black tree in O(log n) comparisons.',
        },
      ],
    },
  },
};
