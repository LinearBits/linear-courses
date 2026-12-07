import type { CourseReferenceDeck } from '@linearbits/plugin-sdk/course-toolkit';

export const referenceDecks: readonly CourseReferenceDeck[] = [
    {
      id: 'java-15-algorithms-deck',
      title: 'Java 15 Algorithms & Collections Quick-Reference Deck',
      summary:
        'High-signal signatures, complexities, invariants, and standard-library gotchas for interviews and production JVM code.',
      cards: [
        {
          id: 'ref-map-merge',
          category: 'Maps & Sets',
          title: 'Map.merge Frequency & Auto-Eviction',
          signature: 'V merge(K key, V val, BiFunction<V, V, V> remapper)',
          complexity: 'O(1) expected on HashMap',
          rules: [
            'Inserts val directly when key is absent or mapped to null.',
            'Applies remapper(oldVal, val) when present; returning null removes key.',
          ],
          gotcha:
            'In sliding windows, return (a + b == 0 ? null : a + b) so map.size() equals active distinct keys.',
          itemId: 'java-micro-compute-merge-maps',
        },
        {
          id: 'ref-map-compute-if-absent',
          category: 'Maps & Sets',
          title: 'Map.computeIfAbsent Lazy Buckets',
          signature: 'V computeIfAbsent(K key, Function<K, V> mappingFn)',
          complexity: 'O(1) expected single probe',
          rules: [
            'Returns existing non-null value or computes, stores, and returns mappingFn(key).',
            'Ideal for Map<K, List<V>> adjacency lists and grouped anagrams.',
          ],
          gotcha:
            'Do not modify other keys of the same HashMap inside mappingFn — it throws ConcurrentModificationException.',
          itemId: 'java-micro-compute-merge-maps',
        },
        {
          id: 'ref-deque-safe-vs-throwing',
          category: 'Stacks & Queues',
          title: 'ArrayDeque: Safe Null-Returning vs Throwing Methods',
          signature: 'offerLast / pollFirst / peekFirst vs push / pop / getFirst',
          complexity: 'O(1) amortized at both ends',
          rules: [
            'FIFO Queue: offerLast(x), pollFirst(), peekFirst() (return null when empty).',
            'LIFO Stack: push(x) [= addFirst], pop() [= removeFirst], peekFirst().',
          ],
          gotcha:
            'pop() and removeFirst() throw NoSuchElementException on empty deques, and ArrayDeque forbids null elements.',
          itemId: 'java-micro-deque-both-ends',
        },
        {
          id: 'ref-treemap-bounds',
          category: 'Maps & Sets',
          title: 'TreeMap & TreeSet Navigable Bounds',
          signature: 'floorEntry(k) · ceilingEntry(k) · lowerKey(k) · higherKey(k)',
          complexity: 'O(log n) per query',
          rules: [
            'floor <= k and ceiling >= k include exact matches.',
            'lower < k and higher > k strictly exclude k.',
            'subMap(lo, incLo, hi, incHi) returns a live O(1) range view.',
          ],
          gotcha:
            'Bound methods return null when no key qualifies; natural-order TreeMap throws NullPointerException on put(null, v).',
          itemId: 'java-micro-treemap-navigable-bounds',
        },
        {
          id: 'ref-comparator-composition',
          category: 'Sorting & Searching',
          title: 'Overflow-Safe Comparator Composition',
          signature: 'Comparator.comparingInt(keyFn).thenComparingInt(tieFn)',
          complexity: 'O(1) per comparison · zero boxing',
          rules: [
            'Use Integer.compare(a, b) and Long.compare(a, b) for signed primitives.',
            'Reverse one field via (a, b) -> Integer.compare(b.score, a.score).',
          ],
          gotcha:
            'Calling .reversed() at the end of a chain flips EVERY earlier stage in the chain, not just the last one!',
          itemId: 'java-micro-safe-comparator-chaining',
        },
        {
          id: 'ref-priority-queue',
          category: 'Heaps & Union-Find',
          title: 'PriorityQueue Min & Max Heaps',
          signature: 'new PriorityQueue<>(Comparator.reverseOrder())',
          complexity: 'O(log n) offer/poll · O(1) peek',
          rules: [
            'Default constructor creates a natural-order min-heap.',
            'Cap size at k (offer then if size > k poll) to find top-k in O(n log k).',
          ],
          gotcha:
            'Enhanced-for over a PriorityQueue visits the raw heap array, NOT sorted order — poll in a while loop for sorted order.',
          itemId: 'java-micro-max-priority-queue',
        },
        {
          id: 'ref-arrays-binary-search',
          category: 'Sorting & Searching',
          title: 'Half-Open Binary Search & Insertion Point',
          signature: 'int idx = Arrays.binarySearch(sorted, target);',
          complexity: 'O(log n) time · O(1) space',
          rules: [
            'Custom [left, right) lowerBound finds the first index with a[i] >= target.',
            'Arrays.binarySearch returns -(insertionPoint) - 1 (~idx) when absent.',
          ],
          gotcha:
            'When duplicates exist, Arrays.binarySearch makes NO guarantee which duplicate index it returns; write lowerBound for first match.',
          itemId: 'java-micro-binary-search-bounds',
        },
        {
          id: 'ref-bitset-ops',
          category: 'Bits, Math & Strings',
          title: 'BitSet Word-Level Set Operations',
          signature: 'set(i) · and(bs) · or(bs) · xor(bs) · cardinality() · nextSetBit(i)',
          complexity: 'O(W) bulk ops (W = bits / 64)',
          rules: [
            'cardinality() counts set bits using hardware POPCNT across long words.',
            'Iterate set indices with for (int i = bs.nextSetBit(0); i >= 0; i = bs.nextSetBit(i + 1)).',
          ],
          gotcha:
            'and/or/xor mutate the receiver in place, and length() returns highestSetBit + 1, NOT cardinality().',
          itemId: 'java-micro-bitset-compact-state',
        },
        {
          id: 'ref-integer-bit-helpers',
          category: 'Bits, Math & Strings',
          title: 'Integer & Long Bit Intrinsics',
          signature: 'bitCount(x) · lowestOneBit(x) · numberOfLeadingZeros(x)',
          complexity: 'O(1) CPU intrinsics',
          rules: [
            'x & -x (Integer.lowestOneBit) isolates the lowest set bit (Fenwick trees).',
            'x & (x - 1) clears the lowest set bit.',
            'Use >>> for unsigned right shift that fills sign bit with 0.',
          ],
          gotcha:
            '1 << k masks shift distance by 31 on int; write 1L << k whenever k can reach 31..63!',
          itemId: 'java-micro-bits-wide-arithmetic',
        },
        {
          id: 'ref-character-helpers',
          category: 'Bits, Math & Strings',
          title: 'Character Classification & Digit Math',
          signature: 'Character.isLetterOrDigit(c) · Character.toLowerCase(c)',
          complexity: 'O(1) lookup',
          rules: [
            "Use c - 'a' (0..25) or c - '0' (0..9) for ASCII array indexing.",
            'Use text.codePoints() when supplementary UTF-16 surrogate pairs can appear.',
          ],
          gotcha:
            "(char) ('0' + digit) requires an explicit cast or Character.forDigit(digit, 10) because + widens char to int.",
          itemId: 'java-micro-unicode-builders-parsing',
        },
        {
          id: 'ref-stringbuilder-ops',
          category: 'Bits, Math & Strings',
          title: 'StringBuilder Mutable & Reversible Buffer',
          signature: 'append(x) · setLength(k) · deleteCharAt(i) · reverse()',
          complexity: 'O(1) amort append/trim · O(n) reverse',
          rules: [
            'setLength(prev) truncates backtracked suffixes in O(1) without reallocating.',
            'reverse() reverses in place and handles valid UTF-16 surrogate pairs cleanly.',
          ],
          gotcha:
            'StringBuilder does NOT override equals/hashCode! Always call sb.toString() before using as a Map/Set key.',
          itemId: 'java-micro-unicode-builders-parsing',
        },
        {
          id: 'ref-math-exact-floormod',
          category: 'Values & Types',
          title: 'Math.floorMod, floorDiv & Exact Overflow Guards',
          signature: 'Math.floorMod(x, k) · Math.addExact(a, b) · Math.multiplyExact(a, b)',
          complexity: 'O(1)',
          rules: [
            'floorMod(x, k) returns [0, k - 1] for positive k even when x < 0.',
            'addExact / multiplyExact throw ArithmeticException instead of silent wraparound.',
          ],
          gotcha:
            'Math.abs(Integer.MIN_VALUE) returns Integer.MIN_VALUE (-2147483648) because +2147483648 cannot fit in signed 32-bit int!',
          itemId: 'java-micro-casts-constants-enums',
        },
      ],
    },
  ];
