import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/sdk/micro-coding-authoring';
import { javaProgram } from './javaProgram.js';

export const streamsGenericsConcurrencyTopic: MicroCodingTopicSpec = {
    id: 'java-streams-generics-concurrency',
    title: 'Streams, Generics & Concurrency',
    summary: 'Generic classes and bounded methods, stream pipelines, thread pools with futures, and safe shared state.',
  };

export const streamsGenericsConcurrencyLessons: MicroCodingLessonSpec[] = [
  {
    id: 'java-micro-generic-classes-methods',
    topicId: 'java-streams-generics-concurrency',
    title: 'Generic classes and bounded methods reuse one shape safely',
    summary:
      'Declare a type-parameterized class, bound a generic method by Comparable, and accept read-only inputs with a wildcard.',
    estimatedMinutes: 9,
    tags: ['generics', 'type-parameters', 'bounded-types', 'wildcards'],
    intro:
      'A type parameter lets one class or method work for many element types while the compiler still checks every use. `Pair<A, B>` stores two typed values without casts, a bound such as `<T extends Comparable<T>>` lets a method call `compareTo`, and `List<? extends Number>` accepts a list of any numeric subtype for reading.',
    syntax: [
      ['`static final class Pair<A, B> { ... }`', 'Declare a class with two type parameters.'],
      ['`new Pair<>("ada", 91)`', 'Let the diamond infer `Pair<String, Integer>`.'],
      ['`static <T extends Comparable<T>> T maxOf(List<T> values)`', 'Declare a generic method whose type must be comparable.'],
      ['`value.compareTo(best) > 0`', 'Call a method the bound guarantees.'],
      ['`List<? extends Number> values`', 'Read numbers from a list of any Number subtype.'],
    ],
    code: javaProgram(
      `
    static final class Pair<A, B> {
        private final A first;
        private final B second;

        Pair(A first, B second) {
            this.first = first;
            this.second = second;
        }

        A first() {
            return first;
        }

        B second() {
            return second;
        }

        @Override
        public String toString() {
            return "(" + first + ", " + second + ")";
        }
    }

    static <T extends Comparable<T>> T maxOf(List<T> values) {
        T best = values.get(0);
        for (T value : values) {
            if (value.compareTo(best) > 0) best = value;
        }
        return best;
    }

    static double total(List<? extends Number> values) {
        double sum = 0;
        for (Number value : values) sum += value.doubleValue();
        return sum;
    }

    public static void main(String[] args) {
        Pair<String, Integer> score = new Pair<>("ada", 91);
        String name = score.first();
        int points = score.second();
        System.out.println(score + " " + name.length() + " " + (points + 1));

        System.out.println(maxOf(Arrays.asList(4, 9, 2)));
        System.out.println(maxOf(Arrays.asList("pear", "apple", "fig")));

        List<Integer> counts = Arrays.asList(1, 2, 3);
        List<Double> weights = Arrays.asList(0.5, 0.25);
        System.out.println(total(counts) + " " + total(weights));
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '(ada, 91) 3 92\n9\npear\n6.0 0.75\n',
    challenge:
      'Add a generic `minOf` with the same bound, then call it on a list of `Character` values.',
    seenIn:
      'typed result pairs, reusable heaps and caches, comparator helpers, graph edges with weights, and library-style utility methods',
    variations: [
      'A Java 16+ `record Pair<A, B>(A first, B second) {}` writes the constructor, accessors, `equals`, `hashCode` and `toString` for you, but records are not runnable in Linear Pad (Java 15 runner); write the final class by hand, adding `equals` and `hashCode` when pairs become map keys.',
      'Use `Comparator<? super T>` as a parameter when callers should supply the ordering instead of relying on `Comparable`.',
      'Write `List<? super Integer>` for a destination you only add to, and `List<? extends Number>` for a source you only read.',
    ],
    warning:
      'Generics are erased at run time: `new T[n]` and `instanceof List<String>` do not compile, and a `List<Integer>` is not a `List<Number>`, so accept `List<? extends Number>` when you only read.',
    keyPoints: [
      'Type parameters move type checks to compile time and remove casts at every use.',
      'A bound such as `T extends Comparable<T>` is what lets generic code call `compareTo`.',
      'Use `? extends` for inputs you read from and `? super` for outputs you write into.',
    ],
  },
  {
    id: 'java-micro-stream-pipelines-collectors',
    topicId: 'java-streams-generics-concurrency',
    title: 'Stream pipelines filter, map, reduce, and collect',
    summary:
      'Chain lazy intermediate steps, finish with one terminal operation, and pick a collector that fixes the result order.',
    estimatedMinutes: 9,
    tags: ['streams', 'collectors', 'lambdas', 'grouping'],
    intro:
      'A stream describes a pipeline over a source: intermediate steps such as `filter`, `map` and `sorted` are lazy, and one terminal step such as `collect`, `sum` or `reduce` runs them. Primitive streams like `IntStream` avoid boxing, and collectors build lists, joined strings or grouped maps in one pass.',
    syntax: [
      ['`words.stream().filter(w -> w.length() == 4)`', 'Keep only matching elements.'],
      ['`.map(String::toUpperCase)`', 'Transform each element.'],
      ['`.collect(Collectors.toList())`', 'Finish the pipeline into a new list.'],
      ['`IntStream.rangeClosed(1, 5).reduce(1, (a, b) -> a * b)`', 'Fold primitive ints from an identity value.'],
      ['`Collectors.groupingBy(key, TreeMap::new, Collectors.counting())`', 'Count per key in sorted key order.'],
      ['`Collectors.joining(", ", "[", "]")`', 'Join strings with a separator, prefix and suffix.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        List<String> words = Arrays.asList("tree", "heap", "graph", "trie", "deque", "stack");

        List<String> fourLetters = words.stream()
                .filter(word -> word.length() == 4)
                .map(String::toUpperCase)
                .collect(Collectors.toList());
        System.out.println(fourLetters);

        int letters = words.stream().mapToInt(String::length).sum();
        int product = IntStream.rangeClosed(1, 5).reduce(1, (left, right) -> left * right);
        System.out.println(letters + " " + product);

        Map<Character, Long> byInitial = words.stream()
                .collect(Collectors.groupingBy(word -> word.charAt(0), TreeMap::new, Collectors.counting()));
        System.out.println(byInitial);

        String joined = words.stream()
                .filter(word -> word.startsWith("t"))
                .sorted(Comparator.reverseOrder())
                .collect(Collectors.joining(", ", "[", "]"));
        System.out.println(joined);
    }
`,
      ['java.util.*', 'java.util.stream.*'],
    ),
    expectedStdout: '[TREE, HEAP, TRIE]\n27 120\n{d=1, g=1, h=1, s=1, t=2}\n[trie, tree]\n',
    challenge:
      'Group the words by length with `Collectors.toList()` as the downstream collector and predict each bucket.',
    seenIn:
      'frequency tables, grouped reports, top-k summaries, input parsing, and compact transformations before an algorithm runs',
    variations: [
      'Java 16+ adds `stream.toList()`, which is not runnable in Linear Pad (Java 15 runner); use `collect(Collectors.toList())`.',
      'Use `Collectors.summingInt` or `Collectors.mapping` as the downstream collector to total or reshape each group.',
      'Use `mapToInt(...).max()` and read the `OptionalInt` with `orElse` when the stream may be empty.',
    ],
    warning:
      'A stream can run only once, and a plain `groupingBy` returns a `HashMap` whose iteration order is unspecified. Pass `TreeMap::new` when output order matters, and keep lambdas free of side effects.',
    keyPoints: [
      'Intermediate operations are lazy; nothing runs until a terminal operation.',
      'Primitive streams such as IntStream sum and reduce without boxing each value.',
      'The collector decides the result type and, for maps, the key order.',
    ],
  },
  {
    id: 'java-micro-executor-futures',
    topicId: 'java-streams-generics-concurrency',
    title: 'Thread pools run tasks and futures return results in order',
    summary:
      'Submit Callable tasks to a fixed ExecutorService, read each Future in submission order, and always shut the pool down.',
    estimatedMinutes: 10,
    tags: ['concurrency', 'executor-service', 'futures', 'threads'],
    intro:
      'An `ExecutorService` owns a pool of worker threads, so a program submits tasks instead of creating threads by hand. `submit` returns a `Future` at once; `get` waits for that task and returns its value. Reading the futures in the order you submitted them gives deterministic output even when the tasks finish in a different order.',
    syntax: [
      ['`ExecutorService pool = Executors.newFixedThreadPool(3);`', 'Create a pool with three worker threads.'],
      ['`Future<Long> part = pool.submit(() -> sumRange(from, from + 25));`', 'Start a value-returning task.'],
      ['`part.get()`', 'Wait for that task and read its result.'],
      ['`pool.invokeAll(jobs)`', 'Run a list of tasks and wait for all of them.'],
      ['`pool.shutdown();`', 'Stop accepting tasks and let queued ones finish.'],
      ['`pool.awaitTermination(1, TimeUnit.SECONDS)`', 'Wait for the workers to exit.'],
    ],
    code: javaProgram(
      `
    static long sumRange(int from, int to) {
        long total = 0;
        for (int value = from; value < to; value++) total += value;
        return total;
    }

    public static void main(String[] args) throws InterruptedException, ExecutionException {
        ExecutorService pool = Executors.newFixedThreadPool(3);
        try {
            List<Future<Long>> parts = new ArrayList<>();
            for (int start = 0; start < 100; start += 25) {
                final int from = start;
                parts.add(pool.submit(() -> sumRange(from, from + 25)));
            }
            long total = 0;
            for (Future<Long> part : parts) {
                long value = part.get();
                System.out.println("part " + value);
                total += value;
            }
            System.out.println("total " + total);

            List<Callable<String>> jobs = Arrays.asList(() -> "parse", () -> "index", () -> "rank");
            List<String> names = new ArrayList<>();
            for (Future<String> job : pool.invokeAll(jobs)) names.add(job.get());
            System.out.println(names);
        } finally {
            pool.shutdown();
        }
        System.out.println(pool.awaitTermination(1, TimeUnit.SECONDS));
    }
`,
      ['java.util.*', 'java.util.concurrent.*'],
    ),
    expectedStdout: 'part 300\npart 925\npart 1550\npart 2175\ntotal 4950\n[parse, index, rank]\ntrue\n',
    challenge:
      'Split the range into 5 parts of 20 instead of 4 parts of 25 and predict every printed line.',
    seenIn:
      'parallel batch jobs, sharded sums, independent API calls, background indexing, and fan-out/fan-in services',
    variations: [
      'Use `CompletableFuture.supplyAsync(task, pool)` and `join` when results should be chained without blocking in between.',
      'Call `future.get(timeout, unit)` when a slow task must not stall the caller forever.',
      'Use `Executors.newSingleThreadExecutor()` when tasks must run one at a time in submission order.',
    ],
    warning:
      'A pool that is never shut down keeps its non-daemon threads alive, so the program may never exit. Exceptions thrown inside a task stay hidden until `get` rethrows them as `ExecutionException`.',
    keyPoints: [
      'Submit tasks to an ExecutorService instead of creating threads by hand.',
      'Future.get waits for its task, so reading futures in submission order keeps output deterministic.',
      'Shut the pool down in finally so its worker threads can exit.',
    ],
  },
  {
    id: 'java-micro-synchronized-concurrent-maps',
    topicId: 'java-streams-generics-concurrency',
    title: 'Shared state needs synchronized, atomics, or concurrent maps',
    summary:
      'Guard a counter with synchronized, count with AtomicInteger, and update a ConcurrentHashMap atomically with merge.',
    estimatedMinutes: 10,
    tags: ['concurrency', 'synchronized', 'atomics', 'concurrent-hash-map'],
    intro:
      '`count++` is three steps: read, add, write. When several threads interleave those steps, updates are lost. A `synchronized` method lets one thread at a time run it on the same object, `AtomicInteger` performs the whole update as one atomic step, and `ConcurrentHashMap.merge` updates one key atomically without locking the whole map.',
    syntax: [
      ['`synchronized void increment() { value++; }`', 'Allow one thread at a time per object.'],
      ['`AtomicInteger atomic = new AtomicInteger();`', 'Create a lock-free counter.'],
      ['`atomic.incrementAndGet()`', 'Add one atomically and return the new value.'],
      ['`hits.merge(page, 1, Integer::sum)`', 'Insert 1 or add 1 to a key atomically.'],
      ['`pool.execute(() -> { ... })`', 'Run a task that returns no value.'],
    ],
    code: javaProgram(
      `
    static final class Counter {
        private int value;

        synchronized void increment() {
            value++;
        }

        synchronized int get() {
            return value;
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();
        AtomicInteger atomic = new AtomicInteger();
        ConcurrentHashMap<String, Integer> hits = new ConcurrentHashMap<>();
        String[] pages = {"home", "docs", "home", "blog"};

        ExecutorService pool = Executors.newFixedThreadPool(4);
        for (int worker = 0; worker < 4; worker++) {
            pool.execute(() -> {
                for (int round = 0; round < 1000; round++) {
                    counter.increment();
                    atomic.incrementAndGet();
                }
                for (String page : pages) hits.merge(page, 1, Integer::sum);
            });
        }
        pool.shutdown();
        System.out.println(pool.awaitTermination(5, TimeUnit.SECONDS));

        System.out.println(counter.get() + " " + atomic.get());
        System.out.println(new TreeMap<>(hits));
    }
`,
      ['java.util.*', 'java.util.concurrent.*', 'java.util.concurrent.atomic.AtomicInteger'],
    ),
    expectedStdout: 'true\n4000 4000\n{blog=4, docs=4, home=8}\n',
    challenge:
      'Remove `synchronized` from `increment`, run the lab a few times, and explain why the first number can drop below 4000.',
    seenIn:
      'request counters, rate limiters, shared caches, concurrent word counts, and progress tracking in worker pools',
    variations: [
      'Use a `synchronized (lock) { ... }` block to guard only the lines that touch shared state.',
      'Use `LongAdder` instead of `AtomicLong` when many threads update one counter very often.',
      'Use `computeIfAbsent(key, k -> new ConcurrentLinkedQueue<>())` to group values per key from several threads.',
    ],
    warning:
      'A check-then-act sequence such as `hits.put(page, hits.get(page) + 1)` is still a race on a ConcurrentHashMap, because two threads can read the same old value. Use `merge` or `compute` so the read and the write happen as one step.',
    keyPoints: [
      'count++ is a read-modify-write, so concurrent increments can be lost without a guard.',
      'synchronized methods on one object run one thread at a time; AtomicInteger updates without a lock.',
      'ConcurrentHashMap.merge updates one key atomically; separate get and put calls do not.',
    ],
  },
];
