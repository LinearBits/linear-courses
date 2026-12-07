import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const stacksQueuesLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s21-stack
  "python-micro-list-stack": {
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
  "python-micro-conditional-deque": {
    "game": "level-order",
    "animation": {
      "id": "animate",
      "label": "Guarded queue moves",
      "title": "Take the oldest, add only new states",
      "tone": "teal",
      "body": [
        "A breadth-first queue repeats two guarded moves. [[teal|Take]] from the front only while the queue is not empty. [[green|Add]] a neighbor at the back only when it has never been seen.",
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
            "hint": "Queue not empty: take the oldest, 0. Neighbors 1 and 2 are new, so mark and add.",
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
            "hint": "Take 1 from the front. Neighbor 3 is new: mark it and add it at the back.",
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
            "hint": "Take 2. Neighbor 3 is already seen, so the guard skips it: no duplicate.",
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
  // s31-multi-source-bfs
  "python-micro-multi-source-bfs": {
    "game": "bfs-flood",
    "animation": {
      "id": "animate",
      "label": "Two sources, one wave",
      "title": "Seed every source at distance 0",
      "tone": "teal",
      "body": [
        "Two sources sit in opposite corners. Both get distance **0** and both go into the queue **before** the loop starts, so one wave grows from both at once.",
        "The first time a cell is reached, its distance is final: [[teal|distance of the cell that found it + 1]]. Unseen cells hold **-1**. The lab runs the same loop on a line of nodes."
      ],
      "note": "Mark a cell when you enqueue it, not when you pop it, or two neighbors can queue it twice.",
      "scene": {
        "kind": "grid",
        "headline": "Distance to the nearest source",
        "cells": [
          [
            -1,
            -1,
            -1,
            -1,
            -1
          ],
          [
            -1,
            -1,
            -1,
            -1,
            -1
          ],
          [
            -1,
            -1,
            -1,
            -1,
            -1
          ]
        ],
        "frames": [
          {
            "hint": "Every cell starts unseen at -1. The two sources are (0,0) and (2,4).",
            "marks": [
              {
                "r": 0,
                "c": 0,
                "tone": "teal",
                "style": "ring"
              },
              {
                "r": 2,
                "c": 4,
                "tone": "pink",
                "style": "ring"
              }
            ],
            "say": {
              "text": "Who reaches each cell first?",
              "tone": "teal"
            }
          },
          {
            "hint": "Seed both sources: distance 0, and both enter the queue before any pop.",
            "values": [
              [
                0,
                -1,
                -1,
                -1,
                -1
              ],
              [
                -1,
                -1,
                -1,
                -1,
                -1
              ],
              [
                -1,
                -1,
                -1,
                -1,
                0
              ]
            ],
            "marks": [
              {
                "r": 0,
                "c": 0,
                "tone": "teal",
                "style": "fill"
              },
              {
                "r": 2,
                "c": 4,
                "tone": "pink",
                "style": "fill"
              }
            ],
            "strip": {
              "label": "queue",
              "items": [
                "0,0",
                "2,4"
              ]
            },
            "board": [
              {
                "label": "level",
                "value": "0",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "Pop (0,0). Its unseen neighbors (1,0) and (0,1) get 0 + 1 = 1.",
            "values": [
              [
                0,
                1,
                -1,
                -1,
                -1
              ],
              [
                1,
                -1,
                -1,
                -1,
                -1
              ],
              [
                -1,
                -1,
                -1,
                -1,
                0
              ]
            ],
            "marks": [
              {
                "r": 0,
                "c": 0,
                "tone": "teal",
                "style": "done"
              },
              {
                "r": 2,
                "c": 4,
                "tone": "pink",
                "style": "fill"
              }
            ],
            "arrows": [
              {
                "from": [
                  0,
                  0
                ],
                "to": [
                  1,
                  0
                ],
                "tone": "teal",
                "label": "+1"
              },
              {
                "from": [
                  0,
                  0
                ],
                "to": [
                  0,
                  1
                ],
                "tone": "teal",
                "label": "+1"
              }
            ],
            "strip": {
              "label": "queue",
              "items": [
                "2,4",
                "1,0",
                "0,1"
              ]
            },
            "board": [
              {
                "label": "popped",
                "value": "(0,0)",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "Pop (2,4). Its unseen neighbors (1,4) and (2,3) also get distance 1.",
            "values": [
              [
                0,
                1,
                -1,
                -1,
                -1
              ],
              [
                1,
                -1,
                -1,
                -1,
                1
              ],
              [
                -1,
                -1,
                -1,
                1,
                0
              ]
            ],
            "marks": [
              {
                "r": 0,
                "c": 0,
                "tone": "teal",
                "style": "done"
              },
              {
                "r": 2,
                "c": 4,
                "tone": "pink",
                "style": "done"
              }
            ],
            "arrows": [
              {
                "from": [
                  2,
                  4
                ],
                "to": [
                  1,
                  4
                ],
                "tone": "pink",
                "label": "+1"
              },
              {
                "from": [
                  2,
                  4
                ],
                "to": [
                  2,
                  3
                ],
                "tone": "pink",
                "label": "+1"
              }
            ],
            "strip": {
              "label": "queue",
              "items": [
                "1,0",
                "0,1",
                "1,4",
                "2,3"
              ]
            },
            "board": [
              {
                "label": "popped",
                "value": "(2,4)",
                "tone": "pink"
              }
            ]
          },
          {
            "hint": "Pop the four distance-1 cells. Six unseen neighbors get distance 2.",
            "values": [
              [
                0,
                1,
                2,
                -1,
                2
              ],
              [
                1,
                2,
                -1,
                2,
                1
              ],
              [
                2,
                -1,
                2,
                1,
                0
              ]
            ],
            "marks": [
              {
                "r": 0,
                "c": 2,
                "tone": "orange",
                "style": "ring"
              },
              {
                "r": 0,
                "c": 4,
                "tone": "orange",
                "style": "ring"
              },
              {
                "r": 1,
                "c": 1,
                "tone": "orange",
                "style": "ring"
              },
              {
                "r": 1,
                "c": 3,
                "tone": "orange",
                "style": "ring"
              },
              {
                "r": 2,
                "c": 0,
                "tone": "orange",
                "style": "ring"
              },
              {
                "r": 2,
                "c": 2,
                "tone": "orange",
                "style": "ring"
              }
            ],
            "strip": {
              "label": "queue",
              "items": [
                "2,0",
                "1,1",
                "0,2",
                "0,4",
                "1,3",
                "2,2"
              ]
            },
            "board": [
              {
                "label": "level",
                "value": "2",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Pop the distance-2 cells. The last three unseen cells get distance 3.",
            "values": [
              [
                0,
                1,
                2,
                3,
                2
              ],
              [
                1,
                2,
                3,
                2,
                1
              ],
              [
                2,
                3,
                2,
                1,
                0
              ]
            ],
            "marks": [
              {
                "r": 0,
                "c": 3,
                "tone": "purple",
                "style": "ring"
              },
              {
                "r": 1,
                "c": 2,
                "tone": "purple",
                "style": "ring"
              },
              {
                "r": 2,
                "c": 1,
                "tone": "purple",
                "style": "ring"
              }
            ],
            "strip": {
              "label": "queue",
              "items": [
                "2,1",
                "1,2",
                "0,3"
              ]
            },
            "board": [
              {
                "label": "level",
                "value": "3",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Popping those finds nothing new. Each cell holds its distance to the nearer source.",
            "values": [
              [
                0,
                1,
                2,
                3,
                2
              ],
              [
                1,
                2,
                3,
                2,
                1
              ],
              [
                2,
                3,
                2,
                1,
                0
              ]
            ],
            "path": {
              "cells": [
                [
                  0,
                  3
                ],
                [
                  1,
                  2
                ],
                [
                  2,
                  1
                ]
              ],
              "tone": "purple"
            },
            "board": [
              {
                "label": "cells",
                "value": "15, each queued once",
                "tone": "teal"
              },
              {
                "label": "farthest",
                "value": "3",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "The two waves meet on the diagonal of 3s.",
              "tone": "purple"
            }
          }
        ]
      }
    }
  },
  // s24-monotonic-deque
  "python-micro-monotonic-deque": {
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
