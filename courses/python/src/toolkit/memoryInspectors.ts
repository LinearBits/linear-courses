import type { CourseMemoryInspector } from '@linearbits/plugin-sdk/course-toolkit';

export const memoryInspectors: readonly CourseMemoryInspector[] = [
    {
      id: 'cpython-object-reference-tracer',
      title: 'CPython Object & Reference Model Tracer',
      summary:
        'Step through frame bindings and heap PyObject layouts for row aliasing, mutable __defaults__, shallow vs deep copies, and heapq tuple sifts.',
      scenarios: [
        {
          id: 'mem-grid-aliasing',
          title: '1. [[0] * 3] * 2 Row Aliasing vs List Comprehension',
          code: `bad = [[0] * 3] * 2
bad[0][1] = 9

good = [[0] * 3 for _ in range(2)]
good[0][1] = 9`,
          steps: [
            {
              label: 'Multiply outer list `[[0] * 3] * 2`',
              explanation:
                'Python allocates ONE inner list `[0, 0, 0]` (`id=L1`), then builds `bad` with two pointers aimed at the exact same `L1` object.',
              stack: [{ name: 'bad', value: 'ref', targetId: 'bad_outer' }],
              heap: [
                {
                  id: 'bad_outer',
                  kind: 'list[list[int]]',
                  header: 'ob_size=2',
                  fields: [
                    { label: '[0]', value: '-> L1', highlight: true },
                    { label: '[1]', value: '-> L1', highlight: true },
                  ],
                },
                {
                  id: 'L1',
                  kind: 'list[int]',
                  header: 'ob_refcnt=2',
                  fields: [
                    { label: 'slots', value: '[0, 0, 0]' },
                  ],
                },
              ],
            },
            {
              label: 'Mutate `bad[0][1] = 9`',
              explanation:
                'Writing through `bad[0]` mutates `L1` in place. Because `bad[1]` also points to `L1`, `bad[1][1]` instantly reads `9` too!',
              stack: [{ name: 'bad', value: 'ref', targetId: 'bad_outer' }],
              heap: [
                {
                  id: 'bad_outer',
                  kind: 'list[list[int]]',
                  header: 'aliased rows!',
                  fields: [
                    { label: '[0]', value: '-> L1' },
                    { label: '[1]', value: '-> L1' },
                  ],
                },
                {
                  id: 'L1',
                  kind: 'list[int]',
                  header: 'shared storage',
                  fields: [
                    { label: 'slots', value: '[0, 9, 0]', highlight: true },
                  ],
                },
              ],
              output: 'bad == [[0, 9, 0], [0, 9, 0]]',
            },
            {
              label: 'Comprehension `[[0] * 3 for _ in range(2)]`',
              explanation:
                'The comprehension re-evaluates `[0] * 3` on each iteration, allocating two distinct row lists `R0` and `R1`.',
              stack: [
                { name: 'bad', value: 'ref', targetId: 'bad_outer' },
                { name: 'good', value: 'ref', targetId: 'good_outer' },
              ],
              heap: [
                {
                  id: 'good_outer',
                  kind: 'list[list[int]]',
                  header: 'independent rows',
                  fields: [
                    { label: '[0]', value: '-> R0', highlight: true },
                    { label: '[1]', value: '-> R1', highlight: true },
                  ],
                },
                {
                  id: 'R0',
                  kind: 'list[int]',
                  header: 'ob_refcnt=1',
                  fields: [{ label: 'slots', value: '[0, 0, 0]' }],
                },
                {
                  id: 'R1',
                  kind: 'list[int]',
                  header: 'ob_refcnt=1',
                  fields: [{ label: 'slots', value: '[0, 0, 0]' }],
                },
              ],
            },
            {
              label: 'Mutate `good[0][1] = 9` safely',
              explanation:
                'Only `R0` updates to `[0, 9, 0]`; `R1` remains `[0, 0, 0]` because no inner list pointer is shared.',
              stack: [{ name: 'good', value: 'ref', targetId: 'good_outer' }],
              heap: [
                {
                  id: 'R0',
                  kind: 'list[int]',
                  header: 'row 0',
                  fields: [{ label: 'slots', value: '[0, 9, 0]', highlight: true }],
                },
                {
                  id: 'R1',
                  kind: 'list[int]',
                  header: 'row 1 untouched',
                  fields: [{ label: 'slots', value: '[0, 0, 0]' }],
                },
              ],
              output: 'good == [[0, 9, 0], [0, 0, 0]]',
            },
          ],
        },
        {
          id: 'mem-mutable-defaults',
          title: '2. Mutable Default Argument Persisting on f.__defaults__',
          code: `def record(event: str, acc: list[str] = []) -> list[str]:
    acc.append(event)
    return acc

a = record("login")
b = record("logout")`,
          steps: [
            {
              label: 'Execute `def record(...)` statement',
              explanation:
                'CPython evaluates `[]` once when defining `record` and attaches that list (`D0`) to the function object’s `__defaults__` tuple.',
              stack: [{ name: 'record', value: 'function', targetId: 'fn_record' }],
              heap: [
                {
                  id: 'fn_record',
                  kind: 'function',
                  header: 'def-time state',
                  fields: [{ label: '__defaults__', value: '(-> D0,)', highlight: true }],
                },
                {
                  id: 'D0',
                  kind: 'list[str]',
                  header: 'len=0',
                  fields: [{ label: 'items', value: '[]' }],
                },
              ],
            },
            {
              label: 'First call `a = record("login")`',
              explanation:
                'Because caller omitted `acc`, local `acc` binds to `D0`. `acc.append("login")` mutates `D0` in place.',
              stack: [
                { name: 'record', value: 'function', targetId: 'fn_record' },
                { name: 'a', value: 'ref', targetId: 'D0' },
              ],
              heap: [
                {
                  id: 'fn_record',
                  kind: 'function',
                  fields: [{ label: '__defaults__', value: '(-> D0,)' }],
                },
                {
                  id: 'D0',
                  kind: 'list[str]',
                  header: 'len=1',
                  fields: [{ label: 'items', value: "['login']", highlight: true }],
                },
              ],
              output: "a == ['login']",
            },
            {
              label: 'Second call `b = record("logout")`',
              explanation:
                'Omitting `acc` again reuses the SAME `D0` from `record.__defaults__`! `"logout"` appends right behind `"login"`.',
              stack: [
                { name: 'a', value: 'ref', targetId: 'D0' },
                { name: 'b', value: 'ref', targetId: 'D0' },
              ],
              heap: [
                {
                  id: 'D0',
                  kind: 'list[str]',
                  header: 'shared across calls!',
                  fields: [
                    { label: 'items', value: "['login', 'logout']", highlight: true },
                    { label: 'a is b', value: 'True', highlight: true },
                  ],
                },
              ],
              output: "a == ['login', 'logout'] and a is b",
            },
          ],
        },
        {
          id: 'mem-shallow-vs-deep-copy',
          title: '3. Shallow list.copy() vs copy.deepcopy() on Nested Lists',
          code: `import copy

orig = [[1, 2], [3, 4]]
shallow = orig.copy()
deep = copy.deepcopy(orig)
shallow[0].append(99)`,
          steps: [
            {
              label: 'Create nested `orig`',
              explanation:
                'Outer list `O` points to two inner list objects `I0 = [1, 2]` and `I1 = [3, 4]`.',
              stack: [{ name: 'orig', value: 'ref', targetId: 'O' }],
              heap: [
                {
                  id: 'O',
                  kind: 'list',
                  fields: [
                    { label: '[0]', value: '-> I0 [1, 2]' },
                    { label: '[1]', value: '-> I1 [3, 4]' },
                  ],
                },
              ],
            },
            {
              label: 'Evaluate `shallow = orig.copy()` and `deep = deepcopy(orig)`',
              explanation:
                '`orig.copy()` allocates a new outer shell `S` that still points to `I0` and `I1`. `deepcopy` recursively clones `D0` and `D1`.',
              stack: [
                { name: 'orig', value: 'ref', targetId: 'O' },
                { name: 'shallow', value: 'ref', targetId: 'S' },
                { name: 'deep', value: 'ref', targetId: 'D' },
              ],
              heap: [
                {
                  id: 'S',
                  kind: 'shallow list',
                  header: 'shares inner lists',
                  fields: [
                    { label: '[0]', value: '-> I0', highlight: true },
                    { label: '[1]', value: '-> I1', highlight: true },
                  ],
                },
                {
                  id: 'D',
                  kind: 'deep list',
                  header: 'cloned inner lists',
                  fields: [
                    { label: '[0]', value: '-> D0 [1, 2]' },
                    { label: '[1]', value: '-> D1 [3, 4]' },
                  ],
                },
              ],
            },
            {
              label: 'Mutate inner list `shallow[0].append(99)`',
              explanation:
                'Appending to `shallow[0]` mutates `I0`, so `orig[0]` also becomes `[1, 2, 99]`, while `deep[0]` (`D0`) stays `[1, 2]`.',
              stack: [
                { name: 'orig[0]', value: '-> I0', targetId: 'I0' },
                { name: 'shallow[0]', value: '-> I0', targetId: 'I0' },
                { name: 'deep[0]', value: '-> D0', targetId: 'D0' },
              ],
              heap: [
                {
                  id: 'I0',
                  kind: 'list[int]',
                  header: 'shared by orig & shallow',
                  fields: [{ label: 'slots', value: '[1, 2, 99]', highlight: true }],
                },
                {
                  id: 'D0',
                  kind: 'list[int]',
                  header: 'isolated in deep',
                  fields: [{ label: 'slots', value: '[1, 2]' }],
                },
              ],
              output: 'orig[0] == [1, 2, 99], deep[0] == [1, 2]',
            },
          ],
        },
        {
          id: 'mem-heapq-priority-tuples',
          title: '4. heapq Binary Min-Heap Array & Priority-Tuple Sifting',
          code: `import heapq

heap = []
heapq.heappush(heap, (-5, 0, {"job": "index"}))
heapq.heappush(heap, (-9, 1, {"job": "alert"}))
heapq.heappush(heap, (-9, 2, {"job": "audit"}))`,
          steps: [
            {
              label: 'Push `(-5, 0, {"job": "index"})`',
              explanation:
                '`heap` is a plain Python list whose index 0 holds the smallest tuple. Negating priority 5 stores `-5`.',
              stack: [{ name: 'heap', value: 'ref', targetId: 'H' }],
              heap: [
                {
                  id: 'H',
                  kind: 'list[tuple]',
                  header: 'min-heap invariant',
                  fields: [{ label: 'h[0]', value: '(-5, 0, job="index")', highlight: true }],
                },
              ],
            },
            {
              label: 'Push higher urgency `(-9, 1, {"job": "alert"})`',
              explanation:
                'Because `-9 < -5` at tuple slot 0, sift-up swaps `(-9, 1, ...)` into `heap[0]` and pushes `(-5, 0, ...)` to child `heap[1]`.',
              stack: [{ name: 'heap', value: 'ref', targetId: 'H' }],
              heap: [
                {
                  id: 'H',
                  kind: 'list[tuple]',
                  header: 'h[0] <= h[2i+1], h[2i+2]',
                  fields: [
                    { label: 'h[0] (root)', value: '(-9, 1, job="alert")', highlight: true },
                    { label: 'h[1] (left)', value: '(-5, 0, job="index")' },
                  ],
                },
              ],
            },
            {
              label: 'Push tied priority `(-9, 2, {"job": "audit"})`',
              explanation:
                'Slot 0 ties (`-9 == -9`), so Python compares slot 1 (`1 < 2`) and stops without ever touching slot 2’s unorderable `dict`!',
              stack: [{ name: 'heap', value: 'ref', targetId: 'H' }],
              heap: [
                {
                  id: 'H',
                  kind: 'list[tuple]',
                  header: 'tie resolved at slot 1',
                  fields: [
                    { label: 'h[0] (root)', value: '(-9, 1, job="alert")', highlight: true },
                    { label: 'h[1] (left)', value: '(-5, 0, job="index")' },
                    { label: 'h[2] (right)', value: '(-9, 2, job="audit")', highlight: true },
                  ],
                },
              ],
              output: 'heappop(heap) -> (-9, 1, {"job": "alert"})',
            },
          ],
        },
      ],
    },
  ];
