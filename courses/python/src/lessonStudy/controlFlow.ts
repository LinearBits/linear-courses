import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const controlFlowLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s10-branches
  "python-micro-branches-conditions": {
    "game": "state-machine",
    "animation": {
      "id": "animate",
      "label": "First true wins",
      "title": "Ordered checks: the first true branch wins",
      "tone": "orange",
      "body": [
        "classify tests three branches in order: [[red|below 0]], then [[blue|equal to 0]], then [[green|everything else]]. Each input walks the row left to right.",
        "The moment one check is true, its branch runs and every check after it is **skipped**, never even evaluated."
      ],
      "note": "Put narrow checks before broad ones: if \"≤ 0\" came first, zero would be filed as negative.",
      "scene": {
        "kind": "grid",
        "headline": "classify(-2), classify(0), classify(3)",
        "rowLabels": [
          "-2",
          "0",
          "3"
        ],
        "colLabels": [
          "< 0",
          "== 0",
          "else",
          "out"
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
        "gaps": {
          "cols": [
            2
          ]
        },
        "frames": [
          {
            "hint": "Three inputs, three checks in a fixed order, one answer column.",
            "say": {
              "text": "Order is part of the logic.",
              "tone": "ink"
            }
          },
          {
            "hint": "-2 < 0 is true on the very first check: answer \"neg\". The other two are skipped.",
            "values": [
              [
                "yes",
                "skip",
                "skip",
                "neg"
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
            "marks": [
              {
                "r": 0,
                "c": 0,
                "tone": "green",
                "style": "fill"
              },
              {
                "r": 0,
                "c": 1,
                "c2": 2,
                "tone": "faint",
                "style": "cross"
              },
              {
                "r": 0,
                "c": 3,
                "tone": "red",
                "style": "ring"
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
                  3
                ]
              ],
              "tone": "red"
            },
            "board": [
              {
                "label": "checks run",
                "value": "1",
                "tone": "red"
              }
            ]
          },
          {
            "hint": "0 fails \"< 0\", passes \"== 0\": answer \"zero\". The else is skipped.",
            "values": [
              [
                "yes",
                "skip",
                "skip",
                "neg"
              ],
              [
                "no",
                "yes",
                "skip",
                "zero"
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
                "r": 1,
                "c": 0,
                "tone": "red",
                "style": "cross"
              },
              {
                "r": 1,
                "c": 1,
                "tone": "green",
                "style": "fill"
              },
              {
                "r": 1,
                "c": 2,
                "tone": "faint",
                "style": "cross"
              },
              {
                "r": 1,
                "c": 3,
                "tone": "blue",
                "style": "ring"
              }
            ],
            "path": {
              "cells": [
                [
                  1,
                  0
                ],
                [
                  1,
                  1
                ],
                [
                  1,
                  3
                ]
              ],
              "tone": "blue"
            },
            "board": [
              {
                "label": "checks run",
                "value": "2",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "3 fails both checks, so it falls through to else: answer \"pos\".",
            "values": [
              [
                "yes",
                "skip",
                "skip",
                "neg"
              ],
              [
                "no",
                "yes",
                "skip",
                "zero"
              ],
              [
                "no",
                "no",
                "yes",
                "pos"
              ]
            ],
            "marks": [
              {
                "r": 2,
                "c": 0,
                "c2": 1,
                "tone": "red",
                "style": "cross"
              },
              {
                "r": 2,
                "c": 2,
                "tone": "green",
                "style": "fill"
              },
              {
                "r": 2,
                "c": 3,
                "tone": "green",
                "style": "ring"
              }
            ],
            "path": {
              "cells": [
                [
                  2,
                  0
                ],
                [
                  2,
                  1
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
              "tone": "green"
            },
            "board": [
              {
                "label": "checks run",
                "value": "2 + else",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Exactly one \"yes\" per row: each input gets exactly one answer.",
            "values": [
              [
                "yes",
                "skip",
                "skip",
                "neg"
              ],
              [
                "no",
                "yes",
                "skip",
                "zero"
              ],
              [
                "no",
                "no",
                "yes",
                "pos"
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
                "c": 1,
                "tone": "green",
                "style": "done"
              },
              {
                "r": 2,
                "c": 2,
                "tone": "green",
                "style": "done"
              },
              {
                "r": 0,
                "c": 3,
                "r2": 2,
                "c2": 3,
                "tone": "purple",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "-2",
                "value": "negative",
                "tone": "red"
              },
              {
                "label": "0",
                "value": "zero",
                "tone": "blue"
              },
              {
                "label": "3",
                "value": "positive",
                "tone": "green"
              }
            ],
            "say": {
              "text": "First true branch runs; the rest never look.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  // s11-loops
  "python-micro-loop-forms": {
    "game": "running-scan",
    "animation": {
      "id": "animate",
      "label": "Three loop shapes",
      "title": "Index loop, value loop, condition loop",
      "tone": "blue",
      "body": [
        "An [[blue|index loop]] starts i at 0, checks i < 3, runs the body, then steps i. The running sum grows 2, 6, 12.",
        "At i = 3 the check fails, so the body never runs there: ranges are **half-open**. A [[green|value loop]] gives the same 12 without an index, and a [[orange|condition loop]] runs until its test turns false."
      ],
      "scene": {
        "kind": "array",
        "headline": "sum the values 2, 4, 6",
        "rows": [
          {
            "label": "values",
            "values": [
              2,
              4,
              6
            ],
            "showIndex": true
          },
          {
            "label": "sum",
            "values": [
              "",
              "",
              ""
            ]
          }
        ],
        "frames": [
          {
            "hint": "Set up: i = 0, sum = 0. The test i < 3 is checked before every pass.",
            "pointers": [
              {
                "row": 0,
                "at": 0,
                "label": "i",
                "tone": "blue"
              }
            ],
            "board": [
              {
                "label": "i",
                "value": "0",
                "tone": "blue"
              },
              {
                "label": "sum",
                "value": "0",
                "tone": "orange"
              },
              {
                "label": "test",
                "value": "0 < 3 true",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "i = 0: add 2. Sum is 2, then i steps to 1.",
            "values": [
              [
                2,
                4,
                6
              ],
              [
                2,
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 0,
                "label": "i",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "row": 0,
                "from": 0,
                "tone": "blue",
                "style": "fill"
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
                "tone": "orange",
                "label": "+2"
              }
            ],
            "board": [
              {
                "label": "i",
                "value": "0",
                "tone": "blue"
              },
              {
                "label": "sum",
                "value": "0 + 2 = 2",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "i = 1: add 4. Sum is 6.",
            "values": [
              [
                2,
                4,
                6
              ],
              [
                2,
                6,
                ""
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 1,
                "label": "i",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "row": 0,
                "from": 0,
                "tone": "faint",
                "style": "done"
              },
              {
                "row": 0,
                "from": 1,
                "tone": "blue",
                "style": "fill"
              }
            ],
            "hops": [
              {
                "row": 0,
                "from": 0,
                "to": 1,
                "tone": "blue",
                "label": "i + 1"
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
                "tone": "orange",
                "label": "+4"
              }
            ],
            "board": [
              {
                "label": "i",
                "value": "1",
                "tone": "blue"
              },
              {
                "label": "sum",
                "value": "2 + 4 = 6",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "i = 2: add 6. Sum is 12.",
            "values": [
              [
                2,
                4,
                6
              ],
              [
                2,
                6,
                12
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 2,
                "label": "i",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "row": 0,
                "from": 0,
                "to": 1,
                "tone": "faint",
                "style": "done"
              },
              {
                "row": 0,
                "from": 2,
                "tone": "blue",
                "style": "fill"
              }
            ],
            "hops": [
              {
                "row": 0,
                "from": 1,
                "to": 2,
                "tone": "blue",
                "label": "i + 1"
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
                "tone": "orange",
                "label": "+6"
              }
            ],
            "board": [
              {
                "label": "i",
                "value": "2",
                "tone": "blue"
              },
              {
                "label": "sum",
                "value": "6 + 6 = 12",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "i = 3: the test 3 < 3 is false, so the loop stops. Index 3 is never read.",
            "values": [
              [
                2,
                4,
                6
              ],
              [
                2,
                6,
                12
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 3,
                "label": "i",
                "tone": "red"
              }
            ],
            "marks": [
              {
                "row": 0,
                "from": 0,
                "to": 2,
                "tone": "green",
                "style": "done"
              },
              {
                "row": 1,
                "from": 2,
                "tone": "orange",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "test",
                "value": "3 < 3 false",
                "tone": "red"
              },
              {
                "label": "sum",
                "value": "12",
                "tone": "orange"
              }
            ],
            "say": {
              "text": "Half-open: the stop value is never visited.",
              "tone": "red"
            }
          },
          {
            "hint": "A value loop hands you 2, 4, 6 directly. Same three passes, same 12, no index to manage.",
            "values": [
              [
                2,
                4,
                6
              ],
              [
                2,
                6,
                12
              ]
            ],
            "marks": [
              {
                "row": 0,
                "from": 0,
                "to": 2,
                "tone": "green",
                "style": "bracket"
              }
            ],
            "board": [
              {
                "label": "value loop",
                "value": "2, 4, 6",
                "tone": "green"
              },
              {
                "label": "sum",
                "value": "12",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "A condition loop: countdown starts at 3, prints and drops by 1 while countdown > 0.",
            "values": [
              [
                2,
                4,
                6
              ],
              [
                2,
                6,
                12
              ]
            ],
            "strip": {
              "label": "printed",
              "items": [
                "3",
                "2",
                "1"
              ]
            },
            "board": [
              {
                "label": "countdown",
                "value": "3 → 2 → 1 → 0",
                "tone": "orange"
              },
              {
                "label": "test",
                "value": "0 > 0 false",
                "tone": "red"
              }
            ],
            "say": {
              "text": "The body must move the state, or it never ends.",
              "tone": "orange"
            }
          }
        ]
      }
    }
  },
  // s12-two-pointers
  "python-micro-two-pointers-window": {
    "game": "sliding-window",
    "animation": {
      "id": "animate",
      "label": "Grow, then shrink",
      "title": "Slide a window whose sum stays ≤ 6",
      "tone": "purple",
      "body": [
        "The [[blue|right]] edge adds one value per step. When the window sum breaks the rule (**sum ≤ 6**), the [[orange|left]] edge drops values until it holds again.",
        "Each value enters once and leaves at most once, so the scan stays linear. The same grow-then-shrink loop works for \"no repeated letter\" windows."
      ],
      "note": "Remove the outgoing value from the window state before moving left, or the state stops matching the bounds.",
      "scene": {
        "kind": "array",
        "headline": "longest window with sum ≤ 6",
        "rows": [
          {
            "label": "values",
            "values": [
              2,
              1,
              3,
              2,
              1
            ],
            "showIndex": true
          }
        ],
        "frames": [
          {
            "hint": "Both edges start at 0 with an empty window: sum 0, best 0.",
            "pointers": [
              {
                "at": 0,
                "label": "L",
                "tone": "orange"
              }
            ],
            "board": [
              {
                "label": "sum",
                "value": "0",
                "tone": "purple"
              },
              {
                "label": "best",
                "value": "0",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "R = 0 takes in 2. Sum 2 ≤ 6, width 1, best 1.",
            "pointers": [
              {
                "at": 0,
                "label": "L",
                "tone": "orange"
              },
              {
                "at": 0,
                "label": "R",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 0,
                "to": 0,
                "tone": "purple",
                "style": "bracket"
              }
            ],
            "board": [
              {
                "label": "sum",
                "value": "2",
                "tone": "purple"
              },
              {
                "label": "width",
                "value": "1",
                "tone": "blue"
              },
              {
                "label": "best",
                "value": "1",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "R = 1 adds 1: sum 3, width 2, best 2.",
            "pointers": [
              {
                "at": 0,
                "label": "L",
                "tone": "orange"
              },
              {
                "at": 1,
                "label": "R",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 0,
                "to": 1,
                "tone": "purple",
                "style": "bracket"
              }
            ],
            "hops": [
              {
                "from": 0,
                "to": 1,
                "tone": "blue",
                "label": "+1"
              }
            ],
            "board": [
              {
                "label": "sum",
                "value": "3",
                "tone": "purple"
              },
              {
                "label": "width",
                "value": "2",
                "tone": "blue"
              },
              {
                "label": "best",
                "value": "2",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "R = 2 adds 3: sum 6, still allowed. Width 3, best 3.",
            "pointers": [
              {
                "at": 0,
                "label": "L",
                "tone": "orange"
              },
              {
                "at": 2,
                "label": "R",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 0,
                "to": 2,
                "tone": "green",
                "style": "bracket"
              }
            ],
            "hops": [
              {
                "from": 1,
                "to": 2,
                "tone": "blue",
                "label": "+3"
              }
            ],
            "board": [
              {
                "label": "sum",
                "value": "6",
                "tone": "purple"
              },
              {
                "label": "width",
                "value": "3",
                "tone": "blue"
              },
              {
                "label": "best",
                "value": "3",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "R = 3 adds 2: sum 8 breaks the rule. The window is invalid until L moves.",
            "pointers": [
              {
                "at": 0,
                "label": "L",
                "tone": "orange"
              },
              {
                "at": 3,
                "label": "R",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 0,
                "to": 3,
                "tone": "red",
                "style": "bracket"
              }
            ],
            "hops": [
              {
                "from": 2,
                "to": 3,
                "tone": "blue",
                "label": "+2"
              }
            ],
            "board": [
              {
                "label": "sum",
                "value": "8 > 6",
                "tone": "red"
              },
              {
                "label": "best",
                "value": "3",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Too big: shrink from the left.",
              "tone": "red"
            }
          },
          {
            "hint": "Drop values[0] = 2: sum 6, L = 1. Valid again, width 3, best stays 3.",
            "pointers": [
              {
                "at": 1,
                "label": "L",
                "tone": "orange"
              },
              {
                "at": 3,
                "label": "R",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 0,
                "tone": "faint",
                "style": "cross"
              },
              {
                "from": 1,
                "to": 3,
                "tone": "purple",
                "style": "bracket"
              }
            ],
            "hops": [
              {
                "from": 0,
                "to": 1,
                "tone": "orange",
                "label": "−2"
              }
            ],
            "board": [
              {
                "label": "sum",
                "value": "8 − 2 = 6",
                "tone": "purple"
              },
              {
                "label": "width",
                "value": "3",
                "tone": "blue"
              },
              {
                "label": "best",
                "value": "3",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "R = 4 adds 1: sum 7, so drop values[1] = 1. Sum 6, L = 2, width 3.",
            "pointers": [
              {
                "at": 2,
                "label": "L",
                "tone": "orange"
              },
              {
                "at": 4,
                "label": "R",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 0,
                "to": 1,
                "tone": "faint",
                "style": "cross"
              },
              {
                "from": 2,
                "to": 4,
                "tone": "purple",
                "style": "bracket"
              }
            ],
            "hops": [
              {
                "from": 1,
                "to": 2,
                "tone": "orange",
                "label": "−1"
              }
            ],
            "board": [
              {
                "label": "sum",
                "value": "7 − 1 = 6",
                "tone": "purple"
              },
              {
                "label": "width",
                "value": "3",
                "tone": "blue"
              },
              {
                "label": "best",
                "value": "3",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "R has passed the end. The longest window with sum ≤ 6 holds 3 values.",
            "pointers": [
              {
                "at": 2,
                "label": "L",
                "tone": "orange"
              },
              {
                "at": 5,
                "label": "R",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 0,
                "to": 2,
                "tone": "green",
                "style": "bracket"
              }
            ],
            "board": [
              {
                "label": "answer",
                "value": "3",
                "tone": "green"
              },
              {
                "label": "L moves",
                "value": "2",
                "tone": "orange"
              },
              {
                "label": "R moves",
                "value": "5",
                "tone": "blue"
              }
            ],
            "say": {
              "text": "Each value entered once and left at most once.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  "python-micro-itertools-groupby-accumulate": {
    "game": "running-scan",
    "animation": {
      "id": "animate",
      "label": "Stream runs",
      "title": "Collapse adjacent runs and fold prefixes",
      "tone": "purple",
      "body": [
        "`groupby` walks the sequence once, starting a new group each time a neighbor changes value.",
        "Feeding run lengths into `accumulate(..., initial=0)` produces the exact start offset of every run."
      ],
      "note": "Consume each group iterator immediately before advancing the outer groupby loop.",
      "scene": {
        "kind": "array",
        "headline": "signal = [2, 2, 5, 5, 5, 1, 8, 8]",
        "rows": [
          { "label": "signal", "values": [2, 2, 5, 5, 5, 1, 8, 8] },
          { "label": "prefix", "values": [0, 0, 0, 0, 0] }
        ],
        "frames": [
          {
            "hint": "First contiguous run: two 2s -> (2, 2), prefix advances from 0 to 2.",
            "values": [
              [2, 2, 5, 5, 5, 1, 8, 8],
              [0, 2, 0, 0, 0]
            ],
            "marks": [
              { "row": 0, "from": 0, "to": 1, "tone": "blue", "style": "fill" }
            ],
            "board": [
              { "label": "run 1", "value": "(2, 2)", "tone": "blue" }
            ]
          },
          {
            "hint": "Value changes to 5: groupby yields three 5s -> (5, 3), prefix reaches 5.",
            "values": [
              [2, 2, 5, 5, 5, 1, 8, 8],
              [0, 2, 5, 0, 0]
            ],
            "marks": [
              { "row": 0, "from": 0, "to": 1, "tone": "faint", "style": "done" },
              { "row": 0, "from": 2, "to": 4, "tone": "purple", "style": "fill" }
            ],
            "board": [
              { "label": "run 2", "value": "(5, 3)", "tone": "purple" }
            ]
          },
          {
            "hint": "Single 1 forms its own run (1, 1); prefix advances to 6.",
            "values": [
              [2, 2, 5, 5, 5, 1, 8, 8],
              [0, 2, 5, 6, 0]
            ],
            "marks": [
              { "row": 0, "from": 0, "to": 4, "tone": "faint", "style": "done" },
              { "row": 0, "from": 5, "tone": "orange", "style": "fill" }
            ],
            "board": [
              { "label": "run 3", "value": "(1, 1)", "tone": "orange" }
            ]
          },
          {
            "hint": "Final run of two 8s completes [(2,2),(5,3),(1,1),(8,2)] and prefix [0,2,5,6,8].",
            "values": [
              [2, 2, 5, 5, 5, 1, 8, 8],
              [0, 2, 5, 6, 8]
            ],
            "marks": [
              { "row": 0, "from": 6, "to": 7, "tone": "green", "style": "fill" },
              { "row": 1, "from": 0, "to": 4, "tone": "green", "style": "ring" }
            ],
            "board": [
              { "label": "runs", "value": "4 runs, total 8", "tone": "green" }
            ],
            "say": { "text": "One lazy pass, zero slice copies.", "tone": "green" }
          }
        ]
      }
    }
  },
};
