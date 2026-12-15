import type { AuthoredCourseNavigation } from '@linearbits/sdk/course-authoring';

export const presentation = {
  "summary": "Tiny Java code shapes that combine into full algorithms and data structures.",
  "accent": {
    "c1": "#f59e0b",
    "c2": "#b45309"
  },
  "chapters": {
    "java-values-types": {
      "description": "Start with one readable shelf of Java primitives, arrays, collections, and node references. Then distinguish copied primitive values from shared object references while making casts, wrappers, constants, and null behavior explicit.",
      "icon": "Type"
    },
    "java-arrays-lists": {
      "description": "Use arrays for fixed indexed storage and lists when the sequence must grow or shrink. Practice grids, copying, alias-safe updates, prefix accumulation, and the conversions that connect primitive arrays with collection APIs.",
      "icon": "Table"
    },
    "java-maps-sets": {
      "description": "Build Java lookup tables, frequency maps, grouped values, and membership sets with explicit generic types. Learn default-value helpers, nested collection initialization, and the equality rules that determine whether a key behaves predictably.",
      "icon": "Hash"
    },
    "java-control-flow": {
      "description": "Combine Java branches, switch forms, counted loops, enhanced loops, and early exits into small reusable shapes. Apply them to two-pointer and sliding-window scans while keeping every boundary and update order visible.",
      "icon": "Workflow"
    },
    "java-methods-recursion": {
      "description": "Write Java method contracts that make inputs, outputs, mutation, and generic containers clear. Then reduce recursive work to a base case and a smaller call, adding lambdas or memoization only when the problem shape requires them.",
      "icon": "Braces"
    },
    "java-classes-references": {
      "description": "Copy the smallest useful Java class for a tree node, list node, trie node, or traversal state. Track object identity and null references carefully, then use interfaces and comparators to express the behavior an algorithm needs.",
      "icon": "Shapes"
    },
    "java-stacks-queues": {
      "description": "Use ArrayDeque for both LIFO and FIFO work without switching data structures. Practice guarded push and pop operations, breadth-first frontiers, both deque ends, and the monotonic removal rule used by window algorithms.",
      "icon": "Layers"
    },
    "java-sorting-searching": {
      "description": "Sort Java arrays and collections with a comparator that encodes every tie-break explicitly. Then write lower-bound and upper-bound searches with overflow-safe midpoints and validate the returned insertion point before indexing.",
      "icon": "ArrowDownUp"
    },
    "java-heaps-union-find": {
      "description": "Treat Java min-heaps and max-heaps as separate PriorityQueue facets whose comparator determines removal order. Pair those snippets with a compact disjoint-set implementation using parent links, path compression, and union by size.",
      "icon": "Triangle"
    },
    "java-graphs-traversal": {
      "description": "Represent Java graphs with typed adjacency lists and choose a queue or recursive helper to control traversal order. Reuse the same visited, distance, indegree, and grid-direction facets across BFS, DFS, flood fill, and topological sorting.",
      "icon": "Network"
    },
    "java-dp-backtracking": {
      "description": "Store Java dynamic-programming states in arrays or maps sized to the subproblem shape. For backtracking, add one choice, recurse, snapshot completed answers when needed, and undo the same choice before exploring the next branch.",
      "icon": "GitBranch"
    },
    "java-bits-math-strings": {
      "description": "Use Java bit operators and long arithmetic without allowing an intermediate int to overflow first. Choose characters, code points, strings, or encoded bytes deliberately, then parse input and handle exceptional cases explicitly.",
      "icon": "Sigma"
    },
    "java-streams-generics-concurrency": {
      "description": "Write generic classes and bounded methods that the compiler checks for every type, then turn loops into stream pipelines with collectors that fix their output order. Finish by running tasks on a thread pool, reading futures in order, and guarding shared state with synchronized, atomics, or ConcurrentHashMap.merge.",
      "icon": "Cpu"
    }
  }
} satisfies AuthoredCourseNavigation;
