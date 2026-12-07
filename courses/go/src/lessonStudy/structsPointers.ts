import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const structsPointersLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s16-references
  "go-tiny-struct-node-pointers": {
    "game": "linked-list",
    "animation": {
      "id": "animate",
      "label": "Two names, one object",
      "title": "An alias shares; a copy stands alone",
      "tone": "purple",
      "body": [
        "When **a** is a pointer such as &Node{Value: 5}, assigning **b = a** copies the pointer, not the struct: both names now point at the [[purple|same box]]. A change made through b shows up through a.",
        "Only building a [[teal|new object]] gives c its own state. After that, c can change without touching a or b."
      ],
      "note": "Without the pointer, b := a copies the whole struct. List and tree nodes are shared through pointers, so every name pointing at a node sees its changes.",
      "scene": {
        "kind": "graph",
        "headline": "a, b = a, c = copy of a",
        "directed": true,
        "nodes": [
          {
            "id": "a",
            "x": 12,
            "y": 15
          },
          {
            "id": "b",
            "x": 12,
            "y": 50
          },
          {
            "id": "c",
            "x": 12,
            "y": 85
          },
          {
            "id": "o1",
            "x": 72,
            "y": 32
          },
          {
            "id": "o2",
            "x": 72,
            "y": 85
          }
        ],
        "edges": [
          {
            "from": "a",
            "to": "o1"
          },
          {
            "from": "b",
            "to": "o1",
            "hidden": true
          },
          {
            "from": "c",
            "to": "o2"
          }
        ],
        "frames": [
          {
            "hint": "a = new object holding 5. The name a points at it.",
            "hide": [
              "b",
              "c",
              "o2"
            ],
            "nodes": {
              "a": "current",
              "o1": "frontier"
            },
            "labels": {
              "o1": "5"
            },
            "tags": {
              "o1": "obj1"
            },
            "edges": [
              {
                "from": "a",
                "to": "o1",
                "tone": "purple",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "a.value",
                "value": "5",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "b = a copies the arrow, not the box. Two names, one object.",
            "hide": [
              "c",
              "o2"
            ],
            "nodes": {
              "a": "visited",
              "b": "current",
              "o1": "frontier"
            },
            "labels": {
              "o1": "5"
            },
            "tags": {
              "o1": "obj1"
            },
            "edges": [
              {
                "from": "a",
                "to": "o1",
                "tone": "purple",
                "style": "bold"
              },
              {
                "from": "b",
                "to": "o1",
                "tone": "purple",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "same object",
                "value": "a and b: yes",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "No new object was made.",
              "tone": "purple"
            }
          },
          {
            "hint": "b adds 3. The one shared object now holds 8, so a.value reads 8 too.",
            "hide": [
              "c",
              "o2"
            ],
            "nodes": {
              "a": "visited",
              "b": "current",
              "o1": "current"
            },
            "labels": {
              "o1": "8"
            },
            "tags": {
              "o1": "obj1"
            },
            "tones": {
              "o1": "orange"
            },
            "edges": [
              {
                "from": "a",
                "to": "o1",
                "tone": "purple"
              },
              {
                "from": "b",
                "to": "o1",
                "tone": "orange",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "b.value",
                "value": "5 + 3 = 8",
                "tone": "orange"
              },
              {
                "label": "a.value",
                "value": "8",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "Changed through b, visible through a.",
              "tone": "orange"
            }
          },
          {
            "hint": "c = a brand-new object built from a.value. It starts at 8 but is a separate box.",
            "nodes": {
              "a": "visited",
              "b": "visited",
              "c": "current",
              "o1": "visited",
              "o2": "frontier"
            },
            "labels": {
              "o1": "8",
              "o2": "8"
            },
            "tags": {
              "o1": "obj1",
              "o2": "obj2"
            },
            "tones": {
              "o2": "teal"
            },
            "edges": [
              {
                "from": "a",
                "to": "o1",
                "tone": "purple"
              },
              {
                "from": "b",
                "to": "o1",
                "tone": "purple"
              },
              {
                "from": "c",
                "to": "o2",
                "tone": "teal",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "same object",
                "value": "a and c: no",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "c adds 2: its own box becomes 10. The shared box still holds 8.",
            "nodes": {
              "a": "visited",
              "b": "visited",
              "c": "current",
              "o1": "done",
              "o2": "current"
            },
            "labels": {
              "o1": "8",
              "o2": "10"
            },
            "tags": {
              "o1": "obj1",
              "o2": "obj2"
            },
            "tones": {
              "o2": "teal"
            },
            "edges": [
              {
                "from": "a",
                "to": "o1",
                "tone": "purple"
              },
              {
                "from": "b",
                "to": "o1",
                "tone": "purple"
              },
              {
                "from": "c",
                "to": "o2",
                "tone": "teal",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "a.value",
                "value": "8",
                "tone": "purple"
              },
              {
                "label": "c.value",
                "value": "8 + 2 = 10",
                "tone": "teal"
              }
            ],
            "say": {
              "text": "A real copy has its own state: 8 and 10.",
              "tone": "teal"
            }
          }
        ]
      }
    }
  },
  // s17-binary-tree
  "go-tiny-bare-binary-tree": {
    "game": "tree-walk",
    "animation": {
      "id": "animate",
      "label": "Link three nodes",
      "title": "A node, a value, two child links",
      "tone": "green",
      "body": [
        "A bare tree node holds one **value** and two links, [[blue|left]] and [[orange|right]], that start out empty.",
        "Build the root 2, hang 1 on its left and 3 on its right, then read left, root, right: **1 2 3**. Every child is just another node reached through a link."
      ],
      "note": "An empty link has no node behind it. Check that a child exists before reading its value.",
      "scene": {
        "kind": "graph",
        "headline": "root 2 with children 1 and 3",
        "directed": true,
        "nodes": [
          {
            "id": "2",
            "x": 50,
            "y": 12
          },
          {
            "id": "1",
            "x": 26,
            "y": 52
          },
          {
            "id": "3",
            "x": 74,
            "y": 52
          },
          {
            "id": "4",
            "x": 12,
            "y": 90
          }
        ],
        "edges": [
          {
            "from": "2",
            "to": "1"
          },
          {
            "from": "2",
            "to": "3"
          },
          {
            "from": "1",
            "to": "4",
            "hidden": true
          }
        ],
        "frames": [
          {
            "hint": "root = a new node with value 2. Both of its links are empty.",
            "hide": [
              "1",
              "3",
              "4"
            ],
            "nodes": {
              "2": "current"
            },
            "tags": {
              "2": "root"
            },
            "board": [
              {
                "label": "root.left",
                "value": "empty",
                "tone": "blue"
              },
              {
                "label": "root.right",
                "value": "empty",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "root.left = a new node with value 1. The left link now points at it.",
            "hide": [
              "3",
              "4"
            ],
            "nodes": {
              "1": "current",
              "2": "visited"
            },
            "tags": {
              "1": "left",
              "2": "root"
            },
            "tones": {
              "1": "blue"
            },
            "edges": [
              {
                "from": "2",
                "to": "1",
                "tone": "blue",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "root.left",
                "value": "node 1",
                "tone": "blue"
              },
              {
                "label": "root.right",
                "value": "empty",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "root.right = a new node with value 3. The tree has three nodes.",
            "hide": [
              "4"
            ],
            "nodes": {
              "1": "visited",
              "2": "visited",
              "3": "current"
            },
            "tags": {
              "1": "left",
              "2": "root",
              "3": "right"
            },
            "tones": {
              "1": "blue",
              "3": "orange"
            },
            "edges": [
              {
                "from": "2",
                "to": "1",
                "tone": "blue"
              },
              {
                "from": "2",
                "to": "3",
                "tone": "orange",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "root.left",
                "value": "node 1",
                "tone": "blue"
              },
              {
                "label": "root.right",
                "value": "node 3",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Read root.left.value, root.value, root.right.value: 1, 2, 3.",
            "hide": [
              "4"
            ],
            "nodes": {
              "1": "done",
              "2": "done",
              "3": "done"
            },
            "tags": {
              "1": "left",
              "2": "root",
              "3": "right"
            },
            "tones": {
              "1": "blue",
              "2": "green",
              "3": "orange"
            },
            "edges": [
              {
                "from": "2",
                "to": "1",
                "tone": "blue",
                "style": "bold"
              },
              {
                "from": "2",
                "to": "3",
                "tone": "orange",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "printed",
              "items": [
                "1",
                "2",
                "3"
              ]
            },
            "say": {
              "text": "Each hop is one link from the root.",
              "tone": "green"
            }
          },
          {
            "hint": "Challenge: node 1 has empty links too. Hang a new node 4 on its left.",
            "nodes": {
              "1": "current",
              "2": "visited",
              "3": "visited",
              "4": "frontier"
            },
            "tags": {
              "2": "root",
              "4": "new"
            },
            "tones": {
              "4": "purple"
            },
            "edges": [
              {
                "from": "2",
                "to": "1",
                "tone": "ink"
              },
              {
                "from": "2",
                "to": "3",
                "tone": "ink"
              },
              {
                "from": "1",
                "to": "4",
                "tone": "purple",
                "style": "dashed"
              }
            ],
            "board": [
              {
                "label": "1.left",
                "value": "empty → node 4",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "The same shape repeats at every level.",
              "tone": "purple"
            }
          }
        ]
      }
    }
  },
  // s18-linked-list
  "go-tiny-linked-list-surgery": {
    "game": "linked-list",
    "animation": {
      "id": "animate",
      "label": "Save, flip, advance",
      "title": "Reverse a list one saved link at a time",
      "tone": "blue",
      "body": [
        "Three names walk the list 1 → 2 → 3: [[purple|prev]] (the reversed part, empty at first), [[blue|cur]] (the node being fixed) and [[orange|next]] (the saved rest).",
        "Each step: **save** next, **flip** cur to point at prev, **advance** both. Save first, or the rest of the list is lost."
      ],
      "note": "When cur runs off the end, prev is the new head: 3 → 2 → 1.",
      "scene": {
        "kind": "graph",
        "headline": "reverse 1 → 2 → 3",
        "directed": true,
        "nodes": [
          {
            "id": "nl",
            "x": 6,
            "y": 55
          },
          {
            "id": "1",
            "x": 30,
            "y": 55
          },
          {
            "id": "2",
            "x": 54,
            "y": 55
          },
          {
            "id": "3",
            "x": 78,
            "y": 55
          },
          {
            "id": "nr",
            "x": 96,
            "y": 55
          }
        ],
        "edges": [
          {
            "from": "1",
            "to": "2",
            "hidden": true
          },
          {
            "from": "2",
            "to": "3",
            "hidden": true
          },
          {
            "from": "3",
            "to": "nr",
            "hidden": true
          },
          {
            "from": "1",
            "to": "nl",
            "hidden": true
          },
          {
            "from": "2",
            "to": "1",
            "hidden": true
          },
          {
            "from": "3",
            "to": "2",
            "hidden": true
          }
        ],
        "frames": [
          {
            "hint": "Start: prev is empty, cur is the head, 1. Links run 1 → 2 → 3 → end.",
            "nodes": {
              "1": "current",
              "nl": "dim",
              "nr": "dim"
            },
            "labels": {
              "nl": "∅",
              "nr": "∅"
            },
            "tags": {
              "1": "cur",
              "nl": "prev"
            },
            "tones": {
              "1": "blue"
            },
            "edges": [
              {
                "from": "1",
                "to": "2",
                "tone": "ink"
              },
              {
                "from": "2",
                "to": "3",
                "tone": "ink"
              },
              {
                "from": "3",
                "to": "nr",
                "tone": "ink"
              }
            ]
          },
          {
            "hint": "Save: next = cur.next, which is 2. The rest of the list is now safe.",
            "nodes": {
              "1": "current",
              "2": "frontier",
              "nl": "dim",
              "nr": "dim"
            },
            "labels": {
              "nl": "∅",
              "nr": "∅"
            },
            "tags": {
              "1": "cur",
              "2": "next",
              "nl": "prev"
            },
            "tones": {
              "1": "blue",
              "2": "orange"
            },
            "edges": [
              {
                "from": "1",
                "to": "2",
                "tone": "orange",
                "style": "bold"
              },
              {
                "from": "2",
                "to": "3",
                "tone": "ink"
              },
              {
                "from": "3",
                "to": "nr",
                "tone": "ink"
              }
            ],
            "say": {
              "text": "Save before you cut.",
              "tone": "orange"
            }
          },
          {
            "hint": "Flip: cur.next = prev. Node 1 now points at empty; its old link to 2 is gone.",
            "nodes": {
              "1": "current",
              "2": "frontier",
              "nl": "visited",
              "nr": "dim"
            },
            "labels": {
              "nl": "∅",
              "nr": "∅"
            },
            "tags": {
              "1": "cur",
              "2": "next",
              "nl": "prev"
            },
            "tones": {
              "1": "blue",
              "2": "orange"
            },
            "edges": [
              {
                "from": "1",
                "to": "2",
                "tone": "red",
                "style": "cross"
              },
              {
                "from": "1",
                "to": "nl",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "2",
                "to": "3",
                "tone": "ink"
              },
              {
                "from": "3",
                "to": "nr",
                "tone": "ink"
              }
            ]
          },
          {
            "hint": "Advance: prev = 1, cur = 2. The reversed part is just 1 → empty.",
            "nodes": {
              "1": "done",
              "2": "current",
              "nl": "dim",
              "nr": "dim"
            },
            "labels": {
              "nl": "∅",
              "nr": "∅"
            },
            "tags": {
              "1": "prev",
              "2": "cur"
            },
            "tones": {
              "1": "purple",
              "2": "blue"
            },
            "edges": [
              {
                "from": "1",
                "to": "nl",
                "tone": "green"
              },
              {
                "from": "2",
                "to": "3",
                "tone": "ink"
              },
              {
                "from": "3",
                "to": "nr",
                "tone": "ink"
              }
            ]
          },
          {
            "hint": "Same three moves at 2: save 3, point 2 back at 1, then prev = 2, cur = 3.",
            "nodes": {
              "1": "done",
              "2": "done",
              "3": "current",
              "nl": "dim",
              "nr": "dim"
            },
            "labels": {
              "nl": "∅",
              "nr": "∅"
            },
            "tags": {
              "2": "prev",
              "3": "cur"
            },
            "tones": {
              "2": "purple",
              "3": "blue"
            },
            "edges": [
              {
                "from": "1",
                "to": "nl",
                "tone": "green"
              },
              {
                "from": "2",
                "to": "1",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "2",
                "to": "3",
                "tone": "red",
                "style": "cross"
              },
              {
                "from": "3",
                "to": "nr",
                "tone": "ink"
              }
            ],
            "board": [
              {
                "label": "reversed",
                "value": "2 → 1",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "At 3: save empty, point 3 back at 2, then prev = 3 and cur runs off the end.",
            "nodes": {
              "1": "done",
              "2": "done",
              "3": "done",
              "nl": "dim",
              "nr": "current"
            },
            "labels": {
              "nl": "∅",
              "nr": "∅"
            },
            "tags": {
              "3": "prev",
              "nr": "cur"
            },
            "tones": {
              "3": "purple"
            },
            "edges": [
              {
                "from": "1",
                "to": "nl",
                "tone": "green"
              },
              {
                "from": "2",
                "to": "1",
                "tone": "green"
              },
              {
                "from": "3",
                "to": "2",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "3",
                "to": "nr",
                "tone": "red",
                "style": "cross"
              }
            ],
            "board": [
              {
                "label": "reversed",
                "value": "3 → 2 → 1",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "cur is empty, so the loop stops. prev, node 3, is the new head.",
            "hide": [
              "nr"
            ],
            "nodes": {
              "1": "done",
              "2": "done",
              "3": "current",
              "nl": "dim"
            },
            "labels": {
              "nl": "∅"
            },
            "tags": {
              "3": "head"
            },
            "tones": {
              "3": "green"
            },
            "edges": [
              {
                "from": "3",
                "to": "2",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "2",
                "to": "1",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "1",
                "to": "nl",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "read",
              "items": [
                "3",
                "2",
                "1"
              ]
            },
            "say": {
              "text": "Every node visited once; every link flipped once.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  // s19-trie
  "go-tiny-trie-map-children": {
    "game": "trie",
    "animation": {
      "id": "animate",
      "label": "Shared prefixes",
      "title": "Insert cat and car, then search",
      "tone": "teal",
      "body": [
        "Each trie node maps a next letter to a child node. Inserting a word follows existing edges and [[green|creates]] only the missing ones, then marks the last node as a word [[purple|end]].",
        "**cat** and **car** share c → a. Searching \"ca\" reaches a real node, but it has no end mark, so ca is only a prefix."
      ],
      "note": "A prefix search succeeds on reaching the node; a word search also needs the end mark.",
      "scene": {
        "kind": "graph",
        "headline": "insert cat, car; search cat, ca, car",
        "directed": true,
        "nodes": [
          {
            "id": "rt",
            "x": 50,
            "y": 8
          },
          {
            "id": "c",
            "x": 50,
            "y": 34
          },
          {
            "id": "a",
            "x": 50,
            "y": 60
          },
          {
            "id": "t",
            "x": 30,
            "y": 90
          },
          {
            "id": "r",
            "x": 70,
            "y": 90
          }
        ],
        "edges": [
          {
            "from": "rt",
            "to": "c"
          },
          {
            "from": "c",
            "to": "a"
          },
          {
            "from": "a",
            "to": "t"
          },
          {
            "from": "a",
            "to": "r"
          }
        ],
        "frames": [
          {
            "hint": "An empty trie is one root node with no children.",
            "hide": [
              "c",
              "a",
              "t",
              "r"
            ],
            "nodes": {
              "rt": "current"
            },
            "labels": {
              "rt": "root"
            },
            "board": [
              {
                "label": "words",
                "value": "none",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "Insert \"cat\": no child c, a or t exists, so create all three. Mark t as an end.",
            "hide": [
              "r"
            ],
            "nodes": {
              "rt": "visited",
              "c": "frontier",
              "a": "frontier",
              "t": "current"
            },
            "labels": {
              "rt": "root"
            },
            "tags": {
              "t": "end"
            },
            "tones": {
              "c": "green",
              "a": "green",
              "t": "purple"
            },
            "edges": [
              {
                "from": "rt",
                "to": "c",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "c",
                "to": "a",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "a",
                "to": "t",
                "tone": "green",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "created",
                "value": "c, a, t",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Insert \"car\": c and a already exist, so follow them. Only r is new. Mark it an end.",
            "nodes": {
              "rt": "visited",
              "c": "visited",
              "a": "visited",
              "t": "done",
              "r": "current"
            },
            "labels": {
              "rt": "root"
            },
            "tags": {
              "t": "end",
              "r": "end"
            },
            "tones": {
              "r": "purple",
              "t": "purple"
            },
            "edges": [
              {
                "from": "rt",
                "to": "c",
                "tone": "blue",
                "style": "bold"
              },
              {
                "from": "c",
                "to": "a",
                "tone": "blue",
                "style": "bold"
              },
              {
                "from": "a",
                "to": "r",
                "tone": "green",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "followed",
                "value": "c, a",
                "tone": "blue"
              },
              {
                "label": "created",
                "value": "r",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Shared prefix, shared nodes.",
              "tone": "blue"
            }
          },
          {
            "hint": "Search \"cat\": c, a, t all exist and t carries the end mark: found.",
            "nodes": {
              "rt": "visited",
              "c": "visited",
              "a": "visited",
              "t": "current",
              "r": "dim"
            },
            "labels": {
              "rt": "root"
            },
            "tags": {
              "t": "end",
              "r": "end"
            },
            "tones": {
              "t": "green"
            },
            "edges": [
              {
                "from": "rt",
                "to": "c",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "c",
                "to": "a",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "a",
                "to": "t",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "search",
              "items": [
                "yes"
              ]
            },
            "board": [
              {
                "label": "cat",
                "value": "found",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Search \"ca\": the path exists, but a has no end mark. ca is a prefix, not a word.",
            "nodes": {
              "rt": "visited",
              "c": "visited",
              "a": "current",
              "t": "dim",
              "r": "dim"
            },
            "labels": {
              "rt": "root"
            },
            "tags": {
              "a": "none",
              "t": "end",
              "r": "end"
            },
            "tones": {
              "a": "red"
            },
            "edges": [
              {
                "from": "rt",
                "to": "c",
                "tone": "orange",
                "style": "bold"
              },
              {
                "from": "c",
                "to": "a",
                "tone": "orange",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "search",
              "items": [
                "yes",
                "no"
              ]
            },
            "board": [
              {
                "label": "ca",
                "value": "prefix only",
                "tone": "red"
              }
            ],
            "say": {
              "text": "Reaching a node is not the same as a word.",
              "tone": "red"
            }
          },
          {
            "hint": "Search \"car\": c, a, r exist and r is marked: found. Results: yes, no, yes.",
            "nodes": {
              "rt": "visited",
              "c": "visited",
              "a": "visited",
              "t": "dim",
              "r": "current"
            },
            "labels": {
              "rt": "root"
            },
            "tags": {
              "t": "end",
              "r": "end"
            },
            "tones": {
              "r": "green"
            },
            "edges": [
              {
                "from": "rt",
                "to": "c",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "c",
                "to": "a",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "a",
                "to": "r",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "search",
              "items": [
                "yes",
                "no",
                "yes"
              ]
            },
            "board": [
              {
                "label": "car",
                "value": "found",
                "tone": "green"
              }
            ]
          }
        ]
      }
    }
  },
  // s20-interfaces
  "go-tiny-method-sets-interfaces": {
    "game": "design-desk",
    "animation": {
      "id": "animate",
      "label": "One behavior, many",
      "title": "Many record types answer one call",
      "tone": "purple",
      "body": [
        "An interface names a [[purple|behavior]] without naming a type. Here the behavior is **score**: any record that can answer it hands back a number.",
        "Watch one report function accept a Result, a Counter and a Candidate. The types differ, yet each answers the same call. A Note with no score is turned away."
      ],
      "note": "Depend on the smallest behavior you need; new record types then plug in without touching the caller.",
      "scene": {
        "kind": "graph",
        "headline": "report asks only for score",
        "nodes": [
          {
            "id": "rep",
            "x": 50,
            "y": 12
          },
          {
            "id": "Res",
            "x": 14,
            "y": 78
          },
          {
            "id": "Cnt",
            "x": 38,
            "y": 78
          },
          {
            "id": "Cand",
            "x": 62,
            "y": 78
          },
          {
            "id": "Note",
            "x": 86,
            "y": 78
          }
        ],
        "edges": [
          {
            "from": "rep",
            "to": "Res"
          },
          {
            "from": "rep",
            "to": "Cnt"
          },
          {
            "from": "rep",
            "to": "Cand"
          },
          {
            "from": "rep",
            "to": "Note"
          }
        ],
        "frames": [
          {
            "hint": "report needs one thing from its input: a score behavior that returns a number.",
            "nodes": {
              "rep": "current",
              "Res": "dim",
              "Cnt": "dim",
              "Cand": "dim",
              "Note": "dim"
            },
            "tones": {
              "rep": "purple"
            },
            "board": [
              {
                "label": "contract",
                "value": "score → number",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "Any type with score may come in.",
              "tone": "purple"
            }
          },
          {
            "hint": "A Result record (Ada, 9) has score, so report accepts it and reads 9.",
            "nodes": {
              "rep": "visited",
              "Res": "current",
              "Cnt": "dim",
              "Cand": "dim",
              "Note": "dim"
            },
            "tones": {
              "Res": "blue"
            },
            "tags": {
              "Res": "9"
            },
            "edges": [
              {
                "from": "rep",
                "to": "Res",
                "tone": "green",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "contract",
                "value": "score → number",
                "tone": "purple"
              },
              {
                "label": "Result",
                "value": "score 9",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "A Counter holding 10 has score too. A different type, the same behavior name.",
            "nodes": {
              "rep": "visited",
              "Res": "done",
              "Cnt": "current",
              "Cand": "dim",
              "Note": "dim"
            },
            "tones": {
              "Cnt": "teal"
            },
            "tags": {
              "Res": "9",
              "Cnt": "10"
            },
            "edges": [
              {
                "from": "rep",
                "to": "Res",
                "tone": "green"
              },
              {
                "from": "rep",
                "to": "Cnt",
                "tone": "green",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "contract",
                "value": "score → number",
                "tone": "purple"
              },
              {
                "label": "Counter",
                "value": "score 10",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "A Candidate (Lin, 9) answers as well. report never asks which type it was handed.",
            "nodes": {
              "rep": "visited",
              "Res": "done",
              "Cnt": "done",
              "Cand": "current",
              "Note": "dim"
            },
            "tones": {
              "Cand": "orange"
            },
            "tags": {
              "Res": "9",
              "Cnt": "10",
              "Cand": "9"
            },
            "edges": [
              {
                "from": "rep",
                "to": "Res",
                "tone": "green"
              },
              {
                "from": "rep",
                "to": "Cnt",
                "tone": "green"
              },
              {
                "from": "rep",
                "to": "Cand",
                "tone": "green",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "contract",
                "value": "score → number",
                "tone": "purple"
              },
              {
                "label": "Candidate",
                "value": "score 9",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "A Note has text but no score behavior, so it cannot be passed to report.",
            "nodes": {
              "rep": "visited",
              "Res": "done",
              "Cnt": "done",
              "Cand": "done",
              "Note": "current"
            },
            "tones": {
              "Note": "red"
            },
            "tags": {
              "Res": "9",
              "Cnt": "10",
              "Cand": "9",
              "Note": "no"
            },
            "edges": [
              {
                "from": "rep",
                "to": "Res",
                "tone": "green"
              },
              {
                "from": "rep",
                "to": "Cnt",
                "tone": "green"
              },
              {
                "from": "rep",
                "to": "Cand",
                "tone": "green"
              },
              {
                "from": "rep",
                "to": "Note",
                "tone": "red",
                "style": "cross"
              }
            ],
            "board": [
              {
                "label": "contract",
                "value": "score → number",
                "tone": "purple"
              },
              {
                "label": "Note",
                "value": "no score: rejected",
                "tone": "red"
              }
            ]
          },
          {
            "hint": "Three types, one contract: report depends on the behavior, never on a concrete type.",
            "nodes": {
              "rep": "done",
              "Res": "done",
              "Cnt": "done",
              "Cand": "done",
              "Note": "dim"
            },
            "tones": {
              "rep": "purple",
              "Res": "blue",
              "Cnt": "teal",
              "Cand": "orange"
            },
            "tags": {
              "Res": "9",
              "Cnt": "10",
              "Cand": "9"
            },
            "edges": [
              {
                "from": "rep",
                "to": "Res",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "rep",
                "to": "Cnt",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "rep",
                "to": "Cand",
                "tone": "green",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "accepted",
                "value": "3 types",
                "tone": "green"
              },
              {
                "label": "rejected",
                "value": "1 type",
                "tone": "red"
              }
            ],
            "say": {
              "text": "Ask what it can do, not what it is.",
              "tone": "purple"
            }
          }
        ]
      }
    }
  },
};
