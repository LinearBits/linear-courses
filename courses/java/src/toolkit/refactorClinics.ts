import type { CourseRefactorClinic } from '@linearbits/plugin-sdk/course-toolkit';

export const refactorClinics: readonly CourseRefactorClinic[] = [
    {
      id: 'java-15-bug-clinic',
      title: 'Java 15 Algorithm & JVM Refactoring Drills',
      summary:
        'Diagnose 8 subtle Java bugs — overflow comparators, wrapper identity, live-path aliasing, hash key corruption, and BitSet traps — and select the clean Java 15 fix.',
      drills: [
        {
          id: 'drill-pq-subtraction',
          title: 'PriorityQueue Subtraction Comparator Wraparound',
          category: 'Heaps & Sorting',
          symptom:
            'A min-heap polls priority +1_800_000_000 before priority -1_800_000_000 because subtracting the priorities overflows.',
          buggyCode: `PriorityQueue<int[]> pq = new PriorityQueue<>(
    (a, b) -> a[1] - b[1]
);`,
          prompt: 'Which Java 15 replacement guarantees transitive, overflow-free min-heap ordering?',
          choices: [
            {
              label: 'Use Comparator.comparingInt(state -> state[1]) (or Integer.compare(a[1], b[1]))',
              correct: true,
              fixedCode: `PriorityQueue<int[]> pq = new PriorityQueue<>(
    Comparator.comparingInt(state -> state[1])
);`,
              feedback:
                'comparingInt delegates to Integer.compare(x, y), which uses < and == directly and never overflows 32-bit signed arithmetic.',
            },
            {
              label: 'Cast the subtraction result after subtracting: (int) (a[1] - b[1])',
              feedback: 'a[1] - b[1] has already overflowed as an int before any cast runs.',
            },
            {
              label: 'Divide both sides by 2 first: (a[1] / 2) - (b[1] / 2)',
              feedback: 'Integer division loses the least-significant bit, tying odd and even neighbors.',
            },
          ],
        },
        {
          id: 'drill-boxed-equality',
          title: 'Frequency Tie Check Depends on the Integer Cache',
          category: 'Wrappers & Maps',
          symptom:
            'Equal needed and window counts can occupy different Integer objects. A separately boxed count of 128 exposes the bug with the default cache.',
          buggyCode: `if (need.containsKey(ch) && window.get(ch) == need.get(ch)) {
    matched++;
}`,
          prompt: 'How can you compare frequency values when either map might be missing the character?',
          choices: [
            {
              label: 'Check that the needed count exists, then compare Integer values with equals',
              correct: true,
              fixedCode: `Integer needed = need.get(ch);
if (needed != null && needed.equals(window.get(ch))) {
    matched++;
}`,
              feedback:
                'Integer.equals compares values independent of the boxing cache and returns false for a missing window count. Checking the needed count first also avoids counting a character missing from both maps.',
            },
            {
              label: 'Switch from HashMap to TreeMap so Integer references are interned',
              feedback: 'TreeMap stores the exact same boxed Integer instances; boxing happens in put/merge.',
            },
            {
              label: 'Call String.valueOf(ch) as the key instead of Character',
              feedback: 'The bug is on the value comparison (Integer == Integer), not the Character key.',
            },
          ],
        },
        {
          id: 'drill-backtrack-snapshot',
          title: 'Backtracking Output Prints Empty Lists [[], [], []]',
          category: 'DP & Backtracking',
          symptom:
            'Every subset reaches the base case, yet the returned list of subsets holds N copies of an empty list.',
          buggyCode: `if (index == nums.length) {
    results.add(path);
    return;
}
path.add(nums[index]);
dfs(index + 1, nums, path, results);
path.remove(path.size() - 1);`,
          prompt: 'How do you preserve each completed subset before backtracking undoes path?',
          choices: [
            {
              label: 'Clear path with path = new ArrayList<>() instead of remove(path.size() - 1)',
              feedback: 'Reassigning the local parameter leaves caller frames mutating the old list.',
            },
            {
              label: 'Snapshot the current choices with results.add(new ArrayList<>(path))',
              correct: true,
              fixedCode: `if (index == nums.length) {
    results.add(new ArrayList<>(path));
    return;
}`,
              feedback:
                'results.add(path) stores an alias to the live working buffer, which empties completely as recursion unwinds.',
            },
            {
              label: 'Use LinkedList<Integer> for path so removeLast() creates a copy',
              feedback: 'LinkedList is still mutable and aliased by reference.',
            },
          ],
        },
        {
          id: 'drill-int-array-set-key',
          title: 'HashSet<int[]> Fails to Deduplicate Grid Coordinates',
          category: 'Maps & Sets',
          symptom:
            'BFS enqueues the same (row, col) cell thousands of times even though visited.add(new int[]{r, c}) guards every push.',
          buggyCode: `Set<int[]> visited = new HashSet<>();
visited.add(new int[]{0, 0});
boolean seen = visited.contains(new int[]{0, 0}); // false!`,
          prompt: 'Why does HashSet<int[]> miss identical coordinates, and what is the clean Java 15 fix?',
          choices: [
            {
              label: 'Java arrays inherit Object.equals/hashCode (reference identity); pack (r * cols + c) or use boolean[][] / List<Integer>',
              correct: true,
              fixedCode: `boolean[][] visited = new boolean[rows][cols];
visited[0][0] = true;
boolean seen = visited[0][0]; // true, O(1), zero boxing`,
              feedback:
                'int[] does not override equals or hashCode! Use boolean[rows][cols] for bounded grids, or pack ((long) r << 32) | (c & 0xffffffffL) for sparse coordinates.',
            },
            {
              label: 'Switch from HashSet<int[]> to LinkedHashSet<int[]>',
              feedback: 'LinkedHashSet still relies on key.hashCode() and key.equals(), which are identity-based on arrays.',
            },
            {
              label: 'Call visited.contains(Arrays.copyOf(cell, 2))',
              feedback: 'Arrays.copyOf creates yet another distinct array reference with a different identity hash.',
            },
          ],
        },
        {
          id: 'drill-bitset-length-mutation',
          title: 'BitSet Intersection Corrupts Input and Over-Counts Flags',
          category: 'Bits & Sets',
          symptom:
            'Checking overlap between userA and userB permanently deletes bits from userA and prints 1001 when only bit 1000 matched.',
          buggyCode: `userA.and(userB);
int sharedCount = userA.length();`,
          prompt: 'Fix both the destructive mutation of userA and the wrong bit-count method.',
          choices: [
            {
              label: 'Use userA.size() instead of userA.length() after userA.and(userB)',
              feedback: 'size() returns the allocated bit capacity (multiples of 64), and userA is still overwritten.',
            },
            {
              label: 'Clone userA first and read overlap.cardinality() for the set-bit count',
              correct: true,
              fixedCode: `BitSet overlap = (BitSet) userA.clone();
overlap.and(userB);
int sharedCount = overlap.cardinality();`,
              feedback:
                'BitSet.and mutates its receiver in place, and length() returns highestSetBit + 1 rather than population count.',
            },
            {
              label: 'Call userB.and(userA) and read userB.length() - 1',
              feedback: 'That corrupts userB instead, and highestSetBit is still not the count of set bits.',
            },
          ],
        },
        {
          id: 'drill-widening-after-overflow',
          title: 'Binary Search Midpoint & Area Product Overflow Before long Assignment',
          category: 'Numeric Width',
          symptom:
            'Binary search over side length [1, 2_000_000_000] accepts tiny squares because mid * mid turns negative.',
          buggyCode: `int mid = (left + right) / 2;
long area = mid * mid;`,
          prompt: 'How do you prevent both midpoint overflow and 32-bit multiplication wraparound?',
          choices: [
            {
              label: 'Use left + (right - left) / 2 (or >>> 1) and widen before multiplying: (long) mid * mid',
              correct: true,
              fixedCode: `int mid = left + (right - left) / 2;
long area = (long) mid * mid;`,
              feedback:
                'Casting mid to long before * promotes the multiplication to 64-bit arithmetic before overflow can occur.',
            },
            {
              label: 'Wrap the product in parentheses: long area = (long) (mid * mid);',
              feedback: 'mid * mid still evaluates as 32-bit int first and wraps before the cast runs.',
            },
            {
              label: 'Use Math.abs(mid * mid) to force the overflowed int positive',
              feedback: 'Overflow wraps modulo 2^32 (and Math.abs(Integer.MIN_VALUE) stays negative!).',
            },
          ],
        },
        {
          id: 'drill-cme-map-prune',
          title: 'Pruning Zero-Count Keys During entrySet Loop Throws CME',
          category: 'Maps & Iteration',
          symptom:
            'Removing expired counts inside an enhanced-for loop over map.keySet() crashes with ConcurrentModificationException.',
          buggyCode: `for (String key : counts.keySet()) {
    if (counts.get(key) == 0) {
        counts.remove(key);
    }
}`,
          prompt: 'Which Java 15 idiom removes matching entries cleanly without invalidating the iterator?',
          choices: [
            {
              label: 'counts.entrySet().removeIf(entry -> entry.getValue() == 0);',
              correct: true,
              fixedCode: `counts.entrySet().removeIf(entry -> entry.getValue() == 0);`,
              feedback:
                'removeIf (or returning null directly from Map.merge when decrementing) removes entries safely through the collection view.',
            },
            {
              label: 'Switch from keySet() to values() and call counts.remove(key) there',
              feedback: 'Structural map removal still increments modCount and trips the values() iterator.',
            },
            {
              label: 'Catch ConcurrentModificationException and break out of the loop',
              feedback: 'Breaking after the first removal leaves all remaining zero-count entries unpruned.',
            },
          ],
        },
        {
          id: 'drill-negative-modulo',
          title: 'Circular Buffer Step-Back Crashes with Index -1',
          category: 'Control Flow & Math',
          symptom:
            'Stepping left from index 0 on a ring of size n computes (0 - 1) % n == -1 and throws ArrayIndexOutOfBoundsException.',
          buggyCode: `int prevSlot = (cursor - steps) % ring.length;
int value = ring[prevSlot];`,
          prompt: 'Which expression maps any signed integer shift cleanly into [0, ring.length - 1]?',
          choices: [
            {
              label: 'Math.abs((cursor - steps) % ring.length)',
              feedback: '(-1) % 4 is -1; Math.abs(-1) gives index 1 instead of wrapping to index 3!',
            },
            {
              label: '(cursor - steps + ring.length) % ring.length for arbitrary large steps',
              feedback: 'Adding ring.length once is insufficient for longer shifts. For a ring of length 4, moving 5 steps back from 0 still gives -1.',
            },
            {
              label: 'Math.floorMod((long) cursor - steps, ring.length)',
              correct: true,
              fixedCode: `int prevSlot = Math.floorMod((long) cursor - steps, ring.length);
int value = ring[prevSlot];`,
              feedback:
                'Casting before subtraction prevents int overflow. For a nonempty ring, Math.floorMod then returns an index in [0, ring.length - 1] for any signed int step.',
            },
          ],
        },
      ],
    },
  ];
