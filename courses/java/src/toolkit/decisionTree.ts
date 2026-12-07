import type { CourseDecisionTree } from '@linearbits/plugin-sdk/course-toolkit';

export const decisionTree: CourseDecisionTree = {
    id: 'java-collection-selector',
    title: 'Java Collection & Primitive Selector',
    summary:
      'Follow access pattern, ordering, mutability, and boxing constraints to pick the exact Java 15 storage shape.',
    rootId: 'root',
    nodes: {
      root: {
        prompt: 'What primary shape of state does your algorithm maintain?',
        context:
          'Every boxed object on a 64-bit JVM with compressed oops carries a 12-to-16-byte header plus a 4-byte reference.',
        options: [
          { label: 'Indexed sequence or grid of values', nextId: 'indexed' },
          { label: 'LIFO stack, FIFO queue, or sliding window ends', nextId: 'ends' },
          { label: 'Key-to-value lookup, counting, or grouping', nextId: 'key-value' },
          { label: 'Unique membership or boolean flag universe', nextId: 'set-domain' },
          { label: 'Repeated minimum / maximum extraction or custom order', nextId: 'priority' },
          { label: 'Incremental text construction or in-place reversal', nextId: 'text' },
        ],
      },
      indexed: {
        prompt: 'Is the sequence length known upfront, and are the elements primitives?',
        context: 'Prefer unboxed primitive arrays whenever size is fixed or bounded.',
        options: [
          { label: 'Fixed length with primitive numbers or flags', nextId: 'indexed-fixed' },
          {
            label: 'Growable sequence of objects or dynamic results',
            result: {
              title: 'ArrayList<E>',
              complexity: 'O(1) get/set · O(1) amortized add',
              recommendation:
                'Backed by a contiguous Object[] that grows by 1.5x. Pre-size with new ArrayList<>(n) when an upper bound is known.',
              snippet: 'List<Integer> out = new ArrayList<>(n);\nout.add(value);',
              itemIds: ['java-micro-arraylist-operations'],
            },
          },
          {
            label: 'Sparse or variable-degree neighbor lists for 0..n-1 vertices',
            nextId: 'graph-shape',
          },
        ],
      },
      'indexed-fixed': {
        prompt: 'Are you storing scalar numbers or dense boolean flags?',
        options: [
          {
            label: '32-bit or 64-bit numbers (counts, DP states, prefixes)',
            result: {
              title: 'int[] or long[]',
              complexity: 'O(1) access · 4B/int or 8B/long + 16B array header',
              recommendation:
                'Contiguous unboxed storage maximizes CPU cache locality and avoids 5x Integer wrapper overhead. Use long[] when sums can exceed 2^31 - 1.',
              snippet: 'long[] prefix = new long[n + 1];\nfor (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + values[i];',
              itemIds: ['java-micro-arrays-grids', 'java-micro-prefix-accumulation'],
            },
          },
          {
            label: 'Dense boolean flags (visited[] or word-level intersections)',
            nextId: 'bit-density',
          },
        ],
      },
      'graph-shape': {
        prompt: 'Are vertices dense integers 0..n-1 or arbitrary strings/IDs?',
        options: [
          {
            label: 'Dense integer vertices 0..n-1',
            result: {
              title: 'List<List<Integer>>',
              complexity: 'O(V + E) space · O(1) bucket lookup',
              recommendation:
                'Pre-allocate n inner ArrayLists once, then append directed or mirrored edges by index.',
              snippet:
                'List<List<Integer>> graph = new ArrayList<>(n);\nfor (int i = 0; i < n; i++) graph.add(new ArrayList<>());',
              itemIds: ['java-micro-adjacency-lists'],
            },
          },
          {
            label: 'Sparse string labels or large arbitrary vertex IDs',
            result: {
              title: 'Map<String, List<String>> via computeIfAbsent',
              complexity: 'O(1) expected per edge',
              recommendation:
                'Initialize each vertex bucket lazily on first touch and seed zero-indegree roots with putIfAbsent.',
              snippet:
                'graph.computeIfAbsent(from, k -> new ArrayList<>()).add(to);\nindegree.putIfAbsent(from, 0);\nindegree.merge(to, 1, Integer::sum);',
              itemIds: ['java-micro-compute-merge-maps'],
            },
          },
        ],
      },
      ends: {
        prompt: 'Which ends of the frontier do you push and pop?',
        context:
          'Avoid legacy java.util.Stack (synchronized Vector) and LinkedList (24-byte Node allocation per push).',
        options: [
          {
            label: 'LIFO stack (DFS, parentheses, monotonic stack)',
            result: {
              title: 'Deque<E> = new ArrayDeque<>() (LIFO)',
              complexity: 'O(1) amortized push / pop / peek',
              recommendation:
                'Power-of-two circular Object[] ring buffer with zero per-element node allocations. Guard pop() with !stack.isEmpty() or use pollFirst().',
              snippet: 'Deque<Integer> stack = new ArrayDeque<>();\nstack.push(index);\nint top = stack.pop();',
              itemIds: ['java-micro-arraydeque-stack'],
            },
          },
          {
            label: 'FIFO queue or 0-1 / monotonic sliding-window deque',
            result: {
              title: 'Deque<E> = new ArrayDeque<>() (Both Ends)',
              complexity: 'O(1) amortized offerLast / pollFirst / pollLast',
              recommendation:
                'Use offerLast + pollFirst for standard BFS, addFirst/addLast for 0-1 BFS, and pollLast to prune dominated window candidates.',
              snippet:
                'Deque<Integer> dq = new ArrayDeque<>();\nwhile (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();\ndq.offerLast(i);',
              itemIds: ['java-micro-conditional-arraydeque-queue', 'java-micro-monotonic-deque'],
            },
          },
        ],
      },
      'key-value': {
        prompt: 'Do keys require sorted neighbor bounds or deterministic iteration order?',
        options: [
          {
            label: 'Fastest O(1) expected lookup, counting, or grouping (order irrelevant)',
            result: {
              title: 'HashMap<K, V>',
              complexity: 'O(1) expected get / put / merge',
              recommendation:
                'Pair merge(k, 1, Integer::sum) for counts with computeIfAbsent for grouped buckets. Return null from merge to evict zeroed keys.',
              snippet:
                'counts.merge(key, 1, Integer::sum);\ncounts.merge(out, -1, (a, b) -> a + b == 0 ? null : a + b);',
              itemIds: ['java-micro-map-crud-defaults', 'java-micro-compute-merge-maps'],
            },
          },
          {
            label: 'Preserve insertion order or LRU access order',
             nextId: 'map-order',
          },
          {
            label: 'Sorted keys, floor/ceiling neighbors, or range views',
            nextId: 'map-order',
          },
        ],
      },
      'map-order': {
        prompt: 'Which ordering invariant must the map maintain?',
        options: [
          {
            label: 'Insertion order or bounded LRU eviction order',
            result: {
              title: 'LinkedHashMap<K, V>',
              complexity: 'O(1) expected lookup · predictable iteration',
              recommendation:
                'Threads a doubly-linked list through HashMap entries so iteration follows insertion order (or access order when accessOrder=true).',
              snippet: 'Map<String, Integer> seenOrder = new LinkedHashMap<>();\nseenOrder.putIfAbsent(word, i);',
              itemIds: ['java-micro-map-crud-defaults'],
            },
          },
          {
            label: 'Sorted key order with floorEntry, ceilingEntry, or subMap',
            result: {
              title: 'NavigableMap<K, V> = new TreeMap<>()',
              complexity: 'O(log n) get / put / floorEntry / ceilingEntry',
              recommendation:
                'Red-black tree maintaining sorted keys dynamically. Always null-check floorEntry/ceilingEntry results and never insert null keys under natural ordering.',
              snippet:
                'NavigableMap<Integer, String> schedule = new TreeMap<>();\nMap.Entry<Integer, String> prev = schedule.floorEntry(query);',
              itemIds: ['java-micro-treemap-navigable-bounds'],
            },
          },
        ],
      },
      'set-domain': {
        prompt: 'What kind of elements belong to the set?',
        options: [
          {
            label: 'Non-negative integer indices in a bounded range 0..U',
            nextId: 'bit-density',
          },
          {
            label: 'Arbitrary objects or strings needing O(1) membership only',
            result: {
              title: 'Set<E> = new HashSet<>()',
              complexity: 'O(1) expected add / contains / remove',
              recommendation:
                'add(x) returns true only on first insertion, making duplicate checks a single probe. Keep element fields immutable while stored.',
              snippet: 'Set<String> seen = new HashSet<>();\nif (seen.add(token)) { /* first time */ }',
              itemIds: ['java-micro-sets-frequency-groups'],
            },
          },
          {
            label: 'Dynamic numbers needing sorted floor/ceiling queries',
            result: {
              title: 'NavigableSet<E> = new TreeSet<>()',
              complexity: 'O(log n) add / remove / floor / ceiling',
              recommendation:
                'Answers dynamic predecessor and successor queries without re-sorting an array.',
              snippet: 'NavigableSet<Integer> active = new TreeSet<>();\nInteger next = active.ceiling(target);',
              itemIds: ['java-micro-treemap-navigable-bounds', 'ext-java-shuttle-departures'],
            },
          },
        ],
      },
      'bit-density': {
        prompt: 'Do you need bulk set intersections/counts or single-index visited checks?',
        options: [
          {
            label: 'Up to 64 flags packed in a DP state or bitmask',
            result: {
              title: 'Primitive int / long bitmask',
              complexity: 'O(1) bitwise ops · zero heap allocation',
              recommendation:
                'Shift with 1L << bit for >31 positions and count active flags with Integer.bitCount or Long.bitCount.',
              snippet: 'long mask = 0L;\nmask |= (1L << idx);\nint active = Long.bitCount(mask);',
              itemIds: ['java-micro-bits-wide-arithmetic'],
            },
          },
          {
            label: 'Hundreds or thousands of flags needing AND / OR / XOR / cardinality',
            result: {
              title: 'java.util.BitSet',
              complexity: 'O(W) per bulk op (W = ceil(U / 64)) · 1 bit/flag',
              recommendation:
                '8x denser than boolean[] and ~160x denser than HashSet<Integer>. Clone before in-place and()/or() when keeping the source set.',
              snippet:
                'BitSet overlap = (BitSet) a.clone();\noverlap.and(b);\nint shared = overlap.cardinality();',
              itemIds: ['java-micro-bitset-compact-state'],
            },
          },
          {
            label: 'Simple single-index visited[i] lookup in BFS / DFS',
            result: {
              title: 'boolean[]',
              complexity: 'O(1) direct byte load/store · 1 byte/element',
              recommendation:
                'Fastest direct-indexed visited table when bulk bitwise set algebra is unnecessary.',
              snippet: 'boolean[] visited = new boolean[n];\nvisited[start] = true;',
              itemIds: ['java-micro-arrays-grids'],
            },
          },
        ],
      },
      priority: {
        prompt: 'Do you extract only the next best element or sort everything once?',
        options: [
          {
            label: 'Repeatedly push new states and poll min/max (Dijkstra, top-k, merge)',
            result: {
              title: 'PriorityQueue<E> with Integer.compare / comparingInt',
              complexity: 'O(log n) offer / poll · O(1) peek',
              recommendation:
                'Natural min-heap by default. Always compare numeric priorities via Integer.compare or Comparator.comparingInt — never (a, b) -> a - b.',
              snippet:
                'PriorityQueue<int[]> pq = new PriorityQueue<>(\n    Comparator.comparingInt(state -> state[0])\n);',
              itemIds: [
                'java-micro-min-priority-queue',
                'java-micro-max-priority-queue',
                'java-micro-safe-comparator-chaining',
              ],
            },
          },
          {
            label: 'Static batch sorted once before a sweep or binary search',
            result: {
              title: 'Arrays.sort / List.sort + Comparator chaining',
              complexity: 'O(n log n) sort · O(log n) binary search',
              recommendation:
                'Chain comparingInt and thenComparingInt for deterministic tie-breaking with zero autoboxing.',
              snippet:
                'Arrays.sort(\n    spans,\n    Comparator.comparingInt((int[] s) -> s[0]).thenComparingInt(s -> s[1])\n);',
              itemIds: ['java-micro-sort-apis-comparators', 'java-micro-safe-comparator-chaining'],
            },
          },
        ],
      },
      text: {
        prompt: 'Are you mutating characters in a loop or passing an immutable key?',
        options: [
          {
            label: 'Appending in loops, reversing, or backtracking character buffer',
            result: {
              title: 'StringBuilder',
              complexity: 'O(1) amortized append · O(n) reverse / toString',
              recommendation:
                'Mutable char[]/byte[] buffer avoids O(n^2) String += allocations. Trim backtracked suffixes in O(1) with sb.setLength(prevLen).',
              snippet:
                'StringBuilder sb = new StringBuilder(n);\nsb.append(token);\nString out = sb.toString();',
              itemIds: ['java-micro-unicode-builders-parsing'],
            },
          },
          {
            label: 'Immutable map key or Unicode code-point scan',
            result: {
              title: 'String + codePoints()',
              complexity: 'Cached hashCode · surrogate-safe codePoints()',
              recommendation:
                'String caches its hashCode making it an ideal HashMap key; use text.codePoints() whenever supplementary Unicode characters can appear.',
              snippet: 'int[] cps = text.codePoints().toArray();',
              itemIds: ['java-micro-unicode-builders-parsing'],
            },
          },
        ],
      },
    },
  };
