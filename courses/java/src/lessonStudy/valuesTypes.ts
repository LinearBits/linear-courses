import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const valuesTypesLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s00-program-shape
  "java-micro-program-shape-output": {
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
  "java-micro-variable-shelf": {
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
      "note": "A name alone adds no behaviour. What you do to a list decides whether it acts as a stack, a path or a result.",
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
  // s02-copy-share
  "java-micro-primitives-references-wrappers": {
    "game": "digit-math",
    "animation": {
      "id": "animate",
      "label": "Copy or share",
      "title": "Primitives copy; references share",
      "tone": "purple",
      "body": [
        "Assigning a primitive copies its value: **int b = a** gives b its own 7, so changing b never touches a. Assigning a reference copies only the [[purple|arrow]]: ys = xs names the same list.",
        "A write through either name shows up through both. Only [[teal|new ArrayList<>(xs)]] builds a separate list. Wrappers are objects too: two Integer boxes holding 1000 are [[orange|equal]] but not ==."
      ],
      "note": "Integer caches -128 to 127, so == on small wrappers can look right by accident. Compare wrapper values with equals.",
      "scene": {
        "kind": "graph",
        "headline": "Copy a value; share a reference",
        "directed": true,
        "nodes": [
          {
            "id": "a",
            "x": 8,
            "y": 20
          },
          {
            "id": "b",
            "x": 8,
            "y": 75
          },
          {
            "id": "xs",
            "x": 30,
            "y": 12
          },
          {
            "id": "ys",
            "x": 30,
            "y": 50
          },
          {
            "id": "zs",
            "x": 30,
            "y": 88
          },
          {
            "id": "L1",
            "x": 50,
            "y": 31
          },
          {
            "id": "L2",
            "x": 50,
            "y": 88
          },
          {
            "id": "m",
            "x": 72,
            "y": 20
          },
          {
            "id": "n",
            "x": 72,
            "y": 80
          },
          {
            "id": "I1",
            "x": 92,
            "y": 20
          },
          {
            "id": "I2",
            "x": 92,
            "y": 80
          }
        ],
        "edges": [
          {
            "from": "xs",
            "to": "L1"
          },
          {
            "from": "ys",
            "to": "L1",
            "hidden": true
          },
          {
            "from": "zs",
            "to": "L2"
          },
          {
            "from": "m",
            "to": "I1"
          },
          {
            "from": "n",
            "to": "I2"
          }
        ],
        "frames": [
          {
            "hint": "int a = 7; int b = a; copies the value 7 into a second, separate slot.",
            "hide": [
              "xs",
              "ys",
              "zs",
              "L1",
              "L2",
              "m",
              "n",
              "I1",
              "I2"
            ],
            "nodes": {
              "a": "visited",
              "b": "current"
            },
            "labels": {
              "a": "7",
              "b": "7"
            },
            "tags": {
              "a": "a",
              "b": "b"
            },
            "tones": {
              "a": "blue",
              "b": "blue"
            },
            "board": [
              {
                "label": "a",
                "value": "7",
                "tone": "blue"
              },
              {
                "label": "b",
                "value": "7",
                "tone": "blue"
              }
            ],
            "say": {
              "text": "A primitive copy is a second value, not a link.",
              "tone": "blue"
            }
          },
          {
            "hint": "b = 8 rewrites only b. a still holds 7: no arrow joins the two slots.",
            "hide": [
              "xs",
              "ys",
              "zs",
              "L1",
              "L2",
              "m",
              "n",
              "I1",
              "I2"
            ],
            "nodes": {
              "a": "done",
              "b": "current"
            },
            "labels": {
              "a": "7",
              "b": "8"
            },
            "tags": {
              "a": "a",
              "b": "b"
            },
            "tones": {
              "a": "blue",
              "b": "orange"
            },
            "board": [
              {
                "label": "a",
                "value": "7",
                "tone": "blue"
              },
              {
                "label": "b",
                "value": "7 → 8",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "xs = new ArrayList<>(List.of(1, 2)). The name xs holds an arrow to the list.",
            "hide": [
              "ys",
              "zs",
              "L2",
              "m",
              "n",
              "I1",
              "I2"
            ],
            "nodes": {
              "a": "dim",
              "b": "dim",
              "xs": "current",
              "L1": "frontier"
            },
            "labels": {
              "a": "7",
              "b": "8",
              "L1": "1,2"
            },
            "tags": {
              "a": "a",
              "b": "b",
              "L1": "obj1"
            },
            "edges": [
              {
                "from": "xs",
                "to": "L1",
                "tone": "purple",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "xs",
                "value": "[1, 2]",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "ys = xs copies the arrow, not the list. Two names now reach one object.",
            "hide": [
              "zs",
              "L2",
              "m",
              "n",
              "I1",
              "I2"
            ],
            "nodes": {
              "a": "dim",
              "b": "dim",
              "xs": "visited",
              "ys": "current",
              "L1": "frontier"
            },
            "labels": {
              "a": "7",
              "b": "8",
              "L1": "1,2"
            },
            "tags": {
              "a": "a",
              "b": "b",
              "L1": "obj1"
            },
            "edges": [
              {
                "from": "xs",
                "to": "L1",
                "tone": "purple",
                "style": "bold"
              },
              {
                "from": "ys",
                "to": "L1",
                "tone": "purple",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "xs == ys",
                "value": "true",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "No new list was made.",
              "tone": "purple"
            }
          },
          {
            "hint": "zs = new ArrayList<>(xs) copies the values into a second list of its own.",
            "hide": [
              "m",
              "n",
              "I1",
              "I2"
            ],
            "nodes": {
              "a": "dim",
              "b": "dim",
              "xs": "visited",
              "ys": "visited",
              "zs": "current",
              "L1": "visited",
              "L2": "frontier"
            },
            "labels": {
              "a": "7",
              "b": "8",
              "L1": "1,2",
              "L2": "1,2"
            },
            "tags": {
              "a": "a",
              "b": "b",
              "L1": "obj1",
              "L2": "obj2"
            },
            "tones": {
              "L2": "teal"
            },
            "edges": [
              {
                "from": "xs",
                "to": "L1",
                "tone": "purple"
              },
              {
                "from": "ys",
                "to": "L1",
                "tone": "purple"
              },
              {
                "from": "zs",
                "to": "L2",
                "tone": "teal",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "xs == zs",
                "value": "false",
                "tone": "teal"
              },
              {
                "label": "equal values",
                "value": "true",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "ys.set(0, 9) writes into the shared list, so xs reads [9, 2] as well.",
            "hide": [
              "m",
              "n",
              "I1",
              "I2"
            ],
            "nodes": {
              "a": "dim",
              "b": "dim",
              "xs": "visited",
              "ys": "current",
              "zs": "visited",
              "L1": "current",
              "L2": "done"
            },
            "labels": {
              "a": "7",
              "b": "8",
              "L1": "9,2",
              "L2": "1,2"
            },
            "tags": {
              "a": "a",
              "b": "b",
              "L1": "obj1",
              "L2": "obj2"
            },
            "tones": {
              "L1": "orange",
              "L2": "teal"
            },
            "edges": [
              {
                "from": "xs",
                "to": "L1",
                "tone": "purple"
              },
              {
                "from": "ys",
                "to": "L1",
                "tone": "orange",
                "style": "bold"
              },
              {
                "from": "zs",
                "to": "L2",
                "tone": "teal"
              }
            ],
            "board": [
              {
                "label": "xs",
                "value": "[9, 2]",
                "tone": "orange"
              },
              {
                "label": "ys",
                "value": "[9, 2]",
                "tone": "orange"
              },
              {
                "label": "zs",
                "value": "[1, 2]",
                "tone": "teal"
              }
            ],
            "say": {
              "text": "Changed through ys, visible through xs. zs kept [1, 2].",
              "tone": "orange"
            }
          },
          {
            "hint": "Integer m = 1000, n = 1000 autobox 1000 twice: two separate wrapper objects.",
            "nodes": {
              "a": "dim",
              "b": "dim",
              "xs": "dim",
              "ys": "dim",
              "zs": "dim",
              "L1": "dim",
              "L2": "dim",
              "m": "current",
              "n": "current",
              "I1": "frontier",
              "I2": "frontier"
            },
            "labels": {
              "a": "7",
              "b": "8",
              "L1": "9,2",
              "L2": "1,2",
              "I1": "1000",
              "I2": "1000"
            },
            "tags": {
              "a": "a",
              "b": "b",
              "I1": "box1",
              "I2": "box2"
            },
            "tones": {
              "I1": "green",
              "I2": "green"
            },
            "edges": [
              {
                "from": "ys",
                "to": "L1",
                "tone": "faint"
              },
              {
                "from": "m",
                "to": "I1",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "n",
                "to": "I2",
                "tone": "green",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "m",
                "value": "1000",
                "tone": "green"
              },
              {
                "label": "n",
                "value": "1000",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "m == n compares the two arrows: false. m.equals(n) compares the values: true.",
            "nodes": {
              "a": "dim",
              "b": "dim",
              "xs": "dim",
              "ys": "dim",
              "zs": "dim",
              "L1": "dim",
              "L2": "dim",
              "m": "visited",
              "n": "visited",
              "I1": "done",
              "I2": "done"
            },
            "labels": {
              "a": "7",
              "b": "8",
              "L1": "9,2",
              "L2": "1,2",
              "I1": "1000",
              "I2": "1000"
            },
            "tags": {
              "a": "a",
              "b": "b",
              "I1": "box1",
              "I2": "box2"
            },
            "tones": {
              "I1": "green",
              "I2": "green"
            },
            "edges": [
              {
                "from": "ys",
                "to": "L1",
                "tone": "faint"
              },
              {
                "from": "m",
                "to": "I1",
                "tone": "green"
              },
              {
                "from": "n",
                "to": "I2",
                "tone": "green"
              }
            ],
            "board": [
              {
                "label": "m == n",
                "value": "false",
                "tone": "red"
              },
              {
                "label": "m.equals(n)",
                "value": "true",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Compare wrapper values with equals, never with ==.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  // s03-java-casts-enums
  "java-micro-casts-constants-enums": {
    "game": "design-lab",
    "animation": {
      "id": "animate",
      "label": "Cast, widen, enum",
      "title": "Narrow loudly, widen quietly, name states",
      "tone": "purple",
      "body": [
        "7.0 / 2.0 is the double **3.5**. Narrowing it with an [[red|(int) cast]] drops the fraction to 3. Widening 3 into a long needs no cast: nothing can be lost.",
        "An [[purple|enum]] is a closed set of states. INFINITY = 1L << 60 is a long sentinel far above Integer.MAX_VALUE."
      ],
      "note": "A cast to int truncates toward zero. It never rounds 3.5 up to 4.",
      "scene": {
        "kind": "array",
        "headline": "ratio → whole → widened, then the enum",
        "rows": [
          {
            "label": "values",
            "values": [
              "",
              "",
              "",
              ""
            ]
          },
          {
            "label": "Direction",
            "values": [
              "N",
              "E"
            ]
          }
        ],
        "frames": [
          {
            "hint": "double ratio = 7.0 / 2.0 keeps the fraction: 3.5.",
            "values": [
              [
                3.5,
                "",
                "",
                ""
              ],
              [
                "N",
                "E"
              ]
            ],
            "pointers": [
              {
                "at": 0,
                "label": "ratio",
                "tone": "teal"
              }
            ],
            "marks": [
              {
                "from": 0,
                "tone": "teal",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "ratio",
                "value": "3.5 (double)",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "int whole = (int) ratio narrows explicitly and cuts the .5 off.",
            "values": [
              [
                3.5,
                3,
                "",
                ""
              ],
              [
                "N",
                "E"
              ]
            ],
            "pointers": [
              {
                "at": 1,
                "label": "whole",
                "tone": "red"
              }
            ],
            "hops": [
              {
                "from": 0,
                "to": 1,
                "tone": "red",
                "label": "(int) cast"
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
                "label": "whole",
                "value": "3 (fraction lost)",
                "tone": "red"
              }
            ]
          },
          {
            "hint": "long widened = whole widens silently: every int fits in a long.",
            "values": [
              [
                3.5,
                3,
                3,
                ""
              ],
              [
                "N",
                "E"
              ]
            ],
            "pointers": [
              {
                "at": 2,
                "label": "wide",
                "tone": "green"
              }
            ],
            "hops": [
              {
                "from": 1,
                "to": 2,
                "tone": "green",
                "label": "widen"
              }
            ],
            "marks": [
              {
                "from": 2,
                "tone": "green",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "widened",
                "value": "3, no cast needed",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Direction is an enum with exactly two states; direction picks EAST.",
            "values": [
              [
                3.5,
                3,
                3,
                "EAST"
              ],
              [
                "N",
                "E"
              ]
            ],
            "pointers": [
              {
                "row": 1,
                "at": 1,
                "label": "dir",
                "tone": "purple"
              }
            ],
            "links": [
              {
                "from": [
                  1,
                  1
                ],
                "to": [
                  0,
                  3
                ],
                "tone": "purple",
                "label": "EAST"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "to": 1,
                "tone": "purple",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "Direction",
                "value": "NORTH, EAST",
                "tone": "purple"
              },
              {
                "label": "line 1",
                "value": "3 3 EAST",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "INFINITY = 1L << 60 is a long, far above the int ceiling, so line 2 prints true.",
            "values": [
              [
                3.5,
                3,
                3,
                "EAST"
              ],
              [
                "N",
                "E"
              ]
            ],
            "marks": [
              {
                "from": 0,
                "to": 3,
                "tone": "green",
                "style": "done"
              }
            ],
            "board": [
              {
                "label": "INFINITY",
                "value": "1152921504606846976",
                "tone": "red"
              },
              {
                "label": "int max",
                "value": "2147483647",
                "tone": "blue"
              }
            ],
            "say": {
              "text": "INFINITY > Integer.MAX_VALUE → true",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
};
