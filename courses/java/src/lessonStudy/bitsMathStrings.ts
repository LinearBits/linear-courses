import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const bitsMathStringsLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s37-bits
  "java-micro-bits-wide-arithmetic": {
    "game": "bitwise",
    "animation": {
      "id": "animate",
      "label": "Bits in a row",
      "title": "Lowest set bit and an XOR fold",
      "tone": "teal",
      "body": [
        "Here **12** is 00001100 in an 8-bit window, bit 0 on the right. Its negative is “flip every bit, then add 1”, so [[teal|12 & -12]] keeps only the lowest 1: **4**. Two bits are set.",
        "XOR cancels equal bits. Folding **4, 1, 4** gives 4, then 5, then **1**: the pair of 4s wipes itself out and the single value remains."
      ],
      "note": "In fixed-width ints, 2,000,000,000 + 2,000,000,000 overflows 32 bits; widen to 64 bits before adding.",
      "scene": {
        "kind": "array",
        "headline": "8-bit view, bit 0 on the right",
        "rows": [
          {
            "label": "left",
            "values": [
              0,
              0,
              0,
              0,
              1,
              1,
              0,
              0
            ]
          },
          {
            "label": "right",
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
          },
          {
            "label": "result",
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
            "hint": "12 = 8 + 4: bits 3 and 2 are set, so the bit count is 2.",
            "marks": [
              {
                "row": 0,
                "from": 4,
                "to": 5,
                "tone": "teal",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "x",
                "value": "12",
                "tone": "teal"
              },
              {
                "label": "ones",
                "value": "2",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "Flip every bit of 12. This is the complement, 11110011.",
            "values": [
              [
                0,
                0,
                0,
                0,
                1,
                1,
                0,
                0
              ],
              [
                1,
                1,
                1,
                1,
                0,
                0,
                1,
                1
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
                "row": 1,
                "from": 0,
                "to": 7,
                "tone": "faint",
                "style": "bracket"
              }
            ],
            "board": [
              {
                "label": "step 1",
                "value": "flip all bits",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Add 1: the carry runs through the two trailing 1s and stops on bit 2. That is -12.",
            "values": [
              [
                0,
                0,
                0,
                0,
                1,
                1,
                0,
                0
              ],
              [
                1,
                1,
                1,
                1,
                0,
                1,
                0,
                0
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
                "row": 1,
                "from": 6,
                "to": 7,
                "tone": "orange",
                "style": "fill"
              },
              {
                "row": 1,
                "from": 5,
                "tone": "orange",
                "style": "ring"
              }
            ],
            "hops": [
              {
                "row": 1,
                "from": 7,
                "to": 5,
                "tone": "orange",
                "label": "carry"
              }
            ],
            "board": [
              {
                "label": "step 2",
                "value": "add 1 → -12",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "AND keeps a bit only where both rows have 1. Only bit 2 survives: 12 & -12 = 4.",
            "values": [
              [
                0,
                0,
                0,
                0,
                1,
                1,
                0,
                0
              ],
              [
                1,
                1,
                1,
                1,
                0,
                1,
                0,
                0
              ],
              [
                0,
                0,
                0,
                0,
                0,
                1,
                0,
                0
              ]
            ],
            "marks": [
              {
                "row": 0,
                "from": 5,
                "tone": "green",
                "style": "ring"
              },
              {
                "row": 1,
                "from": 5,
                "tone": "green",
                "style": "ring"
              },
              {
                "row": 2,
                "from": 5,
                "tone": "green",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "12 & -12",
                "value": "4",
                "tone": "green"
              },
              {
                "label": "meaning",
                "value": "lowest set bit",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "XOR fold over 4, 1, 4. Start at 0: 0 ^ 4 = 4.",
            "values": [
              [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ],
              [
                0,
                0,
                0,
                0,
                0,
                1,
                0,
                0
              ],
              [
                0,
                0,
                0,
                0,
                0,
                1,
                0,
                0
              ]
            ],
            "marks": [
              {
                "row": 2,
                "from": 5,
                "tone": "teal",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "acc",
                "value": "0",
                "tone": "yellow"
              },
              {
                "label": "value",
                "value": "4",
                "tone": "blue"
              },
              {
                "label": "acc ^ value",
                "value": "4",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "4 ^ 1 = 5: different bits both stay on.",
            "values": [
              [
                0,
                0,
                0,
                0,
                0,
                1,
                0,
                0
              ],
              [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                1
              ],
              [
                0,
                0,
                0,
                0,
                0,
                1,
                0,
                1
              ]
            ],
            "marks": [
              {
                "row": 2,
                "from": 5,
                "tone": "teal",
                "style": "fill"
              },
              {
                "row": 2,
                "from": 7,
                "tone": "teal",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "acc",
                "value": "4",
                "tone": "purple"
              },
              {
                "label": "value",
                "value": "1",
                "tone": "blue"
              },
              {
                "label": "acc ^ value",
                "value": "5",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "5 ^ 4 = 1: the second 4 cancels the first. The single value is 1.",
            "values": [
              [
                0,
                0,
                0,
                0,
                0,
                1,
                0,
                1
              ],
              [
                0,
                0,
                0,
                0,
                0,
                1,
                0,
                0
              ],
              [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                1
              ]
            ],
            "marks": [
              {
                "row": 0,
                "from": 5,
                "tone": "red",
                "style": "cross"
              },
              {
                "row": 1,
                "from": 5,
                "tone": "red",
                "style": "cross"
              },
              {
                "row": 2,
                "from": 7,
                "tone": "green",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "acc",
                "value": "5",
                "tone": "purple"
              },
              {
                "label": "value",
                "value": "4",
                "tone": "blue"
              },
              {
                "label": "acc ^ value",
                "value": "1",
                "tone": "green"
              }
            ],
            "say": {
              "text": "x ^ x = 0 and x ^ 0 = x, so pairs vanish.",
              "tone": "teal"
            }
          }
        ]
      }
    }
  },
  // s38-strings-parsing
  "java-micro-unicode-builders-parsing": {
    "game": "string-scan",
    "animation": {
      "id": "animate",
      "label": "Chars vs bytes",
      "title": "Characters, bytes, and parsing digits",
      "tone": "orange",
      "body": [
        "The text **Java🙂** is [[orange|5 characters]] but [[blue|8 UTF-8 bytes]]: each letter is one byte, the emoji is four. A Java String stores it as 6 UTF-16 units. Count and slice in the unit the task names.",
        "Parsing **\"42\"** reads one digit at a time: digit = character code − code of \"0\", then n = n × 10 + digit."
      ],
      "note": "A non-digit character makes the parse fail; check the error instead of guessing.",
      "scene": {
        "kind": "array",
        "headline": "\"Java🙂\" and \"42\"",
        "rows": [
          {
            "label": "chars",
            "values": [
              "J",
              "a",
              "v",
              "a",
              "🙂"
            ]
          },
          {
            "label": "bytes",
            "values": [
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              ""
            ],
            "showIndex": true
          },
          {
            "label": "digits",
            "values": [
              "4",
              "2"
            ]
          }
        ],
        "frames": [
          {
            "hint": "Five characters: J, a, v, a, and one emoji.",
            "marks": [
              {
                "row": 0,
                "from": 0,
                "to": 4,
                "tone": "orange",
                "style": "bracket"
              }
            ],
            "board": [
              {
                "label": "characters",
                "value": "5",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "J, a, v and a are plain ASCII: one byte each, 74, 97, 118 and 97.",
            "values": [
              [
                "J",
                "a",
                "v",
                "a",
                "🙂"
              ],
              [
                74,
                97,
                118,
                97,
                "",
                "",
                "",
                ""
              ],
              [
                "4",
                "2"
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
                "tone": "blue"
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
                "tone": "blue"
              },
              {
                "from": [
                  0,
                  2
                ],
                "to": [
                  1,
                  2
                ],
                "tone": "blue"
              },
              {
                "from": [
                  0,
                  3
                ],
                "to": [
                  1,
                  3
                ],
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "The emoji is code point 128578. UTF-8 needs four bytes for it: 240 159 153 130.",
            "values": [
              [
                "J",
                "a",
                "v",
                "a",
                "🙂"
              ],
              [
                74,
                97,
                118,
                97,
                240,
                159,
                153,
                130
              ],
              [
                "4",
                "2"
              ]
            ],
            "links": [
              {
                "from": [
                  0,
                  4
                ],
                "to": [
                  1,
                  4
                ],
                "tone": "purple",
                "label": "4 bytes"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 4,
                "to": 7,
                "tone": "purple",
                "style": "bracket"
              }
            ],
            "board": [
              {
                "label": "characters",
                "value": "5",
                "tone": "orange"
              },
              {
                "label": "UTF-8 bytes",
                "value": "8",
                "tone": "blue"
              },
              {
                "label": "UTF-16 units",
                "value": "6",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Character 4 starts at byte 4. Cutting at byte 6 splits the emoji into broken bytes.",
            "values": [
              [
                "J",
                "a",
                "v",
                "a",
                "🙂"
              ],
              [
                74,
                97,
                118,
                97,
                240,
                159,
                153,
                130
              ],
              [
                "4",
                "2"
              ]
            ],
            "pointers": [
              {
                "row": 1,
                "at": 6,
                "label": "cut",
                "tone": "red"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 4,
                "to": 7,
                "tone": "red",
                "style": "cross"
              }
            ],
            "say": {
              "text": "A byte offset is not a character offset.",
              "tone": "red"
            }
          },
          {
            "hint": "Parse \"42\": start n = 0. Digit 4 gives n = 0 × 10 + 4 = 4.",
            "values": [
              [
                "J",
                "a",
                "v",
                "a",
                "🙂"
              ],
              [
                74,
                97,
                118,
                97,
                240,
                159,
                153,
                130
              ],
              [
                "4",
                "2"
              ]
            ],
            "pointers": [
              {
                "row": 2,
                "at": 0,
                "label": "i",
                "tone": "green"
              }
            ],
            "board": [
              {
                "label": "digit",
                "value": "52 − 48 = 4",
                "tone": "green"
              },
              {
                "label": "n",
                "value": "0 × 10 + 4 = 4",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Digit 2 gives n = 4 × 10 + 2 = 42.",
            "values": [
              [
                "J",
                "a",
                "v",
                "a",
                "🙂"
              ],
              [
                74,
                97,
                118,
                97,
                240,
                159,
                153,
                130
              ],
              [
                "4",
                "2"
              ]
            ],
            "pointers": [
              {
                "row": 2,
                "at": 1,
                "label": "i",
                "tone": "green"
              }
            ],
            "board": [
              {
                "label": "digit",
                "value": "50 − 48 = 2",
                "tone": "green"
              },
              {
                "label": "n",
                "value": "4 × 10 + 2 = 42",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "End of the token: the number is 42, a value you can now add and compare.",
            "values": [
              [
                "J",
                "a",
                "v",
                "a",
                "🙂"
              ],
              [
                74,
                97,
                118,
                97,
                240,
                159,
                153,
                130
              ],
              [
                "4",
                "2"
              ]
            ],
            "pointers": [
              {
                "row": 2,
                "at": 2,
                "label": "end",
                "tone": "green"
              }
            ],
            "marks": [
              {
                "row": 2,
                "from": 0,
                "to": 1,
                "tone": "green",
                "style": "done"
              }
            ],
            "board": [
              {
                "label": "text",
                "value": "\"42\"",
                "tone": "yellow"
              },
              {
                "label": "number",
                "value": "42",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Text in, number out: parsing is the boundary.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  // s39-io-errors
  "java-micro-io-exceptions-tests": {
    "game": "state-machine",
    "animation": {
      "id": "animate",
      "label": "Errors and cleanup",
      "title": "A bad input fails, cleanup still runs",
      "tone": "red",
      "body": [
        "Each run opens an input, reads two numbers, and divides. **8 2** takes the [[green|ok]] exit with 4; **1 0** hits a zero divisor and takes the [[red|error]] exit with “division by zero”.",
        "The input is opened in a try-with-resources header, so **both** exits pass through the block [[purple|end]], where close() shuts the input."
      ],
      "note": "A tiny test checks the success value: expected 4, actual 4.",
      "scene": {
        "kind": "graph",
        "headline": "open → read → divide → ok or error → cleanup",
        "directed": true,
        "nodes": [
          {
            "id": "open",
            "x": 8,
            "y": 50
          },
          {
            "id": "read",
            "x": 28,
            "y": 50
          },
          {
            "id": "div",
            "x": 48,
            "y": 50
          },
          {
            "id": "ok",
            "x": 70,
            "y": 20
          },
          {
            "id": "err",
            "x": 70,
            "y": 80
          },
          {
            "id": "end",
            "x": 92,
            "y": 50
          }
        ],
        "edges": [
          {
            "from": "open",
            "to": "read"
          },
          {
            "from": "read",
            "to": "div"
          },
          {
            "from": "div",
            "to": "ok"
          },
          {
            "from": "div",
            "to": "err"
          },
          {
            "from": "ok",
            "to": "end"
          },
          {
            "from": "err",
            "to": "end"
          }
        ],
        "frames": [
          {
            "hint": "Open the input in a try-with-resources header: close() is now guaranteed.",
            "nodes": {
              "open": "current",
              "end": "frontier"
            },
            "tones": {
              "end": "purple"
            },
            "strip": {
              "label": "input",
              "items": [
                "8 2"
              ]
            },
            "board": [
              {
                "label": "cleanup",
                "value": "guaranteed",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Read the line \"8 2\" and parse two numbers: 8 and 2.",
            "nodes": {
              "open": "done",
              "read": "current",
              "end": "frontier"
            },
            "tones": {
              "end": "purple"
            },
            "edges": [
              {
                "from": "open",
                "to": "read",
                "tone": "blue",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "left",
                "value": "8",
                "tone": "blue"
              },
              {
                "label": "right",
                "value": "2",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "The divisor is not 0, so 8 / 2 = 4 leaves through the ok exit.",
            "nodes": {
              "open": "done",
              "read": "done",
              "div": "done",
              "ok": "current",
              "end": "frontier"
            },
            "tones": {
              "ok": "green",
              "end": "purple"
            },
            "tags": {
              "ok": "4"
            },
            "edges": [
              {
                "from": "read",
                "to": "div",
                "tone": "blue",
                "style": "bold"
              },
              {
                "from": "div",
                "to": "ok",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "div",
                "to": "err",
                "tone": "faint",
                "style": "dashed"
              }
            ],
            "board": [
              {
                "label": "result",
                "value": "4",
                "tone": "green"
              },
              {
                "label": "test",
                "value": "expect 4, got 4",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Leaving the ok exit still runs cleanup: the input is closed.",
            "nodes": {
              "open": "done",
              "read": "done",
              "div": "done",
              "ok": "done",
              "end": "current"
            },
            "tones": {
              "ok": "green",
              "end": "purple"
            },
            "edges": [
              {
                "from": "ok",
                "to": "end",
                "tone": "purple",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "closed",
                "value": "true",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Second run, input \"1 0\": the divisor is 0, so divide throws IllegalArgumentException.",
            "nodes": {
              "open": "done",
              "read": "done",
              "div": "done",
              "err": "current",
              "end": "frontier"
            },
            "tones": {
              "err": "red",
              "end": "purple"
            },
            "tags": {
              "err": "÷0"
            },
            "edges": [
              {
                "from": "div",
                "to": "err",
                "tone": "red",
                "style": "bold"
              },
              {
                "from": "div",
                "to": "ok",
                "tone": "faint",
                "style": "cross"
              }
            ],
            "strip": {
              "label": "input",
              "items": [
                "1 0"
              ]
            },
            "board": [
              {
                "label": "error",
                "value": "division by zero",
                "tone": "red"
              }
            ]
          },
          {
            "hint": "The error skips the normal result, yet cleanup runs on the way out.",
            "nodes": {
              "open": "done",
              "read": "done",
              "div": "done",
              "err": "done",
              "end": "current"
            },
            "tones": {
              "err": "red",
              "end": "purple"
            },
            "edges": [
              {
                "from": "err",
                "to": "end",
                "tone": "purple",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "closed",
                "value": "true",
                "tone": "purple"
              },
              {
                "label": "caller",
                "value": "handles the error",
                "tone": "red"
              }
            ]
          },
          {
            "hint": "Both exits meet at cleanup. Success returns 4; failure carries its message out.",
            "nodes": {
              "open": "done",
              "read": "done",
              "div": "done",
              "ok": "done",
              "err": "done",
              "end": "done"
            },
            "tones": {
              "ok": "green",
              "err": "red",
              "end": "purple"
            },
            "edges": [
              {
                "from": "ok",
                "to": "end",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "err",
                "to": "end",
                "tone": "red",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "8 2",
                "value": "4",
                "tone": "green"
              },
              {
                "label": "1 0",
                "value": "division by zero",
                "tone": "red"
              },
              {
                "label": "cleanup",
                "value": "2 of 2 runs",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "Cleanup does not care how you leave.",
              "tone": "purple"
            }
          }
        ]
      }
    }
  },
  "java-micro-bitset-compact-state": {
    "game": "bitwise",
    "animation": {
      "id": "animate",
      "label": "Word-packed AND",
      "title": "Intersect dense flag sets in 64-bit chunks",
      "tone": "purple",
      "body": [
        "**BitSet** stores one bit per index inside `long[]` words. Cloning preserves `morning` before **and** mutates in place.",
        "**cardinality()** counts remaining ones and **nextSetBit** jumps straight to set positions."
      ],
      "note": "length() returns highestSetBit + 1; always call cardinality() when counting active flags.",
      "scene": {
        "kind": "array",
        "headline": "BitSet clone, word AND, and nextSetBit scan",
        "rows": [
          {
            "label": "morn",
            "values": [0, 1, 0, 0, 1, 0, 0, 0, 0, 1]
          },
          {
            "label": "even",
            "values": [0, 0, 0, 0, 1, 0, 0, 1, 0, 1]
          }
        ],
        "frames": [
          {
            "hint": "morning sets bits {1, 4, 9}; evening sets bits {4, 7, 9}.",
            "marks": [
              { "row": 0, "from": 1, "tone": "blue", "style": "ring" },
              { "row": 0, "from": 4, "tone": "blue", "style": "ring" },
              { "row": 0, "from": 9, "tone": "blue", "style": "ring" },
              { "row": 1, "from": 4, "tone": "teal", "style": "ring" },
              { "row": 1, "from": 7, "tone": "teal", "style": "ring" },
              { "row": 1, "from": 9, "tone": "teal", "style": "ring" }
            ],
            "board": [
              { "label": "morning", "value": "{1, 4, 9}", "tone": "blue" },
              { "label": "evening", "value": "{4, 7, 9}", "tone": "teal" }
            ]
          },
          {
            "hint": "clone() copies morning, then and(evening) keeps only positions set in both.",
            "values": [
              [0, 1, 0, 0, 1, 0, 0, 0, 0, 1],
              [0, 0, 0, 0, 1, 0, 0, 0, 0, 1]
            ],
            "marks": [
              { "row": 1, "from": 4, "tone": "green", "style": "fill" },
              { "row": 1, "from": 9, "tone": "green", "style": "fill" }
            ],
            "board": [
              { "label": "overlap", "value": "{4, 9}", "tone": "green" }
            ]
          },
          {
            "hint": "nextSetBit(0) lands on 4; nextSetBit(5) jumps past zeros to 9.",
            "values": [
              [0, 1, 0, 0, 1, 0, 0, 0, 0, 1],
              [0, 0, 0, 0, 1, 0, 0, 0, 0, 1]
            ],
            "pointers": [
              { "row": 1, "at": 4, "label": "hit1", "tone": "purple" },
              { "row": 1, "at": 9, "label": "hit2", "tone": "purple" }
            ],
            "hops": [
              { "row": 1, "from": 4, "to": 9, "tone": "purple", "label": "next" }
            ],
            "board": [
              { "label": "cardinality", "value": "2", "tone": "purple" }
            ]
          },
          {
            "hint": "nextSetBit(10) returns -1, ending the scan with [4, 9].",
            "values": [
              [0, 1, 0, 0, 1, 0, 0, 0, 0, 1],
              [0, 0, 0, 0, 1, 0, 0, 0, 0, 1]
            ],
            "marks": [
              { "row": 1, "from": 4, "tone": "green", "style": "done" },
              { "row": 1, "from": 9, "tone": "green", "style": "done" }
            ],
            "board": [
              { "label": "shared", "value": "[4, 9]", "tone": "green" }
            ],
            "say": {
              "text": "64 flags per long, zero boxed Integers.",
              "tone": "purple"
            }
          }
        ]
      }
    }
  },
};
