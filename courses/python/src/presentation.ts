import type { AuthoredCourseNavigation } from '@linearbits/sdk/course-authoring';

export const presentation = {
  "summary": "Tiny Python code shapes that combine into full algorithms and data structures.",
  "accent": {
    "c1": "#3776ab",
    "c2": "#ffd343"
  },
  "chapters": {
    "python-values-types": {
      "description": "Begin with a complete Python script and one sorted shelf of the values and containers reused by algorithms. Learn name binding, numeric behavior, sentinel choices, and type hints without mistaking annotations for runtime enforcement.",
      "icon": "Type"
    },
    "python-lists-grids": {
      "description": "Use Python lists as dynamic sequences, stacks, rows, and algorithm workspaces while keeping aliases visible. Practice safe grid construction, slicing, shallow copying, indexed mutation, and prefix accumulation without sharing unintended nested rows.",
      "icon": "Table"
    },
    "python-dicts-sets": {
      "description": "Build Python dictionaries for lookup, counting, grouping, and memoization, and sets for fast membership. Use get, defaultdict, and setdefault deliberately while keeping mutable default values and hashable-key requirements in view.",
      "icon": "Hash"
    },
    "python-control-flow": {
      "description": "Combine Python conditions, range loops, direct iteration, enumeration, and comprehensions into compact readable shapes. Apply those forms to two-pointer and sliding-window scans while preserving the order of boundary checks and updates.",
      "icon": "Workflow"
    },
    "python-functions-recursion": {
      "description": "Define Python function boundaries with clear parameters, return values, unpacking, and optional type hints. Then pair every recursive call with a base case and add closures or caching only when shared state or repeated subproblems justify them.",
      "icon": "Braces"
    },
    "python-classes-references": {
      "description": "Copy the smallest Python class needed for a tree node, linked node, trie node, or traversal state. Track shared references and None checks carefully, then use dataclasses or protocols when they clarify stored data or expected behavior.",
      "icon": "Shapes"
    },
    "python-stacks-queues": {
      "description": "Use a list for LIFO work and collections.deque for efficient FIFO operations at both ends. Practice conditional append and popleft steps, breadth-first frontiers, and the monotonic removal rule behind fast window queries.",
      "icon": "Layers"
    },
    "python-sorting-searching": {
      "description": "Express Python ordering with key functions and tuple tie-breakers before scanning the sorted result. Use bisect helpers or a manual half-open binary search while checking insertion points before indexing the sequence.",
      "icon": "ArrowDownUp"
    },
    "python-heaps-union-find": {
      "description": "Use heapq directly for a min-heap and negate priorities for a separate max-heap facet. Add tuple tie-breakers when values share a priority, then pair the heap snippets with path compression and union by size.",
      "icon": "Triangle"
    },
    "python-graphs-traversal": {
      "description": "Represent Python graphs with adjacency lists and choose deque-driven BFS or recursive DFS for the required order. Reuse visited sets, distance arrays, indegrees, and direction tuples across graph and grid traversals.",
      "icon": "Network"
    },
    "python-dp-backtracking": {
      "description": "Store Python dynamic-programming results in lists, dictionaries, or a cached recursive function that matches the state shape. For backtracking, append a choice, recurse, copy completed paths, and pop before the next branch.",
      "icon": "GitBranch"
    },
    "python-bits-math-strings": {
      "description": "Combine Python masks, XOR, digit carry, and arbitrary-precision integers with explicit invariants. Distinguish Unicode text from encoded bytes, parse inputs deliberately, and use exceptions or assertions for truly exceptional states.",
      "icon": "Sigma"
    },
    "python-iterators-resources": {
      "description": "Produce values lazily with generators and the iterator protocol, release resources reliably with with-statements and contextlib, and wrap functions with decorators that keep their metadata through functools.wraps.",
      "icon": "Waves"
    },
    "python-async-typing-packaging": {
      "description": "Run cooperative asyncio tasks that switch only at await, describe reusable code with TypeVar generics that checkers verify, and isolate each project in a virtual environment declared by pyproject.toml.",
      "icon": "Blocks"
    }
  }
} satisfies AuthoredCourseNavigation;
