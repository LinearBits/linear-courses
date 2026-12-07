import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const functionsRecursionLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s13-signatures-returns
  "go-tiny-signatures-multi-return-slices": {
    "game": "postorder-fold",
    "animation": {
      "id": "animate",
      "label": "Two answers back",
      "title": "One call, two results, unpacked",
      "tone": "green",
      "body": [
        "minmax scans 9, 2, 7 once and keeps two running answers: the [[blue|lowest]] and the [[orange|highest]] so far. Both start at the first value.",
        "The return sends **both** back together, and the caller unpacks them into two names: low = 2, high = 9. A function that takes any number of arguments adds them the same way."
      ],
      "note": "Some versions add a third result, an ok flag, so an empty input can say \"no answer\" instead of crashing.",
      "scene": {
        "kind": "array",
        "headline": "minmax(9, 2, 7) returns (low, high)",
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
            "hint": "Both running answers start at the first value, 9.",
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
            "hint": "A variadic total collects loose arguments into one list: total of 1, 2, 3 is 6.",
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
  "go-tiny-closures-captured-state": {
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
  "go-tiny-recursion-memo-base-cases": {
    "game": "dp-coins",
    "animation": {
      "id": "animate",
      "label": "Cache the calls",
      "title": "Memo turns repeat calls into lookups",
      "tone": "yellow",
      "body": [
        "fib(n) = fib(n − 1) + fib(n − 2), with base cases [[green|fib(1) = 1]] and [[green|fib(0) = 0]]. The calls dive down the left side first.",
        "Each finished answer goes into the [[orange|memo]]. When the right branches ask for fib(2) and fib(3) again, they are **cache hits**: answered at once, no subtree."
      ],
      "note": "Same shape for fib(8) = 21 or any stair count: memo keys are the arguments, values are finished answers.",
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
            "hint": "Dive left: fib(5) → fib(4) → fib(3) → fib(2) → fib(1), a base case that returns 1.",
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
            "say": {
              "text": "Base case: answer known, no more calls.",
              "tone": "green"
            }
          },
          {
            "hint": "fib(0) is the other base case: 0. So fib(2) = 1 + 0 = 1, and it goes in the memo.",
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
            "hint": "fib(3) needs fib(1) again: a base case, answered at once. fib(3) = 1 + 1 = 2.",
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
              "b1": "=1"
            },
            "tones": {
              "b1": "green"
            },
            "edges": [
              {
                "from": "f3",
                "to": "b1",
                "tone": "green",
                "style": "bold"
              }
            ],
            "strip": {
              "label": "memo",
              "items": [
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
            ]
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
            "hint": "Done: 9 calls instead of 15. Two hits pruned whole subtrees.",
            "nodes": {
              "f5": "done",
              "f4": "done",
              "h3": "visited",
              "f3": "done",
              "h2": "visited",
              "f2": "done",
              "b1": "done",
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
              "h2": "hit"
            },
            "tones": {
              "f5": "green",
              "h3": "orange",
              "h2": "orange"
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
              }
            ],
            "say": {
              "text": "Each answer is computed once, then reused.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  "go-tiny-waitgroup-fan-in": {
    "game": "state-machine",
    "animation": {
      "id": "animate",
      "label": "Fan out and join",
      "title": "WaitGroup workers with indexed fan-in",
      "tone": "purple",
      "body": [
        "Each worker receives its own `(idx, n)` copy, computes `n * n`, and sends `Result{Index, Value}` into a buffered channel.",
        "After [[purple|wg.Wait()]] confirms every send finished, `close(results)` lets the caller fill [[green|ordered[item.Index]]]."
      ],
      "note": "Always call wg.Add(1) before launching go func.",
      "scene": {
        "kind": "array",
        "headline": "Workers finish out of order; Index sets slot",
        "rows": [
          {
            "label": "inputs",
            "values": [2, 5, 3, 7]
          },
          {
            "label": "ordered",
            "values": [0, 0, 0, 0]
          }
        ],
        "frames": [
          {
            "hint": "Allocate buffered chan Result of cap 4 and register 4 workers on wg.",
            "marks": [
              { "row": 0, "from": 0, "to": 3, "tone": "purple", "style": "ring" }
            ],
            "board": [
              { "label": "wg count", "value": "4", "tone": "purple" },
              { "label": "chan cap", "value": "4", "tone": "blue" }
            ],
            "say": { "text": "wg.Add(1) runs before each go statement.", "tone": "purple" }
          },
          {
            "hint": "Workers square their copied inputs concurrently without blocking on sends.",
            "values": [
              [2, 5, 3, 7],
              [0, 25, 0, 49]
            ],
            "marks": [
              { "row": 1, "from": 1, "tone": "teal", "style": "fill" },
              { "row": 1, "from": 3, "tone": "teal", "style": "fill" }
            ],
            "board": [
              { "label": "wg count", "value": "2 active", "tone": "teal" }
            ]
          },
          {
            "hint": "Remaining workers call defer wg.Done(); wg.Wait() unblocks and closes results.",
            "values": [
              [2, 5, 3, 7],
              [4, 25, 9, 49]
            ],
            "marks": [
              { "row": 1, "from": 0, "to": 3, "tone": "green", "style": "fill" }
            ],
            "board": [
              { "label": "wg count", "value": "0 (joined)", "tone": "green" },
              { "label": "results", "value": "closed", "tone": "green" }
            ],
            "say": { "text": "Close the channel once after wg.Wait().", "tone": "green" }
          },
          {
            "hint": "Every squared result sits at its original input index: [4 25 9 49].",
            "values": [
              [2, 5, 3, 7],
              [4, 25, 9, 49]
            ],
            "pointers": [
              { "row": 1, "at": 3, "label": "done", "tone": "green" }
            ],
            "board": [
              { "label": "output", "value": "[4 25 9 49]", "tone": "green" }
            ],
            "say": { "text": "Concurrent execution, deterministic slice order.", "tone": "green" }
          }
        ]
      }
    }
  },
};
