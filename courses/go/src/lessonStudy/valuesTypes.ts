import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const valuesTypesLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s00-program-shape
  "go-tiny-program-shape-output": {
    "game": "read-write",
    "animation": {
      "id": "animate",
      "label": "Run the program",
      "title": "Follow one run from entry to output",
      "tone": "blue",
      "body": [
        "The top of the file only **declares** things. The runner then jumps into the one [[blue|entry point]] and runs its lines top to bottom.",
        "Three values are set, then two print lines write output. Same code, same two lines, every run: [[green|deterministic output]]."
      ],
      "note": "Nothing above the entry point prints. Output only happens when a line inside it runs.",
      "scene": {
        "kind": "array",
        "headline": "One entry point, lines run in order",
        "rows": [
          {
            "label": "lines",
            "values": [
              "decl",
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
            "hint": "The top of the file declares and imports. Nothing runs or prints yet.",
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
              "text": "Declarations set the stage.",
              "tone": "purple"
            }
          },
          {
            "hint": "The runner jumps into the single entry point and starts its first line.",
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
            "hint": "Three lines store values: a language name, a lesson count of 1, a ready flag of true.",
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
                "value": "true",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "The first print writes a fixed title, then ends the line.",
            "values": [
              [
                "decl",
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
                "decl",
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
                "decl",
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
  "go-tiny-variables-zero-values": {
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
                "value": "false",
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
  "go-tiny-numeric-widths-conversions": {
    "game": "digit-math",
    "animation": {
      "id": "animate",
      "label": "Divide and convert",
      "title": "Whole, remainder, fraction, ceiling",
      "tone": "orange",
      "body": [
        "Seven units split into groups of two give [[blue|3 whole groups]] and [[orange|1 left over]]. Fractional division keeps the half: **3.5**.",
        "Converting 3.5 to a whole number **truncates** to 3. Negatives split the rules: truncation gives −3, flooring gives −4.",
        "Fixed-width integers have a [[red|ceiling]]: 8 unsigned bits stop at 255, and one more wraps to 0."
      ],
      "note": "Know which division your operator does, and pick a wide enough type before totals grow.",
      "scene": {
        "kind": "array",
        "headline": "7 ÷ 2 three ways, then an 8-bit ceiling",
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
            "hint": "A fixed-width integer has a ceiling: 8 unsigned bits, all set, make 255.",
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
            "hint": "255 + 1 carries out of all 8 bits and wraps to 0. A wider type would hold 256.",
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
                "label": "255 + 1",
                "value": "wraps to 0",
                "tone": "red"
              },
              {
                "label": "wider type",
                "value": "256",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Widen before totals grow past the ceiling.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  // s03-go-constants
  "go-tiny-constants-defined-types": {
    "game": "design-lab",
    "animation": {
      "id": "animate",
      "label": "Constants and types",
      "title": "Fixed names, a sentinel and a UserID",
      "tone": "purple",
      "body": [
        "[[purple|Constants]] such as MaxRetries, Read and Write are fixed at compile time. Infinity is a typed int64 sentinel: 1 << 60.",
        "UserID is a **defined type** over int, so mixing it with int64 needs an explicit conversion. Then the usual min step keeps the smaller cost."
      ],
      "note": "1 << 60 is huge but leaves room: adding a path cost to it cannot overflow int64.",
      "scene": {
        "kind": "array",
        "headline": "const row is fixed; locals change",
        "rows": [
          {
            "label": "const",
            "values": [
              3,
              0,
              1,
              "INF"
            ]
          },
          {
            "label": "locals",
            "values": [
              "",
              "",
              ""
            ]
          }
        ],
        "frames": [
          {
            "hint": "MaxRetries = 3, Read = 0, Write = 1: named constants, fixed before the program runs.",
            "marks": [
              {
                "from": 0,
                "to": 2,
                "tone": "purple",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "MaxRetries",
                "value": "3",
                "tone": "purple"
              },
              {
                "label": "Read",
                "value": "0",
                "tone": "purple"
              },
              {
                "label": "Write",
                "value": "1",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Infinity is typed int64 and equals 1 << 60, far above any real path cost.",
            "marks": [
              {
                "from": 0,
                "to": 2,
                "tone": "faint",
                "style": "done"
              },
              {
                "from": 3,
                "tone": "red",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "Infinity",
                "value": "1152921504606846976",
                "tone": "red"
              }
            ],
            "say": {
              "text": "A sentinel: bigger than every real answer.",
              "tone": "red"
            }
          },
          {
            "hint": "var id UserID = 7: a defined type with int underneath, but not plain int.",
            "values": [
              [
                3,
                0,
                1,
                "INF"
              ],
              [
                7,
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "row": 1,
                "at": 0,
                "label": "id",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "tone": "blue",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "id",
                "value": "7",
                "tone": "blue"
              },
              {
                "label": "%T of id",
                "value": "main.UserID",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "best := Infinity starts the minimum at the sentinel.",
            "values": [
              [
                3,
                0,
                1,
                "INF"
              ],
              [
                7,
                "",
                "INF"
              ]
            ],
            "pointers": [
              {
                "row": 1,
                "at": 2,
                "label": "best",
                "tone": "red"
              }
            ],
            "links": [
              {
                "from": [
                  0,
                  3
                ],
                "to": [
                  1,
                  2
                ],
                "tone": "red",
                "label": "copy"
              }
            ],
            "board": [
              {
                "label": "best",
                "value": "Infinity",
                "tone": "red"
              }
            ]
          },
          {
            "hint": "candidate := int64(id) + 11. The explicit conversion turns UserID 7 into int64 7.",
            "values": [
              [
                3,
                0,
                1,
                "INF"
              ],
              [
                7,
                18,
                "INF"
              ]
            ],
            "pointers": [
              {
                "row": 1,
                "at": 1,
                "label": "cand",
                "tone": "orange"
              }
            ],
            "hops": [
              {
                "row": 1,
                "from": 0,
                "to": 1,
                "tone": "orange",
                "label": "int64(id)+11"
              }
            ],
            "board": [
              {
                "label": "int64(id)",
                "value": "7",
                "tone": "orange"
              },
              {
                "label": "candidate",
                "value": "7 + 11 = 18",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "18 < Infinity, so best becomes 18. The program prints three lines.",
            "values": [
              [
                3,
                0,
                1,
                "INF"
              ],
              [
                7,
                18,
                18
              ]
            ],
            "pointers": [
              {
                "row": 1,
                "at": 2,
                "label": "best",
                "tone": "green"
              }
            ],
            "hops": [
              {
                "row": 1,
                "from": 1,
                "to": 2,
                "tone": "green",
                "label": "18 < Infinity"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 2,
                "tone": "green",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "line 1",
                "value": "3 0 1",
                "tone": "purple"
              },
              {
                "label": "line 2",
                "value": "7 main.UserID",
                "tone": "blue"
              },
              {
                "label": "line 3",
                "value": "18",
                "tone": "green"
              }
            ]
          }
        ]
      }
    }
  },
};
