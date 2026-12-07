import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const heapsUnionFindLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s27-min-heap
  "python-micro-min-heap": {
    "game": "heap",
    "animation": {
      "id": "animate",
      "label": "Smallest on top",
      "title": "A min heap keeps the smallest at the root",
      "tone": "teal",
      "body": [
        "A heap is a list read as a tree: index 0 is the root, and index i has children 2i+1 and 2i+2. The rule is [[teal|every parent ≤ its children]], so the smallest value always sits at index 0.",
        "Build a heap from 5 1 3, push 2, then pop until empty. Each push sifts up and each pop sifts down, so values leave in order: 1 2 3 5."
      ],
      "note": "Only the root is guaranteed smallest; the rest of the list is just partly ordered.",
      "scene": {
        "kind": "graph",
        "headline": "Heap list as a tree",
        "nodes": [
          {
            "id": "p0",
            "x": 50,
            "y": 12
          },
          {
            "id": "p1",
            "x": 28,
            "y": 48
          },
          {
            "id": "p2",
            "x": 72,
            "y": 48
          },
          {
            "id": "p3",
            "x": 14,
            "y": 86
          }
        ],
        "edges": [
          {
            "from": "p0",
            "to": "p1"
          },
          {
            "from": "p0",
            "to": "p2"
          },
          {
            "from": "p1",
            "to": "p3"
          }
        ],
        "frames": [
          {
            "hint": "Start from the list 5 1 3 as a tree: index 0 is the root, 1 and 2 its children.",
            "labels": {
              "p0": "5",
              "p1": "1",
              "p2": "3"
            },
            "tags": {
              "p0": "[0]",
              "p1": "[1]",
              "p2": "[2]"
            },
            "nodes": {
              "p0": "current"
            },
            "tones": {
              "p0": "red"
            },
            "hide": [
              "p3"
            ],
            "edges": [
              {
                "from": "p0",
                "to": "p1",
                "tone": "red",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "list",
              "items": [
                "5",
                "1",
                "3"
              ]
            },
            "say": {
              "text": "5 sits above 1: a parent must be ≤ its children.",
              "tone": "red"
            }
          },
          {
            "hint": "Heapify sifts 5 down, swapping with its smaller child 1. Every parent is now ≤ its kids.",
            "labels": {
              "p0": "1",
              "p1": "5",
              "p2": "3"
            },
            "tags": {
              "p0": "[0]",
              "p1": "[1]",
              "p2": "[2]"
            },
            "nodes": {
              "p0": "done"
            },
            "tones": {
              "p0": "teal"
            },
            "hide": [
              "p3"
            ],
            "edges": [
              {
                "from": "p0",
                "to": "p1",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "list",
              "items": [
                "1",
                "5",
                "3"
              ]
            },
            "board": [
              {
                "label": "min",
                "value": "1",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "Push 2: it goes into the next free slot, index 3, as a child of 5.",
            "labels": {
              "p0": "1",
              "p1": "5",
              "p2": "3",
              "p3": "2"
            },
            "tags": {
              "p0": "[0]",
              "p1": "[1]",
              "p2": "[2]",
              "p3": "[3]"
            },
            "nodes": {
              "p3": "frontier"
            },
            "tones": {
              "p3": "orange"
            },
            "edges": [
              {
                "from": "p1",
                "to": "p3",
                "tone": "orange",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "list",
              "items": [
                "1",
                "5",
                "3",
                "2"
              ]
            },
            "board": [
              {
                "label": "pushed",
                "value": "2",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Sift up: 2 < 5, so they swap. Then 2 meets the root 1, which is smaller: stop.",
            "labels": {
              "p0": "1",
              "p1": "2",
              "p2": "3",
              "p3": "5"
            },
            "tags": {
              "p0": "[0]",
              "p1": "[1]",
              "p2": "[2]",
              "p3": "[3]"
            },
            "nodes": {
              "p1": "current"
            },
            "tones": {
              "p1": "orange"
            },
            "edges": [
              {
                "from": "p1",
                "to": "p3",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "p0",
                "to": "p1",
                "tone": "green"
              }
            ],
            "strip": {
              "label": "list",
              "items": [
                "1",
                "2",
                "3",
                "5"
              ]
            },
            "board": [
              {
                "label": "min",
                "value": "1",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "Pop returns the root 1. The last item, 5, moves to the root and sifts down past 2.",
            "labels": {
              "p0": "2",
              "p1": "5",
              "p2": "3"
            },
            "tags": {
              "p0": "[0]",
              "p1": "[1]",
              "p2": "[2]"
            },
            "nodes": {
              "p0": "done"
            },
            "tones": {
              "p0": "teal"
            },
            "hide": [
              "p3"
            ],
            "edges": [
              {
                "from": "p0",
                "to": "p1",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "list",
              "items": [
                "2",
                "5",
                "3"
              ]
            },
            "board": [
              {
                "label": "popped",
                "value": "1",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "Pop returns 2. The last item, 3, takes the root; its child 5 is bigger, so it stays.",
            "labels": {
              "p0": "3",
              "p1": "5"
            },
            "tags": {
              "p0": "[0]",
              "p1": "[1]"
            },
            "nodes": {
              "p0": "done"
            },
            "tones": {
              "p0": "teal"
            },
            "hide": [
              "p2",
              "p3"
            ],
            "strip": {
              "label": "list",
              "items": [
                "3",
                "5"
              ]
            },
            "board": [
              {
                "label": "popped",
                "value": "1 2",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "Pop returns 3, leaving 5 alone; one more pop returns 5. Smallest first: 1 2 3 5.",
            "labels": {
              "p0": "5"
            },
            "tags": {
              "p0": "[0]"
            },
            "nodes": {
              "p0": "done"
            },
            "hide": [
              "p1",
              "p2",
              "p3"
            ],
            "board": [
              {
                "label": "pop order",
                "value": "1 2 3 5",
                "tone": "green"
              }
            ],
            "say": {
              "text": "The heap hands out the smallest every time.",
              "tone": "teal"
            }
          }
        ]
      }
    }
  },
  // s28-max-heap
  "python-micro-max-heap-negation": {
    "game": "heap",
    "animation": {
      "id": "animate",
      "label": "Largest on top",
      "title": "A max heap keeps the largest at the root",
      "tone": "orange",
      "body": [
        "A max heap flips the rule: [[orange|every parent ≥ its children]], so the largest value sits at the root. Push 5 1 3 2, then pop: values leave as 5 3 2 1.",
        "One way to get it from a min heap is to [[purple|negate priorities]]: store -5 for 5. The smallest stored number is then the largest original. The tags show those stored values. Another way is to reverse the comparison."
      ],
      "note": "Negate on the way in and again on the way out, at every boundary, or stored and real priorities get mixed.",
      "scene": {
        "kind": "graph",
        "headline": "Max heap; tags show negated storage",
        "nodes": [
          {
            "id": "p0",
            "x": 50,
            "y": 12
          },
          {
            "id": "p1",
            "x": 28,
            "y": 48
          },
          {
            "id": "p2",
            "x": 72,
            "y": 48
          },
          {
            "id": "p3",
            "x": 14,
            "y": 86
          }
        ],
        "edges": [
          {
            "from": "p0",
            "to": "p1"
          },
          {
            "from": "p0",
            "to": "p2"
          },
          {
            "from": "p1",
            "to": "p3"
          }
        ],
        "frames": [
          {
            "hint": "Push 5, 1, 3. Each parent is ≥ its children, so the largest, 5, sits at the root.",
            "labels": {
              "p0": "5",
              "p1": "1",
              "p2": "3"
            },
            "tags": {
              "p0": "-5",
              "p1": "-1",
              "p2": "-3"
            },
            "nodes": {
              "p0": "done"
            },
            "tones": {
              "p0": "orange"
            },
            "hide": [
              "p3"
            ],
            "strip": {
              "label": "list",
              "items": [
                "5",
                "1",
                "3"
              ]
            },
            "board": [
              {
                "label": "top",
                "value": "5",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Push 2: it lands at index 3 under 1. But 2 > 1 breaks the max-heap rule.",
            "labels": {
              "p0": "5",
              "p1": "1",
              "p2": "3",
              "p3": "2"
            },
            "tags": {
              "p0": "-5",
              "p1": "-1",
              "p2": "-3",
              "p3": "-2"
            },
            "nodes": {
              "p3": "frontier"
            },
            "tones": {
              "p3": "red"
            },
            "edges": [
              {
                "from": "p1",
                "to": "p3",
                "tone": "red",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "list",
              "items": [
                "5",
                "1",
                "3",
                "2"
              ]
            },
            "board": [
              {
                "label": "pushed",
                "value": "2",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Sift up: swap 2 and 1. Then 2 meets the root 5, which is bigger: stop.",
            "labels": {
              "p0": "5",
              "p1": "2",
              "p2": "3",
              "p3": "1"
            },
            "tags": {
              "p0": "-5",
              "p1": "-2",
              "p2": "-3",
              "p3": "-1"
            },
            "nodes": {
              "p1": "current"
            },
            "tones": {
              "p1": "orange"
            },
            "edges": [
              {
                "from": "p1",
                "to": "p3",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "p0",
                "to": "p1",
                "tone": "green"
              }
            ],
            "strip": {
              "label": "list",
              "items": [
                "5",
                "2",
                "3",
                "1"
              ]
            },
            "board": [
              {
                "label": "top",
                "value": "5",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Pop returns 5. The last item, 1, moves to the root, smaller than both children.",
            "labels": {
              "p0": "1",
              "p1": "2",
              "p2": "3"
            },
            "tags": {
              "p0": "-1",
              "p1": "-2",
              "p2": "-3"
            },
            "nodes": {
              "p0": "current"
            },
            "tones": {
              "p0": "red"
            },
            "hide": [
              "p3"
            ],
            "edges": [
              {
                "from": "p0",
                "to": "p1",
                "tone": "red"
              },
              {
                "from": "p0",
                "to": "p2",
                "tone": "red"
              }
            ],
            "strip": {
              "label": "list",
              "items": [
                "1",
                "2",
                "3"
              ]
            },
            "board": [
              {
                "label": "popped",
                "value": "5",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Sift down: swap 1 with its larger child, 3. The root is now 3.",
            "labels": {
              "p0": "3",
              "p1": "2",
              "p2": "1"
            },
            "tags": {
              "p0": "-3",
              "p1": "-2",
              "p2": "-1"
            },
            "nodes": {
              "p0": "done"
            },
            "tones": {
              "p0": "orange"
            },
            "hide": [
              "p3"
            ],
            "edges": [
              {
                "from": "p0",
                "to": "p2",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "list",
              "items": [
                "3",
                "2",
                "1"
              ]
            },
            "board": [
              {
                "label": "popped",
                "value": "5",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Pop returns 3. The last item, 1, goes to the root and swaps with 2. Root: 2.",
            "labels": {
              "p0": "2",
              "p1": "1"
            },
            "tags": {
              "p0": "-2",
              "p1": "-1"
            },
            "nodes": {
              "p0": "done"
            },
            "tones": {
              "p0": "orange"
            },
            "hide": [
              "p2",
              "p3"
            ],
            "edges": [
              {
                "from": "p0",
                "to": "p1",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "list",
              "items": [
                "2",
                "1"
              ]
            },
            "board": [
              {
                "label": "popped",
                "value": "5 3",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Pop returns 2, leaving 1; one more pop returns 1. Largest first: 5 3 2 1.",
            "labels": {
              "p0": "1"
            },
            "tags": {
              "p0": "-1"
            },
            "nodes": {
              "p0": "done"
            },
            "hide": [
              "p1",
              "p2",
              "p3"
            ],
            "board": [
              {
                "label": "pop order",
                "value": "5 3 2 1",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Same heap moves, reversed comparison.",
              "tone": "orange"
            }
          }
        ]
      }
    }
  },
  // s29-union-find
  "python-micro-disjoint-set": {
    "game": "union-find",
    "animation": {
      "id": "animate",
      "label": "Join and compress",
      "title": "Union by size, find with compression",
      "tone": "purple",
      "body": [
        "Each node stores a parent; a node that is its own parent is a [[purple|root]] that names its component. Union joins two roots, hanging the [[orange|smaller]] component under the larger (a tie keeps the left root).",
        "Find climbs parent links to the root. On the way it [[green|compresses]] the path, re-pointing nodes nearer the root, so later finds take fewer hops."
      ],
      "note": "Only a root holds a meaningful size. Always find the root before reading a component size.",
      "scene": {
        "kind": "graph",
        "headline": "union(0,1), union(2,3), union(1,2), find(3)",
        "directed": true,
        "nodes": [
          {
            "id": "0",
            "x": 50,
            "y": 12
          },
          {
            "id": "1",
            "x": 20,
            "y": 50
          },
          {
            "id": "2",
            "x": 80,
            "y": 50
          },
          {
            "id": "3",
            "x": 80,
            "y": 88
          }
        ],
        "edges": [
          {
            "from": "1",
            "to": "0",
            "hidden": true
          },
          {
            "from": "3",
            "to": "2",
            "hidden": true
          },
          {
            "from": "2",
            "to": "0",
            "hidden": true
          },
          {
            "from": "3",
            "to": "0",
            "hidden": true
          }
        ],
        "frames": [
          {
            "hint": "Four nodes, each its own root with size 1: four separate components.",
            "nodes": {
              "0": "frontier",
              "1": "frontier",
              "2": "frontier",
              "3": "frontier"
            },
            "tags": {
              "0": "n=1",
              "1": "n=1",
              "2": "n=1",
              "3": "n=1"
            },
            "strip": {
              "label": "parent",
              "items": [
                "0",
                "1",
                "2",
                "3"
              ]
            },
            "board": [
              {
                "label": "components",
                "value": "4",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "union(0, 1): roots 0 and 1 tie at size 1, so 1 hangs under 0. size[0] = 2.",
            "nodes": {
              "0": "current",
              "1": "visited",
              "2": "frontier",
              "3": "frontier"
            },
            "tags": {
              "0": "n=2",
              "2": "n=1",
              "3": "n=1"
            },
            "edges": [
              {
                "from": "1",
                "to": "0",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "parent",
              "items": [
                "0",
                "0",
                "2",
                "3"
              ]
            },
            "board": [
              {
                "label": "components",
                "value": "3",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "union(2, 3): sizes tie again, so 3 hangs under 2. size[2] = 2.",
            "nodes": {
              "0": "frontier",
              "1": "visited",
              "2": "current",
              "3": "visited"
            },
            "tags": {
              "0": "n=2",
              "2": "n=2"
            },
            "edges": [
              {
                "from": "1",
                "to": "0",
                "tone": "ink"
              },
              {
                "from": "3",
                "to": "2",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "parent",
              "items": [
                "0",
                "0",
                "2",
                "2"
              ]
            },
            "board": [
              {
                "label": "components",
                "value": "2",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "union(1, 2): find(1) climbs to root 0, and 2 is a root. Sizes 2 and 2: 2 goes under 0.",
            "nodes": {
              "0": "current",
              "1": "visited",
              "2": "visited",
              "3": "visited"
            },
            "tags": {
              "0": "n=4"
            },
            "edges": [
              {
                "from": "1",
                "to": "0",
                "tone": "orange",
                "style": "bold"
              },
              {
                "from": "3",
                "to": "2",
                "tone": "ink"
              },
              {
                "from": "2",
                "to": "0",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "parent",
              "items": [
                "0",
                "0",
                "0",
                "2"
              ]
            },
            "board": [
              {
                "label": "components",
                "value": "1",
                "tone": "purple"
              },
              {
                "label": "size[0]",
                "value": "4",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Unequal sizes? The smaller root always goes below.",
              "tone": "orange"
            }
          },
          {
            "hint": "find(3) climbs 3 → 2 → 0: two hops to reach the root.",
            "nodes": {
              "0": "done",
              "1": "dim",
              "2": "visited",
              "3": "current"
            },
            "tags": {
              "0": "root"
            },
            "edges": [
              {
                "from": "1",
                "to": "0",
                "tone": "faint"
              },
              {
                "from": "3",
                "to": "2",
                "tone": "orange",
                "style": "bold"
              },
              {
                "from": "2",
                "to": "0",
                "tone": "orange",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "parent",
              "items": [
                "0",
                "0",
                "0",
                "2"
              ]
            },
            "board": [
              {
                "label": "hops",
                "value": "2",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Path compression: on the way, 3 is re-pointed straight at root 0. parent[3] = 0.",
            "nodes": {
              "0": "done",
              "1": "dim",
              "2": "visited",
              "3": "current"
            },
            "tags": {
              "0": "root"
            },
            "edges": [
              {
                "from": "1",
                "to": "0",
                "tone": "faint"
              },
              {
                "from": "3",
                "to": "2",
                "tone": "red",
                "style": "cross"
              },
              {
                "from": "2",
                "to": "0",
                "tone": "ink"
              },
              {
                "from": "3",
                "to": "0",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "parent",
              "items": [
                "0",
                "0",
                "0",
                "0"
              ]
            },
            "board": [
              {
                "label": "parent[3]",
                "value": "2 → 0",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "find(0) == find(3): both reach root 0, so they share a component of size 4.",
            "nodes": {
              "0": "done",
              "1": "done",
              "2": "done",
              "3": "done"
            },
            "tags": {
              "0": "n=4"
            },
            "edges": [
              {
                "from": "1",
                "to": "0",
                "tone": "green"
              },
              {
                "from": "2",
                "to": "0",
                "tone": "green"
              },
              {
                "from": "3",
                "to": "0",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "parent",
              "items": [
                "0",
                "0",
                "0",
                "0"
              ]
            },
            "board": [
              {
                "label": "same root",
                "value": "True",
                "tone": "green"
              },
              {
                "label": "size[0]",
                "value": "4",
                "tone": "purple"
              }
            ]
          }
        ]
      }
    }
  },
  "python-micro-bounded-heapreplace-topk": {
    "game": "heap",
    "animation": {
      "id": "animate",
      "label": "Gatekeep top-K",
      "title": "Keep top 3 scores with a size-3 min-heap",
      "tone": "green",
      "body": [
        "Fill the min-heap to capacity `k = 3`. Its root `heap[0]` is always the **weakest survivor** among the top 3.",
        "A newcomer below `heap[0]` is ignored in O(1); a larger score evicts `heap[0]` via `heapreplace`."
      ],
      "note": "Always check score > heap[0] before heapreplace, or use heappushpop.",
      "scene": {
        "kind": "array",
        "headline": "stream = [14, 30, 8, 42, 25, 50], k = 3",
        "rows": [
          { "label": "stream", "values": [14, 30, 8, 42, 25, 50] },
          { "label": "heap", "values": [8, 30, 14] }
        ],
        "frames": [
          {
            "hint": "First 3 scores [14, 30, 8] fill the min-heap; root heap[0] = 8 is the cutoff.",
            "pointers": [
              { "row": 0, "at": 2, "label": "in", "tone": "blue" },
              { "row": 1, "at": 0, "label": "min", "tone": "orange" }
            ],
            "marks": [
              { "row": 1, "from": 0, "tone": "orange", "style": "ring" }
            ],
            "board": [
              { "label": "cutoff h[0]", "value": "8", "tone": "orange" }
            ]
          },
          {
            "hint": "42 > 8 beats the cutoff: heapreplace pops 8 and sifts 42 in; new root is 14.",
            "values": [
              [14, 30, 8, 42, 25, 50],
              [14, 30, 42]
            ],
            "pointers": [
              { "row": 0, "at": 3, "label": "beat", "tone": "green" },
              { "row": 1, "at": 0, "label": "min", "tone": "orange" }
            ],
            "board": [
              { "label": "cutoff h[0]", "value": "14", "tone": "orange" }
            ]
          },
          {
            "hint": "25 > 14 beats the cutoff: heapreplace evicts 14; new root is 25.",
            "values": [
              [14, 30, 8, 42, 25, 50],
              [25, 30, 42]
            ],
            "pointers": [
              { "row": 0, "at": 4, "label": "beat", "tone": "green" },
              { "row": 1, "at": 0, "label": "min", "tone": "orange" }
            ],
            "board": [
              { "label": "cutoff h[0]", "value": "25", "tone": "orange" }
            ]
          },
          {
            "hint": "50 > 25 evicts 25; sorted(heap, reverse=True) yields [50, 42, 30].",
            "values": [
              [14, 30, 8, 42, 25, 50],
              [30, 50, 42]
            ],
            "marks": [
              { "row": 1, "from": 0, "to": 2, "tone": "green", "style": "fill" }
            ],
            "board": [
              { "label": "top 3", "value": "[50, 42, 30]", "tone": "green" }
            ],
            "say": { "text": "O(n log k) time, O(k) space.", "tone": "green" }
          }
        ]
      }
    }
  },
};
