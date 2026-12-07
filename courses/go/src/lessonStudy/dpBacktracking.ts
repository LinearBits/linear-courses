import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const dpBacktrackingLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s34-rolling-dp
  "go-tiny-rolling-dp": {
    "game": "knapsack",
    "animation": {
      "id": "animate",
      "label": "Two numbers roll",
      "title": "Keep only the two answers you need",
      "tone": "pink",
      "body": [
        "Pick houses from **2 7 9 3 1** with no two neighbors. At each house: [[green|take]] it (best two back + value) or [[blue|skip]] it (best one back). Keep the larger.",
        "The full row of best answers is drawn for you, but the loop only ever reads two of them. Older cells fade: two variables are enough, and the answer is **12**."
      ],
      "note": "Roll both values together: the new “two back” is the old “one back”.",
      "scene": {
        "kind": "array",
        "headline": "Best total with no two neighbors",
        "rows": [
          {
            "label": "house",
            "values": [
              2,
              7,
              9,
              3,
              1
            ],
            "showIndex": true
          },
          {
            "label": "best",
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
            "hint": "Before any house, both running answers are 0.",
            "pointers": [
              {
                "row": 0,
                "at": 0,
                "label": "now",
                "tone": "pink"
              }
            ],
            "board": [
              {
                "label": "two back",
                "value": "0",
                "tone": "purple"
              },
              {
                "label": "one back",
                "value": "0",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "House 2: take 0 + 2 = 2, skip gives 0. Best is 2.",
            "values": [
              [
                2,
                7,
                9,
                3,
                1
              ],
              [
                2,
                "",
                "",
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 0,
                "label": "now",
                "tone": "pink"
              },
              {
                "row": 1,
                "at": -1,
                "label": "one",
                "tone": "blue"
              }
            ],
            "board": [
              {
                "label": "take",
                "value": "0 + 2 = 2",
                "tone": "green"
              },
              {
                "label": "skip",
                "value": "0",
                "tone": "blue"
              },
              {
                "label": "best",
                "value": "2",
                "tone": "pink"
              }
            ]
          },
          {
            "hint": "House 7: take 0 + 7 = 7 beats skip 2. Best is 7.",
            "values": [
              [
                2,
                7,
                9,
                3,
                1
              ],
              [
                2,
                7,
                "",
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 1,
                "label": "now",
                "tone": "pink"
              },
              {
                "row": 1,
                "at": -1,
                "label": "two",
                "tone": "purple"
              },
              {
                "row": 1,
                "at": 0,
                "label": "one",
                "tone": "blue"
              }
            ],
            "board": [
              {
                "label": "take",
                "value": "0 + 7 = 7",
                "tone": "green"
              },
              {
                "label": "skip",
                "value": "2",
                "tone": "blue"
              },
              {
                "label": "best",
                "value": "7",
                "tone": "pink"
              }
            ]
          },
          {
            "hint": "House 9: take 2 + 9 = 11 beats skip 7. Best is 11.",
            "values": [
              [
                2,
                7,
                9,
                3,
                1
              ],
              [
                2,
                7,
                11,
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 2,
                "label": "now",
                "tone": "pink"
              },
              {
                "row": 1,
                "at": 0,
                "label": "two",
                "tone": "purple"
              },
              {
                "row": 1,
                "at": 1,
                "label": "one",
                "tone": "blue"
              }
            ],
            "hops": [
              {
                "row": 1,
                "from": 0,
                "to": 2,
                "tone": "green",
                "label": "+9"
              }
            ],
            "board": [
              {
                "label": "take",
                "value": "2 + 9 = 11",
                "tone": "green"
              },
              {
                "label": "skip",
                "value": "7",
                "tone": "blue"
              },
              {
                "label": "best",
                "value": "11",
                "tone": "pink"
              }
            ]
          },
          {
            "hint": "House 3: take 7 + 3 = 10 loses to skip 11. Best stays 11; cell 0 is now unused.",
            "values": [
              [
                2,
                7,
                9,
                3,
                1
              ],
              [
                2,
                7,
                11,
                11,
                ""
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 3,
                "label": "now",
                "tone": "pink"
              },
              {
                "row": 1,
                "at": 1,
                "label": "two",
                "tone": "purple"
              },
              {
                "row": 1,
                "at": 2,
                "label": "one",
                "tone": "blue"
              }
            ],
            "hops": [
              {
                "row": 1,
                "from": 2,
                "to": 3,
                "tone": "blue",
                "label": "skip"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "tone": "faint",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "take",
                "value": "7 + 3 = 10",
                "tone": "green"
              },
              {
                "label": "skip",
                "value": "11",
                "tone": "blue"
              },
              {
                "label": "best",
                "value": "11",
                "tone": "pink"
              }
            ]
          },
          {
            "hint": "House 1: take 11 + 1 = 12 beats skip 11. Best is 12.",
            "values": [
              [
                2,
                7,
                9,
                3,
                1
              ],
              [
                2,
                7,
                11,
                11,
                12
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 4,
                "label": "now",
                "tone": "pink"
              },
              {
                "row": 1,
                "at": 2,
                "label": "two",
                "tone": "purple"
              },
              {
                "row": 1,
                "at": 3,
                "label": "one",
                "tone": "blue"
              }
            ],
            "hops": [
              {
                "row": 1,
                "from": 2,
                "to": 4,
                "tone": "green",
                "label": "+1"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "to": 1,
                "tone": "faint",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "take",
                "value": "11 + 1 = 12",
                "tone": "green"
              },
              {
                "label": "skip",
                "value": "11",
                "tone": "blue"
              },
              {
                "label": "best",
                "value": "12",
                "tone": "pink"
              }
            ]
          },
          {
            "hint": "Answer 12 = 2 + 9 + 1. Only “two back” and “one back” were ever needed.",
            "values": [
              [
                2,
                7,
                9,
                3,
                1
              ],
              [
                2,
                7,
                11,
                11,
                12
              ]
            ],
            "marks": [
              {
                "row": 0,
                "from": 0,
                "tone": "green",
                "style": "ring"
              },
              {
                "row": 0,
                "from": 2,
                "tone": "green",
                "style": "ring"
              },
              {
                "row": 0,
                "from": 4,
                "tone": "green",
                "style": "ring"
              },
              {
                "row": 1,
                "from": 0,
                "to": 2,
                "tone": "faint",
                "style": "fill"
              }
            ],
            "pointers": [
              {
                "row": 1,
                "at": 4,
                "label": "ans",
                "tone": "pink"
              }
            ],
            "board": [
              {
                "label": "answer",
                "value": "12",
                "tone": "pink"
              },
              {
                "label": "memory",
                "value": "2 numbers, not 5",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Same recurrence, smaller memory.",
              "tone": "pink"
            }
          }
        ]
      }
    }
  },
  // s35-grid-dp
  "go-tiny-grid-dp-memo": {
    "game": "grid-dp",
    "animation": {
      "id": "animate",
      "label": "Paths add up",
      "title": "Each cell adds the cell above and left",
      "tone": "blue",
      "body": [
        "Count paths through a **3 × 4** grid moving only right or down. A cell can be entered from [[orange|above]] or from the [[purple|left]], so its count is the sum of those two.",
        "The table fills row by row; top-down recursion asks for the corner and caches each coordinate it solves. Both reach **10**."
      ],
      "note": "Give every row its own storage; a shared row makes each write appear in every row.",
      "scene": {
        "kind": "grid",
        "headline": "Right/down paths in a 3 × 4 grid",
        "rowLabels": [
          "r0",
          "r1",
          "r2"
        ],
        "colLabels": [
          "c0",
          "c1",
          "c2",
          "c3"
        ],
        "cells": [
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "",
            ""
          ]
        ],
        "frames": [
          {
            "hint": "Each cell will hold the number of right/down paths from the start to it.",
            "marks": [
              {
                "r": 0,
                "c": 0,
                "tone": "green",
                "style": "ring"
              },
              {
                "r": 2,
                "c": 3,
                "tone": "pink",
                "style": "ring"
              }
            ],
            "say": {
              "text": "How many ways from the green cell to the pink one?",
              "tone": "blue"
            }
          },
          {
            "hint": "Base cases: the top row and left column have exactly one path, a straight line.",
            "values": [
              [
                1,
                1,
                1,
                1
              ],
              [
                1,
                "",
                "",
                ""
              ],
              [
                1,
                "",
                "",
                ""
              ]
            ],
            "marks": [
              {
                "r": 0,
                "c": 0,
                "c2": 3,
                "tone": "green",
                "style": "fill"
              },
              {
                "r": 1,
                "c": 0,
                "r2": 2,
                "tone": "green",
                "style": "fill"
              }
            ]
          },
          {
            "hint": "(1,1) = above 1 + left 1 = 2.",
            "values": [
              [
                1,
                1,
                1,
                1
              ],
              [
                1,
                2,
                "",
                ""
              ],
              [
                1,
                "",
                "",
                ""
              ]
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
                "tone": "orange"
              },
              {
                "from": [
                  1,
                  0
                ],
                "to": [
                  1,
                  1
                ],
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "r": 1,
                "c": 1,
                "tone": "blue",
                "style": "ring"
              }
            ]
          },
          {
            "hint": "Rest of row 1: (1,2) = 1 + 2 = 3, then (1,3) = 1 + 3 = 4.",
            "values": [
              [
                1,
                1,
                1,
                1
              ],
              [
                1,
                2,
                3,
                4
              ],
              [
                1,
                "",
                "",
                ""
              ]
            ],
            "arrows": [
              {
                "from": [
                  0,
                  3
                ],
                "to": [
                  1,
                  3
                ],
                "tone": "orange"
              },
              {
                "from": [
                  1,
                  2
                ],
                "to": [
                  1,
                  3
                ],
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "r": 1,
                "c": 2,
                "c2": 3,
                "tone": "blue",
                "style": "ring"
              }
            ]
          },
          {
            "hint": "Row 2: (2,1) = 2 + 1 = 3, then (2,2) = 3 + 3 = 6.",
            "values": [
              [
                1,
                1,
                1,
                1
              ],
              [
                1,
                2,
                3,
                4
              ],
              [
                1,
                3,
                6,
                ""
              ]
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
                "tone": "orange"
              },
              {
                "from": [
                  2,
                  1
                ],
                "to": [
                  2,
                  2
                ],
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "r": 2,
                "c": 1,
                "c2": 2,
                "tone": "blue",
                "style": "ring"
              }
            ]
          },
          {
            "hint": "The corner: (2,3) = above 4 + left 6 = 10 paths.",
            "values": [
              [
                1,
                1,
                1,
                1
              ],
              [
                1,
                2,
                3,
                4
              ],
              [
                1,
                3,
                6,
                10
              ]
            ],
            "arrows": [
              {
                "from": [
                  1,
                  3
                ],
                "to": [
                  2,
                  3
                ],
                "tone": "orange",
                "label": "4"
              },
              {
                "from": [
                  2,
                  2
                ],
                "to": [
                  2,
                  3
                ],
                "tone": "purple",
                "label": "6"
              }
            ],
            "marks": [
              {
                "r": 2,
                "c": 3,
                "tone": "pink",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "table",
                "value": "10",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "Top-down asks (2,3) for (1,3) + (2,2) and recurses; each cell is solved once, then cached.",
            "values": [
              [
                1,
                1,
                1,
                1
              ],
              [
                1,
                2,
                3,
                4
              ],
              [
                1,
                3,
                6,
                10
              ]
            ],
            "marks": [
              {
                "r": 1,
                "c": 1,
                "r2": 2,
                "c2": 3,
                "tone": "teal",
                "style": "done"
              }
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
                ],
                [
                  2,
                  3
                ]
              ],
              "tone": "pink"
            },
            "board": [
              {
                "label": "table",
                "value": "10",
                "tone": "blue"
              },
              {
                "label": "memo",
                "value": "10",
                "tone": "teal"
              }
            ],
            "say": {
              "text": "One of the 10 routes. Same state, same answer.",
              "tone": "pink"
            }
          }
        ]
      }
    }
  },
  // s36-backtracking
  "go-tiny-backtracking-undo": {
    "game": "backtrack",
    "animation": {
      "id": "animate",
      "label": "Choose, explore, undo",
      "title": "One path, many branches, copied answers",
      "tone": "purple",
      "body": [
        "Subsets of **[1, 2]**: at each index, first [[blue|skip]] the value, then [[green|choose]] it, explore, and [[orange|undo]] it. One shared path grows and shrinks.",
        "When the index reaches the end, save a **copy** of the path. The answer order is **[], [2], [1], [1, 2]**."
      ],
      "note": "Saving path itself stores headers into one shared array, so later choices overwrite earlier answers: the saved [2] ends up reading [1].",
      "scene": {
        "kind": "array",
        "headline": "subsets of [1, 2]",
        "rows": [
          {
            "label": "values",
            "values": [
              1,
              2
            ],
            "showIndex": true
          },
          {
            "label": "path",
            "values": [
              "",
              ""
            ]
          }
        ],
        "frames": [
          {
            "hint": "Skip 1, skip 2: the index reaches the end with an empty path. Save a copy of [].",
            "pointers": [
              {
                "row": 0,
                "at": 2,
                "label": "i",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "row": 0,
                "from": 0,
                "to": 1,
                "tone": "faint",
                "style": "cross"
              }
            ],
            "strip": {
              "label": "calls",
              "items": [
                "s(0)",
                "s(1)",
                "s(2)"
              ]
            },
            "board": [
              {
                "label": "answer",
                "value": "[[]]",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Back at index 1: choose 2, path [2], explore to the end, save a copy of [2].",
            "values": [
              [
                1,
                2
              ],
              [
                2,
                ""
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 2,
                "label": "i",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "row": 0,
                "from": 0,
                "tone": "faint",
                "style": "cross"
              },
              {
                "row": 0,
                "from": 1,
                "tone": "green",
                "style": "fill"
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
                "tone": "green",
                "label": "choose"
              }
            ],
            "strip": {
              "label": "calls",
              "items": [
                "s(0)",
                "s(1)",
                "s(2)"
              ]
            },
            "board": [
              {
                "label": "answer",
                "value": "[[],[2]]",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Undo: pop 2, the path is empty again, and we return to index 0.",
            "pointers": [
              {
                "row": 0,
                "at": 0,
                "label": "i",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "tone": "orange",
                "style": "cross"
              }
            ],
            "strip": {
              "label": "calls",
              "items": [
                "s(0)"
              ]
            },
            "board": [
              {
                "label": "answer",
                "value": "[[],[2]]",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "Every choose has exactly one undo.",
              "tone": "orange"
            }
          },
          {
            "hint": "Choose 1: path [1]. Skip 2, reach the end, save a copy of [1].",
            "values": [
              [
                1,
                2
              ],
              [
                1,
                ""
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 2,
                "label": "i",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "row": 0,
                "from": 0,
                "tone": "green",
                "style": "fill"
              },
              {
                "row": 0,
                "from": 1,
                "tone": "faint",
                "style": "cross"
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
                "tone": "green",
                "label": "choose"
              }
            ],
            "strip": {
              "label": "calls",
              "items": [
                "s(0)",
                "s(1)",
                "s(2)"
              ]
            },
            "board": [
              {
                "label": "answer",
                "value": "[[],[2],[1]]",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Choose 2 as well: path [1, 2]. At the end, save a copy of [1, 2].",
            "values": [
              [
                1,
                2
              ],
              [
                1,
                2
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 2,
                "label": "i",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "row": 0,
                "from": 0,
                "to": 1,
                "tone": "green",
                "style": "fill"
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
                  1
                ],
                "tone": "green",
                "label": "choose"
              }
            ],
            "strip": {
              "label": "calls",
              "items": [
                "s(0)",
                "s(1)",
                "s(2)"
              ]
            },
            "board": [
              {
                "label": "answer",
                "value": "[[],[2],[1],[1,2]]",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Unwind: pop 2, then pop 1. The shared path is empty, exactly as it started.",
            "marks": [
              {
                "row": 1,
                "from": 0,
                "to": 1,
                "tone": "orange",
                "style": "cross"
              }
            ],
            "strip": {
              "label": "calls",
              "items": []
            },
            "board": [
              {
                "label": "answer",
                "value": "[[],[2],[1],[1,2]]",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Without copies, every save shares the path's array, so choosing 1 overwrites the saved 2.",
            "board": [
              {
                "label": "with copies",
                "value": "[[],[2],[1],[1,2]]",
                "tone": "green"
              },
              {
                "label": "no copies",
                "value": "[[],[1],[1],[1,2]]",
                "tone": "red"
              }
            ],
            "say": {
              "text": "Snapshot the path; never store the live one.",
              "tone": "purple"
            }
          }
        ]
      }
    }
  },
};
