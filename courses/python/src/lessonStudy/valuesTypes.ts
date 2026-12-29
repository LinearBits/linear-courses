import type { CourseLessonStudy } from '@linearbits/sdk/course-practice';

export const valuesTypesLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s00-program-shape
  "python-micro-complete-script-output": {
    "game": "read-write",
    "animation": {
      "id": "animate",
      "label": "Run the program",
      "title": "Follow one run from entry to output",
      "tone": "blue",
      "body": [
        "Python executes top-level statements as it loads a file. In this script, the top only **defines** `main`; the `__main__` guard then enters that [[blue|entry point]] and runs its lines in order.",
        "Three values are set, then two print lines write output. Same code, same two lines, every run: [[green|deterministic output]]."
      ],
      "note": "Python executes top-level statements (and could print there). In this script, only `def main` runs at top level, so nothing prints until `main()` runs.",
      "scene": {
        "kind": "array",
        "headline": "One entry point, lines run in order",
        "rows": [
          {
            "label": "lines",
            "values": [
              "def",
              "main",
              "set",
              "set",
              "set",
              "out",
              "out"
            ]
          },
          {
            "label": "output",
            "values": [
              "",
              ""
            ]
          }
        ],
        "frames": [
          {
            "hint": "Python runs top-level def to bind main here (imports run too); nothing prints yet.",
            "pointers": [
              {
                "at": 0,
                "label": "file",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "from": 0,
                "tone": "purple",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "output lines",
                "value": "0",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "Top-level def runs to bind main; no output yet.",
              "tone": "purple"
            }
          },
          {
            "hint": "Direct execution passes the __name__ guard and calls main() at its first line.",
            "pointers": [
              {
                "at": 1,
                "label": "run",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 0,
                "tone": "faint",
                "style": "done"
              }
            ],
            "hops": [
              {
                "from": 0,
                "to": 1,
                "tone": "blue",
                "label": "start"
              }
            ],
            "board": [
              {
                "label": "output lines",
                "value": "0",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "Three lines store values: a language name, a lesson count of 1, a ready flag of True.",
            "pointers": [
              {
                "at": 4,
                "label": "run",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 0,
                "to": 1,
                "tone": "faint",
                "style": "done"
              },
              {
                "from": 2,
                "to": 4,
                "tone": "teal",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "language",
                "value": "the course name",
                "tone": "teal"
              },
              {
                "label": "lessons",
                "value": "1",
                "tone": "teal"
              },
              {
                "label": "ready",
                "value": "True",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "The first print writes a fixed title, then ends the line.",
            "values": [
              [
                "def",
                "main",
                "set",
                "set",
                "set",
                "out",
                "out"
              ],
              [
                "L1",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 5,
                "label": "run",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 0,
                "to": 4,
                "tone": "faint",
                "style": "done"
              },
              {
                "from": 5,
                "tone": "orange",
                "style": "fill"
              },
              {
                "row": 1,
                "from": 0,
                "tone": "orange",
                "style": "fill"
              }
            ],
            "links": [
              {
                "from": [
                  0,
                  5
                ],
                "to": [
                  1,
                  0
                ],
                "tone": "orange",
                "label": "print"
              }
            ],
            "board": [
              {
                "label": "line 1",
                "value": "a fixed title",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "The second print formats the three stored values into one line.",
            "values": [
              [
                "def",
                "main",
                "set",
                "set",
                "set",
                "out",
                "out"
              ],
              [
                "L1",
                "L2"
              ]
            ],
            "pointers": [
              {
                "at": 6,
                "label": "run",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 0,
                "to": 5,
                "tone": "faint",
                "style": "done"
              },
              {
                "from": 6,
                "tone": "pink",
                "style": "fill"
              },
              {
                "row": 1,
                "from": 1,
                "tone": "pink",
                "style": "fill"
              }
            ],
            "links": [
              {
                "from": [
                  0,
                  6
                ],
                "to": [
                  1,
                  1
                ],
                "tone": "pink",
                "label": "format"
              }
            ],
            "board": [
              {
                "label": "line 2",
                "value": "name, 1 and the flag",
                "tone": "pink"
              }
            ]
          },
          {
            "hint": "The entry point ends, so the program ends: exactly two lines, every run.",
            "values": [
              [
                "def",
                "main",
                "set",
                "set",
                "set",
                "out",
                "out"
              ],
              [
                "L1",
                "L2"
              ]
            ],
            "marks": [
              {
                "from": 0,
                "to": 6,
                "tone": "green",
                "style": "done"
              },
              {
                "row": 1,
                "from": 0,
                "to": 1,
                "tone": "green",
                "style": "done"
              }
            ],
            "board": [
              {
                "label": "output lines",
                "value": "2",
                "tone": "green"
              },
              {
                "label": "every run",
                "value": "yes",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Fixed inputs give fixed output: easy to check.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  // s01-variables
  "python-micro-variable-shelf": {
    "game": "state-machine",
    "animation": {
      "id": "animate",
      "label": "Fill the shelf",
      "title": "Give every variable a kind and a start",
      "tone": "teal",
      "body": [
        "A variable is a **name**, a **kind** and a **starting value**. Picture a shelf of 27 of them, sorted by name.",
        "Scalars hold one value; [[purple|collections]] and nodes hold structure. The kind decides which moves make sense: add to a count, push to a list, look up a key."
      ],
      "note": "A name alone adds no behavior. What you do to a list decides whether it acts as a stack, a path or a result.",
      "scene": {
        "kind": "array",
        "headline": "Eight slots from the variable shelf",
        "rows": [
          {
            "label": "kind",
            "values": [
              "bool",
              "int",
              "frac",
              "mask",
              "list",
              "map",
              "pair",
              "node"
            ]
          },
          {
            "label": "start",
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
        "frames": [
          {
            "hint": "Eight shelf slots. Each needs a name, a kind and a starting value.",
            "marks": [
              {
                "from": 0,
                "to": 7,
                "tone": "faint",
                "style": "ring"
              }
            ],
            "say": {
              "text": "Empty boxes: nothing to read yet.",
              "tone": "faint"
            }
          },
          {
            "hint": "Scalars hold one value each: a flag, a counter, a ratio and a bit mask.",
            "values": [
              [
                "bool",
                "int",
                "frac",
                "mask",
                "list",
                "map",
                "pair",
                "node"
              ],
              [
                "F",
                0,
                0.5,
                8,
                "",
                "",
                "",
                ""
              ]
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "to": 3,
                "tone": "blue",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "active",
                "value": "False",
                "tone": "blue"
              },
              {
                "label": "count",
                "value": "0",
                "tone": "blue"
              },
              {
                "label": "ratio",
                "value": "0.5",
                "tone": "blue"
              },
              {
                "label": "mask",
                "value": "1 << 3 = 8",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "Collections start with structure: an empty result list, an empty map, a pair, a node.",
            "values": [
              [
                "bool",
                "int",
                "frac",
                "mask",
                "list",
                "map",
                "pair",
                "node"
              ],
              [
                "F",
                0,
                0.5,
                8,
                "[]",
                "{}",
                "1,2",
                "n:2"
              ]
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "to": 3,
                "tone": "faint",
                "style": "done"
              },
              {
                "row": 1,
                "from": 4,
                "to": 7,
                "tone": "purple",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "answer",
                "value": "empty",
                "tone": "purple"
              },
              {
                "label": "counts",
                "value": "empty",
                "tone": "purple"
              },
              {
                "label": "cell",
                "value": "1, 2",
                "tone": "purple"
              },
              {
                "label": "root",
                "value": "node 2",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "The kind fixes the legal moves: a count adds 1, a list grows, a map maps keys.",
            "values": [
              [
                "bool",
                "int",
                "frac",
                "mask",
                "list",
                "map",
                "pair",
                "node"
              ],
              [
                "F",
                1,
                0.5,
                8,
                "[1]",
                "{}",
                "1,2",
                "n:2"
              ]
            ],
            "marks": [
              {
                "row": 1,
                "from": 1,
                "tone": "orange",
                "style": "fill"
              },
              {
                "row": 1,
                "from": 4,
                "tone": "orange",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "count + 1",
                "value": "0 → 1",
                "tone": "orange"
              },
              {
                "label": "list grows",
                "value": "[] → [1]",
                "tone": "orange"
              }
            ],
            "say": {
              "text": "Same names, new values: the boxes changed state.",
              "tone": "orange"
            }
          },
          {
            "hint": "Sorted into five families, the 27 shelf variables give these counts.",
            "values": [
              [
                "bool",
                "int",
                "frac",
                "mask",
                "list",
                "map",
                "pair",
                "node"
              ],
              [
                "F",
                0,
                0.5,
                8,
                "[]",
                "{}",
                "1,2",
                "n:2"
              ]
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "to": 7,
                "tone": "green",
                "style": "done"
              }
            ],
            "board": [
              {
                "label": "scalars",
                "value": "7",
                "tone": "blue"
              },
              {
                "label": "sequences",
                "value": "13",
                "tone": "purple"
              },
              {
                "label": "maps",
                "value": "4",
                "tone": "teal"
              },
              {
                "label": "set + nodes",
                "value": "1 + 2",
                "tone": "orange"
              }
            ],
            "say": {
              "text": "7 + 13 + 4 + 1 + 2 = 27 micro variables",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  // s02-numbers
  "python-micro-numbers-conversions": {
    "game": "digit-math",
    "animation": {
      "id": "animate",
      "label": "Divide and convert",
      "title": "Whole, remainder, fraction, width",
      "tone": "orange",
      "body": [
        "Seven units split into groups of two give [[blue|3 whole groups]] and [[orange|1 left over]]. Fractional division keeps the half: **3.5**.",
        "Converting 3.5 to a whole number **truncates** to 3. Negatives split the rules: truncation gives −3, flooring gives −4.",
        "An 8-bit field has a [[red|ceiling]]: 255 + 1 wraps to 0. A Python int has no fixed width, so 255 + 1 is simply 256; mask with **& 0xFF** when a task needs the wrap."
      ],
      "note": "Know which division you need: // floors, int() truncates. Python ints never overflow; mask when a width matters.",
      "scene": {
        "kind": "array",
        "headline": "7 ÷ 2 three ways, then an 8-bit view",
        "rows": [
          {
            "label": "units",
            "values": [
              1,
              2,
              3,
              4,
              5,
              6,
              7
            ]
          },
          {
            "label": "8 bits",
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
        "frames": [
          {
            "hint": "Integer division keeps whole groups: 7 split into groups of 2.",
            "marks": [
              {
                "from": 0,
                "to": 1,
                "tone": "blue",
                "style": "bracket"
              },
              {
                "from": 2,
                "to": 3,
                "tone": "blue",
                "style": "bracket"
              },
              {
                "from": 4,
                "to": 5,
                "tone": "blue",
                "style": "bracket"
              },
              {
                "from": 6,
                "tone": "orange",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "whole groups",
                "value": "7 ÷ 2 → 3",
                "tone": "blue"
              },
              {
                "label": "remainder",
                "value": "1",
                "tone": "orange"
              }
            ],
            "say": {
              "text": "3 × 2 + 1 = 7",
              "tone": "blue"
            }
          },
          {
            "hint": "Fractional division shares the leftover unit too: 7 / 2 = 3.5.",
            "marks": [
              {
                "from": 0,
                "to": 5,
                "tone": "blue",
                "style": "fill"
              },
              {
                "from": 6,
                "tone": "teal",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "exact ratio",
                "value": "7 / 2 = 3.5",
                "tone": "teal"
              }
            ],
            "say": {
              "text": "The last unit becomes the .5",
              "tone": "teal"
            }
          },
          {
            "hint": "Converting 3.5 to a whole number truncates: the .5 is cut off, not rounded.",
            "marks": [
              {
                "from": 0,
                "to": 5,
                "tone": "blue",
                "style": "fill"
              },
              {
                "from": 6,
                "tone": "red",
                "style": "cross"
              }
            ],
            "board": [
              {
                "label": "to whole",
                "value": "3.5 → 3",
                "tone": "red"
              }
            ],
            "say": {
              "text": "Truncation drops the fraction.",
              "tone": "red"
            }
          },
          {
            "hint": "With −7 ÷ 2 the rules differ: truncation moves toward 0, floor moves down.",
            "values": [
              [
                -1,
                -2,
                -3,
                -4,
                -5,
                -6,
                -7
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                ""
              ]
            ],
            "marks": [
              {
                "from": 0,
                "to": 5,
                "tone": "blue",
                "style": "bracket"
              },
              {
                "from": 6,
                "tone": "purple",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "truncate",
                "value": "−7 ÷ 2 → −3",
                "tone": "blue"
              },
              {
                "label": "floor",
                "value": "−7 ÷ 2 → −4",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "Check which one your operator does.",
              "tone": "purple"
            }
          },
          {
            "hint": "An 8-bit field has a ceiling: 8 unsigned bits, all set, make 255.",
            "values": [
              [
                1,
                2,
                3,
                4,
                5,
                6,
                7
              ],
              [
                1,
                1,
                1,
                1,
                1,
                1,
                1,
                1
              ]
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "to": 7,
                "tone": "orange",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "8-bit max",
                "value": "255",
                "tone": "orange"
              },
              {
                "label": "values",
                "value": "0 to 255",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "In 8 bits, 255 + 1 wraps to 0. A Python int holds 256; & 0xFF gives the wrapped 0.",
            "values": [
              [
                1,
                2,
                3,
                4,
                5,
                6,
                7
              ],
              [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ]
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "to": 7,
                "tone": "red",
                "style": "cross"
              }
            ],
            "board": [
              {
                "label": "256 & 0xFF",
                "value": "0",
                "tone": "red"
              },
              {
                "label": "Python int",
                "value": "256",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Python ints never overflow; mask to model a width.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  // s03-python-none-sentinels
  "python-micro-none-sentinels-hints": {
    "game": "design-lab",
    "animation": {
      "id": "animate",
      "label": "None vs infinity",
      "title": "Absence is None; unreachable is infinity",
      "tone": "purple",
      "body": [
        "[[purple|None]] is a singleton object marking an absent value. `float(\"inf\")` is a special floating-point value larger than every finite score, so `min` can replace it.",
        "Test absence with **is None**. A truthiness test treats 0 like None and gets the answer wrong."
      ],
      "note": "The hint int | None documents intent only. Python does not check it at runtime.",
      "scene": {
        "kind": "array",
        "headline": "limit, best and status",
        "rows": [
          {
            "label": "slots",
            "values": [
              "",
              "",
              ""
            ]
          }
        ],
        "frames": [
          {
            "hint": "limit: int | None = None binds limit to the None object; no int value is set yet.",
            "values": [
              [
                "None",
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 0,
                "label": "limit",
                "tone": "purple"
              }
            ],
            "marks": [
              {
                "from": 0,
                "tone": "purple",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "limit",
                "value": "None (absent)",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "best = float(\"inf\") starts a minimum above every finite score.",
            "values": [
              [
                "None",
                "inf",
                ""
              ]
            ],
            "pointers": [
              {
                "at": 1,
                "label": "best",
                "tone": "red"
              }
            ],
            "marks": [
              {
                "from": 1,
                "tone": "red",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "best",
                "value": "inf (a float)",
                "tone": "red"
              }
            ]
          },
          {
            "hint": "limit is None is True, so status becomes \"missing\".",
            "values": [
              [
                "None",
                "inf",
                "miss"
              ]
            ],
            "pointers": [
              {
                "at": 2,
                "label": "status",
                "tone": "orange"
              }
            ],
            "hops": [
              {
                "from": 0,
                "to": 2,
                "tone": "orange",
                "label": "is None: True"
              }
            ],
            "board": [
              {
                "label": "status",
                "value": "\"missing\"",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "min(best, 7) returns the 7 itself, so best is now the int 7.",
            "values": [
              [
                "None",
                7,
                "miss"
              ]
            ],
            "pointers": [
              {
                "at": 1,
                "label": "best",
                "tone": "green"
              }
            ],
            "marks": [
              {
                "from": 1,
                "tone": "green",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "min(inf, 7)",
                "value": "7",
                "tone": "green"
              },
              {
                "label": "type",
                "value": "int",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Output: missing 7 int",
              "tone": "green"
            }
          },
          {
            "hint": "Now set limit = 0. is None says ready; a truthiness test would say missing.",
            "values": [
              [
                0,
                7,
                "rdy"
              ]
            ],
            "pointers": [
              {
                "at": 0,
                "label": "limit",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "from": 0,
                "tone": "blue",
                "style": "fill"
              },
              {
                "from": 2,
                "tone": "blue",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "is None",
                "value": "False → ready",
                "tone": "green"
              },
              {
                "label": "not limit",
                "value": "True → wrong!",
                "tone": "red"
              }
            ],
            "say": {
              "text": "0 is a valid int; None is the object marking absence.",
              "tone": "purple"
            }
          }
        ]
      }
    }
  },
};
