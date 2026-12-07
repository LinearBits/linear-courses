import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const graphsTraversalLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s30-adjacency-indegrees
  "java-micro-adjacency-lists": {
    "game": "toposort",
    "animation": {
      "id": "animate",
      "label": "Edges to lists",
      "title": "Turn an edge list into lists and indegrees",
      "tone": "blue",
      "body": [
        "Take the edges **0→1**, **0→2** and **2→3** over four nodes. Each edge does two jobs: append the target to the source’s [[blue|neighbor list]], and add one to the target’s [[orange|indegree]].",
        "Watch the two rows fill one edge at a time. A node whose indegree stays **0** has no prerequisites, so it can start first."
      ],
      "note": "Undirected graphs append both ways and usually skip indegrees.",
      "scene": {
        "kind": "array",
        "headline": "Edges 0→1, 0→2, 2→3 on nodes 0..3",
        "rows": [
          {
            "label": "edges",
            "values": [
              "0→1",
              "0→2",
              "2→3"
            ]
          },
          {
            "label": "out",
            "values": [
              "",
              "",
              "",
              ""
            ],
            "showIndex": true
          },
          {
            "label": "indegree",
            "values": [
              0,
              0,
              0,
              0
            ],
            "showIndex": true
          }
        ],
        "frames": [
          {
            "hint": "Start with one empty neighbor list and a zero indegree for every node.",
            "board": [
              {
                "label": "nodes",
                "value": "4",
                "tone": "blue"
              },
              {
                "label": "edges",
                "value": "3",
                "tone": "orange"
              }
            ],
            "say": {
              "text": "Each list must be its own, not one shared list.",
              "tone": "purple"
            }
          },
          {
            "hint": "Edge 0→1: append 1 to node 0’s list, and node 1 gains one incoming edge.",
            "values": [
              [
                "0→1",
                "0→2",
                "2→3"
              ],
              [
                "1",
                "",
                "",
                ""
              ],
              [
                0,
                1,
                0,
                0
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 0,
                "label": "edge",
                "tone": "pink"
              }
            ],
            "links": [
              {
                "from": [
                  0,
                  0
                ],
                "to": [
                  1,
                  0
                ],
                "tone": "blue",
                "label": "append"
              },
              {
                "from": [
                  0,
                  0
                ],
                "to": [
                  2,
                  1
                ],
                "tone": "orange",
                "label": "+1"
              }
            ]
          },
          {
            "hint": "Edge 0→2: node 0 now lists 1 and 2; node 2’s indegree becomes 1.",
            "values": [
              [
                "0→1",
                "0→2",
                "2→3"
              ],
              [
                "1,2",
                "",
                "",
                ""
              ],
              [
                0,
                1,
                1,
                0
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 1,
                "label": "edge",
                "tone": "pink"
              }
            ],
            "links": [
              {
                "from": [
                  0,
                  1
                ],
                "to": [
                  1,
                  0
                ],
                "tone": "blue",
                "label": "append"
              },
              {
                "from": [
                  0,
                  1
                ],
                "to": [
                  2,
                  2
                ],
                "tone": "orange",
                "label": "+1"
              }
            ]
          },
          {
            "hint": "Edge 2→3: append 3 to node 2’s list; node 3’s indegree becomes 1.",
            "values": [
              [
                "0→1",
                "0→2",
                "2→3"
              ],
              [
                "1,2",
                "",
                "3",
                ""
              ],
              [
                0,
                1,
                1,
                1
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 2,
                "label": "edge",
                "tone": "pink"
              }
            ],
            "links": [
              {
                "from": [
                  0,
                  2
                ],
                "to": [
                  1,
                  2
                ],
                "tone": "blue",
                "label": "append"
              },
              {
                "from": [
                  0,
                  2
                ],
                "to": [
                  2,
                  3
                ],
                "tone": "orange",
                "label": "+1"
              }
            ]
          },
          {
            "hint": "Done: lists [[1,2],[],[3],[]] and indegrees [0,1,1,1]. Only node 0 has indegree 0.",
            "values": [
              [
                "0→1",
                "0→2",
                "2→3"
              ],
              [
                "1,2",
                "",
                "3",
                ""
              ],
              [
                0,
                1,
                1,
                1
              ]
            ],
            "marks": [
              {
                "row": 2,
                "from": 0,
                "tone": "green",
                "style": "ring"
              },
              {
                "row": 1,
                "from": 1,
                "tone": "faint",
                "style": "bracket"
              },
              {
                "row": 1,
                "from": 3,
                "tone": "faint",
                "style": "bracket"
              }
            ],
            "board": [
              {
                "label": "lists",
                "value": "[[1,2],[],[3],[]]",
                "tone": "blue"
              },
              {
                "label": "indegree",
                "value": "[0,1,1,1]",
                "tone": "orange"
              }
            ],
            "say": {
              "text": "Node 0 has no prerequisites: it can go first.",
              "tone": "green"
            }
          },
          {
            "hint": "Undirected twist: also append the reverse, giving [[1,2],[0],[0,3],[2]].",
            "values": [
              [
                "0→1",
                "0→2",
                "2→3"
              ],
              [
                "1,2",
                "0",
                "0,3",
                "2"
              ],
              [
                "",
                "",
                "",
                ""
              ]
            ],
            "marks": [
              {
                "row": 1,
                "from": 1,
                "tone": "purple",
                "style": "ring"
              },
              {
                "row": 1,
                "from": 2,
                "tone": "purple",
                "style": "ring"
              },
              {
                "row": 1,
                "from": 3,
                "tone": "purple",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "undirected",
                "value": "[1,2] [0] [0,3] [2]",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "One extra reverse append per edge; no indegrees.",
              "tone": "purple"
            }
          }
        ]
      }
    }
  },
  // s31-multi-source-bfs
  "java-micro-multi-source-bfs": {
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
  // s32-flood-fill
  "java-micro-grid-directions-flood-fill": {
    "game": "word-search",
    "animation": {
      "id": "animate",
      "label": "Flood one island",
      "title": "Four direction pairs flood a grid",
      "tone": "green",
      "body": [
        "A grid is a graph: each land cell (**1**) is a node, and the pairs [[green|up, down, left, right]] generate its neighbors. Check bounds first, then check for land.",
        "Turn a cell to **0** the moment it is claimed, so no other neighbor can claim it again. Flooding from (0,0) sinks one island of **5** cells."
      ],
      "note": "The 1 left at (2,0) is a separate island: a fresh flood from it counts it.",
      "scene": {
        "kind": "grid",
        "headline": "Flood from (0,0); four directions",
        "cells": [
          [
            1,
            1,
            0,
            0
          ],
          [
            0,
            1,
            1,
            0
          ],
          [
            1,
            0,
            1,
            0
          ]
        ],
        "frames": [
          {
            "hint": "Land is 1, water is 0. Start the flood at (0,0).",
            "marks": [
              {
                "r": 0,
                "c": 0,
                "tone": "green",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "directions",
                "value": "up down left right",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Claim (0,0): set it to 0 and queue it. Size so far: 0.",
            "values": [
              [
                0,
                1,
                0,
                0
              ],
              [
                0,
                1,
                1,
                0
              ],
              [
                1,
                0,
                1,
                0
              ]
            ],
            "marks": [
              {
                "r": 0,
                "c": 0,
                "tone": "green",
                "style": "fill"
              }
            ],
            "strip": {
              "label": "queue",
              "items": [
                "0,0"
              ]
            },
            "board": [
              {
                "label": "size",
                "value": "0",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Pop (0,0): size 1. Up and left are off the grid, down is water, right is land.",
            "values": [
              [
                0,
                0,
                0,
                0
              ],
              [
                0,
                1,
                1,
                0
              ],
              [
                1,
                0,
                1,
                0
              ]
            ],
            "marks": [
              {
                "r": 0,
                "c": 0,
                "tone": "green",
                "style": "done"
              },
              {
                "r": 1,
                "c": 0,
                "tone": "faint",
                "style": "cross"
              },
              {
                "r": 0,
                "c": 1,
                "tone": "green",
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
                  0,
                  1
                ],
                "tone": "green",
                "label": "right"
              }
            ],
            "strip": {
              "label": "queue",
              "items": [
                "0,1"
              ]
            },
            "board": [
              {
                "label": "size",
                "value": "1",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Pop (0,1): size 2. Only down, (1,1), is land, so claim it.",
            "values": [
              [
                0,
                0,
                0,
                0
              ],
              [
                0,
                0,
                1,
                0
              ],
              [
                1,
                0,
                1,
                0
              ]
            ],
            "marks": [
              {
                "r": 0,
                "c": 0,
                "tone": "green",
                "style": "done"
              },
              {
                "r": 0,
                "c": 1,
                "tone": "green",
                "style": "done"
              },
              {
                "r": 1,
                "c": 1,
                "tone": "green",
                "style": "fill"
              }
            ],
            "arrows": [
              {
                "from": [
                  0,
                  1
                ],
                "to": [
                  1,
                  1
                ],
                "tone": "green",
                "label": "down"
              }
            ],
            "strip": {
              "label": "queue",
              "items": [
                "1,1"
              ]
            },
            "board": [
              {
                "label": "size",
                "value": "2",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Pop (1,1): size 3. Up is already 0, down and left are water; right (1,2) is land.",
            "values": [
              [
                0,
                0,
                0,
                0
              ],
              [
                0,
                0,
                0,
                0
              ],
              [
                1,
                0,
                1,
                0
              ]
            ],
            "marks": [
              {
                "r": 0,
                "c": 0,
                "tone": "green",
                "style": "done"
              },
              {
                "r": 0,
                "c": 1,
                "tone": "green",
                "style": "done"
              },
              {
                "r": 1,
                "c": 1,
                "tone": "green",
                "style": "done"
              },
              {
                "r": 1,
                "c": 2,
                "tone": "green",
                "style": "fill"
              }
            ],
            "arrows": [
              {
                "from": [
                  1,
                  1
                ],
                "to": [
                  1,
                  2
                ],
                "tone": "green",
                "label": "right"
              }
            ],
            "strip": {
              "label": "queue",
              "items": [
                "1,2"
              ]
            },
            "board": [
              {
                "label": "size",
                "value": "3",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Pop (1,2): size 4. Down, (2,2), is the last land cell it can reach.",
            "values": [
              [
                0,
                0,
                0,
                0
              ],
              [
                0,
                0,
                0,
                0
              ],
              [
                1,
                0,
                0,
                0
              ]
            ],
            "marks": [
              {
                "r": 0,
                "c": 0,
                "tone": "green",
                "style": "done"
              },
              {
                "r": 0,
                "c": 1,
                "tone": "green",
                "style": "done"
              },
              {
                "r": 1,
                "c": 1,
                "tone": "green",
                "style": "done"
              },
              {
                "r": 1,
                "c": 2,
                "tone": "green",
                "style": "done"
              },
              {
                "r": 2,
                "c": 2,
                "tone": "green",
                "style": "fill"
              }
            ],
            "arrows": [
              {
                "from": [
                  1,
                  2
                ],
                "to": [
                  2,
                  2
                ],
                "tone": "green",
                "label": "down"
              }
            ],
            "strip": {
              "label": "queue",
              "items": [
                "2,2"
              ]
            },
            "board": [
              {
                "label": "size",
                "value": "4",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Pop (2,2): size 5, no land around it. The queue is empty; the island is gone.",
            "values": [
              [
                0,
                0,
                0,
                0
              ],
              [
                0,
                0,
                0,
                0
              ],
              [
                1,
                0,
                0,
                0
              ]
            ],
            "path": {
              "cells": [
                [
                  0,
                  0
                ],
                [
                  0,
                  1
                ],
                [
                  1,
                  1
                ],
                [
                  1,
                  2
                ],
                [
                  2,
                  2
                ]
              ],
              "tone": "green"
            },
            "marks": [
              {
                "r": 2,
                "c": 0,
                "tone": "orange",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "size",
                "value": "5",
                "tone": "green"
              },
              {
                "label": "left over",
                "value": "(2,0): a new island",
                "tone": "orange"
              }
            ],
            "say": {
              "text": "Diagonals are not neighbors with four directions.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  // s33-topo-dfs
  "java-micro-dfs-topological-order": {
    "game": "memo-dfs",
    "animation": {
      "id": "animate",
      "label": "Postorder, reversed",
      "title": "Finish order reversed is a valid order",
      "tone": "orange",
      "body": [
        "DFS gives each node three states: **unseen**, [[orange|active]] (on the current call path) and [[green|finished]]. A node finishes only after everything it points to has finished.",
        "So the finish list puts later work first: **3 1 2 0**. Reverse it and every edge points forward: [[green|0 2 1 3]]."
      ],
      "note": "An edge into an active node closes a loop: no valid order exists.",
      "scene": {
        "kind": "graph",
        "headline": "graph = [[1,2],[3],[3],[]]",
        "directed": true,
        "nodes": [
          {
            "id": "0",
            "x": 50,
            "y": 10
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
            "y": 90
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
          },
          {
            "from": "3",
            "to": "0",
            "hidden": true
          }
        ],
        "frames": [
          {
            "hint": "Edges point from earlier work to later work: 0 before 1 and 2, both before 3.",
            "board": [
              {
                "label": "finished",
                "value": "[]",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Every node starts unseen.",
              "tone": "faint"
            }
          },
          {
            "hint": "Visit 0, then 1, then 3. All three are active on the current path.",
            "nodes": {
              "0": "visited",
              "1": "visited",
              "3": "current"
            },
            "tones": {
              "0": "orange",
              "1": "orange",
              "3": "orange"
            },
            "edges": [
              {
                "from": "0",
                "to": "1",
                "tone": "orange",
                "style": "bold"
              },
              {
                "from": "1",
                "to": "3",
                "tone": "orange",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "path",
              "items": [
                "0",
                "1",
                "3"
              ]
            },
            "board": [
              {
                "label": "finished",
                "value": "[]",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Node 3 points nowhere, so it finishes first and goes on the list.",
            "nodes": {
              "0": "visited",
              "1": "visited",
              "3": "done"
            },
            "tones": {
              "0": "orange",
              "1": "orange",
              "3": "green"
            },
            "tags": {
              "3": "#1"
            },
            "strip": {
              "label": "path",
              "items": [
                "0",
                "1"
              ]
            },
            "board": [
              {
                "label": "finished",
                "value": "[3]",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Back in 1: all its edges are done, so 1 finishes second.",
            "nodes": {
              "0": "current",
              "1": "done",
              "3": "done"
            },
            "tones": {
              "0": "orange",
              "1": "green",
              "3": "green"
            },
            "tags": {
              "1": "#2",
              "3": "#1"
            },
            "strip": {
              "label": "path",
              "items": [
                "0"
              ]
            },
            "board": [
              {
                "label": "finished",
                "value": "[3, 1]",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "From 0, visit 2. Its edge to 3 hits a finished node: fine, no loop. 2 finishes.",
            "nodes": {
              "0": "visited",
              "1": "done",
              "2": "done",
              "3": "done"
            },
            "tones": {
              "0": "orange",
              "1": "green",
              "2": "green",
              "3": "green"
            },
            "tags": {
              "1": "#2",
              "2": "#3",
              "3": "#1"
            },
            "edges": [
              {
                "from": "0",
                "to": "2",
                "tone": "orange",
                "style": "bold"
              },
              {
                "from": "2",
                "to": "3",
                "tone": "green",
                "style": "dashed"
              }
            ],
            "strip": {
              "label": "path",
              "items": [
                "0",
                "2"
              ]
            },
            "board": [
              {
                "label": "finished",
                "value": "[3, 1, 2]",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Node 0 finishes last. Nodes 1, 2 and 3 are already finished, so nothing restarts.",
            "nodes": {
              "0": "done",
              "1": "done",
              "2": "done",
              "3": "done"
            },
            "tones": {
              "0": "green",
              "1": "green",
              "2": "green",
              "3": "green"
            },
            "tags": {
              "0": "#4",
              "1": "#2",
              "2": "#3",
              "3": "#1"
            },
            "strip": {
              "label": "path",
              "items": []
            },
            "board": [
              {
                "label": "finished",
                "value": "[3, 1, 2, 0]",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Reverse the finish list: 0 2 1 3. Every edge now points from earlier to later.",
            "nodes": {
              "0": "done",
              "1": "done",
              "2": "done",
              "3": "done"
            },
            "tags": {
              "0": "1st",
              "1": "3rd",
              "2": "2nd",
              "3": "4th"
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
              },
              {
                "from": "1",
                "to": "3",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "2",
                "to": "3",
                "tone": "green",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "finished",
                "value": "[3, 1, 2, 0]",
                "tone": "orange"
              },
              {
                "label": "reversed",
                "value": "[0, 2, 1, 3]",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Add an edge 3→0: visiting 3 meets 0 while 0 is still active. That is a cycle.",
            "nodes": {
              "0": "visited",
              "1": "visited",
              "3": "current"
            },
            "tones": {
              "0": "red",
              "1": "orange",
              "3": "orange"
            },
            "edges": [
              {
                "from": "0",
                "to": "1",
                "tone": "orange",
                "style": "bold"
              },
              {
                "from": "1",
                "to": "3",
                "tone": "orange",
                "style": "bold"
              },
              {
                "from": "3",
                "to": "0",
                "tone": "red",
                "style": "dashed"
              }
            ],
            "strip": {
              "label": "path",
              "items": [
                "0",
                "1",
                "3"
              ]
            },
            "board": [
              {
                "label": "order",
                "value": "none: cycle",
                "tone": "red"
              }
            ],
            "say": {
              "text": "Active means “still on my path”. Finished is safe.",
              "tone": "red"
            }
          }
        ]
      }
    }
  },
};
