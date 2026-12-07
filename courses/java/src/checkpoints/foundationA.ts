import type { ChapterCheckpoint } from './types.js';

export const foundationACheckpoints = [
  {
    topicId: "java-values-types",
    id: "java-values-types-checkpoint",
    title: "Values & Types checkpoint",
    summary: "Predict how Java copies values, shares references, converts numbers, and names wide constants.",
    contentVersion: "1.0.0",
    learningObjectives: [
      "Predict when assignment copies a primitive value and when it shares an object.",
      "Widen or narrow numbers deliberately before arithmetic can overflow.",
    ],
    questions: [
      {
        id: "java-values-types-division",
        prompt: 'What does this print? System.out.println(7 / 2 + " " + 7 / 2.0);',
        choices: [
          { label: "3.5 3.5" },
          { label: "3 3.5", correct: true },
          { label: "3 3" },
          { label: "3.0 3.5" },
        ],
        explain: "Division runs before string concatenation. 7 / 2 divides two ints and drops the fraction, giving 3. In 7 / 2.0 the double operand promotes 7, so the result is 3.5.",
      },
      {
        id: "java-values-types-copy-or-share",
        prompt: 'What does this print? int a = 5; int b = a; b++; int[] xs = {5}; int[] ys = xs; ys[0]++; System.out.println(a + " " + xs[0]);',
        choices: [
          { label: "6 6" },
          { label: "5 5" },
          { label: "5 6", correct: true },
          { label: "6 5" },
        ],
        explain: "int b = a copies the value 5, so b++ leaves a unchanged. int[] ys = xs copies only the reference, so ys[0]++ changes the one array that xs also names.",
      },
      {
        id: "java-values-types-null-unboxing",
        prompt: "What happens when this runs? List<Integer> scores = new ArrayList<>(); scores.add(null); int first = scores.get(0);",
        choices: [
          { label: "Unboxing the null element throws NullPointerException", correct: true },
          { label: "add(null) throws, because lists reject null elements" },
          { label: "first becomes 0, the default int value" },
          { label: "It fails to compile, because get returns Integer" },
        ],
        explain: "ArrayList accepts null, and get returns that null as an Integer. Assigning it to an int unboxes it, which throws NullPointerException. Check a wrapper for null before using it as a primitive.",
      },
      {
        id: "java-values-types-overflow-before-widening",
        prompt: "What does this print? int big = 2000000000; long total = big * 2; System.out.println(total);",
        choices: [
          { label: "4000000000" },
          { label: "2147483647" },
          { label: "It fails to compile with a lossy-conversion error" },
          { label: "-294967296", correct: true },
        ],
        explain: "big * 2 multiplies two ints, so it overflows to -294967296 before the assignment widens the result to long. Widen an operand first, as in big * 2L or (long) big * 2.",
      },
      {
        id: "java-values-types-long-sentinel",
        prompt: "Which declaration stores 2 to the power 60 as a long sentinel?",
        choices: [
          { label: "static final long INF = 1 << 60;" },
          { label: "static final long INF = (long) (1 << 60);" },
          { label: "static final long INF = 1L << 60;", correct: true },
          { label: "static final int INF = 1 << 60;" },
        ],
        explain: "The left operand's type decides the shift. 1 is an int, so Java uses only the low five bits of the distance: 1 << 60 becomes 1 << 28, which is 268435456, and a later cast cannot restore the lost bits. 1L makes it a long shift.",
      },
    ],
  },
  {
    topicId: "java-arrays-lists",
    id: "java-arrays-lists-checkpoint",
    title: "Arrays & Lists checkpoint",
    summary: "Check fixed arrays, list edits, safe traversal, snapshots, and prefix ranges.",
    contentVersion: "1.0.0",
    learningObjectives: [
      "Edit arrays and lists by index or by value without confusing the two.",
      "Answer half-open range sums from a prefix array with a leading zero.",
    ],
    questions: [
      {
        id: "java-arrays-lists-remove-overloads",
        prompt: "What does this print? List<Integer> xs = new ArrayList<>(Arrays.asList(10, 20, 30)); xs.remove(1); xs.remove(Integer.valueOf(10)); System.out.println(xs);",
        choices: [
          { label: "[20, 30]" },
          { label: "[10, 30]" },
          { label: "[30]", correct: true },
          { label: "It throws IndexOutOfBoundsException" },
        ],
        explain: "remove(1) receives an int, so it removes the element at index 1, which is 20. remove(Integer.valueOf(10)) receives an object, so it removes the value 10. Only 30 is left.",
      },
      {
        id: "java-arrays-lists-jagged-rows",
        prompt: 'What does this print? int[][] grid = new int[3][]; grid[0] = new int[2]; System.out.println(grid.length + " " + grid[0].length + " " + grid[1]);',
        choices: [
          { label: "3 2 0" },
          { label: "3 2 null", correct: true },
          { label: "3 0 null" },
          { label: "It throws NullPointerException" },
        ],
        explain: "new int[3][] creates three row slots that hold null. Only row 0 receives an array, so grid[1] prints as null. Reading grid[1].length would throw, which is why grid code checks each row it reads.",
      },
      {
        id: "java-arrays-lists-remove-while-iterating",
        prompt: "What happens when this runs? List<Integer> xs = new ArrayList<>(Arrays.asList(1, 2, 3, 4)); for (Integer x : xs) if (x % 2 == 0) xs.remove(x);",
        choices: [
          { label: "xs becomes [1, 3]" },
          { label: "It throws ConcurrentModificationException", correct: true },
          { label: "xs becomes [1, 3, 4]" },
          { label: "It fails to compile" },
        ],
        explain: "The enhanced for loop walks the list with an iterator. Removing 2 through the list itself changes the list behind that iterator, so its next step throws. Remove through iterator.remove() instead.",
      },
      {
        id: "java-arrays-lists-prefix-half-open",
        prompt: "What does this print? int[] v = {4, -1, 3, 2}; long[] p = new long[5]; for (int i = 0; i < 4; i++) p[i + 1] = p[i] + v[i]; System.out.println(p[3] - p[1]);",
        choices: [
          { label: "4" },
          { label: "6" },
          { label: "5" },
          { label: "2", correct: true },
        ],
        explain: "p is [0, 4, 3, 6, 8], and p[r] - p[l] sums the half-open range [l, r). So p[3] - p[1] is v[1] + v[2] = -1 + 3 = 2.",
      },
      {
        id: "java-arrays-lists-snapshot",
        prompt: "What does this print? List<Integer> path = new ArrayList<>(); List<List<Integer>> saved = new ArrayList<>(); path.add(1); saved.add(path); saved.add(new ArrayList<>(path)); path.add(2); System.out.println(saved);",
        choices: [
          { label: "[[1], [1]]" },
          { label: "[[1, 2], [1, 2]]" },
          { label: "[[1, 2], [1]]", correct: true },
          { label: "[[1], [1, 2]]" },
        ],
        explain: "saved.add(path) stores a reference to the live list, so the first entry shows the later add(2). The copy constructor took a snapshot while path held only 1.",
      },
    ],
  },
  {
    topicId: "java-maps-sets",
    id: "java-maps-sets-checkpoint",
    title: "Maps & Sets checkpoint",
    summary: "Check counting, grouping, membership tests, and the key rules behind Java maps.",
    contentVersion: "1.0.0",
    learningObjectives: [
      "Count and group values with merge, getOrDefault, and computeIfAbsent.",
      "Use set membership and exact key types to avoid silent lookup misses.",
    ],
    questions: [
      {
        id: "java-maps-sets-merge-count",
        prompt: `What does this print? Map<Character, Integer> counts = new HashMap<>(); for (char c : "banana".toCharArray()) counts.merge(c, 1, Integer::sum); System.out.println(counts.get('a') + " " + counts.getOrDefault('z', 0));`,
        choices: [
          { label: "3 null" },
          { label: "3 0", correct: true },
          { label: "1 0" },
          { label: "6 0" },
        ],
        explain: "merge stores 1 for a new key and adds 1 to an existing count, so 'a' reaches 3. getOrDefault returns its fallback 0 for the missing 'z' without storing anything.",
      },
      {
        id: "java-maps-sets-first-repeat",
        prompt: "Which loop body returns the first word that appears a second time, using an empty Set<String> seen?",
        choices: [
          { label: "if (seen.add(word)) return word;" },
          { label: "seen.add(word); if (seen.contains(word)) return word;" },
          { label: "if (seen.size() > 1) return word; seen.add(word);" },
          { label: "if (!seen.add(word)) return word;", correct: true },
        ],
        explain: "add returns false when the word is already present, so !seen.add(word) is true exactly at the first repeat. The contains version returns the very first word, because contains is true right after add.",
      },
      {
        id: "java-maps-sets-getordefault-group",
        prompt: "Words are grouped with groups.getOrDefault(word.length(), new ArrayList<>()).add(word); yet groups stays empty. Why?",
        choices: [
          { label: "getOrDefault returns the new list without storing it", correct: true },
          { label: "getOrDefault throws when the key is missing" },
          { label: "add returns false the first time a list is used" },
          { label: "HashMap hands out a copy of each list it stores" },
        ],
        explain: "The fallback list goes back to the caller but never into the map, so each word lands in a list that is then discarded. computeIfAbsent(key, k -> new ArrayList<>()) stores the new list before returning it.",
      },
      {
        id: "java-maps-sets-put-replaces",
        prompt: 'What does this print? Map<String, Integer> lastSeen = new HashMap<>(); String[] words = {"go", "java", "go"}; for (int i = 0; i < words.length; i++) lastSeen.put(words[i], i); System.out.println(lastSeen.get("go") + " " + lastSeen.size());',
        choices: [
          { label: "0 2" },
          { label: "2 3" },
          { label: "2 2", correct: true },
          { label: "0 3" },
        ],
        explain: "put replaces the value of an existing key, so go ends with its last index, 2. Each key appears once in a map, so it holds two entries: go and java.",
      },
      {
        id: "java-maps-sets-key-type",
        prompt: `What does this print? Map<Character, Integer> counts = new HashMap<>(); counts.merge('j', 1, Integer::sum); System.out.println(counts.get("j"));`,
        choices: [
          { label: "1" },
          { label: "null", correct: true },
          { label: "It fails to compile" },
          { label: "It throws ClassCastException" },
        ],
        explain: `get accepts any Object, so passing the String "j" compiles. A String never equals the Character 'j', so the lookup misses and returns null. Look keys up with their exact type: counts.get('j').`,
      },
    ],
  },
] satisfies readonly ChapterCheckpoint[];
