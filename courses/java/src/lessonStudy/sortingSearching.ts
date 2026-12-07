import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const sortingSearchingLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s25-sort-keys
  "java-micro-sort-apis-comparators": {
    "game": "merge-sort",
    "animation": {
      "id": "animate",
      "label": "Key, then tie-break",
      "title": "Primary key first, tie-breaker second",
      "tone": "blue",
      "body": [
        "A sort key is a list of fields compared [[blue|left to right]]. The **primary key** decides first; only when two records tie on it does the [[orange|tie-breaker]] get a say.",
        "Each column is one record (first, second). Sort by first, then break ties by second: ascending puts (2,1) before (2,3), descending flips just that pair. Words by length, then alphabetically, work the same way."
      ],
      "note": "Without a tie-breaker, the order of equal records is up to the sort. Spell out every tie-break your output depends on.",
      "scene": {
        "kind": "array",
        "headline": "Records (2,3), (1,4), (2,1)",
        "rows": [
          {
            "label": "first",
            "values": [
              2,
              1,
              2
            ]
          },
          {
            "label": "second",
            "values": [
              3,
              4,
              1
            ]
          }
        ],
        "frames": [
          {
            "hint": "Three records in input order: (2,3), (1,4), (2,1). Key: first, then second.",
            "board": [
              {
                "label": "primary",
                "value": "first",
                "tone": "blue"
              },
              {
                "label": "tie-break",
                "value": "second",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Primary key: first = 1 is smallest, so (1,4) leads. Both records with first 2 follow.",
            "values": [
              [
                1,
                2,
                2
              ],
              [
                4,
                3,
                1
              ]
            ],
            "marks": [
              {
                "row": 0,
                "from": 0,
                "tone": "green"
              },
              {
                "row": 0,
                "from": 1,
                "to": 2,
                "tone": "blue",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "leader",
                "value": "(1,4)",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Tie! Both have first = 2, so the primary key cannot order them. Look at second.",
            "values": [
              [
                1,
                2,
                2
              ],
              [
                4,
                3,
                1
              ]
            ],
            "marks": [
              {
                "row": 0,
                "from": 1,
                "to": 2,
                "tone": "orange",
                "style": "bracket"
              },
              {
                "row": 1,
                "from": 1,
                "to": 2,
                "tone": "orange",
                "style": "ring"
              }
            ],
            "say": {
              "text": "Equal primary keys: the next key decides.",
              "tone": "orange"
            }
          },
          {
            "hint": "Tie-breaker ascending: second 1 comes before 3, so (2,1) moves ahead of (2,3).",
            "values": [
              [
                1,
                2,
                2
              ],
              [
                4,
                1,
                3
              ]
            ],
            "marks": [
              {
                "row": 0,
                "from": 0,
                "tone": "green",
                "style": "done"
              },
              {
                "row": 1,
                "from": 1,
                "to": 2,
                "tone": "orange"
              }
            ],
            "board": [
              {
                "label": "ascending",
                "value": "(1,4) (2,1) (2,3)",
                "tone": "blue"
              }
            ]
          },
          {
            "hint": "Tie-breaker descending: 3 comes before 1, so (2,3) stays ahead of (2,1).",
            "values": [
              [
                1,
                2,
                2
              ],
              [
                4,
                3,
                1
              ]
            ],
            "marks": [
              {
                "row": 0,
                "from": 0,
                "tone": "green",
                "style": "done"
              },
              {
                "row": 1,
                "from": 1,
                "to": 2,
                "tone": "purple"
              }
            ],
            "board": [
              {
                "label": "descending",
                "value": "(1,4) (2,3) (2,1)",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Either way (1,4) stays first: the tie-breaker only reorders records the primary key ties.",
            "values": [
              [
                1,
                2,
                2
              ],
              [
                4,
                3,
                1
              ]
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
                "from": 1,
                "to": 2,
                "tone": "orange",
                "style": "bracket"
              }
            ],
            "board": [
              {
                "label": "key",
                "value": "(first, second)",
                "tone": "blue"
              },
              {
                "label": "compare",
                "value": "left to right",
                "tone": "orange"
              }
            ]
          }
        ]
      }
    }
  },
  // s26-lower-bound
  "java-micro-binary-search-bounds": {
    "game": "boundary-search",
    "animation": {
      "id": "animate",
      "label": "Lower bound",
      "title": "Find the first value at least the target",
      "tone": "green",
      "body": [
        "A lower bound finds the [[green|first index]] whose value is at least the target. The search keeps a half-open range [left, right): indexes before left are too small, indexes from right on already qualify.",
        "Each step tests the middle. If it qualifies it might be the first, so right moves onto it; if not, left jumps past it. When left meets right, that index is the answer, even if it equals the length."
      ],
      "note": "The yes/no row must flip only once, from no to yes. That single boundary is what the search finds.",
      "scene": {
        "kind": "array",
        "headline": "values 1 3 3 7, target 3",
        "rows": [
          {
            "label": "values",
            "values": [
              1,
              3,
              3,
              7
            ]
          },
          {
            "label": "≥ target",
            "values": [
              "no",
              "yes",
              "yes",
              "yes"
            ]
          }
        ],
        "showIndex": true,
        "frames": [
          {
            "hint": "Target 3. Start with the half-open range [0, 4): right sits one past the end.",
            "pointers": [
              {
                "at": 0,
                "label": "left",
                "tone": "blue"
              },
              {
                "at": 4,
                "label": "right",
                "tone": "orange"
              }
            ],
            "board": [
              {
                "label": "range",
                "value": "[0, 4)",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "mid = 2: values[2] = 3 is ≥ 3, so it might be first. Keep it: right = 2.",
            "pointers": [
              {
                "at": 0,
                "label": "left",
                "tone": "blue"
              },
              {
                "at": 2,
                "label": "mid",
                "tone": "purple"
              },
              {
                "at": 2,
                "label": "right",
                "tone": "orange"
              }
            ],
            "marks": [
              {
                "from": 2,
                "tone": "purple",
                "style": "ring"
              },
              {
                "from": 2,
                "to": 3,
                "tone": "faint"
              }
            ],
            "board": [
              {
                "label": "range",
                "value": "[0, 2)",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "mid = 1: values[1] = 3 is ≥ 3 again. Keep it: right = 1.",
            "pointers": [
              {
                "at": 0,
                "label": "left",
                "tone": "blue"
              },
              {
                "at": 1,
                "label": "mid",
                "tone": "purple"
              },
              {
                "at": 1,
                "label": "right",
                "tone": "orange"
              }
            ],
            "marks": [
              {
                "from": 1,
                "tone": "purple",
                "style": "ring"
              },
              {
                "from": 1,
                "to": 3,
                "tone": "faint"
              }
            ],
            "board": [
              {
                "label": "range",
                "value": "[0, 1)",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "mid = 0: values[0] = 1 is < 3, so it cannot be the answer. Skip it: left = 1.",
            "pointers": [
              {
                "at": 0,
                "label": "mid",
                "tone": "purple"
              },
              {
                "at": 1,
                "label": "left",
                "tone": "blue"
              },
              {
                "at": 1,
                "label": "right",
                "tone": "orange"
              }
            ],
            "marks": [
              {
                "from": 0,
                "tone": "red",
                "style": "cross"
              },
              {
                "from": 1,
                "to": 3,
                "tone": "faint"
              }
            ],
            "board": [
              {
                "label": "range",
                "value": "[1, 1)",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "left == right == 1, so the range is empty. The lower bound of 3 is index 1.",
            "pointers": [
              {
                "at": 1,
                "label": "lower",
                "tone": "green"
              }
            ],
            "marks": [
              {
                "from": 1,
                "tone": "green"
              },
              {
                "row": 1,
                "from": 0,
                "tone": "red",
                "style": "cross"
              },
              {
                "row": 1,
                "from": 1,
                "to": 3,
                "tone": "green",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "lower(3)",
                "value": "1",
                "tone": "green"
              }
            ],
            "say": {
              "text": "The first 3, not just any 3.",
              "tone": "green"
            }
          },
          {
            "hint": "Target 4: the yes/no row now flips at index 3, so the lower bound is 3 (value 7).",
            "values": [
              [
                1,
                3,
                3,
                7
              ],
              [
                "no",
                "no",
                "no",
                "yes"
              ]
            ],
            "pointers": [
              {
                "at": 3,
                "label": "lower",
                "tone": "green"
              }
            ],
            "marks": [
              {
                "from": 3,
                "tone": "green"
              }
            ],
            "board": [
              {
                "label": "lower(3)",
                "value": "1",
                "tone": "green"
              },
              {
                "label": "lower(4)",
                "value": "3",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Target 9: nothing qualifies, so the answer is 4, one past the end. Check before reading.",
            "values": [
              [
                1,
                3,
                3,
                7
              ],
              [
                "no",
                "no",
                "no",
                "no"
              ]
            ],
            "pointers": [
              {
                "at": 4,
                "label": "lower",
                "tone": "red"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "to": 3,
                "tone": "red",
                "style": "cross"
              }
            ],
            "board": [
              {
                "label": "lower(3)",
                "value": "1",
                "tone": "green"
              },
              {
                "label": "lower(4)",
                "value": "3",
                "tone": "green"
              },
              {
                "label": "lower(9)",
                "value": "4 (past end)",
                "tone": "red"
              }
            ]
          }
        ]
      }
    }
  },
  "java-micro-safe-comparator-chaining": {
    "game": "merge-sort",
    "animation": {
      "id": "animate",
      "label": "Safe compare",
      "title": "Order extreme ints and chained ties safely",
      "tone": "orange",
      "body": [
        "Subtracting `2B - (-2B)` overflows 32-bit `int`. **comparingInt** and **Integer.compare** test `<` and `>` directly.",
        "When primary keys tie, **thenComparingInt** breaks the tie on the second field without boxing."
      ],
      "note": "To sort one field descending, swap the arguments: Integer.compare(right, left).",
      "scene": {
        "kind": "array",
        "headline": "Overflow-free interval & job ordering",
        "rows": [
          {
            "label": "start",
            "values": ["+2B", "-2B", "+2B"]
          },
          {
            "label": "end",
            "values": ["+10", "+10", "+5"]
          }
        ],
        "frames": [
          {
            "hint": "Unsorted intervals span signed 32-bit extremes where subtraction wraps.",
            "marks": [
              { "row": 0, "from": 0, "to": 2, "tone": "orange", "style": "ring" }
            ],
            "board": [
              { "label": "2B - (-2B)", "value": "overflows int!", "tone": "red" }
            ]
          },
          {
            "hint": "comparingInt(s -> s[0]) places -2B ahead of both +2B intervals safely.",
            "values": [
              ["-2B", "+2B", "+2B"],
              ["+10", "+10", "+5"]
            ],
            "pointers": [
              { "row": 0, "at": 0, "label": "min", "tone": "green" }
            ],
            "marks": [
              { "row": 0, "from": 0, "tone": "green", "style": "fill" }
            ],
            "board": [
              { "label": "primary", "value": "-2B first", "tone": "green" }
            ]
          },
          {
            "hint": "thenComparingInt(s -> s[1]) resolves the +2B tie by smaller end (+5 < +10).",
            "values": [
              ["-2B", "+2B", "+2B"],
              ["+10", "+5", "+10"]
            ],
            "pointers": [
              { "row": 1, "at": 1, "label": "tie", "tone": "blue" }
            ],
            "marks": [
              { "row": 1, "from": 1, "to": 2, "tone": "blue", "style": "fill" }
            ],
            "board": [
              { "label": "tie-break", "value": "+5 before +10", "tone": "blue" }
            ]
          },
          {
            "hint": "Jobs sort by deadline asc, weight desc via Integer.compare(r, l), then id.",
            "values": [
              ["-2B", "+2B", "+2B"],
              ["+10", "+5", "+10"]
            ],
            "marks": [
              { "row": 0, "from": 0, "to": 2, "tone": "green", "style": "done" }
            ],
            "board": [
              { "label": "jobs", "value": "c -> a -> b", "tone": "purple" }
            ],
            "say": {
              "text": "Compare relationally, never by subtraction.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
};
