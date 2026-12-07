import type { CourseRealWorldScenario } from '@linearbits/plugin-sdk/course-toolkit';

export const realWorldScenarios: readonly CourseRealWorldScenario[] = [
    {
      id: 'scenario-fastapi-pydantic',
      title: 'Zero-Trust API Boundary Parsing & Sentinel Handling',
      system: 'FastAPI + Pydantic v2',
      domain: 'Web APIs & Microservices',
      problem:
        'Python type hints (`user_id: int | None`) are ignored by CPython at runtime, so raw JSON payloads with `"0"`, `null`, or missing fields silently corrupt downstream SQL and arithmetic if unvalidated.',
      courseConcept: 'Type hints, explicit conversions, and `is None` sentinel discipline',
      architectureMove:
        'Enforce strict boundary parsing once at request ingress (Pydantic Rust-core validators) while keeping internal domain helpers typed with explicit `val is None` checks so valid falsy values (`0`, `""`, `[]`) are never dropped.',
      metrics: ['Runtime hints overhead: 0 ns inside core loops', 'Eliminates falsy-zero data loss bugs', '5–20x faster schema validation at ingress'],
      itemIds: ['python-micro-none-sentinels-hints', 'python-micro-dataclass-protocol', 'ext-python-meter-log'],
    },
    {
      id: 'scenario-celery-asyncio-queues',
      title: 'High-Throughput Event Loop & Worker Task Frontiers',
      system: 'asyncio.Queue & Celery Worker Pools',
      domain: 'Distributed Task Queues',
      problem:
        'An event-loop ready queue processes millions of coroutines and timer callbacks per second; using a `list` with `pop(0)` would stall the reactor in O(N) pointer `memmove` shifts under burst backlog.',
      courseConcept: '`collections.deque` O(1) double-ended operations & bounded `maxlen` / capacity gates',
      architectureMove:
        'CPython’s `asyncio.BaseEventLoop._ready` and `asyncio.Queue` back their FIFO buffers with `collections.deque` (and `heapq` for `_scheduled` timer deadlines), guaranteeing O(1) dispatch and O(log N) timer wakeups.',
      metrics: ['O(1) task enqueue/dequeue under 100k+ backlog', 'O(log N) timer scheduling via heapq', 'Bounded queue backpressure prevents OOM'],
      itemIds: ['python-micro-conditional-deque', 'python-micro-min-heap'],
    },
    {
      id: 'scenario-pytorch-numpy-vectorization',
      title: 'Eliminating CPython Bytecode Loop Dispatch on Dense Grids',
      system: 'NumPy / PyTorch Data Loaders',
      domain: 'Machine Learning & Scientific Computing',
      problem:
        'Nested Python `for r ... for c ...` loops over millions of pixels box every integer into a 28-byte `PyLongObject` and execute dynamic bytecode dispatch per cell.',
      courseConcept: '2D prefix tables, slice operations, and unboxed `bytearray` / contiguous buffers',
      architectureMove:
        'Precompute cumulative tables or move bulk element-wise work into C-level slice / buffer operations (`bytearray`, `memoryview`, or NumPy ufuncs), reserving Python loops for high-level batch orchestration.',
      metrics: ['28B PyLong vs 1–8B unboxed C element', '50–200x speedup removing Python inner loop', 'O(1) rectangle queries from 2D prefix sums'],
      itemIds: ['python-micro-prefix-accumulation', 'ext-python-orchard-harvest'],
    },
    {
      id: 'scenario-instagram-dropbox-slots',
      title: 'Multi-Gigabyte RAM Reduction on Millions of Live Objects',
      system: 'Instagram & Dropbox CPython Fleet',
      domain: 'Runtime Memory Engineering',
      problem:
        'Multi-worker Python servers holding millions of ORM/metadata nodes in RAM burn gigabytes on per-instance `__dict__` hash tables and copy-on-write page faults.',
      courseConcept: 'Bare-bone node classes, `@dataclass(slots=True)`, and reference sharing awareness',
      architectureMove:
        'Declare `__slots__` (or `@dataclass(slots=True)`) on high-cardinality tree, trie, and metadata records so CPython packs attributes into fixed pointer slots behind the `PyObject` header with zero `__dict__` allocation.',
      metrics: ['~40–60% lower per-instance RAM', 'Fewer GC container scans per generation', 'Faster attribute load via C slot offset'],
      itemIds: ['python-micro-dataclass-protocol', 'python-micro-bare-binary-tree'],
    },
    {
      id: 'scenario-airflow-dag-scheduler',
      title: 'Cycle-Safe Workflow Scheduling Across Thousands of Tasks',
      system: 'Apache Airflow & Build Graph Runners',
      domain: 'Data Orchestration',
      problem:
        'Data pipelines declare upstream/downstream task edges dynamically in Python; a single accidental cycle or out-of-order trigger deadlocks nightly production runs.',
      courseConcept: '`defaultdict(list)` adjacency + indegree counts + `deque` Kahn’s topological BFS',
      architectureMove:
        'Compile DAG dependencies into an adjacency dictionary and indegree table, seed a `deque` with zero-indegree roots, and verify `visited_count == total_tasks` to reject dependency cycles before scheduling.',
      metrics: ['O(V + E) linear dependency resolution', 'Deterministic cycle detection pre-flight', 'Zero recursion-limit risk on deep pipelines'],
      itemIds: ['python-micro-adjacency-indegrees', 'python-micro-topological-dfs', 'ext-python-workshop-order'],
    },
    {
      id: 'scenario-pip-resolvelib-backtracking',
      title: 'Constraint Backtracking in Package Version Resolution',
      system: 'pip (`resolvelib`) & Poetry Solver',
      domain: 'Developer Tooling & Solvers',
      problem:
        'Resolving compatible versions across hundreds of transitive PyPI packages with conflicting semver bounds requires exploring candidate assignments and cleanly undoing dead-end branches.',
      courseConcept: 'Choose → explore → undo backtracking with snapshot copies and pruned state',
      architectureMove:
        'Maintain a mutable candidate stack and conflict set, push a tentative package version, prune incompatible ranges early with `bisect` version bounds, and pop/restore state cleanly upon conflict.',
      metrics: ['O(depth) working state via in-place undo', 'Conflict-driven pruning avoids full Cartesian explosion', 'Snapshot isolation only on valid solutions'],
      itemIds: ['python-micro-backtracking-undo', 'python-micro-bisect-bounds'],
    },
    {
      id: 'scenario-telemetry-topk-aggregation',
      title: 'Streaming Heavy-Hitter Error Signatures in Bounded Memory',
      system: 'Sentry / Observability Ingestion Workers',
      domain: 'Telemetry & Log Analytics',
      problem:
        'Sorting millions of incoming exception fingerprints per minute to surface the top 25 noisy endpoints spikes worker memory and GC pause latency.',
      courseConcept: '`collections.Counter` tallying + bounded size-k `heapq.heapreplace` filter',
      architectureMove:
        'Aggregate window tallies with `Counter` and stream `(count, fingerprint)` pairs through a size-25 min-heap (`heapreplace` when `count > heap[0][0]`), bounding sorting cost to O(U log 25).',
      metrics: ['O(k) heap footprint regardless of cardinality', 'O(U log k) vs O(U log U) full sort', 'Single-sift eviction via heapreplace'],
      itemIds: ['python-micro-counter-multiset-math', 'python-micro-bounded-heapreplace-topk', 'ext-python-topk-rolling-floor'],
    },
  ];
