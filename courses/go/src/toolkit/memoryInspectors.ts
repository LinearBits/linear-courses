import type { CourseMemoryInspector } from '@linearbits/plugin-sdk/course-toolkit';

export const memoryInspectors: readonly CourseMemoryInspector[] = [
    {
      id: 'go-runtime-memory-tracer',
      title: 'Go Runtime Header, Defer, Map & Channel Memory Tracer',
      summary:
        'Step through stack frames and heap structures for four defining Go runtime mechanics: 24-byte slice headers, defer LIFO frames, map comma-ok buckets, and buffered channel ring queues.',
      scenarios: [
        {
          id: 'slice-header-split',
          title: '24-Byte Slice Header: Subslice Aliasing vs Reallocation Split',
          code: `base := make([]int, 2, 4)
base[0], base[1] = 10, 20
sub := base[1:]          // len=1, cap=3 (shared!)
sub = append(sub, 30)    // writes into base's slot 2
sub = append(sub, 40, 50) // exceeds cap=3 -> new array!`,
          steps: [
            {
              label: '1. Allocate base (len=2, cap=4)',
              explanation:
                'make([]int, 2, 4) places a 24-byte slice header on the stack pointing to a 4-int backing array on the heap.',
              stack: [{ name: 'base', value: '{ptr: &arr0[0], len: 2, cap: 4}', targetId: 'arr0' }],
              heap: [
                {
                  id: 'arr0',
                  kind: '[4]int backing array',
                  header: 'addr 0xc0000100',
                  fields: [
                    { label: '[0]', value: '10', highlight: true },
                    { label: '[1]', value: '20', highlight: true },
                    { label: '[2] (spare)', value: '0' },
                    { label: '[3] (spare)', value: '0' },
                  ],
                },
              ],
            },
            {
              label: '2. Subslice sub := base[1:]',
              explanation:
                'sub points one element into the SAME backing array arr0 with len=1 and remaining cap=3.',
              stack: [
                { name: 'base', value: '{ptr: &arr0[0], len: 2, cap: 4}', targetId: 'arr0' },
                { name: 'sub', value: '{ptr: &arr0[1], len: 1, cap: 3}', targetId: 'arr0' },
              ],
              heap: [
                {
                  id: 'arr0',
                  kind: '[4]int backing array',
                  header: 'addr 0xc0000100 (aliased)',
                  fields: [
                    { label: '[0]', value: '10' },
                    { label: '[1] <- sub[0]', value: '20', highlight: true },
                    { label: '[2] (spare)', value: '0' },
                    { label: '[3] (spare)', value: '0' },
                  ],
                },
              ],
            },
            {
              label: '3. sub = append(sub, 30) mutates arr0[2]',
              explanation:
                'Because sub has cap=3 > len=1, append writes 30 into arr0[2] without allocating. base still has len=2, but base[:3] would see 30!',
              stack: [
                { name: 'base', value: '{ptr: &arr0[0], len: 2, cap: 4}', targetId: 'arr0' },
                { name: 'sub', value: '{ptr: &arr0[1], len: 2, cap: 3}', targetId: 'arr0' },
              ],
              heap: [
                {
                  id: 'arr0',
                  kind: '[4]int backing array',
                  header: 'addr 0xc0000100',
                  fields: [
                    { label: '[0]', value: '10' },
                    { label: '[1]', value: '20' },
                    { label: '[2] <- written!', value: '30', highlight: true },
                    { label: '[3] (spare)', value: '0' },
                  ],
                },
              ],
            },
            {
              label: '4. sub = append(sub, 40, 50) splits onto arr1',
              explanation:
                'Appending 2 elements needs len=4 > cap=3, so append allocates a new 6-int array arr1, copies [20, 30], and appends 40, 50. base and sub are now decoupled.',
              stack: [
                { name: 'base', value: '{ptr: &arr0[0], len: 2, cap: 4}', targetId: 'arr0' },
                { name: 'sub', value: '{ptr: &arr1[0], len: 4, cap: 6}', targetId: 'arr1' },
              ],
              heap: [
                {
                  id: 'arr0',
                  kind: '[4]int (base only)',
                  header: 'addr 0xc0000100',
                  fields: [
                    { label: '[0]', value: '10' },
                    { label: '[1]', value: '20' },
                    { label: '[2]', value: '30' },
                    { label: '[3]', value: '0' },
                  ],
                },
                {
                  id: 'arr1',
                  kind: '[6]int (new sub array)',
                  header: 'addr 0xc0000200',
                  fields: [
                    { label: '[0..1]', value: '20, 30' },
                    { label: '[2]', value: '40', highlight: true },
                    { label: '[3]', value: '50', highlight: true },
                    { label: '[4..5]', value: '0, 0' },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'defer-eager-lifo',
          title: 'defer Argument Eager Evaluation & LIFO Unwind Stack',
          code: `func trace() {
	x := 10
	defer fmt.Println("d1:", x)
	x = 20
	defer func() { fmt.Println("d2:", x) }()
	x = 30
}`,
          steps: [
            {
              label: '1. Push d1 with eager arg x=10',
              explanation:
                'defer fmt.Println("d1:", x) evaluates its arguments IMMEDIATELY when the defer statement executes, freezing 10 inside record d1.',
              stack: [
                { name: 'x', value: '10' },
                { name: 'deferTop', value: '-> d1', targetId: 'dstack' },
              ],
              heap: [
                {
                  id: 'dstack',
                  kind: 'Goroutine defer list',
                  fields: [{ label: 'd1 (top)', value: 'Println("d1:", 10)', highlight: true }],
                },
              ],
            },
            {
              label: '2. Mutate x=20 and push closure d2',
              explanation:
                'defer func() { fmt.Println("d2:", x) }() takes zero arguments; the closure captures &x by reference and sits atop d1.',
              stack: [
                { name: 'x', value: '20' },
                { name: 'deferTop', value: '-> d2 -> d1', targetId: 'dstack' },
              ],
              heap: [
                {
                  id: 'dstack',
                  kind: 'Goroutine defer list (LIFO)',
                  fields: [
                    { label: 'd2 (top)', value: 'closure(ref &x)', highlight: true },
                    { label: 'd1', value: 'Println("d1:", 10)' },
                  ],
                },
              ],
            },
            {
              label: '3. Body finishes with x=30; pop d2 first',
              explanation:
                'At function return, the top deferred call d2 runs first (LIFO) and reads the live x=30.',
              stack: [{ name: 'x', value: '30' }],
              heap: [
                {
                  id: 'dstack',
                  kind: 'Unwinding LIFO',
                  fields: [
                    { label: 'popped d2', value: 'reads x == 30', highlight: true },
                    { label: 'next: d1', value: 'Println("d1:", 10)' },
                  ],
                },
              ],
              output: 'd2: 30',
            },
            {
              label: '4. Pop d1 with frozen arg 10',
              explanation:
                'Next, d1 runs with its eagerly captured argument 10, completing the LIFO unwind.',
              stack: [{ name: 'x', value: '30 (frame exiting)' }],
              heap: [
                {
                  id: 'dstack',
                  kind: 'Unwind complete',
                  fields: [{ label: 'popped d1', value: 'prints frozen 10', highlight: true }],
                },
              ],
              output: 'd2: 30\nd1: 10',
            },
          ],
        },
        {
          id: 'map-comma-ok-buckets',
          title: 'Map hmap Bucket Lookup: Stored Zero vs Missing Key',
          code: `scores := make(map[string]int)
scores["Ada"] = 0
v1, ok1 := scores["Ada"]
v2, ok2 := scores["Grace"]`,
          steps: [
            {
              label: '1. make(map[string]int) allocates hmap',
              explanation:
                'scores holds a pointer to an initialized runtime hmap header with an 8-slot bucket array.',
              stack: [{ name: 'scores', value: '0xc0000800 (*hmap)', targetId: 'b0' }],
              heap: [
                {
                  id: 'b0',
                  kind: 'bmap bucket #0',
                  header: 'count=0',
                  fields: [{ label: 'tophash[0..7]', value: 'all empty (0)' }],
                },
              ],
            },
            {
              label: '2. Insert scores["Ada"] = 0',
              explanation:
                'Hashing "Ada" stores its non-zero tophash fingerprint, key "Ada", and explicit value 0 in slot 0.',
              stack: [{ name: 'scores', value: '0xc0000800 (*hmap)', targetId: 'b0' }],
              heap: [
                {
                  id: 'b0',
                  kind: 'bmap bucket #0',
                  header: 'count=1',
                  fields: [
                    { label: 'slot[0].tophash', value: '0x9f (occupied)', highlight: true },
                    { label: 'slot[0].key', value: '"Ada"', highlight: true },
                    { label: 'slot[0].elem', value: '0', highlight: true },
                  ],
                },
              ],
            },
            {
              label: '3. Lookup "Ada" -> (0, true)',
              explanation:
                'Tophash and key match slot[0], so comma-ok returns the stored integer 0 and ok1 = true.',
              stack: [
                { name: 'v1', value: '0' },
                { name: 'ok1', value: 'true' },
              ],
              heap: [
                {
                  id: 'b0',
                  kind: 'bmap bucket #0',
                  fields: [
                    { label: 'match slot[0]', value: '"Ada" -> elem 0', highlight: true },
                  ],
                },
              ],
            },
            {
              label: '4. Lookup "Grace" -> (0, false)',
              explanation:
                'No occupied slot matches "Grace". Go returns the int zero value 0, while ok2 = false proves absence.',
              stack: [
                { name: 'v1, ok1', value: '0, true' },
                { name: 'v2, ok2', value: '0, false' },
              ],
              heap: [
                {
                  id: 'b0',
                  kind: 'bmap bucket #0',
                  fields: [{ label: 'probe "Grace"', value: 'miss -> zero val + false', highlight: true }],
                },
              ],
              output: 'Ada: 0 true | Grace: 0 false',
            },
          ],
        },
        {
          id: 'buffered-channel-ring',
          title: 'Buffered Channel hchan Circular Ring Queue',
          code: `ch := make(chan int, 2)
ch <- 7
ch <- 9
first := <-ch
ch <- 11`,
          steps: [
            {
              label: '1. make(chan int, 2) initializes ring [0..1]',
              explanation:
                'hchan allocates a 2-slot circular buffer buf with qcount=0, dataqsiz=2, sendx=0, recvx=0.',
              stack: [{ name: 'ch', value: '0xc0000c00 (*hchan)', targetId: 'hchan' }],
              heap: [
                {
                  id: 'hchan',
                  kind: 'hchan (cap=2)',
                  header: 'qcount=0, sendx=0, recvx=0',
                  fields: [
                    { label: 'buf[0]', value: '_' },
                    { label: 'buf[1]', value: '_' },
                  ],
                },
              ],
            },
            {
              label: '2. Two non-blocking sends: 7 then 9',
              explanation:
                'Each send writes at sendx and advances sendx = (sendx + 1) % 2. Buffer is now full (qcount=2).',
              stack: [{ name: 'ch', value: '0xc0000c00 (*hchan)', targetId: 'hchan' }],
              heap: [
                {
                  id: 'hchan',
                  kind: 'hchan (full)',
                  header: 'qcount=2, sendx=0, recvx=0',
                  fields: [
                    { label: 'buf[0]', value: '7', highlight: true },
                    { label: 'buf[1]', value: '9', highlight: true },
                  ],
                },
              ],
            },
            {
              label: '3. Receive first := <-ch reads recvx=0',
              explanation:
                'Receiving pops buf[0] (7), advances recvx to 1, and decrements qcount to 1.',
              stack: [
                { name: 'ch', value: '0xc0000c00 (*hchan)', targetId: 'hchan' },
                { name: 'first', value: '7' },
              ],
              heap: [
                {
                  id: 'hchan',
                  kind: 'hchan (1 slot free)',
                  header: 'qcount=1, sendx=0, recvx=1',
                  fields: [
                    { label: 'buf[0] (free)', value: '_' },
                    { label: 'buf[1] <- recvx', value: '9', highlight: true },
                  ],
                },
              ],
            },
            {
              label: '4. ch <- 11 wraps around into buf[0]',
              explanation:
                'sendx is 0, so 11 lands in buf[0] while FIFO order remains 9 (at recvx=1) followed by 11 (at idx 0).',
              stack: [
                { name: 'ch', value: '0xc0000c00 (*hchan)', targetId: 'hchan' },
                { name: 'first', value: '7' },
              ],
              heap: [
                {
                  id: 'hchan',
                  kind: 'hchan (wrapped FIFO)',
                  header: 'qcount=2, sendx=1, recvx=1',
                  fields: [
                    { label: 'buf[0] (tail)', value: '11', highlight: true },
                    { label: 'buf[1] (head)', value: '9', highlight: true },
                  ],
                },
              ],
              output: 'popped 7; queue order is [9, 11]',
            },
          ],
        },
      ],
    },
  ];
