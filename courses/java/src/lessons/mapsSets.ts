import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';
import { javaProgram } from './javaProgram.js';

export const mapsSetsTopic: MicroCodingTopicSpec = {
    id: 'java-maps-sets',
    title: 'Maps & Sets',
    summary: 'Lookup, defaults, counting, grouping, membership, and nested collections.',
  };

export const mapsSetsLessons: MicroCodingLessonSpec[] = [
  {
    id: 'java-micro-map-crud-defaults',
    topicId: 'java-maps-sets',
    title: 'Map CRUD becomes counting and grouping',
    summary:
      'Insert, look up, merge counts, create grouped values, and remove keys with explicit defaults.',
    estimatedMinutes: 8,
    tags: ['map', 'hashmap', 'frequency'],
    intro:
      'Java maps expose a small set of operations that cover most algorithm uses. `getOrDefault` supplies a read fallback, `merge` updates counts, and `computeIfAbsent` creates a nested collection exactly when its key first appears.',
    syntax: [
      ['`map.put(key, value)`', 'Insert or replace one mapping.'],
      ['`map.getOrDefault(key, fallback)`', 'Read with an explicit missing value.'],
      ['`counts.merge(key, 1, Integer::sum)`', 'Increment a frequency.'],
      [
        '`groups.computeIfAbsent(key, k -> new ArrayList<>())`',
        'Initialize nested storage lazily.',
      ],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        Map<String, Integer> counts = new HashMap<>();
        counts.put("go", 1);
        counts.merge("java", 1, Integer::sum);
        counts.merge("java", 1, Integer::sum);

        Map<Integer, List<String>> byLength = new HashMap<>();
        byLength.computeIfAbsent(4, ignored -> new ArrayList<>()).add("java");
        byLength.computeIfAbsent(4, ignored -> new ArrayList<>()).add("code");

        int missing = counts.getOrDefault("python", 0);
        counts.remove("go");
        System.out.println(counts.get("java") + " " + missing);
        System.out.println(byLength.get(4));
        System.out.println(counts.containsKey("go"));
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '2 0\n[java, code]\nfalse\n',
    challenge:
      'Replace the integer count with a list of positions and append each repeated word index.',
    seenIn:
      'frequency tables, complements, last-seen indexes, grouped anagrams, adjacency maps, and memoization',
    variations: [
      'Use `TreeMap` when keys must be traversed in sorted order.',
      'Use `LinkedHashMap` when insertion or access order is part of the contract.',
      'Use `EnumMap` when every key belongs to one enum type.',
    ],
    warning:
      '`get` returning null cannot distinguish a missing key from a key explicitly mapped to null; use `containsKey` when that distinction matters.',
    keyPoints: [
      'Map operations make lookup state explicit.',
      'Merge expresses frequency updates without a separate presence branch.',
      'Compute-if-absent safely initializes nested mutable collections.',
    ],
  },
  {
    id: 'java-micro-sets-frequency-groups',
    topicId: 'java-maps-sets',
    title: 'Sets answer membership while maps retain counts',
    summary:
      'Deduplicate values with a set and group repeated words through nested collection values.',
    estimatedMinutes: 7,
    tags: ['set', 'frequency', 'grouping'],
    intro:
      'A set stores membership without an associated payload. Use it when only presence matters; switch to a map when duplicates need counts, positions, or grouped values.',
    syntax: [
      ['`seen.add(value)`', 'Insert and report whether the value was new.'],
      ['`seen.contains(value)`', 'Test membership.'],
      ['`counts.merge(value, 1, Integer::sum)`', 'Count repeated values.'],
      ['`Map<String, List<String>>`', 'Associate each key with a group.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        String[] words = {"go", "java", "go", "goal"};
        Set<String> seen = new HashSet<>();
        Map<String, Integer> counts = new HashMap<>();
        Map<Character, List<String>> groups = new HashMap<>();

        for (String word : words) {
            seen.add(word);
            counts.merge(word, 1, Integer::sum);
            groups.computeIfAbsent(word.charAt(0), ignored -> new ArrayList<>()).add(word);
        }

        System.out.println(seen.contains("java"));
        System.out.println(counts.get("go"));
        System.out.println(groups.get('j'));
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: 'true\n2\n[java]\n',
    challenge:
      'Group the words by length and print only lengths whose group contains more than one word.',
    seenIn:
      'visited states, duplicate detection, frequency questions, grouping, graph traversal, and sliding windows',
    variations: [
      'Use `LinkedHashSet` when first-seen order must be preserved.',
      'Use a boolean array instead of a set for a small dense integer universe.',
      'Use `Collections.newSetFromMap(new IdentityHashMap<>())` for identity-based node membership.',
    ],
    warning:
      'Mutable objects make dangerous hash keys when fields used by equals or hashCode change after insertion.',
    keyPoints: [
      'A set is the clearest shape for yes-or-no membership.',
      'A map retains information such as counts or grouped values.',
      'Choose the smallest state shape that preserves the algorithm invariant.',
    ],
  },
  {
    id: 'java-micro-compute-merge-maps',
    topicId: 'java-maps-sets',
    title: 'ComputeIfAbsent and merge update grouped maps in one lookup',
    summary:
      'Build sparse adjacency tables and auto-pruning sliding-window counts without double lookups.',
    estimatedMinutes: 8,
    tags: ['map', 'computeifabsent', 'merge', 'adjacency'],
    intro:
      '`computeIfAbsent` returns the existing bucket or creates one on first touch, eliminating check-then-put boilerplate for labeled graphs. `merge` combines an incoming delta with the stored value and deletes the key automatically when the remapping lambda returns `null`.',
    syntax: [
      [
        '`graph.computeIfAbsent(u, k -> new ArrayList<>()).add(v)`',
        'Append an outgoing edge in one lookup.',
      ],
      ['`indegree.putIfAbsent(u, 0)`', 'Ensure source-only vertices appear in the degree map.'],
      ['`indegree.merge(v, 1, Integer::sum)`', 'Increment a target vertex indegree.'],
      [
        '`window.merge(key, -1, (a, b) -> a + b == 0 ? null : a + b)`',
        'Decrement a count and evict zero-count keys.',
      ],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        String[][] edges = {{"auth", "db"}, {"auth", "cache"}, {"api", "auth"}};
        Map<String, List<String>> graph = new LinkedHashMap<>();
        Map<String, Integer> indegree = new LinkedHashMap<>();

        for (String[] edge : edges) {
            graph.computeIfAbsent(edge[0], k -> new ArrayList<>()).add(edge[1]);
            indegree.putIfAbsent(edge[0], 0);
            indegree.merge(edge[1], 1, Integer::sum);
        }

        Map<String, Integer> window = new HashMap<>();
        window.merge("db", 1, Integer::sum);
        window.merge("db", -1, (oldVal, delta) -> oldVal + delta == 0 ? null : oldVal + delta);

        System.out.println(graph.get("auth"));
        System.out.println(indegree);
        System.out.println(window.size());
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '[db, cache]\n{auth=1, db=1, cache=1, api=0}\n0\n',
    challenge:
      'Track out-degrees alongside in-degrees and print the single vertex whose in-degree is zero.',
    seenIn:
      'string-keyed topological sorts, sliding-window distinct counts, anagram indices, and sparse coordinate maps',
    variations: [
      'Use `LinkedHashMap` when vertex insertion order should stay deterministic.',
      'Use `computeIfPresent` when updates apply only to keys already tracked.',
      'Return `null` from `compute` or `merge` to remove stale entries cleanly.',
    ],
    warning:
      'Never insert or remove other keys inside the `computeIfAbsent` lambda on the same `HashMap`; mutating the map during computation throws `ConcurrentModificationException`.',
    keyPoints: [
      'ComputeIfAbsent initializes and returns a nested list in a single hash probe.',
      'Returning null from merge deletes zeroed counters so map.size() equals active distinct keys.',
      'Seed source vertices with putIfAbsent(u, 0) before scanning indegrees for topological roots.',
    ],
  },
  {
    id: 'java-micro-treemap-navigable-bounds',
    topicId: 'java-maps-sets',
    title: 'TreeMap answers floor and ceiling bounds on sorted keys',
    summary:
      'Maintain dynamic sorted keys and query nearest neighbors with floorEntry, ceilingEntry, and subMap.',
    estimatedMinutes: 8,
    tags: ['treemap', 'navigablemap', 'bounds', 'ordered-map'],
    intro:
      'When keys arrive and depart dynamically, sorting an array on every query is too slow. `TreeMap` and `TreeSet` maintain balanced red-black tree order so `floorEntry`, `ceilingEntry`, and `subMap` answer predecessor, successor, and range views in logarithmic time.',
    syntax: [
      ['`NavigableMap<Integer, String> map = new TreeMap<>();`', 'Keep keys sorted dynamically.'],
      ['`map.floorEntry(target)`', 'Greatest entry with key <= target, or null.'],
      ['`map.ceilingEntry(target)`', 'Least entry with key >= target, or null.'],
      ['`map.subMap(lo, true, hi, true)`', 'Live sorted view over an inclusive key range.'],
    ],
    code: javaProgram(
      `
    public static void main(String[] args) {
        NavigableMap<Integer, String> schedule = new TreeMap<>();
        schedule.put(540, "standup");
        schedule.put(630, "design");
        schedule.put(780, "review");

        Map.Entry<Integer, String> before = schedule.floorEntry(650);
        Map.Entry<Integer, String> after = schedule.ceilingEntry(650);
        NavigableMap<Integer, String> midday = schedule.subMap(600, true, 800, true);

        System.out.println(before.getKey() + ":" + before.getValue());
        System.out.println(after.getKey() + ":" + after.getValue());
        System.out.println(midday.keySet());
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '630:design\n780:review\n[630, 780]\n',
    challenge:
      'Switch to strict neighbors with `lowerEntry(630)` and `higherEntry(630)` and predict both printed keys.',
    seenIn:
      'calendar booking, active interval sweeps, stock price floors, time-based key-value stores, and sliding medians',
    variations: [
      'Use `lowerKey` and `higherKey` when strict `<` and `>` bounds are required.',
      'Use `TreeSet` when sorted keys need no associated value.',
      'Use `pollFirstEntry()` and `pollLastEntry()` as a double-ended priority structure.',
    ],
    warning:
      '`floorEntry` and `ceilingEntry` return `null` when no key satisfies the bound, and natural-order `TreeMap` throws `NullPointerException` if you insert a `null` key.',
    keyPoints: [
      'Floor and ceiling include exact key matches; lower and higher exclude them.',
      'Every neighbor lookup, insertion, and removal runs in O(log n) time.',
      'Always null-check the returned Map.Entry before reading getKey() or getValue().',
    ],
  },
];
