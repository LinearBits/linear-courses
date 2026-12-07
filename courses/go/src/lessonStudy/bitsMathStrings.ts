import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const bitsMathStringsLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s37-bits
  "go-tiny-bits-and-wide-numbers": {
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
  "go-tiny-bytes-runes-parsing": {
    "game": "string-scan",
    "animation": {
      "id": "animate",
      "label": "Chars vs bytes",
      "title": "Characters, bytes, and parsing digits",
      "tone": "orange",
      "body": [
        "The text **Go🙂** is [[orange|3 characters]] but [[blue|6 UTF-8 bytes]]: each letter is one byte, the emoji is four. Count and slice in the unit the task names.",
        "Parsing **\"42\"** reads one digit at a time: digit = character code − code of \"0\", then n = n × 10 + digit."
      ],
      "note": "A non-digit character makes the parse fail; check the error instead of guessing.",
      "scene": {
        "kind": "array",
        "headline": "\"Go🙂\" and \"42\"",
        "rows": [
          {
            "label": "chars",
            "values": [
              "G",
              "o",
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
            "hint": "Three characters: G, o, and one emoji.",
            "marks": [
              {
                "row": 0,
                "from": 0,
                "to": 2,
                "tone": "orange",
                "style": "bracket"
              }
            ],
            "board": [
              {
                "label": "characters",
                "value": "3",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "G and o are plain ASCII: one byte each, 71 and 111.",
            "values": [
              [
                "G",
                "o",
                "🙂"
              ],
              [
                71,
                111,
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
              }
            ]
          },
          {
            "hint": "The emoji is code point 128578. UTF-8 needs four bytes for it: 240 159 153 130.",
            "values": [
              [
                "G",
                "o",
                "🙂"
              ],
              [
                71,
                111,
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
                  2
                ],
                "to": [
                  1,
                  2
                ],
                "tone": "purple",
                "label": "4 bytes"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 2,
                "to": 5,
                "tone": "purple",
                "style": "bracket"
              }
            ],
            "board": [
              {
                "label": "characters",
                "value": "3",
                "tone": "orange"
              },
              {
                "label": "UTF-8 bytes",
                "value": "6",
                "tone": "blue"
              },
              {
                "label": "UTF-16 units",
                "value": "4",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Character 2 starts at byte 2. Cutting at byte 4 splits the emoji into broken bytes.",
            "values": [
              [
                "G",
                "o",
                "🙂"
              ],
              [
                71,
                111,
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
                "at": 4,
                "label": "cut",
                "tone": "red"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 2,
                "to": 5,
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
                "G",
                "o",
                "🙂"
              ],
              [
                71,
                111,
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
                "G",
                "o",
                "🙂"
              ],
              [
                71,
                111,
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
                "G",
                "o",
                "🙂"
              ],
              [
                71,
                111,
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
  "go-tiny-io-errors-tests": {
    "game": "state-machine",
    "animation": {
      "id": "animate",
      "label": "Errors and cleanup",
      "title": "A bad input fails, cleanup still runs",
      "tone": "red",
      "body": [
        "Each run opens an input, reads two numbers, and divides. **8 2** takes the [[green|ok]] exit with 4; **1 0** hits a zero divisor and takes the [[red|error]] exit with “division by zero”.",
        "Cleanup is registered right after opening, so **both** exits pass through [[purple|free]], where the input is closed."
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
            "id": "free",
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
            "to": "free"
          },
          {
            "from": "err",
            "to": "free"
          }
        ],
        "frames": [
          {
            "hint": "Open the input and register cleanup at once, before any work can fail.",
            "nodes": {
              "open": "current",
              "free": "frontier"
            },
            "tones": {
              "free": "purple"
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
                "value": "registered",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Read the line \"8 2\" and parse two numbers: 8 and 2.",
            "nodes": {
              "open": "done",
              "read": "current",
              "free": "frontier"
            },
            "tones": {
              "free": "purple"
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
              "free": "frontier"
            },
            "tones": {
              "ok": "green",
              "free": "purple"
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
              "free": "current"
            },
            "tones": {
              "ok": "green",
              "free": "purple"
            },
            "edges": [
              {
                "from": "ok",
                "to": "free",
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
            "hint": "Second run, input \"1 0\": the divisor is 0, so divide reports an error.",
            "nodes": {
              "open": "done",
              "read": "done",
              "div": "done",
              "err": "current",
              "free": "frontier"
            },
            "tones": {
              "err": "red",
              "free": "purple"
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
              "free": "current"
            },
            "tones": {
              "err": "red",
              "free": "purple"
            },
            "edges": [
              {
                "from": "err",
                "to": "free",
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
              "free": "done"
            },
            "tones": {
              "ok": "green",
              "err": "red",
              "free": "purple"
            },
            "edges": [
              {
                "from": "ok",
                "to": "free",
                "tone": "green",
                "style": "bold"
              },
              {
                "from": "err",
                "to": "free",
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
  "go-tiny-strings-builder": {
    "game": "string-scan",
    "animation": {
      "id": "animate",
      "label": "Single-pass buffer",
      "title": "Append chunks into strings.Builder",
      "tone": "green",
      "body": [
        "Concatenating with `+=` allocates and re-copies every previous byte on each loop step.",
        "`strings.Builder` appends into [[blue|one pre-sized byte slice]] and materializes the final string [[green|once at the end]]."
      ],
      "note": "Never copy a strings.Builder by value after writing to it.",
      "scene": {
        "kind": "array",
        "headline": "One growable byte buffer, zero prefix re-copies",
        "rows": [
          {
            "label": "pairs",
            "values": ["cpu", "mem", "net"]
          },
          {
            "label": "buf",
            "values": ["", "", ""]
          }
        ],
        "frames": [
          {
            "hint": "builder.Grow(24) reserves byte capacity once before the loop starts.",
            "marks": [
              { "row": 0, "from": 0, "to": 2, "tone": "blue", "style": "ring" }
            ],
            "board": [
              { "label": "len", "value": "0", "tone": "blue" },
              { "label": "cap", "value": "24 bytes", "tone": "blue" }
            ],
            "say": { "text": "Reserve space up front with Grow.", "tone": "blue" }
          },
          {
            "hint": "Index 0 writes cpu:4 directly into the buffer with no leading comma.",
            "values": [
              ["cpu", "mem", "net"],
              ["cpu:", "4", ""]
            ],
            "pointers": [
              { "row": 0, "at": 0, "label": "i=0", "tone": "teal" }
            ],
            "marks": [
              { "row": 1, "from": 0, "to": 1, "tone": "teal", "style": "fill" }
            ],
            "board": [
              { "label": "written", "value": "5 bytes", "tone": "teal" }
            ]
          },
          {
            "hint": "Index 1 prepends ', ' and writes mem:16 into the same backing slice.",
            "values": [
              ["cpu", "mem", "net"],
              ["cpu:", "mem:", "16"]
            ],
            "pointers": [
              { "row": 0, "at": 1, "label": "i=1", "tone": "orange" }
            ],
            "marks": [
              { "row": 1, "from": 0, "to": 2, "tone": "orange", "style": "fill" }
            ],
            "board": [
              { "label": "written", "value": "13 bytes", "tone": "orange" }
            ]
          },
          {
            "hint": "Index 2 appends ', net:2' and builder.String() returns all 20 bytes in O(1).",
            "values": [
              ["cpu", "mem", "net"],
              ["cpu4", "mem", "net2"]
            ],
            "marks": [
              { "row": 1, "from": 0, "to": 2, "tone": "green", "style": "fill" }
            ],
            "board": [
              { "label": "final len", "value": "20 bytes", "tone": "green" },
              { "label": "allocs", "value": "1 buffer", "tone": "green" }
            ],
            "say": { "text": "Linear time from start to String().", "tone": "green" }
          }
        ]
      }
    }
  },
};
