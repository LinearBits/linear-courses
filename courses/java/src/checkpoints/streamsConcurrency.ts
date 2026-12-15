import type { ChapterCheckpoint } from './types.js';

export const streamsConcurrencyCheckpoints = [
  {
    topicId: "java-streams-generics-concurrency",
    id: "java-streams-generics-concurrency-checkpoint",
    title: "Streams, Generics & Concurrency checkpoint",
    summary: "Check generic bounds and wildcards, stream results and order, future ordering, pool shutdown, and lost updates.",
    contentVersion: "1.0.0",
    learningObjectives: [
      "Declare bounded generic methods and choose wildcards that accept the lists callers pass.",
      "Predict stream, future, and shared-counter results, and pick the update that cannot be lost.",
    ],
    questions: [
      {
        id: "java-streams-generics-concurrency-bound",
        prompt: "Which signature lets maxOf(Arrays.asList(4, 9, 2)) compile while its body calls value.compareTo(best)?",
        choices: [
          { label: "static <T> T maxOf(List<T> values)" },
          { label: "static <T extends Comparable<Object>> T maxOf(List<T> values)" },
          { label: "static <T extends Comparable<T>> T maxOf(List<T> values)", correct: true },
          { label: "static Object maxOf(List<Object> values)" },
        ],
        explain: "A bare T offers only Object methods, so compareTo needs a bound. Integer implements Comparable<Integer>, not Comparable<Object>, and a List<Integer> is not a List<Object>, so only the T extends Comparable<T> bound fits.",
      },
      {
        id: "java-streams-generics-concurrency-invariance",
        prompt: "Given static double total(List<Number> values) and a List<Integer> named counts, what happens on total(counts)?",
        choices: [
          { label: "It compiles, because Integer is a subclass of Number" },
          { label: "It does not compile: List<Integer> is not a List<Number>", correct: true },
          { label: "It compiles but then throws a ClassCastException at run time" },
          { label: "It compiles once every element is autoboxed again" },
        ],
        explain: "Generic types are invariant: List<Integer> is not a subtype of List<Number>, even though Integer is a Number. Declaring the parameter as List<? extends Number> accepts both lists for reading.",
      },
      {
        id: "java-streams-generics-concurrency-pipeline",
        prompt: "What does this print? System.out.println(Arrays.asList(\"b\", \"a\", \"c\").stream().filter(s -> !s.equals(\"a\")).map(String::toUpperCase).collect(Collectors.toList()));",
        choices: [
          { label: "[C, B]" },
          { label: "[b, c]" },
          { label: "[A]" },
          { label: "[B, C]", correct: true },
        ],
        explain: "filter drops \"a\" and keeps the others in encounter order, then map uppercases each survivor. Collectors.toList() keeps that order, so the list is [B, C].",
      },
      {
        id: "java-streams-generics-concurrency-grouping-order",
        prompt: "Why pass TreeMap::new to Collectors.groupingBy before printing the grouped map?",
        choices: [
          { label: "Without a map factory, groupingBy does not compile" },
          { label: "The default map has no promised order; TreeMap sorts keys", correct: true },
          { label: "TreeMap makes groupingBy spread its work over several threads" },
          { label: "TreeMap removes repeated values from every group list" },
        ],
        explain: "The two-argument groupingBy builds a HashMap, whose iteration order is unspecified. Supplying TreeMap::new keeps the keys sorted, so the printed output is the same on every run.",
      },
      {
        id: "java-streams-generics-concurrency-future-order",
        prompt: "Four tasks are submitted and part 2 finishes first. The loop then calls get() on the futures in submission order. In which order are the results printed?",
        choices: [
          { label: "Part 2 first, then the others as they finish" },
          { label: "In a different random order on every run" },
          { label: "Part 0, then 1, 2 and 3: submission order", correct: true },
          { label: "Only part 0, since get() skips finished tasks" },
        ],
        explain: "get() waits for its own task and returns at once if that task is already done. Calling it on the futures in submission order prints part 0, 1, 2 and 3 whatever order the workers finish in.",
      },
      {
        id: "java-streams-generics-concurrency-shutdown",
        prompt: "A program submits tasks to Executors.newFixedThreadPool(3), prints each result with get(), and never calls shutdown(). What happens?",
        choices: [
          { label: "It prints the results, then the JVM keeps running", correct: true },
          { label: "It prints the results and exits as soon as main returns" },
          { label: "get() throws because the pool is still open" },
          { label: "No task starts until shutdown() is called" },
        ],
        explain: "A fixed pool's worker threads are non-daemon threads that wait for more work, so they keep the JVM alive after main returns. Call shutdown() in a finally block so they can exit.",
      },
      {
        id: "java-streams-generics-concurrency-lost-update",
        prompt: "Four threads each run hits.put(page, hits.getOrDefault(page, 0) + 1) once on a shared ConcurrentHashMap, starting from no entry. Which final counts are possible?",
        choices: [
          { label: "Only 4, because the map is thread-safe" },
          { label: "Any value from 1 to 4", correct: true },
          { label: "Only 0, because the map rejects races" },
          { label: "Any value from 0 to 8" },
        ],
        explain: "Each call is safe on its own, but the get and the put are two steps. Several threads can read the same old count and write the same new one, so between 1 and 4 updates survive. merge(page, 1, Integer::sum) always gives 4.",
      },
      {
        id: "java-streams-generics-concurrency-record",
        prompt: "Linear Pad runs Java 15, where record Point(int x, int y) {} is not runnable. Which Java 15 code gives the same data carrier?",
        choices: [
          { label: "An interface Point with two default methods named x and y" },
          { label: "An enum Point with constants named x and y" },
          { label: "A final class with final fields, constructor and getters", correct: true },
          { label: "A raw Object[] that holds x and y in order" },
        ],
        explain: "A record generates final fields, a constructor, accessors, equals, hashCode and toString. On Java 15 you write that final class by hand, adding equals and hashCode when points are used as map keys.",
      },
    ],
  },
] satisfies readonly ChapterCheckpoint[];
