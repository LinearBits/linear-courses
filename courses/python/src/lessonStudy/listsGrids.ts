import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const listsGridsLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s04-arrays-grids
  "python-micro-lists-and-grids": {
    "game": "matrix-walk",
    "animation": {
      "id": "animate",
      "label": "Walk the grid",
      "title": "Pick a row, then a column",
      "tone": "teal",
      "body": [
        "A grid is a list of rows. Its size is **rows × columns**: 2 × 3 here. Read a cell by choosing the [[blue|row]] first, then the [[orange|column]].",
        "Writing one cell leaves its neighbors alone. Walking a row visits its columns left to right, so row 1 sums to 4 + 5 + 9 = 18."
      ],
      "note": "Check that the grid has a first row before reading its column count.",
      "scene": {
        "kind": "grid",
        "headline": "A 2 × 3 grid",
        "rowLabels": [
          "r0",
          "r1"
        ],
        "colLabels": [
          "c0",
          "c1",
          "c2"
        ],
        "cells": [
          [
            1,
            2,
            3
          ],
          [
            4,
            5,
            6
          ]
        ],
        "frames": [
          {
            "hint": "Two rows, each holding three columns. Count rows first, then a row's length.",
            "marks": [
              {
                "r": 0,
                "c": 0,
                "c2": 2,
                "tone": "blue",
                "style": "ring"
              },
              {
                "r": 1,
                "c": 0,
                "c2": 2,
                "tone": "orange",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "rows",
                "value": "2",
                "tone": "blue"
              },
              {
                "label": "columns",
                "value": "3",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Read grid[1][1]: go to row 1, then step to column 1. The cell holds 5.",
            "marks": [
              {
                "r": 1,
                "c": 0,
                "c2": 2,
                "tone": "faint",
                "style": "fill"
              },
              {
                "r": 1,
                "c": 1,
                "tone": "blue",
                "style": "ring"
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
                "tone": "blue",
                "label": "row 1"
              }
            ],
            "board": [
              {
                "label": "grid[1][1]",
                "value": "5",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "Write grid[1][2] = 9. Only that one cell changes.",
            "values": [
              [
                1,
                2,
                3
              ],
              [
                4,
                5,
                9
              ]
            ],
            "marks": [
              {
                "r": 1,
                "c": 2,
                "tone": "green",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "grid[1][2]",
                "value": "6 → 9",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Neighbors keep their values.",
              "tone": "green"
            }
          },
          {
            "hint": "Walk row 1 column by column and keep a running sum.",
            "values": [
              [
                1,
                2,
                3
              ],
              [
                4,
                5,
                9
              ]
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
                  2
                ]
              ],
              "tone": "orange"
            },
            "strip": {
              "label": "sum",
              "items": [
                "4",
                "9",
                "18"
              ]
            },
            "board": [
              {
                "label": "row 1 sum",
                "value": "4 + 5 + 9 = 18",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "The last cell sits at row rows − 1, column columns − 1: grid[1][2].",
            "values": [
              [
                1,
                2,
                3
              ],
              [
                4,
                5,
                9
              ]
            ],
            "marks": [
              {
                "r": 0,
                "c": 0,
                "r2": 1,
                "c2": 2,
                "tone": "faint",
                "style": "done"
              },
              {
                "r": 1,
                "c": 2,
                "tone": "purple",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "size",
                "value": "2 × 3",
                "tone": "teal"
              },
              {
                "label": "last cell",
                "value": "9 at [1][2]",
                "tone": "purple"
              },
              {
                "label": "flat index",
                "value": "1 × 3 + 2 = 5",
                "tone": "blue"
              }
            ]
          }
        ]
      }
    }
  },
  // s05-append-copy
  "python-micro-list-append-copy": {
    "game": "read-write",
    "animation": {
      "id": "animate",
      "label": "Alias or copy",
      "title": "Two names, one list; or two lists",
      "tone": "pink",
      "body": [
        "An [[pink|alias]] is a second name for the **same** list: a change through either name shows up in both.",
        "A [[green|copy]] builds a new list with its own storage. Appends, removals and writes on one side never reach the other."
      ],
      "note": "A copy is shallow: if an item is itself a list, both copies still share that inner list.",
      "scene": {
        "kind": "array",
        "headline": "Shared list on top, copy below",
        "rows": [
          {
            "label": "base/alias",
            "values": [
              1,
              2,
              "",
              ""
            ]
          },
          {
            "label": "copy",
            "values": [
              "",
              "",
              "",
              ""
            ]
          }
        ],
        "frames": [
          {
            "hint": "base holds 1, 2. Naming it alias adds a second name, not a second list.",
            "pointers": [
              {
                "at": 0,
                "label": "both",
                "tone": "pink"
              }
            ],
            "marks": [
              {
                "from": 0,
                "to": 1,
                "tone": "pink",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "names",
                "value": "base, alias",
                "tone": "pink"
              },
              {
                "label": "lists",
                "value": "1",
                "tone": "pink"
              }
            ]
          },
          {
            "hint": "Copying builds a new list and copies each value into its own boxes.",
            "values": [
              [
                1,
                2,
                "",
                ""
              ],
              [
                1,
                2,
                "",
                ""
              ]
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
                "label": "copy"
              },
              {
                "from": [
                  0,
                  1
                ],
                "to": [
                  1,
                  1
                ],
                "tone": "green"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "to": 1,
                "tone": "green",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "lists",
                "value": "2",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Append 3 through alias. The shared list grows, so base sees 3 too.",
            "values": [
              [
                1,
                2,
                3,
                ""
              ],
              [
                1,
                2,
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 2,
                "label": "alias",
                "tone": "pink"
              }
            ],
            "marks": [
              {
                "from": 2,
                "tone": "pink",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "base",
                "value": "1, 2, 3",
                "tone": "pink"
              },
              {
                "label": "alias",
                "value": "1, 2, 3",
                "tone": "pink"
              },
              {
                "label": "copy",
                "value": "1, 2",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Remove the last item through base: it returns 3, and alias shrinks with it.",
            "values": [
              [
                1,
                2,
                "",
                ""
              ],
              [
                1,
                2,
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 2,
                "label": "base",
                "tone": "orange"
              }
            ],
            "marks": [
              {
                "from": 2,
                "tone": "orange",
                "style": "cross"
              }
            ],
            "board": [
              {
                "label": "removed",
                "value": "3",
                "tone": "orange"
              },
              {
                "label": "base, alias",
                "value": "1, 2",
                "tone": "pink"
              },
              {
                "label": "copy",
                "value": "1, 2",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Write 9 into the copy's first box. The shared list keeps its 1.",
            "values": [
              [
                1,
                2,
                "",
                ""
              ],
              [
                9,
                2,
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "row": 1,
                "at": 0,
                "label": "copy",
                "tone": "green"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "tone": "green",
                "style": "fill"
              },
              {
                "from": 0,
                "tone": "pink",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "base",
                "value": "1, 2",
                "tone": "pink"
              },
              {
                "label": "copy",
                "value": "9, 2",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Separate storage: changes stay on their side.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  // s06-index-mutation
  "python-micro-enumerate-mutation": {
    "game": "reversal",
    "animation": {
      "id": "animate",
      "label": "Name vs index",
      "title": "Loop names read; indexes write back",
      "tone": "orange",
      "body": [
        "A value loop binds a **name** to each element in turn. Reading it is fine: the sum of 1, 2, 3 is 6. Assigning to that name only rebinds the name; the list keeps its element.",
        "To change the list, loop over [[orange|indexes]] and write to values[i]. Doubling each element turns 1, 2, 3 into 2, 4, 6."
      ],
      "note": "If a loop gives you both index and value, read from value but write through the index.",
      "scene": {
        "kind": "array",
        "headline": "The list on top, the loop variable below",
        "rows": [
          {
            "label": "values",
            "values": [
              1,
              2,
              3
            ],
            "showIndex": true
          },
          {
            "label": "loop var",
            "values": [
              ""
            ]
          }
        ],
        "frames": [
          {
            "hint": "The value loop binds the loop variable to values[0]: 1. sum = 1.",
            "values": [
              [
                1,
                2,
                3
              ],
              [
                1
              ]
            ],
            "pointers": [
              {
                "at": 0,
                "label": "read",
                "tone": "blue"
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
                "label": "bind"
              }
            ],
            "board": [
              {
                "label": "sum",
                "value": "1",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "value = value * 10 rebinds the loop variable to 10. values[0] is still 1.",
            "values": [
              [
                1,
                2,
                3
              ],
              [
                10
              ]
            ],
            "pointers": [
              {
                "at": 0,
                "label": "read",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "tone": "red",
                "style": "fill"
              },
              {
                "from": 0,
                "tone": "faint",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "loop var",
                "value": "10",
                "tone": "red"
              },
              {
                "label": "values[0]",
                "value": "1",
                "tone": "blue"
              }
            ],
            "say": {
              "text": "The new value went to the name, not the list.",
              "tone": "red"
            }
          },
          {
            "hint": "After all three passes the list is untouched and sum = 6.",
            "values": [
              [
                1,
                2,
                3
              ],
              [
                30
              ]
            ],
            "pointers": [
              {
                "at": 2,
                "label": "read",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 0,
                "to": 2,
                "tone": "faint",
                "style": "done"
              }
            ],
            "board": [
              {
                "label": "sum",
                "value": "1 + 2 + 3 = 6",
                "tone": "blue"
              },
              {
                "label": "values",
                "value": "1, 2, 3",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "An index loop writes back: values[0] = 1 × 2 = 2, inside the list itself.",
            "values": [
              [
                2,
                2,
                3
              ],
              [
                ""
              ]
            ],
            "pointers": [
              {
                "at": 0,
                "label": "i",
                "tone": "orange"
              }
            ],
            "marks": [
              {
                "from": 0,
                "tone": "orange",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "values[0]",
                "value": "1 → 2",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "i = 1: values[1] = 2 × 2 = 4.",
            "values": [
              [
                2,
                4,
                3
              ],
              [
                ""
              ]
            ],
            "pointers": [
              {
                "at": 1,
                "label": "i",
                "tone": "orange"
              }
            ],
            "marks": [
              {
                "from": 0,
                "tone": "green",
                "style": "done"
              },
              {
                "from": 1,
                "tone": "orange",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "values[1]",
                "value": "2 → 4",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "i = 2: values[2] = 3 × 2 = 6. Every index write reached the list.",
            "values": [
              [
                2,
                4,
                6
              ],
              [
                ""
              ]
            ],
            "marks": [
              {
                "from": 0,
                "to": 2,
                "tone": "green",
                "style": "done"
              }
            ],
            "board": [
              {
                "label": "values",
                "value": "2, 4, 6",
                "tone": "green"
              },
              {
                "label": "sum before",
                "value": "6",
                "tone": "blue"
              }
            ],
            "say": {
              "text": "Read with values, write with indexes.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  // s07-prefix
  "python-micro-prefix-accumulation": {
    "game": "prefix-sum",
    "animation": {
      "id": "animate",
      "label": "Build the prefix",
      "title": "Running totals answer any range sum",
      "tone": "blue",
      "body": [
        "The prefix list starts with a leading **0** and gains one box per value: each box is the box before it plus the next value.",
        "Then any range sum is one [[green|subtraction]]: the total up to the right edge minus the total before the left edge."
      ],
      "note": "prefix has one more box than values. prefix[i] is the sum of the first i values.",
      "scene": {
        "kind": "array",
        "headline": "values 3 1 4 1 5 → prefix",
        "showIndex": true,
        "rows": [
          {
            "label": "values",
            "values": [
              3,
              1,
              4,
              1,
              5
            ]
          },
          {
            "label": "prefix",
            "values": [
              0,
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
            "hint": "prefix[0] = 0: the sum of no values at all.",
            "marks": [
              {
                "row": 1,
                "from": 0,
                "tone": "blue",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "prefix[0]",
                "value": "0",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "Add the first value: 0 + 3 = 3.",
            "values": [
              [
                3,
                1,
                4,
                1,
                5
              ],
              [
                0,
                3,
                "",
                "",
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 0,
                "label": "v",
                "tone": "orange"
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
                  1
                ],
                "tone": "orange",
                "label": "+3"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 1,
                "tone": "blue",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "prefix[1]",
                "value": "0 + 3 = 3",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "Each box adds one value to the box before it: 3 + 1 = 4.",
            "values": [
              [
                3,
                1,
                4,
                1,
                5
              ],
              [
                0,
                3,
                4,
                "",
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 1,
                "label": "v",
                "tone": "orange"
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
                  2
                ],
                "tone": "orange",
                "label": "+1"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 2,
                "tone": "blue",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "prefix[2]",
                "value": "3 + 1 = 4",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "4 + 4 = 8.",
            "values": [
              [
                3,
                1,
                4,
                1,
                5
              ],
              [
                0,
                3,
                4,
                8,
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 2,
                "label": "v",
                "tone": "orange"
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
                  3
                ],
                "tone": "orange",
                "label": "+4"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 3,
                "tone": "blue",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "prefix[3]",
                "value": "4 + 4 = 8",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "8 + 1 = 9, then 9 + 5 = 14. The list is done in one pass.",
            "values": [
              [
                3,
                1,
                4,
                1,
                5
              ],
              [
                0,
                3,
                4,
                8,
                9,
                14
              ]
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "to": 5,
                "tone": "blue",
                "style": "done"
              }
            ],
            "board": [
              {
                "label": "prefix[4]",
                "value": "8 + 1 = 9",
                "tone": "blue"
              },
              {
                "label": "prefix[5]",
                "value": "9 + 5 = 14",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "Sum of values at indexes 1 to 3: prefix[4] minus prefix[1].",
            "values": [
              [
                3,
                1,
                4,
                1,
                5
              ],
              [
                0,
                3,
                4,
                8,
                9,
                14
              ]
            ],
            "marks": [
              {
                "from": 1,
                "to": 3,
                "tone": "green",
                "style": "bracket"
              },
              {
                "row": 1,
                "from": 4,
                "tone": "green",
                "style": "ring"
              },
              {
                "row": 1,
                "from": 1,
                "tone": "red",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "by hand",
                "value": "1 + 4 + 1 = 6",
                "tone": "green"
              },
              {
                "label": "prefix",
                "value": "9 − 3 = 6",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Indexes 2 to 4 work the same way: prefix[5] minus prefix[2].",
            "values": [
              [
                3,
                1,
                4,
                1,
                5
              ],
              [
                0,
                3,
                4,
                8,
                9,
                14
              ]
            ],
            "marks": [
              {
                "from": 2,
                "to": 4,
                "tone": "purple",
                "style": "bracket"
              },
              {
                "row": 1,
                "from": 5,
                "tone": "purple",
                "style": "ring"
              },
              {
                "row": 1,
                "from": 2,
                "tone": "red",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "by hand",
                "value": "4 + 1 + 5 = 10",
                "tone": "purple"
              },
              {
                "label": "prefix",
                "value": "14 − 4 = 10",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "Any range, one subtraction.",
              "tone": "purple"
            }
          }
        ]
      }
    }
  },
  "python-micro-slice-unpack-surgery": {
    "game": "reversal",
    "animation": {
      "id": "animate",
      "label": "Splice in place",
      "title": "Unpack the middle and splice in place",
      "tone": "orange",
      "body": [
        "Star unpacking peels **head** and **tail** while collecting whatever sits between them into a list.",
        "Assigning to `row[1:4]` and `row[:]` rewrites the [[green|existing list]] in place so every caller sees the update."
      ],
      "note": "Rebinding `items = ...` only moves a local label; `items[:] = ...` mutates the list itself.",
      "scene": {
        "kind": "array",
        "headline": "row = [10, 20, 30, 40, 50]",
        "rows": [
          {
            "label": "row",
            "values": [10, 20, 30, 40, 50]
          }
        ],
        "frames": [
          {
            "hint": "Start with five items in row before unpacking or splicing.",
            "marks": [
              { "from": 0, "to": 4, "tone": "blue", "style": "ring" }
            ],
            "board": [
              { "label": "len(row)", "value": "5", "tone": "blue" }
            ],
            "say": { "text": "One list object in memory.", "tone": "blue" }
          },
          {
            "hint": "head, *middle, tail = row binds 10 and 50 and packs [20, 30, 40] into middle.",
            "marks": [
              { "from": 0, "tone": "pink", "style": "fill" },
              { "from": 1, "to": 3, "tone": "orange", "style": "bracket" },
              { "from": 4, "tone": "pink", "style": "fill" }
            ],
            "board": [
              { "label": "head / tail", "value": "10 / 50", "tone": "pink" },
              { "label": "middle", "value": "[20, 30, 40]", "tone": "orange" }
            ]
          },
          {
            "hint": "row[1:4] = [99] replaces three middle slots with one value in place.",
            "values": [[10, 99, 50, "—", "—"]],
            "marks": [
              { "from": 1, "tone": "orange", "style": "fill" }
            ],
            "board": [
              { "label": "len(row)", "value": "3", "tone": "orange" }
            ],
            "say": { "text": "Three slots shrank to one.", "tone": "orange" }
          },
          {
            "hint": "row[:] = row[1:] + row[:1] rotates [10, 99, 50] to [99, 50, 10] in place.",
            "values": [[99, 50, 10, "—", "—"]],
            "marks": [
              { "from": 0, "to": 2, "tone": "green", "style": "fill" }
            ],
            "board": [
              { "label": "rotated", "value": "[99, 50, 10]", "tone": "green" }
            ],
            "say": { "text": "Same list id, rotated slots.", "tone": "green" }
          }
        ]
      }
    }
  },
};
