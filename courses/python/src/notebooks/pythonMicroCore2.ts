import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for pythonMicroCoding lists/grids + dicts/sets lessons (core batch 2). */
export const PYTHON_MICRO_CORE_2: Record<string, NotebookLessonContent> = {
  'python-micro-list-append-copy': {
    definition: {
      keyword: 'ALIAS VS COPY',
      examples: ['alias = base', 'snapshot = base.copy()', 'snapshot = base[:]'],
    },
    anatomy: {
      title: 'Anatomy of one list, three names',
      lines: [
        { code: 'base = [1, 2]', note: 'one list object born', tone: 'pink' },
        { code: 'alias = base', note: 'second name, same list!', tone: 'blue' },
        { code: 'snapshot = base.copy()', note: 'fresh outer list', tone: 'orange' },
        { code: 'alias.append(3)', note: 'base feels this too', tone: 'green' },
        { code: 'removed = base.pop()', note: 'pops that 3 right back', tone: 'purple' },
        { code: 'print(removed, base, alias, snapshot)' },
      ],
      caption: 'Assignment hands out names; only .copy() builds a second outer list.',
    },
    nestedCircles: {
      title: 'What a shallow copy actually copies',
      outer: 'snapshot: new outer list',
      chain: ['copied element slots', 'nested [x, y] still shared!'],
      aside: 'deepcopy clones inside too',
      caption:
        'A shallow copy rebuilds only the outer ring — anything nested is still the original.',
    },
    comic: {
      title: 'The copy that wasn’t deep',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'twin = pair.copy()\ntwin.append(3)',
          output: 'pair: [[1], 2]',
          bubble: 'Copied! Nothing I do to twin can ever touch pair now!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'twin[0].append(99)',
          output: 'pair: [[1, 99], 2]',
          bubble: 'The INNER list was never copied — twin and pair still share it!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'After alias = base and alias.append(3), what does base show?',
          choices: [
            'Unchanged — alias got its own list',
            'It raises TypeError',
            'The 3 is there — both names hold one list',
            'An empty list',
          ],
          answerIndex: 2,
          explanation:
            'Assignment copies the reference, so every mutation is visible under both names.',
        },
        {
          prompt: 'Which spelling gives a result its own independent outer list?',
          choices: [
            'snapshot = values.copy()',
            'snapshot = values',
            'values.append(snapshot)',
            'snapshot == values',
          ],
          answerIndex: 0,
          explanation:
            'values.copy() (or values[:]) builds new outer storage; plain assignment only aliases.',
        },
        {
          prompt: 'pair = [[1], 2]; twin = pair.copy(); twin[0].append(9). What is pair[0]?',
          choices: ['[1]', '[9]', '[]', '[1, 9]'],
          answerIndex: 3,
          explanation:
            'The shallow copy duplicated the outer list only — the nested list is shared.',
        },
      ],
    },
  },
  'python-micro-enumerate-mutation': {
    definition: {
      keyword: 'ENUMERATE',
      examples: [
        'for index, value in enumerate(values):',
        'values[index] = value * 2',
        'enumerate(values, start=1)',
      ],
    },
    anatomy: {
      title: 'Anatomy of an in-place rewrite',
      lines: [
        { code: 'values = [2, 4, 6]', note: 'the list to change', tone: 'pink' },
        {
          code: 'for index, value in enumerate(values):',
          note: 'pairs (0, 2), (1, 4)…',
          tone: 'blue',
        },
        { code: '    values[index] = value * 2', note: 'write through the slot!', tone: 'orange' },
        {
          code: 'large = [v for v in values if v >= 8]',
          note: 'new list, old untouched',
          tone: 'green',
        },
        { code: 'print(values, large)', note: '[4, 8, 12] [8, 12]', tone: 'purple' },
      ],
      caption:
        'Enumerate hands you the slot and its value together, so writes land exactly in place.',
    },
    verbFlow: {
      title: 'One doubling pass, pair by pair',
      format: 'enumerate([2, 4, 6])',
      verbs: [
        { verb: '(0, 2)', value: 'values[0] = 2 * 2', render: '[4, 4, 6]', tone: 'pink' },
        { verb: '(1, 4)', value: 'values[1] = 4 * 2', render: '[4, 8, 6]', tone: 'blue' },
        { verb: '(2, 6)', value: 'values[2] = 6 * 2', render: '[4, 8, 12]', tone: 'green' },
      ],
      output: '[4, 8, 12]',
      caption: 'Each pair delivers position and value in sync — no manual counter to drift.',
    },
    comic: {
      title: 'The shrinking-list dodge',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'for i, v in enumerate(nums):\n    nums[i] = v * 2',
          output: 'nums: [1, 2, 3] -> [2, 4, 6]',
          bubble: 'Editing a list while looping it? Totally fine — I do it all day!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'for i, v in enumerate(nums):\n    if v == 1: del nums[i]',
          output: 'nums: [1, 1, 2] -> [1, 2]',
          bubble: 'Deleting shifted everything left — the second 1 dodged me!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does enumerate(["a", "b"]) yield?',
          choices: [
            '"a", then "b"',
            '(0, "a"), then (1, "b")',
            '("a", 0), then ("b", 1)',
            '[0, 1] then ["a", "b"]',
          ],
          answerIndex: 1,
          explanation:
            'Enumerate yields (index, value) tuples, index first, starting at 0 by default.',
        },
        {
          prompt:
            'To double the current slot in place without changing list length, which line is right?',
          choices: [
            'value = value * 2',
            'values.append(value * 2)',
            'values = [value * 2]',
            'values[index] = value * 2',
          ],
          answerIndex: 3,
          explanation:
            'Indexed assignment replaces values[index] in place; append mutates the list by growing it mid-loop, while rebinding value or values leaves the original list untouched.',
        },
        {
          prompt: 'Which edit is safe while enumerating the same list?',
          choices: [
            'Replacing values[index] in place',
            'Deleting the current element',
            'Appending after the current element',
            'Inserting before the current element',
          ],
          answerIndex: 0,
          explanation:
            'Replacement keeps positions stable; growing or shrinking shifts slots mid-walk.',
        },
      ],
    },
  },
  'python-micro-prefix-accumulation': {
    definition: {
      keyword: 'PREFIX SUMS',
      examples: [
        'prefix = [0]',
        'prefix.append(prefix[-1] + value)',
        'prefix[right + 1] - prefix[left]',
      ],
    },
    anatomy: {
      title: 'Anatomy of a range answered by subtraction',
      lines: [
        { code: 'values = [3, 1, 4, 1]', note: 'the raw data', tone: 'pink' },
        { code: 'prefix = [0]', note: 'identity before anything!', tone: 'blue' },
        { code: 'for value in values:' },
        {
          code: '    prefix.append(prefix[-1] + value)',
          note: 'last total + new value',
          tone: 'orange',
        },
        { code: 'left, right = 1, 3', note: 'inclusive on both ends' },
        {
          code: 'range_sum = prefix[right + 1] - prefix[left]',
          note: 'two reads, no rescan',
          tone: 'green',
        },
        { code: 'print(prefix, range_sum)', note: '[0, 3, 4, 8, 9] 6', tone: 'purple' },
      ],
      caption:
        'Pay one build pass up front and every inclusive range becomes a single subtraction.',
    },
    nestedCircles: {
      title: 'Prefixes wrap smaller prefixes',
      outer: 'prefix[4] = 3+1+4+1 = 9',
      chain: ['prefix[1] = 3', 'prefix[0] = 0 (empty)'],
      aside: 'ring between = range sum 6',
      caption:
        'Every prefix contains the shorter one — subtracting it leaves exactly the ring you want.',
    },
    verbFlow: {
      title: 'Range [1, 3] in three moves',
      format: 'prefix[right + 1] - prefix[left]',
      verbs: [
        { verb: 'prefix[4]', value: 'sum of values[0..3]', render: '9', tone: 'pink' },
        { verb: 'prefix[1]', value: 'sum of values[0..0]', render: '3', tone: 'blue' },
        { verb: '9 - 3', value: '1 + 4 + 1', render: '6', tone: 'green' },
      ],
      output: '6',
      caption: 'Subtract the segment before left and only the requested range survives.',
    },
    comic: {
      title: 'The off-by-one heist',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'prefix[3] - prefix[1]',
          output: '5',
          bubble: 'Range 1 through 3? Prefix at 3 minus prefix at 1. Nailed it!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'prefix[3 + 1] - prefix[1]',
          output: '6',
          bubble: 'prefix[3] stops BEFORE index 3 — that +1 was my missing 1!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why does the prefix list start with 0?',
          choices: [
            'list.append raises on an empty list',
            'It marks where the data ends',
            'It doubles the query speed',
            'So ranges starting at index 0 use the same formula',
          ],
          answerIndex: 3,
          explanation:
            'The leading identity makes prefix[right + 1] - prefix[0] valid with no special case.',
        },
        {
          prompt: 'For values = [3, 1, 4, 1], what is the finished prefix list?',
          choices: ['[0, 3, 4, 8, 9]', '[3, 4, 8, 9]', '[0, 3, 1, 4, 1]', '[9, 8, 4, 3, 0]'],
          answerIndex: 0,
          explanation:
            'Each entry adds one more value onto the running total, after the leading 0.',
        },
        {
          prompt: 'Which expression sums the inclusive range [left, right]?',
          choices: [
            'prefix[right] - prefix[left]',
            'prefix[right + 1] - prefix[left]',
            'prefix[right] - prefix[left + 1]',
            'prefix[right + 1] - prefix[left + 1]',
          ],
          answerIndex: 1,
          explanation:
            'prefix[i] stores the sum before index i, so the right boundary needs the + 1.',
        },
      ],
    },
  },
  'python-micro-dict-crud': {
    definition: {
      keyword: 'DICT CRUD',
      examples: [
        'ages["Ada"] = 36',
        'ages.get("Bob", 0)',
        'ages.setdefault("Grace", 0)',
        'ages.pop("Lin")',
      ],
    },
    anatomy: {
      title: 'Anatomy of a dictionary work session',
      lines: [
        { code: 'ages: dict[str, int] = {}', note: 'empty key -> value store', tone: 'pink' },
        { code: 'ages["Ada"] = 36', note: 'insert or replace', tone: 'blue' },
        { code: 'ages["Lin"] = 28', note: 'second resident moves in' },
        { code: 'ages["Ada"] += 1', note: 'read, add, write back', tone: 'orange' },
        {
          code: 'grace = ages.setdefault("Grace", 0)',
          note: 'plants 0, returns it',
          tone: 'green',
        },
        { code: 'ages.pop("Lin")', note: 'remove + hand back value', tone: 'purple' },
        {
          code: 'print(ages["Ada"], grace, "Lin" in ages)',
          note: 'membership, not truthiness!',
          tone: 'pink',
        },
      ],
      caption: 'Every operation states out loud what should happen when the key is missing.',
    },
    verbFlow: {
      title: 'setdefault("Grace", 0), step by step',
      format: 'ages.setdefault("Grace", 0)',
      verbs: [
        { verb: 'look up', value: '"Grace" in ages?', render: 'missing', tone: 'pink' },
        { verb: 'plant', value: 'ages["Grace"] = 0', render: '{…, "Grace": 0}', tone: 'blue' },
        { verb: 'return', value: 'grace = ages["Grace"]', render: '0', tone: 'green' },
      ],
      output: 'grace = 0',
      caption: 'setdefault is a read that quietly plants the default when the key is absent.',
    },
    comic: {
      title: 'The strict librarian',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'ages.get("Bob", 0)',
          output: '0',
          bubble: 'Missing keys just come back as my fallback. Dicts are so chill!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'ages["Bob"]',
          output: "KeyError: 'Bob'",
          bubble: 'Brackets don’t do chill — strict lookup, zero fallback!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'ages = {"Ada": 37}. What does ages["Bob"] do?',
          choices: ['Returns None', 'Returns 0', 'Raises KeyError', 'Inserts "Bob" with None'],
          answerIndex: 2,
          explanation:
            'Bracket access is strict — reach for get or setdefault when absence is expected.',
        },
        {
          prompt: 'How does setdefault(key, 0) differ from get(key, 0)?',
          choices: [
            'setdefault also inserts the default when the key is missing',
            'get writes the fallback into the dict before returning it',
            'setdefault returns None instead of the default',
            'They behave identically on missing keys',
          ],
          answerIndex: 0,
          explanation:
            'get only reads; when the key is missing, setdefault writes and returns the default, and when the key already exists, both return its existing value unchanged.',
        },
        {
          prompt: 'd = {"k": 0}. Which check proves "k" is present despite the falsey value?',
          choices: ['if d["k"]:', 'if d.get("k"):', 'if len(d["k"]):', 'if "k" in d:'],
          answerIndex: 3,
          explanation:
            'Membership tests presence directly; truthiness confuses a stored 0 with absence.',
        },
      ],
    },
  },
  'python-micro-sets-counter-grouping': {
    definition: {
      keyword: 'COLLECTION TRIO',
      examples: ['seen.add(5)', 'Counter("python")', 'defaultdict(list)'],
    },
    anatomy: {
      title: 'Anatomy of three specialized collections',
      lines: [
        { code: 'seen = {2, 3}', note: 'unique members only', tone: 'pink' },
        { code: 'seen.add(3)', note: 'already there — no-op!', tone: 'blue' },
        { code: 'seen.add(5)', note: 'new member — now 3 strong' },
        { code: 'counts = Counter("python")', note: 'every char tallied', tone: 'orange' },
        { code: 'groups = defaultdict(list)', note: 'missing key -> fresh []', tone: 'green' },
        { code: 'groups["odd"].append(1)', note: 'list born, then filled', tone: 'purple' },
        { code: 'groups["odd"].append(3)', note: 'plain dict entry now' },
        { code: 'print(len(seen), counts["o"], groups["odd"])', note: '3 1 [1, 3]' },
      ],
      caption:
        'Pick the collection whose superpower matches the bookkeeping you were about to hand-write.',
    },
    verbFlow: {
      title: 'The defaultdict factory fires once',
      format: 'groups["odd"].append(value)',
      verbs: [
        { verb: 'groups["odd"]', value: 'key missing', render: 'list() runs', tone: 'pink' },
        { verb: '.append(1)', value: 'groups["odd"] = [1]', render: '[1]', tone: 'blue' },
        { verb: '.append(3)', value: 'key exists now', render: '[1, 3]', tone: 'green' },
      ],
      output: '[1, 3]',
      caption: 'The factory runs only on the first touch — after that it is a normal dict entry.',
    },
    comic: {
      title: 'Two cousins, opposite manners',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'counts = Counter("python")\ncounts["z"]',
          output: '0',
          bubble: 'Missing keys are free — reading never changes anything!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'groups = defaultdict(list)\ngroups["typo"]',
          output: "len(groups) == 1  # {'typo': []}",
          bubble: 'My innocent read just PLANTED an empty list — the typo lives here now!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'seen = {2, 3}; seen.add(3); seen.add(5). What is len(seen)?',
          choices: ['2', '3', '4', 'It raises ValueError'],
          answerIndex: 1,
          explanation: 'Adding an existing member is a no-op — sets keep each value exactly once.',
        },
        {
          prompt: 'c = Counter("aab"). What does c["z"] do?',
          choices: [
            'Raises KeyError',
            'Returns 0 and inserts "z": 0',
            'Returns 0 without inserting anything',
            'Returns None',
          ],
          answerIndex: 2,
          explanation: 'Counter reports 0 for absent keys and leaves the counter itself untouched.',
        },
        {
          prompt: 'g = defaultdict(list). What has changed after evaluating g["evens"]?',
          choices: [
            'g now holds "evens" mapped to an empty list',
            'Nothing — reads never mutate',
            'g raised KeyError',
            'g now holds "evens" mapped to None',
          ],
          answerIndex: 0,
          explanation:
            'A missing-key read triggers the factory, so even a lookup writes into the dict.',
        },
      ],
    },
  },
  'python-micro-slice-unpack-surgery': {
    definition: {
      keyword: 'SLICE SURGERY',
      examples: ['head, *mid, tail = row', 'row[1:4] = [99]', 'items[:] = rotated'],
    },
    anatomy: {
      title: 'Anatomy of star unpacking & slice assignment',
      lines: [
        { code: 'row = [10, 20, 30, 40, 50]', note: 'five-item list object', tone: 'blue' },
        {
          code: 'head, *middle, tail = row',
          note: 'middle grabs [20, 30, 40]',
          tone: 'pink',
        },
        { code: 'row[1:4] = [99]', note: '3 slots shrink to 1 in place!', tone: 'orange' },
        {
          code: 'items[:] = items[k:] + items[:k]',
          note: 'mutates caller list in place',
          tone: 'green',
        },
        { code: 'print(row)', note: '[99, 50, 10]', tone: 'purple' },
      ],
      caption:
        'Starred targets unpack variable-width middles; slice targets rewrite list storage in place.',
    },
    comic: {
      title: 'The local rebind illusion',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'def clear_all(xs):\n    xs = []',
          output: 'caller_xs == [1, 2, 3]',
          bubble: 'I assigned xs = [] inside clear_all — why does the caller still see [1, 2, 3]?!',
        },
        {
          speaker: 'b',
          mood: 'happy',
          code: 'def clear_all(xs):\n    xs[:] = []',
          output: 'caller_xs == []',
          bubble: 'xs = [] only moved your local tag! xs[:] = [] rewrites the shared list slots.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'first, *mid, last = [7, 8]. What is mid?',
          choices: ['None', '[]', '[7, 8]', 'It raises ValueError'],
          answerIndex: 1,
          explanation:
            'A starred target always binds a list, collecting zero items as [] when the fixed targets consume everything.',
        },
        {
          prompt: 'nums = [1, 2, 3, 4]; nums[1:3] = [9]. What is nums?',
          choices: ['[1, 9, 4]', '[1, [9], 4]', '[1, 9, 3, 4]', 'ValueError'],
          answerIndex: 0,
          explanation:
            'Contiguous slice assignment replaces the two-element slice [2, 3] with the single element 9.',
        },
        {
          prompt: 'Inside rotate(xs), why write `xs[:] = xs[1:] + xs[:1]` instead of `xs = xs[1:] + xs[:1]`?',
          choices: [
            'It avoids allocating the right-hand temporary list',
            'It works on tuples as well as lists',
            'It mutates the existing list object so callers observe the rotation',
            'Plain assignment is a SyntaxError on parameters',
          ],
          answerIndex: 2,
          explanation:
            'Assigning to xs[:] replaces the elements inside the list object passed by the caller rather than rebinding a local name.',
        },
      ],
    },
  },
  'python-micro-counter-multiset-math': {
    definition: {
      keyword: 'MULTISET ARITHMETIC',
      examples: ['needed & pantry', 'needed - pantry', 'counts.most_common(2)'],
    },
    anatomy: {
      title: 'Anatomy of Counter multiset operators',
      lines: [
        { code: 'needed = Counter("aaabbc")', note: 'a:3, b:2, c:1', tone: 'pink' },
        { code: 'pantry = Counter("abcccc")', note: 'a:1, b:1, c:4', tone: 'blue' },
        { code: 'shared = needed & pantry', note: 'per-key min -> a:1, b:1, c:1', tone: 'green' },
        { code: 'missing = needed - pantry', note: 'drops <= 0 -> a:2, b:1', tone: 'orange' },
        {
          code: 'top_two = (needed + pantry).most_common(2)',
          note: "[('c', 5), ('a', 4)]",
          tone: 'purple',
        },
      ],
      caption:
        'Counter operators treat counts like multisets and automatically prune zero or negative balances.',
    },
    comic: {
      title: 'Minus vs subtract()',
      panels: [
        {
          speaker: 'a',
          mood: 'worried',
          code: 'c = Counter("a")\nc.subtract("a")\nbool(c)',
          output: "True  # Counter({'a': 0})",
          bubble: 'I subtracted the last "a" and bool(c) is STILL True because 0 stayed inside!',
        },
        {
          speaker: 'b',
          mood: 'happy',
          code: 'c = Counter("a") - Counter("a")\nbool(c)',
          output: 'False  # Counter()',
          bubble: 'Use c1 - c2 for multisets! Arithmetic operators prune zero and negative counts.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What is Counter("aab") - Counter("abcc")?',
          choices: [
            "Counter({'a': 1, 'c': -2})",
            "Counter({'a': 1, 'b': 0})",
            "Counter({'a': 1})",
            'Counter()',
          ],
          answerIndex: 2,
          explanation:
            'The - operator subtracts matching counts and discards keys whose resulting count is zero or negative.',
        },
        {
          prompt: 'For c = Counter("aaab"), what do len(c) and c.total() return?',
          choices: ['2 and 4', '4 and 4', '2 and 2', '4 and 2'],
          answerIndex: 0,
          explanation:
            'len(c) counts distinct keys ("a" and "b", so 2), while c.total() sums all frequencies (3 + 1 = 4).',
        },
        {
          prompt: 'Which expression computes the multiset overlap keeping the smaller count of each key?',
          choices: ['c1 | c2', 'c1 + c2', 'c1 ^ c2', 'c1 & c2'],
          answerIndex: 3,
          explanation:
            'c1 & c2 computes min(c1[k], c2[k]) for each key and retains positive counts.',
        },
      ],
    },
  },
};
