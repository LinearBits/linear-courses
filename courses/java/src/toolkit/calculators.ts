import type { CourseCalculatorSpec } from '@linearbits/plugin-sdk/course-toolkit';

export const calculators: readonly CourseCalculatorSpec[] = [
    {
      id: 'jvm-container-memory-layout',
      title: 'JVM Heap & Boxing Footprint Simulator',
      summary:
        'Compare total HotSpot heap bytes across contiguous int[], boxed ArrayList<Integer>, circular ArrayDeque<Integer>, and node-allocated LinkedList<Integer>.',
      preset: 'java-memory-layout',
      inputs: [
        {
          id: 'count',
          label: 'Stored integer count',
          kind: 'range',
          min: 1000,
          max: 100000,
          step: 1000,
          defaultValue: 10000,
          unit: '',
        },
        {
          id: 'container',
          label: 'Container representation',
          kind: 'select',
          defaultValue: 'int-array',
          options: [
            { value: 'int-array', label: 'int[] (unboxed contiguous primitives)' },
            { value: 'integer-list', label: 'ArrayList<Integer> (boxed refs + Integer objects)' },
            { value: 'array-deque', label: 'ArrayDeque<Integer> (power-of-2 ring + boxed refs)' },
            { value: 'linked-list', label: 'LinkedList<Integer> (24B Node + 16B Integer per item)' },
          ],
        },
      ],
      notes: [
        'On 64-bit HotSpot with compressed oops (-XX:+UseCompressedOops, default up to 32 GB heaps), every Integer wrapper costs 16 bytes (12-byte object header + 4-byte int value), and each array/node reference slot costs 4 bytes.',
        'Autoboxing 100,000 distinct ints outside [-128, 127] allocates ~1.6 MB of short-lived wrapper objects in Eden space, increasing GC pause frequency and pointer-chasing cache misses.',
        'Integer.valueOf(x) caches singletons only in [-128, 127] by default; values outside that range allocate distinct heap objects, so == tests reference identity rather than numeric equality.',
      ],
    },
  ];
