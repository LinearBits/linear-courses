import type { CourseRealWorldScenario } from '@linearbits/plugin-sdk/course-toolkit';

export const realWorldScenarios: readonly CourseRealWorldScenario[] = [
    {
      id: 'kafka-batch-deque-zero-copy',
      title: 'Producer RecordAccumulator Batching Without Per-Message Node Churn',
      system: 'Apache Kafka',
      domain: 'Distributed Event Streaming',
      problem:
        'Ingesting millions of producer records per second per broker caused severe young-generation GC pauses when per-message linked nodes and boxed metadata were allocated on heap.',
      courseConcept: 'ArrayDeque Ring Frontier + Pooled Byte Batches',
      architectureMove:
        'Kafka batches records per topic-partition inside an ArrayDeque<ProducerBatch> backed by a pooled BufferPool of fixed-size ByteBuffers, amortizing network I/O and eliminating LinkedList node churn.',
      metrics: ['Zero per-record Node allocs', 'O(1) batch append/poll', 'Sub-2ms p99 GC pause under load'],
      itemIds: ['java-micro-deque-both-ends', 'java-micro-conditional-arraydeque-queue'],
    },
    {
      id: 'netty-pooled-bytebuf',
      title: 'Arena-Pooled ByteBuf Slabs vs Ephemeral byte[] Allocation',
      system: 'Netty',
      domain: 'High-Throughput RPC & Gateways',
      problem:
        'Allocating fresh byte[] and String wrappers per HTTP/gRPC frame saturated memory bandwidth and triggered frequent minor GC cycles at 500k+ RPS.',
      courseConcept: 'Primitive Array Reuse & Explicit Index Windows',
      architectureMove:
        'Netty slices readerIndex/writerIndex windows over pooled slab buffers (PooledByteBufAllocator), separating capacity from active readable bounds just like explicit half-open array ranges.',
      metrics: ['>70% reduction in Eden allocation rate', 'Zero-copy slice views via readerIndex/writerIndex'],
      itemIds: ['java-micro-arrays-grids', 'java-micro-primitives-references-wrappers'],
    },
    {
      id: 'lucene-cassandra-bitsets',
      title: 'Inverted-Index Filter Intersections with Word-Packed BitSets',
      system: 'Apache Lucene & Cassandra',
      domain: 'Search Engines & Storage',
      problem:
        'Intersecting multi-clause search filters across millions of document IDs using HashSet<Integer> consumed 20–36 bytes per ID and stalled CPU pipelines on pointer chasing.',
      courseConcept: 'BitSet 64-Bit Word Algebra & Compact Primitive Arrays',
      architectureMove:
        'Dense postings blocks use FixedBitSet (64-bit long[] words with Long.bitCount POPCNT intrinsics) while sparse blocks use sorted short[] arrays (Roaring bitmaps), shrinking memory >10x.',
      metrics: ['64 doc IDs intersected per CPU cycle', '10–30x smaller heap footprint vs HashSet<Integer>'],
      itemIds: ['java-micro-bitset-compact-state', 'java-micro-bits-wide-arithmetic'],
    },
    {
      id: 'concurrenthashmap-striped-bins',
      title: 'Lock-Free Reads & Treeified Collision Bins in High-QPS Caches',
      system: 'JDK ConcurrentHashMap / High-QPS Services',
      domain: 'Service Metadata & Routing',
      problem:
        'Global synchronized maps serialized 64+ request threads, while adversarial or poorly hashed keys degraded O(1) hash chains into O(n) scans.',
      courseConcept: 'Hash Bucket Spreading, Comparable Fallback & Atomic Merge',
      architectureMove:
        'Volatile reads traverse bins without locks, CAS/per-bin locking scopes writes to a single bucket, and bins exceeding 8 nodes convert into Red-Black TreeBins using Comparable tie-breakers.',
      metrics: ['Lock-free O(1) volatile reads', 'O(log n) worst-case bin lookup under hash flooding'],
      itemIds: ['java-micro-map-crud-defaults', 'java-micro-safe-comparator-chaining'],
    },
    {
      id: 'spring-jackson-allocation-profiling',
      title: 'Eliminating String += and Autoboxing Hotspots in JSON Serialization',
      system: 'Spring Boot & Jackson',
      domain: 'Web APIs & Telemetry',
      problem:
        'JFR allocation profiles on high-volume REST endpoints frequently reveal >40% of heap traffic coming from accidental loop String concatenation and boxed Map<String, Integer> counters.',
      courseConcept: 'StringBuilder Reuse & Unboxed Primitive Accumulators',
      architectureMove:
        'Jackson recycles segmented char[]/byte[] TextBuffers per thread and streams primitive ints/longs directly without Integer.valueOf boxing.',
      metrics: ['O(n) linear serialization', '3–5x lower GC allocation bytes/request'],
      itemIds: ['java-micro-unicode-builders-parsing', 'java-micro-primitives-references-wrappers'],
    },
    {
      id: 'lmax-disruptor-ring-buffer',
      title: 'Pre-Allocated Power-of-Two Ring Buffer with Bitmask Indexing',
      system: 'LMAX Disruptor',
      domain: 'Low-Latency Financial Matching',
      problem:
        'Bounded queues using locks and node allocations suffered microsecond-to-millisecond tail-latency spikes from OS thread wakeups, cache-line bouncing, and GC.',
      courseConcept: 'Circular Array Indexing (seq & (size - 1)) & Mutating Pre-Allocated State',
      architectureMove:
        'A power-of-two Object[] pre-populates reusable event objects at startup; producers and consumers advance monotonic long sequences mapped via sequence & indexMask with zero runtime heap allocation.',
      metrics: ['25M+ messages/sec on single thread', 'Zero steady-state heap allocations'],
      itemIds: ['java-micro-deque-both-ends', 'java-micro-object-reference-identity'],
    },
  ];
