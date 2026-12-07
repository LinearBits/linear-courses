import type { CourseRealWorldScenario } from '@linearbits/plugin-sdk/course-toolkit';

export const realWorldScenarios: readonly CourseRealWorldScenario[] = [
    {
      id: 'scenario-containerd-supervision',
      title: 'Container Process Lifecycle & Deterministic Descriptor Cleanup',
      system: 'Docker / containerd',
      domain: 'Cloud Infrastructure & Linux Containers',
      problem:
        'Spawning thousands of short-lived container shims leaks pipes, namespaces, and mount descriptors if any intermediate setup step fails partway through.',
      courseConcept: 'Explicit (value, error) contracts + immediate LIFO defer cleanup stacks',
      architectureMove:
        'Acquire each pipe/socket, check err != nil immediately, register a paired defer cleanup closure gated by a success flag, and wrap failure context with fmt.Errorf("%w", err).',
      metrics: [
        'Zero file-descriptor leaks across partial startup failures',
        'LIFO teardown releases child mounts before parent namespaces',
      ],
      itemIds: ['go-tiny-io-errors-tests', 'go-tiny-method-sets-interfaces'],
    },
    {
      id: 'scenario-k8s-informer-workqueue',
      title: 'Deduplicating Controller Reconcile Storms',
      system: 'Kubernetes client-go Workqueue',
      domain: 'Cluster Orchestration',
      problem:
        'A burst of 50 pod-status updates for the same Namespace/Name key would trigger 50 redundant API-server reconciles if queued naively.',
      courseConcept: 'Zero-size map[Key]struct{} dirty/processing sets + FIFO slice queue',
      architectureMove:
        'Combine a FIFO slice queue of comparable NamespaceName struct keys with map[Key]struct{} dirty and processing sets under a sync.Mutex so duplicate keys coalesce in O(1).',
      metrics: [
        '10x–50x reduction in duplicate reconcile passes during rollouts',
        '0-byte value overhead in dirty/processing membership sets',
      ],
      itemIds: ['go-tiny-sets-frequency-nested-maps', 'go-tiny-deterministic-map-keys', 'go-tiny-head-index-queue'],
    },
    {
      id: 'scenario-prometheus-tsdb-slices',
      title: 'Low-GC Time-Series Label & Sample Ingestion',
      system: 'Prometheus TSDB',
      domain: 'Observability & Metrics Storage',
      problem:
        'Ingesting millions of (timestamp, float64) samples per second stalls on GC pauses if scrapers allocate fresh slices and share mutable subslice capacity across series.',
      courseConcept: 'make([]T, 0, cap) pre-sizing + s[:len:len] capacity isolation + binary search',
      architectureMove:
        'Reuse pre-sized byte/sample buffers via slices reset to s[:0], isolate exported label sub-slices with three-index s[i:j:j] bounds, and locate series postings via monotonic sort.Search.',
      metrics: [
        'Sub-millisecond GC pause times at millions of active series',
        'Eliminates accidental cross-series backing-array overwrites',
      ],
      itemIds: ['go-tiny-slice-make-append-copy', 'go-tiny-full-slice-capacity', 'go-tiny-binary-search-bounds'],
    },
    {
      id: 'scenario-etcd-raft-determinism',
      title: 'Deterministic State-Machine Snapshots & Batched Log Appends',
      system: 'etcd / CockroachDB Raft',
      domain: 'Distributed Consensus Databases',
      problem:
        'Replicas computing snapshots or conflict ranges over Go maps diverge in checksums if iteration order leaks into serialized bytes.',
      courseConcept: 'Sorted map key extraction + comparable composite struct keys + strings.Builder',
      architectureMove:
        'Materialize and sort map keys before emitting snapshot frames, key in-memory latches by comparable struct coordinates, and serialize frames in one pre-grown buffer pass.',
      metrics: [
        'Bit-for-bit identical replica snapshot digests across every node',
        'Single-allocation batch serialization on Raft commit paths',
      ],
      itemIds: ['go-tiny-deterministic-map-keys', 'go-tiny-sort-apis', 'go-tiny-strings-builder'],
    },
    {
      id: 'scenario-caddy-http-cancellation',
      title: 'Zero-Leak Reverse Proxy Fan-Out Under Client Disconnects',
      system: 'Caddy / Go net/http',
      domain: 'Edge Proxies & Web Servers',
      problem:
        'When an HTTP client disconnects after 50ms, upstream health/backend goroutines writing to unbuffered channels block forever and exhaust memory.',
      courseConcept: 'Buffered result channels + WaitGroup worker coordination',
      architectureMove:
        'Size single-response worker channels to buffer length 1 (or select on request context Done) and pass loop backend targets explicitly into worker closures.',
      metrics: [
        'Zero orphaned goroutines under aggressive timeout/disconnect load',
        'Predictable memory ceiling proportional to active requests',
      ],
      itemIds: ['go-tiny-waitgroup-fan-in', 'go-tiny-closures-captured-state'],
    },
    {
      id: 'scenario-esbuild-parallel-ast',
      title: 'Saturating All CPU Cores While Emitting Deterministic Bundles',
      system: 'esbuild',
      domain: 'Compilers & Build Tooling',
      problem:
        'Parsing and printing thousands of modules concurrently finishes in arbitrary thread order, yet the output bundle and source maps must be byte-for-byte reproducible.',
      courseConcept: 'Indexed WaitGroup worker pool + single-pass byte/string builders',
      architectureMove:
        'Assign each module a dense integer index, run a bounded sync.WaitGroup worker pool writing each module’s pre-sized builder buffer into results[moduleIdx], and concatenate in index order.',
      metrics: [
        '10x–100x faster bundling than single-threaded JS bundlers',
        '100% deterministic bundle output across parallel runs',
      ],
      itemIds: ['go-tiny-waitgroup-fan-in', 'go-tiny-strings-builder', 'ext-go-batch-checksums'],
    },
  ];
