import type {
  MicroCodingLessonSpec,
  MicroCodingTopicSpec,
} from '@linearbits/plugin-sdk/micro-coding-authoring';

export const classesReferencesTopic: MicroCodingTopicSpec = {
    id: 'python-classes-references',
    title: 'Classes & References',
    summary: 'Bare nodes, linked structures, tries, dataclasses, protocols, and shared references.',
  };

export const classesReferencesLessons: MicroCodingLessonSpec[] = [
  {
    id: 'python-micro-objects-share-references',
    topicId: 'python-classes-references',
    title: 'Object variables share references until copied',
    summary: 'Mutate one object through an alias and construct an independent value explicitly.',
    estimatedMinutes: 6,
    tags: ['classes', 'objects', 'references'],
    intro:
      'Assigning an object to another variable shares the same reference. A method mutation is visible through every alias, while constructing a new object creates independent state.',
    syntax: [
      ['`class Counter:`', 'Define a reusable object shape.'],
      ['`self.value = value`', 'Store instance state.'],
      ['`alias = counter`', 'Share one object through another name.'],
      ['`copy = Counter(counter.value)`', 'Construct an independent object.'],
    ],
    code: `class Counter:
    def __init__(self, value: int = 0):
        self.value = value

    def add(self, delta: int) -> None:
        self.value += delta


counter = Counter(5)
alias = counter
alias.add(3)

copy = Counter(counter.value)
copy.add(2)
print(counter.value, copy.value)
`,
    expectedStdout: '8 10\n',
    challenge: 'Put the Counter in a list and show that copying the list still shares the object.',
    seenIn:
      'nodes, mutable domain records, iterators, service objects, caches, and stateful data structures',
    variations: [
      'Use a frozen dataclass for value-like immutable records.',
      'Use `copy.copy` for a shallow object copy when construction is inconvenient.',
      'Use plain functions and dictionaries when a class adds no useful invariant.',
    ],
    warning:
      'Copying a container does not automatically copy the mutable objects stored inside it.',
    keyPoints: [
      'Variables hold references to objects.',
      'Method mutation is visible through every alias.',
      'Independent state requires a new object or an intentional copy.',
    ],
  },
  {
    id: 'python-micro-bare-binary-tree',
    topicId: 'python-classes-references',
    title: 'Tree: the bare-bone node',
    summary: 'Define only a value and optional left and right links, then connect three nodes.',
    estimatedMinutes: 5,
    tags: ['tree', 'node', 'references'],
    facet: 'tree',
    intro:
      'A binary tree starts with one tiny recursive shape. Build the node first; traversal, balancing, and search are separate facets layered on top.',
    syntax: [
      ['`class TreeNode:`', 'Name the recursive node shape.'],
      ['`left: TreeNode | None`', 'Point to an optional left child.'],
      ['`right: TreeNode | None`', 'Point to an optional right child.'],
      ['`root.left = TreeNode(1)`', 'Connect a child through a reference.'],
    ],
    code: `from __future__ import annotations


class TreeNode:
    def __init__(
        self,
        value: int,
        left: TreeNode | None = None,
        right: TreeNode | None = None,
    ):
        self.value = value
        self.left = left
        self.right = right


root = TreeNode(2)
root.left = TreeNode(1)
root.right = TreeNode(3)
print(root.left.value, root.value, root.right.value)
`,
    expectedStdout: '1 2 3\n',
    challenge: 'Add a fourth node as the left child of the node containing 1.',
    seenIn:
      'binary search trees, traversal, recursive divide-and-conquer, heaps represented as nodes, and expression trees',
    variations: [
      'Use `@dataclass` to generate the initializer and representation.',
      'Add a parent reference only when upward navigation is part of the problem.',
      'Use an N-ary `children` list when each node may have more than two children.',
    ],
    warning: 'A missing child is None, so dereference only after a guard proves a node exists.',
    keyPoints: [
      'A bare tree node needs one value and two optional links.',
      'References connect independently constructed nodes.',
      'Traversal behavior does not belong in the minimal storage shape.',
    ],
  },
  {
    id: 'python-micro-linked-list-reversal',
    topicId: 'python-classes-references',
    title: 'Linked lists change one saved link at a time',
    summary: 'Save the next node before reversing the current link.',
    estimatedMinutes: 7,
    tags: ['linked-list', 'pointers', 'reversal'],
    facet: 'linked-list',
    intro:
      'A linked-list update can lose the unvisited suffix unless `next` is saved first. Reversal repeats save, redirect, and advance until the current reference is None.',
    syntax: [
      ['`next_node = current.next`', 'Preserve the remaining list.'],
      ['`current.next = previous`', 'Reverse one link.'],
      ['`previous = current`', 'Advance the completed prefix.'],
      ['`current = next_node`', 'Continue with the saved suffix.'],
    ],
    code: `from __future__ import annotations


class ListNode:
    def __init__(self, value: int, next_node: ListNode | None = None):
        self.value = value
        self.next = next_node


def reverse(head: ListNode | None) -> ListNode | None:
    previous = None
    current = head
    while current is not None:
        next_node = current.next
        current.next = previous
        previous = current
        current = next_node
    return previous


head = ListNode(1, ListNode(2, ListNode(3)))
head = reverse(head)
values = []
while head is not None:
    values.append(head.value)
    head = head.next
print(values)
`,
    expectedStdout: '[3, 2, 1]\n',
    challenge: 'Reverse only the first two nodes, then reconnect the untouched suffix.',
    seenIn:
      'full and partial reversal, list rotation, merge operations, cycle reasoning, and pointer surgery',
    variations: [
      'Use a dummy head to simplify insertion and deletion at the first node.',
      'Use fast and slow references to find a midpoint or cycle.',
      'Use recursion when the depth bound is safely small and the unwind order helps.',
    ],
    warning:
      'Redirecting `current.next` before saving it discards the only reference to the unvisited suffix.',
    keyPoints: [
      'Save the next reference before rewiring.',
      'Previous names the completed reversed prefix.',
      'Current moves through every original node exactly once.',
    ],
  },
  {
    id: 'python-micro-trie-node',
    topicId: 'python-classes-references',
    title: 'Trie nodes descend one character at a time',
    summary: 'Store child links by character and mark complete words separately from prefixes.',
    estimatedMinutes: 8,
    tags: ['trie', 'dict', 'strings'],
    facet: 'trie',
    intro:
      'A trie maps each next character to another node. Insertion follows or creates one edge per character; a terminal flag distinguishes a complete word from a shared prefix.',
    syntax: [
      ['`children: dict[str, TrieNode]`', 'Map a character to its child node.'],
      ['`setdefault(char, TrieNode())`', 'Follow or create one edge.'],
      ['`node.is_end = True`', 'Mark a complete inserted word.'],
      ['`children.get(char)`', 'Descend safely during lookup.'],
    ],
    code: `from __future__ import annotations


class TrieNode:
    def __init__(self):
        self.children: dict[str, TrieNode] = {}
        self.is_end = False


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        node = self.root
        for char in word:
            node = node.children.setdefault(char, TrieNode())
        node.is_end = True

    def search(self, word: str) -> bool:
        node = self.root
        for char in word:
            node = node.children.get(char)
            if node is None:
                return False
        return node.is_end


trie = Trie()
trie.insert("cat")
trie.insert("car")
print(trie.search("cat"), trie.search("ca"), trie.search("car"))
`,
    expectedStdout: 'True False True\n',
    challenge: 'Add `starts_with(prefix)` that succeeds without requiring the terminal flag.',
    seenIn:
      'autocomplete, word search, dictionaries, prefix counting, routing paths, and spell checking',
    variations: [
      'Use a fixed 26-element child list for a guaranteed lowercase English alphabet.',
      'Store a count or complete word at terminal nodes when callers need more than a boolean.',
      'Prune empty non-terminal nodes when deletion must release unused branches.',
    ],
    warning:
      '`setdefault(char, TrieNode())` constructs a temporary node even when the key exists; an explicit branch avoids that extra object.',
    keyPoints: [
      'Each character corresponds to one downward edge.',
      'Shared prefixes reuse the same nodes.',
      'A terminal marker distinguishes a word from a prefix.',
    ],
  },
  {
    id: 'python-micro-dataclass-protocol',
    topicId: 'python-classes-references',
    title: 'Dataclasses store records and protocols name behavior',
    summary: 'Generate record boilerplate and accept any object with the required method.',
    estimatedMinutes: 7,
    tags: ['dataclass', 'protocol', 'interfaces'],
    intro:
      'A dataclass is a concise record, while a Protocol describes behavior structurally. Consumers can depend on a tiny method contract without coupling to one concrete class.',
    syntax: [
      ['`@dataclass`', 'Generate initialization and value-style comparison.'],
      ['`class Scorer(Protocol):`', 'Describe a structural behavior contract.'],
      ['`def score(self) -> int: ...`', 'Declare the required method signature.'],
      ['`def report(value: Scorer)`', 'Accept any compatible object.'],
    ],
    code: `from dataclasses import dataclass
from typing import Protocol


class Scorer(Protocol):
    def score(self) -> int: ...


@dataclass
class Result:
    name: str
    points: int

    def score(self) -> int:
        return self.points


def report(value: Scorer) -> int:
    return value.score()


first = Result("Ada", 9)
second = Result("Ada", 9)
print(f"{first.name}:{report(first)}", first == second)
`,
    expectedStdout: 'Ada:9 True\n',
    challenge: 'Create a different class with `score()` and pass it to report without inheritance.',
    seenIn:
      'priority records, traversal states, parsed values, strategy objects, adapters, and test doubles',
    variations: [
      'Use `@dataclass(frozen=True)` for hashable immutable records.',
      'Use a NamedTuple when tuple behavior and field names are both desirable.',
      'Use an abstract base class when runtime inheritance and shared implementation are required.',
    ],
    warning:
      'Protocols help static checking but do not validate behavior at runtime unless explicitly marked and checked.',
    keyPoints: [
      'Dataclasses remove repetitive record boilerplate.',
      'Protocols describe capability rather than ancestry.',
      'Small consumer-owned contracts keep algorithms loosely coupled.',
    ],
  },
];
