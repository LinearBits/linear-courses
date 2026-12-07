import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';
import { javaProgram } from './javaProgram.js';

export const classesReferencesTopic: MicroCodingTopicSpec = {
    id: 'java-classes-references',
    title: 'Classes & References',
    summary: 'Object identity, bare trees, linked lists, tries, interfaces, and comparators.',
  };

export const classesReferencesLessons: MicroCodingLessonSpec[] = [
  {
    id: 'java-micro-object-reference-identity',
    topicId: 'java-classes-references',
    title: 'Object references preserve identity across aliases',
    summary:
      'Construct mutable objects, share references, copy values, and compare identity with value equality.',
    estimatedMinutes: 7,
    tags: ['class', 'reference', 'identity'],
    intro:
      'A class groups fields and behavior behind an object reference. Two variables may reference one object, while a constructor call creates a distinct identity even when the fields initially match.',
    syntax: [
      ['`Point point = new Point(1, 2);`', 'Construct an object.'],
      ['`Point alias = point;`', 'Share the same object identity.'],
      ['`Point copy = new Point(point.x, point.y);`', 'Create a separate object.'],
      ['`alias == point`', 'Compare reference identity.'],
    ],
    code: javaProgram(
      `
    static final class Point {
        int x;
        int y;
        Point(int x, int y) {
            this.x = x;
            this.y = y;
        }
    }

    public static void main(String[] args) {
        Point point = new Point(1, 2);
        Point alias = point;
        Point copy = new Point(point.x, point.y);
        alias.x = 5;

        System.out.println(point.x + " " + alias.x + " " + copy.x);
        System.out.println(point == alias);
        System.out.println(point == copy);
    }
`,
    ),
    expectedStdout: '5 5 1\ntrue\nfalse\n',
    challenge:
      'Implement `equals` and `hashCode`, then compare value equality separately from identity.',
    seenIn:
      'tree and graph nodes, mutable state objects, caches, linked structures, and identity-based visited sets',
    variations: [
      'Make fields final for immutable value objects.',
      'Use a copy constructor when independent state is required.',
      'Override equals and hashCode when value-based collection membership is intended.',
    ],
    warning: '`==` compares object identity, not field-by-field value equality.',
    keyPoints: [
      'A reference names an object rather than containing all of its fields inline.',
      'Aliases observe mutations to the same object.',
      'A new constructor call creates a distinct identity.',
    ],
  },
  {
    id: 'java-micro-bare-binary-tree',
    topicId: 'java-classes-references',
    title: 'Tree: the bare-bone node',
    summary:
      'Define only a value and two child references, then connect three nodes before adding traversal logic.',
    estimatedMinutes: 7,
    tags: ['tree', 'node', 'references'],
    intro:
      'A binary tree begins with one tiny recursive shape: each node stores a value and references to optional left and right nodes. Build that shape first; traversal is a separate facet.',
    syntax: [
      ['`static class TreeNode`', 'Nest the node type in the runnable Main class.'],
      ['`TreeNode left;`', 'Reference the optional left child.'],
      ['`TreeNode right;`', 'Reference the optional right child.'],
      ['`root.left = new TreeNode(1);`', 'Connect a child node.'],
    ],
    code: javaProgram(
      `
    static final class TreeNode {
        int value;
        TreeNode left;
        TreeNode right;
        TreeNode(int value) { this.value = value; }
    }

    public static void main(String[] args) {
        TreeNode root = new TreeNode(2);
        root.left = new TreeNode(1);
        root.right = new TreeNode(3);

        System.out.println(root.left.value + " " + root.value + " " + root.right.value);
    }
`,
    ),
    expectedStdout: '1 2 3\n',
    challenge:
      'Add a left child under node 1, then print that new leaf through the root reference.',
    seenIn:
      'binary-tree traversal, search trees, path sums, serialization, and recursive divide-and-conquer',
    variations: [
      'Add a parent reference only when upward traversal is required.',
      'Store metadata such as height or size when updates maintain it.',
      'Use an iterative stack when recursion depth may be large.',
    ],
    warning: 'A missing child is null; every traversal must check before dereferencing it.',
    keyPoints: [
      'A tree is recursive because child fields have the same node type.',
      'Construction and traversal are separate code facets.',
      'The same node shape supports later BFS, DFS, and recursive traversal lessons.',
    ],
  },
  {
    id: 'java-micro-linked-list-surgery',
    topicId: 'java-classes-references',
    title: 'Linked lists change by rewiring saved references',
    summary:
      'Save the next node before reversing one link, then advance through the original chain.',
    estimatedMinutes: 8,
    tags: ['linked-list', 'references', 'reversal'],
    intro:
      'A linked-list update changes references rather than moving values. Save the untouched suffix first, redirect the current link, and then advance both working references.',
    syntax: [
      ['`ListNode next = current.next;`', 'Save the remaining original chain.'],
      ['`current.next = previous;`', 'Reverse one link.'],
      ['`previous = current;`', 'Advance the completed prefix.'],
      ['`current = next;`', 'Continue through the saved suffix.'],
    ],
    code: javaProgram(
      `
    static final class ListNode {
        int value;
        ListNode next;
        ListNode(int value) { this.value = value; }
    }

    static ListNode reverse(ListNode head) {
        ListNode previous = null;
        ListNode current = head;
        while (current != null) {
            ListNode next = current.next;
            current.next = previous;
            previous = current;
            current = next;
        }
        return previous;
    }

    public static void main(String[] args) {
        ListNode head = new ListNode(1);
        head.next = new ListNode(2);
        head.next.next = new ListNode(3);

        for (ListNode node = reverse(head); node != null; node = node.next) {
            System.out.print(node.value);
            System.out.print(node.next == null ? "\\n" : " ");
        }
    }
`,
    ),
    expectedStdout: '3 2 1\n',
    challenge: 'Reverse only the first two nodes and reconnect the untouched suffix.',
    seenIn:
      'list reversal, cycle detection, merge operations, deletion, partitioning, and dummy-head construction',
    variations: [
      'Use a dummy node to simplify insertion or deletion at the head.',
      'Use slow and fast references to find a midpoint or cycle.',
      'Reverse recursively only when the input depth is safe for the call stack.',
    ],
    warning: 'Overwriting `current.next` before saving it loses the rest of the original chain.',
    keyPoints: [
      'Save the next reference before rewiring the current node.',
      'The previous reference is the head of the reversed prefix.',
      'Linked-list algorithms manipulate connections, not indexes.',
    ],
  },
  {
    id: 'java-micro-trie-map-children',
    topicId: 'java-classes-references',
    title: 'A trie descends through character-to-node maps',
    summary:
      'Create missing child nodes during insertion and follow existing edges during exact and prefix search.',
    estimatedMinutes: 8,
    tags: ['trie', 'map', 'string'],
    intro:
      'A trie node stores outgoing character edges and an end marker. Insertion creates missing nodes; search descends without mutation and distinguishes a full word from a valid prefix.',
    syntax: [
      ['`Map<Character, Node> children`', 'Store outgoing character edges.'],
      ['`computeIfAbsent(ch, key -> new Node())`', 'Create a missing path segment.'],
      ['`node = node.children.get(ch)`', 'Descend along an existing edge.'],
      ['`node.end = true`', 'Mark the end of a complete word.'],
    ],
    code: javaProgram(
      `
    static final class Trie {
        static final class Node {
            Map<Character, Node> children = new HashMap<>();
            boolean end;
        }

        private final Node root = new Node();

        void insert(String word) {
            Node node = root;
            for (char ch : word.toCharArray()) {
                node = node.children.computeIfAbsent(ch, ignored -> new Node());
            }
            node.end = true;
        }

        boolean search(String word) {
            Node node = descend(word);
            return node != null && node.end;
        }

        boolean startsWith(String prefix) {
            return descend(prefix) != null;
        }

        private Node descend(String text) {
            Node node = root;
            for (char ch : text.toCharArray()) {
                node = node.children.get(ch);
                if (node == null) return null;
            }
            return node;
        }
    }

    public static void main(String[] args) {
        Trie trie = new Trie();
        trie.insert("code");
        System.out.println(trie.search("code"));
        System.out.println(trie.search("cod"));
        System.out.println(trie.startsWith("cod"));
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: 'true\nfalse\ntrue\n',
    challenge:
      'Add deletion that removes unused nodes without breaking a longer word sharing the prefix.',
    seenIn:
      'dictionary search, autocomplete, word grids, prefix scoring, filesystem paths, and spell checking',
    variations: [
      'Use a fixed child array for a small known alphabet.',
      'Store a word or index at terminal nodes when search must recover payloads.',
      'Track prefix counts when insertion and deletion need frequency queries.',
    ],
    warning:
      'A reachable prefix is not automatically a complete stored word; check the end marker.',
    keyPoints: [
      'Each trie edge consumes one character.',
      'Insertion creates nodes while search only follows them.',
      'The terminal marker distinguishes words from prefixes.',
    ],
  },
  {
    id: 'java-micro-interfaces-comparators',
    topicId: 'java-classes-references',
    title: 'Interfaces expose behavior; comparators choose order',
    summary:
      'Implement a small capability interface and compose an overflow-safe ordering for objects.',
    estimatedMinutes: 8,
    tags: ['interface', 'comparator', 'sorting'],
    intro:
      'An interface names behavior callers need without fixing the implementing class. A comparator is a focused ordering strategy; compose comparisons instead of subtracting values that could overflow.',
    syntax: [
      ['`class Candidate implements Scored`', 'Promise the interface behavior.'],
      ['`int score()`', 'Implement the required method.'],
      ['`Comparator.comparingInt(Candidate::score)`', 'Order through a numeric accessor.'],
      ['`.reversed().thenComparing(...)`', 'Reverse priority and break ties.'],
    ],
    code: javaProgram(
      `
    interface Scored {
        int score();
    }

    static final class Candidate implements Scored {
        final String name;
        final int score;

        Candidate(String name, int score) {
            this.name = name;
            this.score = score;
        }

        public int score() { return score; }
        public String toString() { return name + ":" + score; }
    }

    public static void main(String[] args) {
        List<Candidate> candidates = new ArrayList<>(Arrays.asList(
            new Candidate("Ada", 7),
            new Candidate("Lin", 9),
            new Candidate("Bo", 7)
        ));
        candidates.sort(
            Comparator.comparingInt(Candidate::score)
                .reversed()
                .thenComparing(candidate -> candidate.name)
        );
        System.out.println(candidates);
    }
`,
      ['java.util.*'],
    ),
    expectedStdout: '[Lin:9, Ada:7, Bo:7]\n',
    challenge:
      'Add a second implementation of `Scored` and write a method that accepts either implementation.',
    seenIn:
      'priority queues, custom sorting, strategy objects, callbacks, mocks, and domain boundaries',
    variations: [
      'Use `Comparable` when a type has one natural ordering.',
      'Use separate comparators when callers need several valid orderings.',
      'Compose `nullsFirst` or `nullsLast` only when null is part of the data contract.',
    ],
    warning:
      'Comparator subtraction can overflow and violate ordering; use `Integer.compare` or comparator factories.',
    keyPoints: [
      'Interfaces let consumers depend on behavior rather than construction details.',
      'Comparators keep ordering policy separate from stored data.',
      'Tie-breakers make output deterministic when primary priorities match.',
    ],
  },
];
