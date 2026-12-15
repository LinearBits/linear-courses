import type { NotebookLessonContent } from '../notebookTypes.js';

/** Notebook dressing for the Streams, Generics & Concurrency lessons. */
export const JAVA_MICRO_CONCURRENCY_1: Record<string, NotebookLessonContent> = {
  'java-micro-generic-classes-methods': {
    definition: {
      keyword: 'GENERICS',
      examples: [
        'class Pair<A, B> { ... }',
        '<T extends Comparable<T>> T maxOf(...)',
        'List<? extends Number> values',
      ],
    },
    anatomy: {
      title: 'Anatomy of a generic class and method',
      lines: [
        { code: 'static final class Pair<A, B> {', note: 'two type slots', tone: 'pink' },
        { code: '  private final A first;', note: 'typed by the caller', tone: 'blue' },
        { code: '}' },
        {
          code: 'static <T extends Comparable<T>> T maxOf(List<T> v)',
          note: 'bound unlocks compareTo',
          tone: 'orange',
        },
        { code: '  if (value.compareTo(best) > 0) best = value;', note: 'legal only via bound', tone: 'green' },
        { code: 'static double total(List<? extends Number> v)', note: 'read any Number list', tone: 'purple' },
      ],
      caption: 'Type parameters are checked at compile time and erased at run time.',
    },
    nestedCircles: {
      title: 'Which lists total() accepts',
      outer: 'List<? extends Number>',
      chain: ['List<Integer>', 'List<Double>'],
      aside: 'List<Object> rejected',
      caption: 'The wildcard admits a list of any Number subtype, for reading only.',
    },
    comic: {
      title: 'The list that was not a List<Number>',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'static double total(List<Number> v)',
          output: 'total(counts) → incompatible types',
          bubble: 'Integer IS a Number, so List<Integer> must be a List<Number>!',
        },
        {
          speaker: 'b',
          mood: 'happy',
          code: 'static double total(List<? extends Number> v)',
          output: '6.0 0.75',
          bubble: 'Generic lists are invariant: ? extends Number reads both lists safely.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why can maxOf call value.compareTo(best)?',
          choices: [
            'Every Java object has compareTo',
            'The bound T extends Comparable<T> guarantees it',
            'The diamond operator adds the method',
            'It is resolved by a cast at run time',
          ],
          answerIndex: 1,
          explanation:
            'A bare T only offers Object methods; the Comparable bound is what makes compareTo available.',
        },
        {
          prompt: 'Which call compiles with static double total(List<Number> values)?',
          choices: [
            'total(counts), where counts is a List<Integer>',
            'total(weights), where weights is a List<Double>',
            'total(numbers), where numbers is a List<Number>',
            'All three compile',
          ],
          answerIndex: 2,
          explanation:
            'Generic types are invariant: only a List<Number> fits. Accept List<? extends Number> to take the others.',
        },
        {
          prompt: 'What does maxOf(Arrays.asList("pear", "apple", "fig")) return?',
          choices: ['apple', 'fig', 'pear', 'It does not compile'],
          answerIndex: 2,
          explanation: 'String implements Comparable<String>, and "pear" sorts last alphabetically.',
        },
      ],
    },
  },
  'java-micro-stream-pipelines-collectors': {
    definition: {
      keyword: 'STREAM PIPELINE',
      examples: [
        'words.stream().filter(...)',
        '.map(String::toUpperCase)',
        '.collect(Collectors.toList())',
      ],
    },
    anatomy: {
      title: 'Anatomy of a stream pipeline',
      lines: [
        { code: 'words.stream()', note: 'source: nothing runs yet', tone: 'pink' },
        { code: '  .filter(word -> word.length() == 4)', note: 'lazy: keep matches', tone: 'blue' },
        { code: '  .map(String::toUpperCase)', note: 'lazy: transform', tone: 'orange' },
        { code: '  .collect(Collectors.toList());', note: 'terminal: runs it all', tone: 'green' },
        {
          code: 'groupingBy(key, TreeMap::new, counting())',
          note: 'sorted keys, counts',
          tone: 'purple',
        },
      ],
      caption: 'Intermediate steps only describe the work; the terminal step pulls each element through.',
    },
    verbFlow: {
      title: 'Each word through the pipeline',
      format: 'filter(len == 4) → map(upper)',
      verbs: [
        { verb: 'tree', value: 'len 4', render: 'TREE', tone: 'green' },
        { verb: 'graph', value: 'len 5', render: 'dropped', tone: 'pink' },
        { verb: 'heap', value: 'len 4', render: 'HEAP', tone: 'green' },
      ],
      output: '[TREE, HEAP, TRIE]',
      caption: 'Only elements that pass filter ever reach map.',
    },
    comic: {
      title: 'The map that shuffled the report',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'groupingBy(w -> w.charAt(0), counting())',
          output: 'order depends on HashMap buckets',
          bubble: 'groupingBy counts by letter. The keys come out sorted, right?',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'groupingBy(w -> w.charAt(0), TreeMap::new, counting())',
          output: '{d=1, g=1, h=1, s=1, t=2}',
          bubble: 'The default map is a HashMap with no promised order. Pass TreeMap::new.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'When does the lambda inside filter first run?',
          choices: [
            'When filter is called',
            'When the terminal operation such as collect runs',
            'When stream() is called',
            'Never: filter only checks types',
          ],
          answerIndex: 1,
          explanation: 'Intermediate operations are lazy; a terminal operation pulls elements through the pipeline.',
        },
        {
          prompt: 'Which call collects a Stream<String> into a List<String> on Java 15?',
          choices: [
            'stream.toList()',
            'stream.asList()',
            'stream.collect(Collectors.toList())',
            'List.from(stream)',
          ],
          answerIndex: 2,
          explanation:
            'stream.toList() arrived in Java 16 and is not runnable in Linear Pad (Java 15 runner); Collectors.toList() works on 15.',
        },
        {
          prompt: 'What does IntStream.rangeClosed(1, 5).reduce(1, (a, b) -> a * b) return?',
          choices: ['120', '15', '24', '1'],
          answerIndex: 0,
          explanation: 'rangeClosed includes 5, and folding from 1 multiplies 1 · 2 · 3 · 4 · 5 = 120.',
        },
      ],
    },
  },
  'java-micro-executor-futures': {
    definition: {
      keyword: 'EXECUTOR + FUTURE',
      examples: [
        'Executors.newFixedThreadPool(3)',
        'Future<Long> f = pool.submit(task);',
        'f.get()',
        'pool.shutdown();',
      ],
    },
    anatomy: {
      title: 'Anatomy of a fan-out and fan-in',
      lines: [
        { code: 'ExecutorService pool = Executors.newFixedThreadPool(3);', note: 'three workers', tone: 'pink' },
        { code: 'parts.add(pool.submit(() -> sumRange(from, from + 25)));', note: 'returns at once', tone: 'blue' },
        { code: 'for (Future<Long> part : parts) {', note: 'submission order', tone: 'orange' },
        { code: '  long value = part.get();', note: 'waits for that task', tone: 'green' },
        { code: '}' },
        { code: 'finally { pool.shutdown(); }', note: 'let threads exit', tone: 'purple' },
      ],
      caption: 'Tasks may finish in any order; reading futures in order keeps the output fixed.',
    },
    comic: {
      title: 'The program that never ended',
      panels: [
        {
          speaker: 'a',
          mood: 'happy',
          code: 'pool.submit(task); System.out.println(f.get());',
          output: 'total 4950 … (process keeps running)',
          bubble: 'All my results printed, so the program is done!',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'finally { pool.shutdown(); }',
          output: 'total 4950 (process exits)',
          bubble: 'The pool threads were still waiting for work. Shut the pool down!',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'What does pool.submit(() -> sumRange(0, 25)) return?',
          choices: [
            'The long 300, after the task finishes',
            'A Future that will hold the result',
            'A new Thread that has not started',
            'Nothing: submit is void',
          ],
          answerIndex: 1,
          explanation: 'submit returns a Future immediately; get() later waits for and returns the value.',
        },
        {
          prompt: 'Tasks finish in the order 3, 1, 4, 2. In which order does the lab print the parts?',
          choices: ['3, 1, 4, 2', 'Random on every run', 'By size of the result', '1, 2, 3, 4'],
          answerIndex: 3,
          explanation: 'The loop calls get() on futures in submission order, waiting where needed.',
        },
        {
          prompt: 'A task throws IllegalStateException. Where does the caller see it?',
          choices: [
            'Immediately, from submit',
            'Never: pool threads swallow it',
            'From get(), wrapped in ExecutionException',
            'From shutdown()',
          ],
          answerIndex: 2,
          explanation: 'The exception is stored in the Future and rethrown by get() as ExecutionException.',
        },
      ],
    },
  },
  'java-micro-synchronized-concurrent-maps': {
    definition: {
      keyword: 'THREAD-SAFE UPDATE',
      examples: [
        'synchronized void increment()',
        'atomic.incrementAndGet()',
        'hits.merge(page, 1, Integer::sum)',
      ],
    },
    anatomy: {
      title: 'Anatomy of three safe counters',
      lines: [
        { code: 'synchronized void increment() {', note: 'one thread at a time', tone: 'pink' },
        { code: '  value++;', note: 'read, add, write', tone: 'blue' },
        { code: '}' },
        { code: 'atomic.incrementAndGet();', note: 'one atomic step', tone: 'orange' },
        { code: 'hits.merge(page, 1, Integer::sum);', note: 'atomic per key', tone: 'green' },
        { code: 'pool.awaitTermination(5, TimeUnit.SECONDS);', note: 'wait, then read', tone: 'purple' },
      ],
      caption: 'Every shared update is either locked, atomic, or a single map operation.',
    },
    comic: {
      title: 'The vanishing page views',
      panels: [
        {
          speaker: 'a',
          mood: 'smug',
          code: 'hits.put(page, hits.getOrDefault(page, 0) + 1);',
          output: '{blog=3, docs=4, home=7}',
          bubble: 'ConcurrentHashMap is thread-safe, so get then put must be safe too.',
        },
        {
          speaker: 'b',
          mood: 'worried',
          code: 'hits.merge(page, 1, Integer::sum);',
          output: '{blog=4, docs=4, home=8}',
          bubble: 'Two threads read the same old count. merge does read and write as one step.',
        },
      ],
    },
    quiz: {
      questions: [
        {
          prompt: 'Why can an unguarded value++ lose updates across threads?',
          choices: [
            'It is a read, an add and a write that can interleave',
            'Java caches ints per thread forever',
            'The ++ operator is not allowed in lambdas',
            'Only static fields are visible to other threads',
          ],
          answerIndex: 0,
          explanation: 'Two threads can both read 5 and both write 6, so one increment disappears.',
        },
        {
          prompt: 'Which update of a ConcurrentHashMap<String, Integer> is atomic for one key?',
          choices: [
            'map.put(k, map.get(k) + 1)',
            'if (!map.containsKey(k)) map.put(k, 1)',
            'map.merge(k, 1, Integer::sum)',
            'map.put(k, map.getOrDefault(k, 0) + 1)',
          ],
          answerIndex: 2,
          explanation: 'merge reads and writes the key in one operation; the other three read first and write later, so another thread can update the key in between.',
        },
        {
          prompt: 'Four workers each call increment() 1000 times on one synchronized Counter. What does get() return after awaitTermination?',
          choices: ['Anywhere from 1000 to 4000', '1000', '4000', '4'],
          answerIndex: 2,
          explanation: 'synchronized lets one thread at a time run increment, so no update is lost.',
        },
      ],
    },
  },
};
