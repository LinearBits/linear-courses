import type { CourseIdiomTranslator } from '@linearbits/plugin-sdk/course-toolkit';

export const idiomTranslators: readonly CourseIdiomTranslator[] = [
    {
      id: 'java-15-idiom-translator',
      title: 'Bug-Prone Legacy Java vs. Idiomatic Modern Java (JDK 15)',
      summary:
        'Side-by-side upgrades that eliminate integer overflow, autoboxing identity bugs, quadratic allocations, and iterator crashes.',
      beforeLabel: 'Bug-Prone / Legacy Java',
      afterLabel: 'Idiomatic Modern Java',
      pairs: [
        {
          id: 'comparator-overflow',
          title: 'Overflow-Safe Comparator Chaining',
          category: 'Sorting & Heaps',
          metric: 'Prevents 32-bit wraparound',
          beforeCode:
            'Arrays.sort(spans, (a, b) ->\n    a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]\n);',
          afterCode:
            'Arrays.sort(\n    spans,\n    Comparator.comparingInt((int[] s) -> s[0])\n        .thenComparingInt(s -> s[1])\n);',
          whyItMatters:
            '2_000_000_000 - (-2_000_000_000) overflows int to -294_967_296, reversing order and breaking TimSort transitivity.',
          itemId: 'java-micro-safe-comparator-chaining',
        },
        {
          id: 'integer-reference-equality',
          title: 'Compare Wrapper Values Across the Full int Range',
          category: 'Values & Boxing',
          metric: 'Value equality independent of boxing caches',
          beforeCode:
            'Integer left = counts.get("a");\nInteger right = counts.get("b");\nif (left == right) {\n    System.out.println("tied");\n}',
          afterCode:
            'int left = counts.getOrDefault("a", 0);\nint right = counts.getOrDefault("b", 0);\nif (left == right) {\n    System.out.println("tied");\n}\n// Or for nullable wrappers: Objects.equals(left, right)',
          whyItMatters:
            'Integer == compares references. Integer.valueOf caches -128 through 127 and can cache more, so matching counts can appear equal in some tests and differ in others.',
          itemId: 'java-micro-primitives-references-wrappers',
        },
        {
          id: 'arraydeque-over-stack-linkedlist',
          title: 'ArrayDeque Over Legacy Stack and LinkedList',
          category: 'Stacks & Queues',
          metric: 'Zero per-push Node allocs',
          beforeCode:
            'Stack<Integer> stack = new Stack<>();\nQueue<Integer> queue = new LinkedList<>();\nstack.push(1);\nqueue.add(1);',
          afterCode:
            'Deque<Integer> stack = new ArrayDeque<>();\nDeque<Integer> queue = new ArrayDeque<>();\nstack.push(1);\nqueue.offerLast(1);',
          whyItMatters:
            'java.util.Stack acquires unnecessary Vector locks on every call, and LinkedList allocates a 24-byte heap node per enqueue.',
          itemId: 'java-micro-arraydeque-stack',
        },
        {
          id: 'compute-if-absent-grouping',
          title: 'Single-Probe Nested Bucket Initialization',
          category: 'Maps & Graphs',
          metric: '1 hash probe instead of 2–3',
          beforeCode:
            'List<String> bucket = groups.get(key);\nif (bucket == null) {\n    bucket = new ArrayList<>();\n    groups.put(key, bucket);\n}\nbucket.add(word);',
          afterCode: 'groups.computeIfAbsent(key, k -> new ArrayList<>()).add(word);',
          whyItMatters:
            'computeIfAbsent locates the hash bin once, creates the list only on a miss, and returns the live bucket for immediate .add(word).',
          itemId: 'java-micro-compute-merge-maps',
        },
        {
          id: 'stringbuilder-in-loops',
          title: 'Linear StringBuilder Over Loop Concatenation',
          category: 'Strings & I/O',
          metric: 'O(n) vs O(n²) char copies',
          beforeCode:
            'String csv = "";\nfor (int i = 0; i < items.size(); i++) {\n    if (i > 0) csv += ",";\n    csv += items.get(i);\n}',
          afterCode:
            'StringBuilder sb = new StringBuilder();\nfor (int i = 0; i < items.size(); i++) {\n    if (i > 0) sb.append(\',\');\n    sb.append(items.get(i));\n}\nString csv = sb.toString();',
          whyItMatters:
            'Strings are immutable, so += inside a loop copies the entire prefix on every iteration, turning a 50,000-token join into billions of byte copies.',
          itemId: 'java-micro-unicode-builders-parsing',
        },
        {
          id: 'remove-if-iteration',
          title: 'Safe Filtering Without ConcurrentModificationException',
          category: 'Arrays & Lists',
          metric: 'Single O(n) compaction pass',
          beforeCode:
            'for (Integer x : values) {\n    if (x < 0) {\n        values.remove(x); // throws CME!\n    }\n}',
          afterCode: 'values.removeIf(x -> x < 0);',
          whyItMatters:
            'Mutating a list directly behind an enhanced-for iterator trips modCount fail-fast checks; ArrayList.removeIf compacts survivors in one linear pass.',
          itemId: 'java-micro-indexed-foreach-mutation',
        },
        {
          id: 'mutable-list-copy',
          title: 'Mutable ArrayList Copy vs Fixed-Size Arrays.asList',
          category: 'Arrays & Lists',
          metric: 'Avoids UnsupportedOperationException',
          beforeCode:
            'List<String> tags = Arrays.asList("api", "db");\ntags.add("cache"); // throws UnsupportedOperationException!',
          afterCode:
            'List<String> tags = new ArrayList<>(Arrays.asList("api", "db"));\ntags.add("cache");',
          whyItMatters:
            'Arrays.asList wraps the backing array in a fixed-length view; wrapping it in new ArrayList<>(...) produces an independent resizable list.',
          itemId: 'java-micro-arraylist-operations',
        },
        {
          id: 'math-floormod-wrap',
          title: 'Non-Negative Circular Indexing with Math.floorMod',
          category: 'Bits & Math',
          metric: 'Safe negative wrap-around',
          beforeCode:
            'int prev = (index - step) % n;\n// Negative when index < step -> ArrayIndexOutOfBoundsException!',
          afterCode: 'int prev = Math.floorMod((long) index - step, n);',
          whyItMatters:
            'Widen before subtracting so every int step is representable in the difference. For n > 0, Math.floorMod results are in [0, n - 1], even when the difference is negative.',
          itemId: 'java-micro-casts-constants-enums',
        },
      ],
    },
  ];
