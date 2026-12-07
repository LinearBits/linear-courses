import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const stacksQueuesLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s21-stack
  "java-micro-arraydeque-stack": {
    "game": "brackets",
    "animation": {
      "id": "animate",
      "label": "Push, peek, pop",
      "title": "Last in, first out",
      "tone": "blue",
      "body": [
        "A stack uses [[blue|one end]] only: the top. Push 3, 1 and 4, and 4 ends up on top because it arrived last.",
        "Peek reads the top without removing it; pop removes it. Keep popping and the values leave in the [[orange|reverse]] of the order they came in."
      ],
      "note": "Bracket matching is the same move: push each opener, and pop the top when its closer arrives.",
      "scene": {
        "kind": "array",
        "headline": "push 3, 1, 4, then peek and pop",
        "rows": [
          {
            "label": "stack",
            "values": [
              "",
              "",
              "",
              ""
            ]
          }
        ],
        "showIndex": true,
        "frames": [
          {
            "hint": "Start empty. The top is the end where new values arrive.",
            "pointers": [
              {
                "at": -1,
                "label": "top",
                "tone": "blue"
              }
            ],
            "say": {
              "text": "Empty: nothing to peek or pop yet.",
              "tone": "faint"
            }
          },
          {
            "hint": "Push 3. It is the only value, so it is also the top.",
            "values": [
              [
                3,
                "",
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 0,
                "label": "top",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 0,
                "tone": "blue"
              }
            ],
            "strip": {
              "label": "pushed",
              "items": [
                "3"
              ]
            }
          },
          {
            "hint": "Push 1. It lands on top of 3.",
            "values": [
              [
                3,
                1,
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 1,
                "label": "top",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 1,
                "tone": "blue"
              }
            ],
            "strip": {
              "label": "pushed",
              "items": [
                "3",
                "1"
              ]
            }
          },
          {
            "hint": "Push 4. The newest value is always the top.",
            "values": [
              [
                3,
                1,
                4,
                ""
              ]
            ],
            "pointers": [
              {
                "at": 2,
                "label": "top",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 2,
                "tone": "blue"
              }
            ],
            "strip": {
              "label": "pushed",
              "items": [
                "3",
                "1",
                "4"
              ]
            }
          },
          {
            "hint": "Peek reads the top, 4, and leaves the stack unchanged.",
            "values": [
              [
                3,
                1,
                4,
                ""
              ]
            ],
            "pointers": [
              {
                "at": 2,
                "label": "top",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 2,
                "tone": "orange",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "peek",
                "value": "4",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Pop removes the top and returns it: 4. The stack is now 3, 1.",
            "values": [
              [
                3,
                1,
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 1,
                "label": "top",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 2,
                "tone": "red",
                "style": "cross"
              }
            ],
            "board": [
              {
                "label": "peek",
                "value": "4",
                "tone": "orange"
              },
              {
                "label": "pop",
                "value": "4",
                "tone": "red"
              },
              {
                "label": "left",
                "value": "3, 1",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "Keep popping: 1 comes out, then 3. Exactly the reverse of the push order.",
            "values": [
              [
                "",
                "",
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": -1,
                "label": "top",
                "tone": "blue"
              }
            ],
            "strip": {
              "label": "popped",
              "items": [
                "4",
                "1",
                "3"
              ]
            },
            "say": {
              "text": "Pushed 3 1 4, popped 4 1 3.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  // s22-queue
  "java-micro-conditional-arraydeque-queue": {
    "game": "level-order",
    "animation": {
      "id": "animate",
      "label": "Guarded queue moves",
      "title": "Take the oldest, add only new states",
      "tone": "teal",
      "body": [
        "A breadth-first queue repeats two guarded moves. [[teal|Take]] from the front only while the queue is not empty. [[green|Add]] a neighbour at the back only when it has never been seen.",
        "Walk the lab graph from node 0: 0 points to 1 and 2, and both point to 3. The visit order comes out 0, 1, 2, 3."
      ],
      "note": "Mark a node seen when you add it, not when you take it, or two parents can both queue node 3.",
      "scene": {
        "kind": "graph",
        "headline": "Breadth-first from node 0",
        "directed": true,
        "nodes": [
          {
            "id": "0",
            "x": 50,
            "y": 12
          },
          {
            "id": "1",
            "x": 25,
            "y": 50
          },
          {
            "id": "2",
            "x": 75,
            "y": 50
          },
          {
            "id": "3",
            "x": 50,
            "y": 88
          }
        ],
        "edges": [
          {
            "from": "0",
            "to": "1"
          },
          {
            "from": "0",
            "to": "2"
          },
          {
            "from": "1",
            "to": "3"
          },
          {
            "from": "2",
            "to": "3"
          }
        ],
        "frames": [
          {
            "hint": "Seed the queue with node 0 and mark it seen before any work begins.",
            "nodes": {
              "0": "frontier",
              "1": "dim",
              "2": "dim",
              "3": "dim"
            },
            "strip": {
              "label": "queue",
              "items": [
                "0"
              ]
            },
            "board": [
              {
                "label": "order",
                "value": "(none)",
                "tone": "blue"
              },
              {
                "label": "seen",
                "value": "0",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "Queue not empty: take the oldest, 0. Neighbours 1 and 2 are new, so mark and add.",
            "nodes": {
              "0": "current",
              "1": "frontier",
              "2": "frontier",
              "3": "dim"
            },
            "edges": [
              {
                "from": "0",
                "to": "1",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "0",
                "to": "2",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "queue",
              "items": [
                "1",
                "2"
              ]
            },
            "board": [
              {
                "label": "order",
                "value": "0",
                "tone": "blue"
              },
              {
                "label": "seen",
                "value": "0 1 2",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "Take 1 from the front. Neighbour 3 is new: mark it and add it at the back.",
            "nodes": {
              "0": "done",
              "1": "current",
              "2": "frontier",
              "3": "frontier"
            },
            "edges": [
              {
                "from": "1",
                "to": "3",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "queue",
              "items": [
                "2",
                "3"
              ]
            },
            "board": [
              {
                "label": "order",
                "value": "0 1",
                "tone": "blue"
              },
              {
                "label": "seen",
                "value": "0 1 2 3",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "Take 2. Neighbour 3 is already seen, so the guard skips it: no duplicate.",
            "nodes": {
              "0": "done",
              "1": "done",
              "2": "current",
              "3": "frontier"
            },
            "edges": [
              {
                "from": "2",
                "to": "3",
                "tone": "red",
                "style": "cross"
              }
            ],
            "strip": {
              "label": "queue",
              "items": [
                "3"
              ]
            },
            "board": [
              {
                "label": "order",
                "value": "0 1 2",
                "tone": "blue"
              },
              {
                "label": "skipped",
                "value": "3 (seen)",
                "tone": "red"
              }
            ]
          },
          {
            "hint": "Take 3. It has no outgoing edges, so nothing new joins the queue.",
            "nodes": {
              "0": "done",
              "1": "done",
              "2": "done",
              "3": "current"
            },
            "board": [
              {
                "label": "order",
                "value": "0 1 2 3",
                "tone": "blue"
              },
              {
                "label": "queue",
                "value": "empty",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "The queue is empty, so the loop stops before any unsafe take. Order: 0 1 2 3.",
            "nodes": {
              "0": "done",
              "1": "done",
              "2": "done",
              "3": "done"
            },
            "board": [
              {
                "label": "order",
                "value": "0 1 2 3",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Oldest first: node 0, then 1 and 2, then 3.",
              "tone": "teal"
            }
          }
        ]
      }
    }
  },
  // s23-java-deque-both-ends
  "java-micro-deque-both-ends": {
    "game": "deque",
    "animation": {
      "id": "animate",
      "label": "Both ends",
      "title": "Add and remove at either end",
      "tone": "orange",
      "body": [
        "An **ArrayDeque** has a [[blue|first]] end and a [[orange|last]] end. **addFirst** and **addLast** push at the matching end; **removeFirst** and **removeLast** take from it.",
        "Follow the lab: build 1 2 3 from both sides, then take 1 off the front, peek 2, and take 3 off the back. It prints **1 2 3**."
      ],
      "note": "Stick to the First/Last names in one algorithm; mixing them with push and pop hides which end you use.",
      "scene": {
        "kind": "array",
        "headline": "ArrayDeque<Integer> deque",
        "rows": [
          {
            "label": "deque",
            "values": [
              "",
              "",
              "",
              "",
              ""
            ]
          }
        ],
        "frames": [
          {
            "hint": "new ArrayDeque<>() is empty. Picture free room on both sides of the middle.",
            "say": {
              "text": "Two open ends: first on the left, last on the right.",
              "tone": "faint"
            }
          },
          {
            "hint": "addLast(2): 2 enters at the back. With one value, first and last are both 2.",
            "values": [
              [
                "",
                "",
                2,
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 2,
                "label": "first",
                "tone": "blue"
              },
              {
                "at": 2,
                "label": "last",
                "tone": "orange"
              }
            ],
            "marks": [
              {
                "from": 2,
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "addFirst(1): 1 enters at the front, before 2.",
            "values": [
              [
                "",
                1,
                2,
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 1,
                "label": "first",
                "tone": "blue"
              },
              {
                "at": 2,
                "label": "last",
                "tone": "orange"
              }
            ],
            "marks": [
              {
                "from": 1,
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "addLast(3): 3 joins at the back. Front to back the deque reads 1 2 3.",
            "values": [
              [
                "",
                1,
                2,
                3,
                ""
              ]
            ],
            "pointers": [
              {
                "at": 1,
                "label": "first",
                "tone": "blue"
              },
              {
                "at": 3,
                "label": "last",
                "tone": "orange"
              }
            ],
            "marks": [
              {
                "from": 3,
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "removeFirst() returns 1 and takes it out. 2 is the new front.",
            "values": [
              [
                "",
                "",
                2,
                3,
                ""
              ]
            ],
            "pointers": [
              {
                "at": 2,
                "label": "first",
                "tone": "blue"
              },
              {
                "at": 3,
                "label": "last",
                "tone": "orange"
              }
            ],
            "marks": [
              {
                "from": 1,
                "tone": "red",
                "style": "cross"
              }
            ],
            "board": [
              {
                "label": "first",
                "value": "1",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "peekFirst() reads 2 but leaves it in place.",
            "values": [
              [
                "",
                "",
                2,
                3,
                ""
              ]
            ],
            "pointers": [
              {
                "at": 2,
                "label": "first",
                "tone": "blue"
              },
              {
                "at": 3,
                "label": "last",
                "tone": "orange"
              }
            ],
            "marks": [
              {
                "from": 2,
                "tone": "purple",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "first",
                "value": "1",
                "tone": "blue"
              },
              {
                "label": "middle",
                "value": "2",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "removeLast() returns 3. Only 2 remains, and the program prints 1 2 3.",
            "values": [
              [
                "",
                "",
                2,
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 2,
                "label": "first",
                "tone": "blue"
              },
              {
                "at": 2,
                "label": "last",
                "tone": "orange"
              }
            ],
            "marks": [
              {
                "from": 3,
                "tone": "red",
                "style": "cross"
              }
            ],
            "board": [
              {
                "label": "first",
                "value": "1",
                "tone": "blue"
              },
              {
                "label": "middle",
                "value": "2",
                "tone": "purple"
              },
              {
                "label": "last",
                "value": "3",
                "tone": "orange"
              }
            ],
            "say": {
              "text": "Prints: 1 2 3",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  // s24-monotonic-deque
  "java-micro-monotonic-deque": {
    "game": "deque",
    "animation": {
      "id": "animate",
      "label": "Window maximums",
      "title": "Keep only indexes that can still win",
      "tone": "green",
      "body": [
        "The deque holds indexes whose values [[green|decrease]] from front to back, so the front is always the window maximum.",
        "Each new value removes smaller values from the [[orange|back]]: they are older and smaller, so they can never win again. The [[red|front]] leaves once its index slides out of the size-3 window."
      ],
      "note": "Every index enters once and leaves at most once, so the whole scan is linear.",
      "scene": {
        "kind": "array",
        "headline": "Maximum of every window of size 3",
        "rows": [
          {
            "label": "values",
            "values": [
              1,
              3,
              -1,
              -3,
              5,
              3,
              6,
              7
            ]
          },
          {
            "label": "max",
            "values": [
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              ""
            ]
          }
        ],
        "showIndex": true,
        "frames": [
          {
            "hint": "right=0: the deque is empty, so index 0 (value 1) joins the back.",
            "pointers": [
              {
                "at": 0,
                "label": "right",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "from": 0,
                "to": 0,
                "tone": "blue",
                "style": "bracket"
              },
              {
                "from": 0,
                "tone": "green",
                "style": "ring"
              }
            ],
            "strip": {
              "label": "deque",
              "items": [
                "0"
              ]
            },
            "board": [
              {
                "label": "window",
                "value": "not full yet",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "right=1: 3 beats 1 at the back, so index 0 can never be a max. Drop it, add 1.",
            "pointers": [
              {
                "at": 1,
                "label": "right",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "from": 0,
                "to": 1,
                "tone": "blue",
                "style": "bracket"
              },
              {
                "from": 0,
                "tone": "red",
                "style": "cross"
              },
              {
                "from": 1,
                "tone": "green",
                "style": "ring"
              }
            ],
            "strip": {
              "label": "deque",
              "items": [
                "1"
              ]
            },
            "board": [
              {
                "label": "popped back",
                "value": "index 0",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "right=2: -1 is smaller than 3, so it waits behind it. First full window: max 3.",
            "values": [
              [
                1,
                3,
                -1,
                -3,
                5,
                3,
                6,
                7
              ],
              [
                "",
                "",
                3,
                "",
                "",
                "",
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 2,
                "label": "right",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "from": 0,
                "to": 2,
                "tone": "blue",
                "style": "bracket"
              },
              {
                "from": 1,
                "tone": "green",
                "style": "ring"
              },
              {
                "from": 2,
                "tone": "green",
                "style": "ring"
              },
              {
                "row": 1,
                "from": 2,
                "tone": "green"
              }
            ],
            "strip": {
              "label": "deque",
              "items": [
                "1",
                "2"
              ]
            },
            "board": [
              {
                "label": "front",
                "value": "index 1 = 3",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "right=3: -3 waits too. Front index 1 is still inside 1..3, so the max stays 3.",
            "values": [
              [
                1,
                3,
                -1,
                -3,
                5,
                3,
                6,
                7
              ],
              [
                "",
                "",
                3,
                3,
                "",
                "",
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 3,
                "label": "right",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "from": 1,
                "to": 3,
                "tone": "blue",
                "style": "bracket"
              },
              {
                "from": 1,
                "tone": "green",
                "style": "ring"
              },
              {
                "from": 2,
                "tone": "green",
                "style": "ring"
              },
              {
                "from": 3,
                "tone": "green",
                "style": "ring"
              },
              {
                "row": 1,
                "from": 3,
                "tone": "green"
              }
            ],
            "strip": {
              "label": "deque",
              "items": [
                "1",
                "2",
                "3"
              ]
            },
            "board": [
              {
                "label": "front",
                "value": "index 1 = 3",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "right=4: front index 1 left the window, drop it. 5 beats -3 and -1: pop both.",
            "values": [
              [
                1,
                3,
                -1,
                -3,
                5,
                3,
                6,
                7
              ],
              [
                "",
                "",
                3,
                3,
                5,
                "",
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 4,
                "label": "right",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "from": 2,
                "to": 4,
                "tone": "blue",
                "style": "bracket"
              },
              {
                "from": 1,
                "tone": "red",
                "style": "cross"
              },
              {
                "from": 2,
                "tone": "red",
                "style": "cross"
              },
              {
                "from": 3,
                "tone": "red",
                "style": "cross"
              },
              {
                "from": 4,
                "tone": "green",
                "style": "ring"
              },
              {
                "row": 1,
                "from": 4,
                "tone": "green"
              }
            ],
            "strip": {
              "label": "deque",
              "items": [
                "4"
              ]
            },
            "board": [
              {
                "label": "expired",
                "value": "index 1",
                "tone": "red"
              },
              {
                "label": "popped back",
                "value": "index 3, 2",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "right=5: 3 is smaller than 5, so it waits behind it. Window 3..5 has max 5.",
            "values": [
              [
                1,
                3,
                -1,
                -3,
                5,
                3,
                6,
                7
              ],
              [
                "",
                "",
                3,
                3,
                5,
                5,
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 5,
                "label": "right",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "from": 3,
                "to": 5,
                "tone": "blue",
                "style": "bracket"
              },
              {
                "from": 4,
                "tone": "green",
                "style": "ring"
              },
              {
                "from": 5,
                "tone": "green",
                "style": "ring"
              },
              {
                "row": 1,
                "from": 5,
                "tone": "green"
              }
            ],
            "strip": {
              "label": "deque",
              "items": [
                "4",
                "5"
              ]
            },
            "board": [
              {
                "label": "front",
                "value": "index 4 = 5",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "right=6: 6 beats 3 and then 5 at the back. Only index 6 is left: max 6.",
            "values": [
              [
                1,
                3,
                -1,
                -3,
                5,
                3,
                6,
                7
              ],
              [
                "",
                "",
                3,
                3,
                5,
                5,
                6,
                ""
              ]
            ],
            "pointers": [
              {
                "at": 6,
                "label": "right",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "from": 4,
                "to": 6,
                "tone": "blue",
                "style": "bracket"
              },
              {
                "from": 4,
                "tone": "red",
                "style": "cross"
              },
              {
                "from": 5,
                "tone": "red",
                "style": "cross"
              },
              {
                "from": 6,
                "tone": "green",
                "style": "ring"
              },
              {
                "row": 1,
                "from": 6,
                "tone": "green"
              }
            ],
            "strip": {
              "label": "deque",
              "items": [
                "6"
              ]
            },
            "board": [
              {
                "label": "popped back",
                "value": "index 5, 4",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "right=7: 7 beats 6, so the max is 7. Answer: 3 3 5 5 6 7.",
            "values": [
              [
                1,
                3,
                -1,
                -3,
                5,
                3,
                6,
                7
              ],
              [
                "",
                "",
                3,
                3,
                5,
                5,
                6,
                7
              ]
            ],
            "pointers": [
              {
                "at": 7,
                "label": "right",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "from": 5,
                "to": 7,
                "tone": "blue",
                "style": "bracket"
              },
              {
                "from": 6,
                "tone": "red",
                "style": "cross"
              },
              {
                "from": 7,
                "tone": "green",
                "style": "ring"
              },
              {
                "row": 1,
                "from": 2,
                "to": 7,
                "tone": "green",
                "style": "done"
              }
            ],
            "strip": {
              "label": "deque",
              "items": [
                "7"
              ]
            },
            "board": [
              {
                "label": "answer",
                "value": "3 3 5 5 6 7",
                "tone": "green"
              }
            ]
          }
        ]
      }
    }
  },
};
