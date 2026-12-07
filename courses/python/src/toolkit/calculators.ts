import type { CourseCalculatorSpec } from '@linearbits/plugin-sdk/course-toolkit';

export const calculators: readonly CourseCalculatorSpec[] = [
    {
      id: 'cpython-container-cost-sim',
      title: 'CPython Container Cost Simulator (list vs deque + set)',
      summary:
        'Compare total CPython pointer shifts and linear equality probes when using list.pop(0) + `x in list` against O(1) deque.popleft() + `x in set`.',
      preset: 'python-container-cost',
      inputs: [
        {
          id: 'items',
          label: 'Container Size (N)',
          kind: 'range',
          min: 500,
          max: 25000,
          step: 500,
          defaultValue: 5000,
          unit: ' items',
        },
        {
          id: 'frontPops',
          label: 'Queue Front Pops',
          kind: 'range',
          min: 100,
          max: 5000,
          step: 100,
          defaultValue: 1000,
          unit: ' pops',
        },
        {
          id: 'lookups',
          label: 'Membership Lookups (`in`)',
          kind: 'range',
          min: 100,
          max: 10000,
          step: 100,
          defaultValue: 2000,
          unit: ' checks',
        },
      ],
      notes: [
        'CPython `list` stores a contiguous `PyObject**` array: `list.pop(0)` executes an O(N) `memmove` shifting every remaining 8-byte pointer left.',
        '`collections.deque` chains doubly-linked 64-pointer blocks (`BLOCKLEN = 64`), so `popleft()` advances a left-index cursor in O(1) without moving elements.',
        'CPython `dict` and `set` use compact open-addressed hash tables (`dk_indices` + dense entries), turning O(N) `PyObject_RichCompareBool` scans into O(1) expected probes.',
      ],
    },
  ];
