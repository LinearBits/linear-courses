import type { CourseComparisonMatrix } from '@linearbits/sdk/course-toolkit';

export const comparisonMatrices: readonly CourseComparisonMatrix[] = [
    {
      id: 'java-collections-tradeoff-matrix',
      title: 'JDK Collections & Primitives Tradeoff Matrix',
      summary:
        'Compare asymptotic time, HotSpot memory overhead, and idiomatic algorithm roles across 12+ core Java 15 storage types.',
      columns: ['Access', 'Insert / Poll', 'Lookup', 'Memory Overhead'],
      rows: [
        {
          name: 'int[]',
          category: 'Primitive Array',
          values: ['O(1) index', 'Fixed length', 'O(n) / O(log n) sorted', '16B header + 4B/elem'],
          takeaway: 'Best cache locality and zero GC boxing churn for fixed-size numeric state and DP tables.',
          itemId: 'java-micro-arrays-grids',
        },
        {
          name: 'ArrayList<E>',
          category: 'Dynamic List',
          values: ['O(1) get/set', 'O(1) amort tail · O(n) mid', 'O(n) contains', '24B + 4B/slot (+16B/box)'],
          takeaway: 'Default resizable sequence; pre-size capacity when n is known and avoid remove(0) shifts.',
          itemId: 'java-micro-arraylist-operations',
        },
        {
          name: 'ArrayDeque<E>',
          category: 'Ring Deque',
          values: ['O(1) ends only', 'O(1) amort both ends', 'O(n) scan', '24B + 4B/slot (1+ kept free)'],
          takeaway: 'Replaces both Stack and LinkedList queue with cache-friendly circular array wrap-around; rejects null.',
          itemId: 'java-micro-deque-both-ends',
        },
        {
          name: 'LinkedList<E>',
          category: 'Doubly Linked',
          values: ['O(n) index', 'O(1) at known Node', 'O(n) pointer chase', '24B list + 24B/Node (+box)'],
          takeaway: 'Rarely optimal on modern CPUs due to 24-byte Node headers and L1/L2 cache misses on traversal.',
          itemId: 'java-micro-linked-list-surgery',
        },
        {
          name: 'HashMap<K, V>',
          category: 'Hash Table',
          values: ['N/A (unordered)', 'O(1) expected put/remove', 'O(1) expected get', '32B/Node + table[]'],
          takeaway: 'Workhorse frequency & grouping table; treeifies colliding Comparable bins above 8 nodes.',
          itemId: 'java-micro-map-crud-defaults',
        },
        {
          name: 'LinkedHashMap<K, V>',
          category: 'Ordered Hash',
          values: ['Insertion / LRU', 'O(1) expected', 'O(1) expected', '40B/Entry (before/after links)'],
          takeaway: 'Preserves deterministic insertion order or implements bounded LRU caches via removeEldestEntry.',
          itemId: 'java-micro-compute-merge-maps',
        },
        {
          name: 'TreeMap<K, V>',
          category: 'Navigable BST',
          values: ['O(log n) first/last', 'O(log n) put/pollEntry', 'O(log n) floor/ceiling', '40B/Entry (L/R/parent/color)'],
          takeaway: 'Essential for dynamic sorted keys, floorEntry/ceilingEntry neighbor queries, and live subMap views.',
          itemId: 'java-micro-treemap-navigable-bounds',
        },
        {
          name: 'HashSet<E>',
          category: 'Hash Set',
          values: ['N/A (unordered)', 'O(1) expected add/remove', 'O(1) expected contains', 'Backed by HashMap<E, Object>'],
          takeaway: 'Cleanest yes/no membership filter when keys are arbitrary objects or strings.',
          itemId: 'java-micro-sets-frequency-groups',
        },
        {
          name: 'TreeSet<E>',
          category: 'Navigable Set',
          values: ['O(log n) first/last', 'O(log n) add/remove', 'O(log n) floor/ceiling', 'Backed by TreeMap<E, Object>'],
          takeaway: 'Maintains dynamic ordered values without payloads for sweep-line neighbor queries.',
          itemId: 'java-micro-treemap-navigable-bounds',
        },
        {
          name: 'PriorityQueue<E>',
          category: 'Binary Heap',
          values: ['O(1) peek min/max', 'O(log n) offer/poll', 'O(n) remove/contains', '24B + 4B/slot array heap'],
          takeaway: 'Contiguous binary heap for Dijkstra, k-way merge, and top-k; iteration order is NOT sorted.',
          itemId: 'java-micro-min-priority-queue',
        },
        {
          name: 'StringBuilder',
          category: 'Mutable Text',
          values: ['O(1) charAt/setCharAt', 'O(1) amort append/trim', 'O(n) indexOf', 'Compact Latin1/UTF16 byte[]'],
          takeaway: 'Eliminates quadratic String += copying and supports O(1) suffix rollback via setLength.',
          itemId: 'java-micro-unicode-builders-parsing',
        },
        {
          name: 'BitSet',
          category: 'Word Bit Vector',
          values: ['O(1) get(bit)', 'O(1) set/clear/flip', 'O(W) and/or/cardinality', '1 bit/index in long[]'],
          takeaway: 'Processes 64 boolean flags per CPU instruction; 8x smaller than boolean[] for dense sets.',
          itemId: 'java-micro-bitset-compact-state',
        },
        {
          name: 'boolean[]',
          category: 'Primitive Flags',
          values: ['O(1) index', 'Fixed length', 'O(1) direct check', '16B header + 1B/elem'],
          takeaway: 'Simplest O(1) visited array for dense 0..n-1 graph and grid traversals.',
          itemId: 'java-micro-grid-directions-flood-fill',
        },
      ],
    },
  ];
