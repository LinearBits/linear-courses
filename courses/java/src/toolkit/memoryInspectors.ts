import type { CourseMemoryInspector } from '@linearbits/sdk/course-toolkit';

export const memoryInspectors: readonly CourseMemoryInspector[] = [
    {
      id: 'jvm-stack-heap-inspector',
      title: 'JVM Stack & Heap Memory Tracer',
      summary:
        'Step through HotSpot stack references, Integer cache singletons, ArrayDeque circular indices, HashMap hash chains, and jagged int[][] clones.',
      scenarios: [
        {
          id: 'integer-cache-vs-heap-box',
          title: '1. IntegerCache [-128, 127] vs Distinct Heap Wrappers',
          code: `Integer a = 127;
Integer b = 127;
Integer c = 200;
Integer d = 200;
System.out.println((a == b) + " " + (c == d) + " " + c.equals(d));`,
          steps: [
            {
              label: 'Autobox 127 via Integer.valueOf',
              explanation:
                'Autoboxing compiles to Integer.valueOf(127), which hits IntegerCache.cache[255] and hands both a and b the exact same singleton reference.',
              stack: [
                { name: 'a', value: '@cache127', targetId: 'Integer#127' },
                { name: 'b', value: '@cache127', targetId: 'Integer#127' },
              ],
              heap: [
                {
                  id: 'Integer#127',
                  kind: 'Cached Integer',
                  header: '12B header + 4B int = 16B',
                  fields: [
                    { label: 'origin', value: 'IntegerCache[-128..127]', highlight: true },
                    { label: 'value', value: '127' },
                  ],
                },
              ],
            },
            {
              label: 'Autobox 200 outside cache bounds',
              explanation:
                '200 exceeds 127, so each Integer.valueOf(200) allocates a brand-new 16-byte Integer object on the heap.',
              stack: [
                { name: 'a', value: '@cache127', targetId: 'Integer#127' },
                { name: 'b', value: '@cache127', targetId: 'Integer#127' },
                { name: 'c', value: '@heap200A', targetId: 'Integer#200A' },
                { name: 'd', value: '@heap200B', targetId: 'Integer#200B' },
              ],
              heap: [
                {
                  id: 'Integer#127',
                  kind: 'Cached Integer',
                  header: '16B singleton',
                  fields: [{ label: 'value', value: '127' }],
                },
                {
                  id: 'Integer#200A',
                  kind: 'Heap Integer',
                  header: '16B Eden alloc',
                  fields: [{ label: 'value', value: '200', highlight: true }],
                },
                {
                  id: 'Integer#200B',
                  kind: 'Heap Integer',
                  header: '16B Eden alloc',
                  fields: [{ label: 'value', value: '200', highlight: true }],
                },
              ],
            },
            {
              label: 'Compare == vs .equals()',
              explanation:
                'a == b is true (@cache127 == @cache127), c == d is false (@heap200A != @heap200B), and c.equals(d) unboxes to 200 == 200 (true).',
              stack: [
                { name: 'a == b', value: 'true (same ref)' },
                { name: 'c == d', value: 'false (distinct refs)' },
                { name: 'c.equals(d)', value: 'true (200 == 200)' },
              ],
              heap: [
                {
                  id: 'Integer#200A',
                  kind: 'Heap Integer',
                  header: '16B',
                  fields: [{ label: 'value', value: '200' }],
                },
                {
                  id: 'Integer#200B',
                  kind: 'Heap Integer',
                  header: '16B',
                  fields: [{ label: 'value', value: '200' }],
                },
              ],
              output: 'true false true',
            },
          ],
        },
        {
          id: 'arraydeque-ring-wrap',
          title: '2. ArrayDeque Circular head/tail Wrap-Around',
          code: `Deque<String> dq = new ArrayDeque<>(3); // 3 elements + 1 spare = 4 slots
dq.offerLast("A");
dq.offerLast("B");
dq.pollFirst();     // head advances to 1
dq.addFirst("Z");   // head moves back to 0
dq.addFirst("Y");   // head wraps from 0 to the last slot, 3`,
          steps: [
            {
              label: 'Enqueue A and B at tail',
              explanation:
                'offerLast writes at tail, then moves tail one slot forward; after the last slot it returns to 0. Slots 0 and 1 hold A and B; tail sits at 2.',
              stack: [{ name: 'dq', value: '@deque1', targetId: 'ArrayDeque#1' }],
              heap: [
                {
                  id: 'ArrayDeque#1',
                  kind: 'Deque header',
                  header: '24B object',
                  fields: [
                    { label: 'head', value: '0' },
                    { label: 'tail', value: '2', highlight: true },
                    { label: 'elements', value: '["A", "B", null, null]' },
                  ],
                },
              ],
            },
            {
              label: 'pollFirst() clears slot 0',
              explanation:
                'pollFirst reads elements[0] ("A"), nulls slot 0 so GC can collect it, and advances head to 1.',
              stack: [
                { name: 'dq', value: '@deque1', targetId: 'ArrayDeque#1' },
                { name: 'polled', value: '"A"' },
              ],
              heap: [
                {
                  id: 'ArrayDeque#1',
                  kind: 'Deque header',
                  header: '24B object',
                  fields: [
                    { label: 'head', value: '1', highlight: true },
                    { label: 'tail', value: '2' },
                    { label: 'elements', value: '[null, "B", null, null]', highlight: true },
                  ],
                },
              ],
            },
            {
              label: 'addFirst("Z") then addFirst("Y") wraps head',
              explanation:
                'Head moves from 1 to 0 for Z, then wraps from 0 to the last slot, 3, for Y. Each step is O(1) with zero shifting.',
              stack: [{ name: 'dq', value: '@deque1', targetId: 'ArrayDeque#1' }],
              heap: [
                {
                  id: 'ArrayDeque#1',
                  kind: 'Deque header',
                  header: 'Logical order: Y, Z, B',
                  fields: [
                    { label: 'head', value: '3 (wrapped!)', highlight: true },
                    { label: 'tail', value: '2' },
                    { label: 'elements', value: '["Z", "B", null, "Y"]', highlight: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'hashmap-bucket-lookup',
          title: '3. HashMap Bucket Array, Collision Chain & equals()',
          code: `Map<String, Integer> map = new HashMap<>(16);
map.put("Aa", 10); // "Aa".hashCode() == 2112 -> bin 0
map.put("BB", 20); // "BB".hashCode() == 2112 -> collides in bin 0!
int val = map.get("BB");`,
          steps: [
            {
              label: 'Insert "Aa" into bin (n - 1) & hash',
              explanation:
                '"Aa".hashCode() is 2112; spread hash h ^ (h >>> 16) is 2112, and 15 & 2112 selects table[0].',
              stack: [{ name: 'map', value: '@hmap1', targetId: 'HashMap#1' }],
              heap: [
                {
                  id: 'HashMap#1',
                  kind: 'Node<K,V>[16]',
                  header: 'size=1, threshold=12',
                  fields: [{ label: 'table[0]', value: '→ Node#Aa', highlight: true }],
                },
                {
                  id: 'Node#Aa',
                  kind: 'HashMap$Node',
                  header: '32B',
                  fields: [
                    { label: 'hash / key', value: '2112 / "Aa"' },
                    { label: 'value / next', value: '10 / null' },
                  ],
                },
              ],
            },
            {
              label: 'Collision: "BB" also hashes to 2112',
              explanation:
                '"BB" lands in table[0]; Node#Aa.key.equals("BB") is false, so HashMap appends Node#BB to Node#Aa.next.',
              stack: [{ name: 'map', value: '@hmap1', targetId: 'HashMap#1' }],
              heap: [
                {
                  id: 'Node#Aa',
                  kind: 'HashMap$Node',
                  header: 'bin 0 head',
                  fields: [
                    { label: 'key / val', value: '"Aa" / 10' },
                    { label: 'next', value: '→ Node#BB', highlight: true },
                  ],
                },
                {
                  id: 'Node#BB',
                  kind: 'HashMap$Node',
                  header: 'bin 0 tail',
                  fields: [
                    { label: 'key / val', value: '"BB" / 20', highlight: true },
                    { label: 'next', value: 'null' },
                  ],
                },
              ],
            },
            {
              label: 'map.get("BB") walks bin 0 using hash + equals',
              explanation:
                'Lookup probes table[0], skips Node#Aa because !"Aa".equals("BB"), matches Node#BB via equals(), and returns 20.',
              stack: [
                { name: 'map', value: '@hmap1', targetId: 'HashMap#1' },
                { name: 'val', value: '20' },
              ],
              heap: [
                {
                  id: 'Node#BB',
                  kind: 'Matched Node',
                  header: 'hash==2112 && key.equals("BB")',
                  fields: [{ label: 'returned value', value: '20', highlight: true }],
                },
              ],
            },
          ],
        },
        {
          id: 'jagged-grid-shallow-clone',
          title: '4. int[][] Shallow .clone() Row Aliasing vs Deep Copy',
          code: `int[][] grid = {{1, 2}, {3, 4, 5}};
int[][] shallow = grid.clone();
shallow[0][1] = 99; // mutates grid[0][1]!`,
          steps: [
            {
              label: 'Allocate jagged int[][] spine and rows',
              explanation:
                'A 2D array in Java is an outer Object[] holding independent int[] row references on the heap.',
              stack: [{ name: 'grid', value: '@spine1', targetId: 'Spine#1' }],
              heap: [
                {
                  id: 'Spine#1',
                  kind: 'int[][2]',
                  header: 'outer array',
                  fields: [
                    { label: '[0]', value: '→ Row#0' },
                    { label: '[1]', value: '→ Row#1' },
                  ],
                },
                {
                  id: 'Row#0',
                  kind: 'int[2]',
                  fields: [{ label: 'cells', value: '[1, 2]' }],
                },
                {
                  id: 'Row#1',
                  kind: 'int[3]',
                  fields: [{ label: 'cells', value: '[3, 4, 5]' }],
                },
              ],
            },
            {
              label: 'grid.clone() copies only the outer spine',
              explanation:
                'Spine#2 is a new array, but its slots still point at the exact same Row#0 and Row#1 arrays!',
              stack: [
                { name: 'grid', value: '@spine1', targetId: 'Spine#1' },
                { name: 'shallow', value: '@spine2', targetId: 'Spine#2' },
              ],
              heap: [
                {
                  id: 'Spine#1',
                  kind: 'int[][2]',
                  fields: [{ label: 'rows', value: '[→ Row#0, → Row#1]' }],
                },
                {
                  id: 'Spine#2',
                  kind: 'int[][2] (cloned spine)',
                  fields: [{ label: 'rows', value: '[→ Row#0, → Row#1]', highlight: true }],
                },
                {
                  id: 'Row#0',
                  kind: 'Shared int[2]',
                  fields: [{ label: 'cells', value: '[1, 2]', highlight: true }],
                },
              ],
            },
            {
              label: 'shallow[0][1] = 99 mutates grid[0][1]',
              explanation:
                'Writing through shallow[0] mutates shared Row#0. Clone every row (for i: copy[i] = grid[i].clone()) to isolate a 2D matrix.',
              stack: [
                { name: 'grid[0][1]', value: '99 (corrupted!)' },
                { name: 'fix', value: 'row.clone() per row' },
              ],
              heap: [
                {
                  id: 'Row#0',
                  kind: 'Shared int[2]',
                  fields: [{ label: 'cells', value: '[1, 99]', highlight: true }],
                },
              ],
            },
          ],
        },
      ],
    },
  ];
