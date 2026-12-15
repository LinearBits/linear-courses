import type { AuthoredCourseNavigation } from '@linearbits/sdk/course-authoring';

export const presentation = {
  "summary": "Tiny Go code shapes that combine into full algorithms and data structures.",
  "accent": {
    "c1": "#00add8",
    "c2": "#007d9c"
  },
  "chapters": {
    "go-values-types": {
      "summary": "A variable shelf, constants, zero values, conversions, and type inference.",
      "description": "Start from one sorted shelf of the scalar, container, pointer, and state declarations reused across the solution bank. Then learn how zero values, constants, and explicit conversions determine what each shape stores.",
      "icon": "Type"
    },
    "go-arrays-slices": {
      "summary": "Fixed arrays, dynamic slices, multidimensional data, and copying.",
      "description": "Arrays own fixed-size storage while slices describe a window over a backing array. Master length, capacity, append, copy, aliasing, and multidimensional layouts before using slices as algorithm workspaces.",
      "icon": "Table"
    },
    "go-maps-sets": {
      "summary": "Key-value lookup, counting, membership, and set patterns.",
      "description": "Use Go maps for lookup, counting, grouping, and set membership while respecting the value-plus-ok access form. Understand nil maps, deletion, unordered iteration, and which types are valid comparable keys.",
      "icon": "Hash"
    },
    "go-control-flow": {
      "summary": "Conditions, loops, range, switch, two pointers, and sliding windows.",
      "description": "Go expresses repetition with one flexible for statement and keeps branching compact with short declarations and switch. Apply those forms to index loops, range iteration, two pointers, and sliding windows without losing boundary invariants.",
      "icon": "Workflow"
    },
    "go-functions-recursion": {
      "summary": "Signatures, multiple returns, closures, recursion, and helper functions.",
      "description": "Functions define explicit input and output contracts, including multiple returns and first-class closures. Build recursive solutions from a terminating base case and a smaller subproblem, then recognize when a helper or iterative form is safer.",
      "icon": "Braces"
    },
    "go-structs-pointers": {
      "summary": "Bare tree nodes, linked structures, methods, and pointer updates.",
      "description": "Copy the bare binary-tree node before adding traversal logic, then use the same pointer rules for linked lists and tries. Structs group state, while pointer receivers make mutations persist.",
      "icon": "Shapes"
    },
    "go-stacks-queues": {
      "summary": "Conditional push/pop, LIFO stacks, FIFO queues, and efficient queue heads.",
      "description": "Practice the two guarded BFS moves: pop only while work exists and push only when a state is new. Then build stacks, indexed queues, and monotonic deques from the same small slice operations.",
      "icon": "Layers"
    },
    "go-sorting-searching": {
      "summary": "Go sort helpers, custom ordering, binary search, and bounds.",
      "description": "Use Go sorting helpers and comparator functions to put data in the order an algorithm needs. Then express binary-search predicates with precise lower and upper bounds, checking the returned insertion point before indexing.",
      "icon": "ArrowDownUp"
    },
    "go-heaps-union-find": {
      "summary": "Separate min/max heaps, priority queues, disjoint sets, and path compression.",
      "description": "Learn min-heap and max-heap as separate runnable facets whose only structural difference is the priority comparison. Pair them with union-find’s parent, size, and path-compression invariants.",
      "icon": "Triangle"
    },
    "go-graphs-traversal": {
      "summary": "Adjacency structures, BFS, DFS, visited state, and topological order.",
      "description": "Represent graphs with adjacency lists, then choose BFS for level order and unweighted distance or DFS for recursive structure. Mark visited state at the correct moment and track indegrees or post-order when dependencies require a topological order.",
      "icon": "Network"
    },
    "go-dp-backtracking": {
      "summary": "Memoization, tables, choice trees, pruning, and undo steps.",
      "description": "Dynamic programming stores reusable subproblem answers, while backtracking explores and reverses choices in a decision tree. In Go, choose table and memo shapes deliberately, copy slices only when a result must outlive later mutations, and always undo branch state.",
      "icon": "GitBranch"
    },
    "go-bits-math-strings": {
      "summary": "Bit operations, numeric helpers, byte and rune handling, and parsing.",
      "description": "Combine Go’s bit operators and numeric helpers with careful overflow and sign reasoning. For text, choose byte indexing for encoded bytes or rune iteration for Unicode characters, then parse with explicit error handling.",
      "icon": "Sigma"
    },
    "go-concurrency-testing": {
      "summary": "Channels, select, mutexes, context cancellation, and table-driven tests.",
      "description": "Hand values between goroutines with channels, wait on several at once with select, and guard shared maps with a mutex. Stop work cleanly with context cancellation and deadlines, then prove behavior with table-driven tests from the testing package, all on Go 1.16.",
      "icon": "Cpu"
    }
  }
} satisfies AuthoredCourseNavigation;
