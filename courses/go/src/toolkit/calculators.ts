import type { CourseCalculatorSpec } from '@linearbits/sdk/course-toolkit';

export const calculators: readonly CourseCalculatorSpec[] = [
    {
      id: 'go-slice-growth-sim',
      title: 'Go Slice Backing-Array Growth & Aliasing Simulator',
      summary:
        'Simulate repeated append calls from any initial capacity to inspect final (len, cap), backing-array reallocations, copied elements, and subslice aliasing risk.',
      preset: 'go-slice-growth',
      inputs: [
        {
          id: 'appends',
          label: 'Sequential append calls',
          kind: 'range',
          min: 1,
          max: 64,
          step: 1,
          defaultValue: 20,
          unit: ' items',
        },
        {
          id: 'initialCap',
          label: 'Initial capacity make([]T, 0, cap)',
          kind: 'range',
          min: 0,
          max: 64,
          step: 1,
          defaultValue: 0,
          unit: ' slots',
        },
      ],
      notes: [
        'Go 1.16 and 1.17 double capacity below 1,024 elements (0 -> 1 -> 2 -> 4 -> 8 -> 16 ...) and then grow it by about 1.25x. Since Go 1.18, doubling stops at 256 and growth eases from 2x toward 1.25x. Size-class rounding can add a few slots.',
        'Pre-sizing with make([]T, 0, expected) drops reallocations to <=1 and eliminates intermediate O(n) element copies.',
        'Whenever cap > len, spare slots remain shared across two-index subslices; cap capacity with s[:len(s):len(s)] before handing a prefix to code that may append.',
      ],
    },
  ];
