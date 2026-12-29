import type { CourseLessonStudy } from '@linearbits/sdk/course-practice';

export const functionsRecursionLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s13-signatures-returns
  "python-micro-function-contracts": {
    "game": "postorder-fold",
    "animation": {
      "id": "animate",
      "label": "Two answers back",
      "title": "One call, two results, unpacked",
      "tone": "green",
      "body": [
        "min_max hands [9, 2, 7] to min() and max(). Each walks the list keeping a running answer, the [[blue|lowest]] or the [[orange|highest]] so far, starting from the first value.",
        "The return sends **both** back as one tuple, and the caller unpacks it into two names: low = 2, high = 9. A *values parameter gathers any number of arguments into a tuple too."
      ],
      "note": "min() and max() raise ValueError on an empty list, so check the input or pass default= first.",
      "scene": {
        "kind": "array",
        "headline": "min_max([9, 2, 7]) returns (low, high)",
        "rows": [
          {
            "label": "values",
            "values": [
              9,
              2,
              7
            ]
          },
          {
            "label": "returns",
            "values": [
              "",
              ""
            ]
          }
        ],
        "frames": [
          {
            "hint": "min() and max() both start from the first value, 9.",
            "values": [
              [
                9,
                2,
                7
              ],
              [
                9,
                9
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 0,
                "label": "v",
                "tone": "purple"
              },
              {
                "row": 1,
                "at": 0,
                "label": "low",
                "tone": "blue"
              },
              {
                "row": 1,
                "at": 1,
                "label": "high",
                "tone": "orange"
              }
            ],
            "board": [
              {
                "label": "low",
                "value": "9",
                "tone": "blue"
              },
              {
                "label": "high",
                "value": "9",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "2 is below 9, so low becomes 2. High stays 9.",
            "values": [
              [
                9,
                2,
                7
              ],
              [
                2,
                9
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 1,
                "label": "v",
                "tone": "purple"
              },
              {
                "row": 1,
                "at": 0,
                "label": "low",
                "tone": "blue"
              },
              {
                "row": 1,
                "at": 1,
                "label": "high",
                "tone": "orange"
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
                "label": "new low"
              }
            ],
            "board": [
              {
                "label": "low",
                "value": "9 → 2",
                "tone": "blue"
              },
              {
                "label": "high",
                "value": "9",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "7 is neither below 2 nor above 9: nothing changes.",
            "values": [
              [
                9,
                2,
                7
              ],
              [
                2,
                9
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 2,
                "label": "v",
                "tone": "purple"
              },
              {
                "row": 1,
                "at": 0,
                "label": "low",
                "tone": "blue"
              },
              {
                "row": 1,
                "at": 1,
                "label": "high",
                "tone": "orange"
              }
            ],
            "marks": [
              {
                "row": 0,
                "from": 2,
                "tone": "faint",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "low",
                "value": "2",
                "tone": "blue"
              },
              {
                "label": "high",
                "value": "9",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Return both at once. The caller unpacks them by position: low = 2, high = 9.",
            "values": [
              [
                9,
                2,
                7
              ],
              [
                2,
                9
              ]
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "to": 1,
                "tone": "green",
                "style": "bracket"
              }
            ],
            "board": [
              {
                "label": "returns",
                "value": "(2, 9)",
                "tone": "green"
              },
              {
                "label": "low",
                "value": "2",
                "tone": "blue"
              },
              {
                "label": "high",
                "value": "9",
                "tone": "orange"
              }
            ],
            "say": {
              "text": "Two related answers travel as one result.",
              "tone": "green"
            }
          },
          {
            "hint": "A variadic total collects loose arguments into one tuple: total of 1, 2, 3 is 6.",
            "values": [
              [
                9,
                2,
                7
              ],
              [
                2,
                9
              ]
            ],
            "strip": {
              "label": "args",
              "items": [
                "1",
                "2",
                "3"
              ]
            },
            "board": [
              {
                "label": "total",
                "value": "1 + 2 + 3 = 6",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Spread an existing list into the same function: total of 9, 2, 7 is 18.",
            "values": [
              [
                9,
                2,
                7
              ],
              [
                2,
                9
              ]
            ],
            "marks": [
              {
                "row": 0,
                "from": 0,
                "to": 2,
                "tone": "purple",
                "style": "bracket"
              }
            ],
            "strip": {
              "label": "args",
              "items": [
                "9",
                "2",
                "7"
              ]
            },
            "board": [
              {
                "label": "total",
                "value": "9 + 2 + 7 = 18",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "Collect and spread are opposite moves.",
              "tone": "purple"
            }
          }
        ]
      }
    }
  },
  // s14-closures
  "python-micro-closures-nonlocal": {
    "game": "state-machine",
    "animation": {
      "id": "animate",
      "label": "Captured total",
      "title": "A returned function keeps its own total",
      "tone": "pink",
      "body": [
        "[[purple|make]] creates a variable **total = 10** and returns a small function [[pink|add]] that reads and updates it. When make finishes, total does not disappear: add still holds it.",
        "Every call to add changes that same total: +3 gives 13, then -2 gives 11. A second make call builds a separate total."
      ],
      "note": "A closure captures the variable itself, not a snapshot of its value.",
      "scene": {
        "kind": "graph",
        "headline": "counter = make(10)",
        "directed": true,
        "nodes": [
          {
            "id": "mk",
            "x": 10,
            "y": 50
          },
          {
            "id": "cl",
            "x": 10,
            "y": 10
          },
          {
            "id": "fn",
            "x": 45,
            "y": 25
          },
          {
            "id": "tot",
            "x": 82,
            "y": 25
          },
          {
            "id": "fn2",
            "x": 45,
            "y": 80
          },
          {
            "id": "tot2",
            "x": 82,
            "y": 80
          }
        ],
        "edges": [
          {
            "from": "mk",
            "to": "fn"
          },
          {
            "from": "fn",
            "to": "tot"
          },
          {
            "from": "cl",
            "to": "fn",
            "hidden": true
          },
          {
            "from": "mk",
            "to": "fn2"
          },
          {
            "from": "fn2",
            "to": "tot2"
          }
        ],
        "frames": [
          {
            "hint": "make(10) runs and creates total = 10 inside its own scope.",
            "hide": [
              "cl",
              "fn",
              "fn2",
              "tot2"
            ],
            "nodes": {
              "mk": "current",
              "tot": "frontier"
            },
            "labels": {
              "mk": "make",
              "tot": "10"
            },
            "tags": {
              "tot": "total"
            },
            "board": [
              {
                "label": "total",
                "value": "10",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "make returns add, a function that still points at total. make is finished; total lives on.",
            "hide": [
              "cl",
              "fn2",
              "tot2"
            ],
            "nodes": {
              "mk": "done",
              "fn": "current",
              "tot": "visited"
            },
            "labels": {
              "mk": "make",
              "fn": "add",
              "tot": "10"
            },
            "tags": {
              "tot": "total",
              "fn": "ctr"
            },
            "edges": [
              {
                "from": "fn",
                "to": "tot",
                "tone": "pink",
                "style": "bold"
              }
            ],
            "say": {
              "text": "The call ended; the captured total did not.",
              "tone": "pink"
            }
          },
          {
            "hint": "counter(3): add bumps the captured total from 10 to 13 and returns 13.",
            "hide": [
              "fn2",
              "tot2"
            ],
            "nodes": {
              "mk": "dim",
              "cl": "current",
              "fn": "visited",
              "tot": "current"
            },
            "labels": {
              "mk": "make",
              "cl": "+3",
              "fn": "add",
              "tot": "13"
            },
            "tags": {
              "tot": "total",
              "fn": "ctr"
            },
            "tones": {
              "tot": "orange"
            },
            "edges": [
              {
                "from": "cl",
                "to": "fn",
                "tone": "blue",
                "style": "bold"
              },
              {
                "from": "fn",
                "to": "tot",
                "tone": "pink",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "total",
                "value": "10 + 3 = 13",
                "tone": "orange"
              },
              {
                "label": "returns",
                "value": "13",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "counter(-2): the same total, still remembered, drops from 13 to 11.",
            "hide": [
              "fn2",
              "tot2"
            ],
            "nodes": {
              "mk": "dim",
              "cl": "current",
              "fn": "visited",
              "tot": "current"
            },
            "labels": {
              "mk": "make",
              "cl": "-2",
              "fn": "add",
              "tot": "11"
            },
            "tags": {
              "tot": "total",
              "fn": "ctr"
            },
            "tones": {
              "tot": "orange"
            },
            "edges": [
              {
                "from": "cl",
                "to": "fn",
                "tone": "blue",
                "style": "bold"
              },
              {
                "from": "fn",
                "to": "tot",
                "tone": "pink",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "total",
                "value": "13 − 2 = 11",
                "tone": "orange"
              },
              {
                "label": "returns",
                "value": "11",
                "tone": "blue"
              }
            ],
            "say": {
              "text": "State survives between calls: 13, then 11.",
              "tone": "orange"
            }
          },
          {
            "hint": "A second make(0) builds a brand-new total. The two counters never share state.",
            "hide": [
              "cl"
            ],
            "nodes": {
              "mk": "current",
              "fn": "visited",
              "tot": "done",
              "fn2": "current",
              "tot2": "frontier"
            },
            "labels": {
              "mk": "make",
              "fn": "add",
              "tot": "11",
              "fn2": "add",
              "tot2": "0"
            },
            "tags": {
              "tot": "total",
              "fn": "ctr",
              "fn2": "ctr2",
              "tot2": "total"
            },
            "edges": [
              {
                "from": "fn",
                "to": "tot",
                "tone": "pink",
                "style": "bold"
              },
              {
                "from": "fn2",
                "to": "tot2",
                "tone": "teal",
                "style": "bold"
              }
            ],
            "board": [
              {
                "label": "ctr total",
                "value": "11",
                "tone": "pink"
              },
              {
                "label": "ctr2 total",
                "value": "0",
                "tone": "teal"
              }
            ],
            "say": {
              "text": "One factory call, one private total.",
              "tone": "teal"
            }
          }
        ]
      }
    }
  },
  // s15-recursion-memo
  "python-micro-recursion-cache": {
    "game": "dp-coins",
    "animation": {
      "id": "animate",
      "label": "Cache the calls",
      "title": "Memo turns repeat calls into lookups",
      "tone": "yellow",
      "body": [
        "fib(n) = fib(n − 1) + fib(n − 2), with base cases [[green|fib(1) = 1]] and [[green|fib(0) = 0]]. The calls dive down the left side first.",
        "Under `@cache`, every finished return — including base cases — goes into the [[orange|memo]]. Repeat calls to fib(1), fib(2) and fib(3) are **cache hits** (fib(2) and fib(3) prune whole subtrees)."
      ],
      "note": "Same shape for fib(8) = 21: `@cache` stores every finished call (including base cases) by its argument key.",
      "scene": {
        "kind": "graph",
        "headline": "fib(5) with a memo",
        "directed": true,
        "nodes": [
          {
            "id": "f5",
            "x": 52,
            "y": 8
          },
          {
            "id": "f4",
            "x": 34,
            "y": 30
          },
          {
            "id": "h3",
            "x": 74,
            "y": 30
          },
          {
            "id": "f3",
            "x": 22,
            "y": 52
          },
          {
            "id": "h2",
            "x": 48,
            "y": 52
          },
          {
            "id": "f2",
            "x": 12,
            "y": 74
          },
          {
            "id": "b1",
            "x": 34,
            "y": 74
          },
          {
            "id": "f1",
            "x": 6,
            "y": 96
          },
          {
            "id": "f0",
            "x": 22,
            "y": 96
          }
        ],
        "edges": [
          {
            "from": "f5",
            "to": "f4"
          },
          {
            "from": "f5",
            "to": "h3"
          },
          {
            "from": "f4",
            "to": "f3"
          },
          {
            "from": "f4",
            "to": "h2"
          },
          {
            "from": "f3",
            "to": "f2"
          },
          {
            "from": "f3",
            "to": "b1"
          },
          {
            "from": "f2",
            "to": "f1"
          },
          {
            "from": "f2",
            "to": "f0"
          }
        ],
        "frames": [
          {
            "hint": "Call fib(5). The memo is empty, so it has to recurse.",
            "hide": [
              "f4",
              "h3",
              "f3",
              "h2",
              "f2",
              "b1",
              "f1",
              "f0"
            ],
            "nodes": {
              "f5": "current"
            },
            "labels": {
              "f5": "f(5)"
            },
            "board": [
              {
                "label": "memo",
                "value": "empty",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Dive left to base case fib(1) = 1; @cache saves 1:1 in the memo.",
            "hide": [
              "h3",
              "h2",
              "b1",
              "f0"
            ],
            "nodes": {
              "f5": "frontier",
              "f4": "frontier",
              "f3": "frontier",
              "f2": "frontier",
              "f1": "current"
            },
            "labels": {
              "f5": "f(5)",
              "f4": "f(4)",
              "f3": "f(3)",
              "f2": "f(2)",
              "f1": "f(1)"
            },
            "tags": {
              "f1": "=1"
            },
            "tones": {
              "f1": "green"
            },
            "edges": [
              {
                "from": "f5",
                "to": "f4",
                "tone": "blue",
                "style": "bold"
              },
              {
                "from": "f4",
                "to": "f3",
                "tone": "blue",
                "style": "bold"
              },
              {
                "from": "f3",
                "to": "f2",
                "tone": "blue",
                "style": "bold"
              },
              {
                "from": "f2",
                "to": "f1",
                "tone": "blue",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "memo",
              "items": [
                "1:1"
              ]
            },
            "say": {
              "text": "Base case returns 1; @cache records 1:1.",
              "tone": "green"
            }
          },
          {
            "hint": "Base case fib(0) = 0 caches 0:0, then fib(2) = 1 + 0 = 1 caches 2:1.",
            "hide": [
              "h3",
              "h2",
              "b1"
            ],
            "nodes": {
              "f5": "frontier",
              "f4": "frontier",
              "f3": "frontier",
              "f2": "done",
              "f1": "done",
              "f0": "done"
            },
            "labels": {
              "f5": "f(5)",
              "f4": "f(4)",
              "f3": "f(3)",
              "f2": "f(2)",
              "f1": "f(1)",
              "f0": "f(0)"
            },
            "tags": {
              "f2": "=1",
              "f1": "=1",
              "f0": "=0"
            },
            "tones": {
              "f0": "green"
            },
            "strip": {
              "label": "memo",
              "items": [
                "1:1",
                "0:0",
                "2:1"
              ]
            },
            "board": [
              {
                "label": "fib(2)",
                "value": "1 + 0 = 1",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "fib(3) asks for fib(1) again: cache hit (1:1 already cached). fib(3) = 1 + 1 = 2.",
            "hide": [
              "h3",
              "h2"
            ],
            "nodes": {
              "f5": "frontier",
              "f4": "frontier",
              "f3": "done",
              "f2": "done",
              "b1": "current",
              "f1": "done",
              "f0": "done"
            },
            "labels": {
              "f5": "f(5)",
              "f4": "f(4)",
              "f3": "f(3)",
              "f2": "f(2)",
              "b1": "f(1)",
              "f1": "f(1)",
              "f0": "f(0)"
            },
            "tags": {
              "f3": "=2",
              "f2": "=1",
              "b1": "hit"
            },
            "tones": {
              "b1": "orange"
            },
            "halos": {
              "b1": 26
            },
            "edges": [
              {
                "from": "f3",
                "to": "b1",
                "tone": "orange",
                "style": "dashed"
              }
            ],
            "strip": {
              "label": "memo",
              "items": [
                "1:1",
                "0:0",
                "2:1",
                "3:2"
              ]
            },
            "board": [
              {
                "label": "fib(3)",
                "value": "1 + 1 = 2",
                "tone": "orange"
              }
            ],
            "say": {
              "text": "@cache hits on repeated base case fib(1) too.",
              "tone": "orange"
            }
          },
          {
            "hint": "fib(4) asks for fib(2) again: cache hit, 1 straight from the memo. fib(4) = 2 + 1 = 3.",
            "hide": [
              "h3"
            ],
            "nodes": {
              "f5": "frontier",
              "f4": "done",
              "f3": "done",
              "h2": "current",
              "f2": "dim",
              "b1": "dim",
              "f1": "dim",
              "f0": "dim"
            },
            "labels": {
              "f5": "f(5)",
              "f4": "f(4)",
              "f3": "f(3)",
              "h2": "f(2)",
              "f2": "f(2)",
              "b1": "f(1)",
              "f1": "f(1)",
              "f0": "f(0)"
            },
            "tags": {
              "f4": "=3",
              "f3": "=2",
              "h2": "hit"
            },
            "tones": {
              "h2": "orange"
            },
            "halos": {
              "h2": 26
            },
            "edges": [
              {
                "from": "f4",
                "to": "h2",
                "tone": "orange",
                "style": "dashed"
              }
            ],
            "strip": {
              "label": "memo",
              "items": [
                "1:1",
                "0:0",
                "2:1",
                "3:2",
                "4:3"
              ]
            },
            "board": [
              {
                "label": "fib(4)",
                "value": "2 + 1 = 3",
                "tone": "orange"
              }
            ],
            "say": {
              "text": "Cache hit: no subtree under this fib(2).",
              "tone": "orange"
            }
          },
          {
            "hint": "fib(5) asks for fib(3) again: another hit, 2. fib(5) = 3 + 2 = 5.",
            "nodes": {
              "f5": "done",
              "f4": "done",
              "h3": "current",
              "f3": "dim",
              "h2": "dim",
              "f2": "dim",
              "b1": "dim",
              "f1": "dim",
              "f0": "dim"
            },
            "labels": {
              "f5": "f(5)",
              "f4": "f(4)",
              "h3": "f(3)",
              "f3": "f(3)",
              "h2": "f(2)",
              "f2": "f(2)",
              "b1": "f(1)",
              "f1": "f(1)",
              "f0": "f(0)"
            },
            "tags": {
              "f5": "=5",
              "f4": "=3",
              "h3": "hit"
            },
            "tones": {
              "h3": "orange",
              "f5": "green"
            },
            "halos": {
              "h3": 26
            },
            "edges": [
              {
                "from": "f5",
                "to": "h3",
                "tone": "orange",
                "style": "dashed"
              }
            ],
            "strip": {
              "label": "memo",
              "items": [
                "1:1",
                "0:0",
                "2:1",
                "3:2",
                "4:3",
                "5:5"
              ]
            },
            "board": [
              {
                "label": "fib(5)",
                "value": "3 + 2 = 5",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Done: 9 calls (6 misses, 3 hits) instead of 15; fib(2) and fib(3) pruned subtrees.",
            "nodes": {
              "f5": "done",
              "f4": "done",
              "h3": "visited",
              "f3": "done",
              "h2": "visited",
              "f2": "done",
              "b1": "visited",
              "f1": "done",
              "f0": "done"
            },
            "labels": {
              "f5": "f(5)",
              "f4": "f(4)",
              "h3": "f(3)",
              "f3": "f(3)",
              "h2": "f(2)",
              "f2": "f(2)",
              "b1": "f(1)",
              "f1": "f(1)",
              "f0": "f(0)"
            },
            "tags": {
              "f5": "=5",
              "h3": "hit",
              "h2": "hit",
              "b1": "hit"
            },
            "tones": {
              "f5": "green",
              "h3": "orange",
              "h2": "orange",
              "b1": "orange"
            },
            "board": [
              {
                "label": "answer",
                "value": "5",
                "tone": "green"
              },
              {
                "label": "calls",
                "value": "9, not 15",
                "tone": "orange"
              },
              {
                "label": "cache",
                "value": "6 misses, 3 hits",
                "tone": "orange"
              }
            ],
            "say": {
              "text": "Each key (0..5) is computed once, then reused.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
};
