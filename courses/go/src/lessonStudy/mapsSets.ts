import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const mapsSetsLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s08-map-crud
  "go-tiny-map-crud-comma-ok": {
    "game": "hash-map",
    "animation": {
      "id": "animate",
      "label": "Map CRUD",
      "title": "Insert, update, look up, delete",
      "tone": "green",
      "body": [
        "A map pairs each **key** with one **value**. Writing a new key inserts it; writing an existing key replaces its value.",
        "Looking up a [[red|missing key]] needs a plan: ask whether it is present, or read with a fallback such as 0. Deleting removes the key and its value together."
      ],
      "note": "The size counts keys. An update changes a value but never adds an entry.",
      "scene": {
        "kind": "array",
        "headline": "ages: name → age",
        "rows": [
          {
            "label": "key",
            "values": [
              "",
              "",
              ""
            ]
          },
          {
            "label": "value",
            "values": [
              "",
              "",
              ""
            ]
          }
        ],
        "frames": [
          {
            "hint": "An empty map: no keys, no values, size 0.",
            "marks": [
              {
                "from": 0,
                "to": 2,
                "tone": "faint",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "size",
                "value": "0",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "Insert Ada → 36. The key and its value are stored as a pair.",
            "values": [
              [
                "Ada",
                "",
                ""
              ],
              [
                36,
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
                "label": "Ada"
              }
            ],
            "marks": [
              {
                "from": 0,
                "tone": "green",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "size",
                "value": "1",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Insert Lin → 28. A new key adds a second entry.",
            "values": [
              [
                "Ada",
                "Lin",
                ""
              ],
              [
                36,
                28,
                ""
              ]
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
                "tone": "green",
                "label": "Lin"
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
                "label": "size",
                "value": "2",
                "tone": "green"
              }
            ]
          },
          {
            "hint": "Add 1 to Ada: the existing key keeps its place and its value becomes 37.",
            "values": [
              [
                "Ada",
                "Lin",
                ""
              ],
              [
                37,
                28,
                ""
              ]
            ],
            "marks": [
              {
                "from": 0,
                "tone": "orange",
                "style": "ring"
              },
              {
                "row": 1,
                "from": 0,
                "tone": "orange",
                "style": "fill"
              }
            ],
            "board": [
              {
                "label": "Ada",
                "value": "36 + 1 = 37",
                "tone": "orange"
              },
              {
                "label": "size",
                "value": "2, no new key",
                "tone": "orange"
              }
            ]
          },
          {
            "hint": "Look up Grace: not present. A fallback read returns 0 and adds nothing.",
            "values": [
              [
                "Ada",
                "Lin",
                ""
              ],
              [
                37,
                28,
                ""
              ]
            ],
            "pointers": [
              {
                "at": 2,
                "label": "Grace",
                "tone": "red"
              }
            ],
            "marks": [
              {
                "from": 2,
                "tone": "red",
                "style": "cross"
              }
            ],
            "board": [
              {
                "label": "present",
                "value": "false",
                "tone": "red"
              },
              {
                "label": "fallback",
                "value": "0",
                "tone": "red"
              },
              {
                "label": "size",
                "value": "2",
                "tone": "teal"
              }
            ]
          },
          {
            "hint": "Delete Lin: the key and its value leave together. Ada still reads 37.",
            "values": [
              [
                "Ada",
                "",
                ""
              ],
              [
                37,
                "",
                ""
              ]
            ],
            "marks": [
              {
                "from": 1,
                "tone": "red",
                "style": "cross"
              },
              {
                "from": 0,
                "tone": "green",
                "style": "done"
              }
            ],
            "board": [
              {
                "label": "Ada",
                "value": "37",
                "tone": "green"
              },
              {
                "label": "Lin present",
                "value": "false",
                "tone": "red"
              },
              {
                "label": "size",
                "value": "1",
                "tone": "green"
              }
            ],
            "say": {
              "text": "Every key appears at most once.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  // s09-sets-frequency
  "go-tiny-sets-frequency-nested-maps": {
    "game": "frequency-count",
    "animation": {
      "id": "animate",
      "label": "Seen, count, group",
      "title": "One pass fills a set, a count and groups",
      "tone": "teal",
      "body": [
        "Four words stream past: **go, java, go, goal**. Each one updates three structures at once: a [[teal|set]] that only remembers presence, a [[orange|count map]] that adds 1 per sighting, and a [[purple|group map]] keyed by first letter.",
        "Watch the second **go**: the set does not change, but its count climbs to 2."
      ],
      "note": "A set answers \"have I seen it?\". Reach for a map as soon as you need how many, or which ones.",
      "scene": {
        "kind": "array",
        "headline": "words → set, counts, groups",
        "rows": [
          {
            "label": "words",
            "values": [
              "go",
              "java",
              "go",
              "goal"
            ]
          },
          {
            "label": "keys",
            "values": [
              "",
              "",
              ""
            ]
          },
          {
            "label": "count",
            "values": [
              "",
              "",
              ""
            ]
          }
        ],
        "frames": [
          {
            "hint": "Everything starts empty. The scan visits each word once, left to right.",
            "board": [
              {
                "label": "set size",
                "value": "0",
                "tone": "teal"
              },
              {
                "label": "groups",
                "value": "none yet",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "Three questions, one pass.",
              "tone": "ink"
            }
          },
          {
            "hint": "\"go\" is new: the set adds it, its count becomes 1, group g gets go.",
            "values": [
              [
                "go",
                "java",
                "go",
                "goal"
              ],
              [
                "go",
                "",
                ""
              ],
              [
                1,
                "",
                ""
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 0,
                "label": "word",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "tone": "teal",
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
                "tone": "teal",
                "label": "new"
              }
            ],
            "board": [
              {
                "label": "set size",
                "value": "1",
                "tone": "teal"
              },
              {
                "label": "group g",
                "value": "go",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "\"java\" is new too: a second key with count 1, and a fresh group j.",
            "values": [
              [
                "go",
                "java",
                "go",
                "goal"
              ],
              [
                "go",
                "java",
                ""
              ],
              [
                1,
                1,
                ""
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 1,
                "label": "word",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 1,
                "tone": "teal",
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
                  1
                ],
                "tone": "teal",
                "label": "new"
              }
            ],
            "board": [
              {
                "label": "set size",
                "value": "2",
                "tone": "teal"
              },
              {
                "label": "group g",
                "value": "go",
                "tone": "purple"
              },
              {
                "label": "group j",
                "value": "java",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "\"go\" again: already in the set, so the set stays at 2. Only its count moves, to 2.",
            "values": [
              [
                "go",
                "java",
                "go",
                "goal"
              ],
              [
                "go",
                "java",
                ""
              ],
              [
                2,
                1,
                ""
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 2,
                "label": "word",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 0,
                "tone": "orange",
                "style": "ring"
              },
              {
                "row": 2,
                "from": 0,
                "tone": "orange",
                "style": "fill"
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
                  0
                ],
                "tone": "orange",
                "label": "seen"
              }
            ],
            "board": [
              {
                "label": "set size",
                "value": "2",
                "tone": "teal"
              },
              {
                "label": "count go",
                "value": "1 → 2",
                "tone": "orange"
              },
              {
                "label": "group g",
                "value": "go, go",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "Duplicate: the set ignores it, the count does not.",
              "tone": "orange"
            }
          },
          {
            "hint": "\"goal\" is new: third key, count 1, and it joins group g behind both go words.",
            "values": [
              [
                "go",
                "java",
                "go",
                "goal"
              ],
              [
                "go",
                "java",
                "goal"
              ],
              [
                2,
                1,
                1
              ]
            ],
            "pointers": [
              {
                "row": 0,
                "at": 3,
                "label": "word",
                "tone": "blue"
              }
            ],
            "marks": [
              {
                "row": 1,
                "from": 2,
                "tone": "teal",
                "style": "fill"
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
                "tone": "teal",
                "label": "new"
              }
            ],
            "board": [
              {
                "label": "set size",
                "value": "3",
                "tone": "teal"
              },
              {
                "label": "group g",
                "value": "go, go, goal",
                "tone": "purple"
              },
              {
                "label": "group j",
                "value": "java",
                "tone": "purple"
              }
            ]
          },
          {
            "hint": "Now each question is one lookup: is java present, how many go, who starts with j?",
            "values": [
              [
                "go",
                "java",
                "go",
                "goal"
              ],
              [
                "go",
                "java",
                "goal"
              ],
              [
                2,
                1,
                1
              ]
            ],
            "marks": [
              {
                "row": 1,
                "from": 1,
                "tone": "teal",
                "style": "ring"
              },
              {
                "row": 2,
                "from": 0,
                "tone": "orange",
                "style": "ring"
              }
            ],
            "board": [
              {
                "label": "has java",
                "value": "true",
                "tone": "teal"
              },
              {
                "label": "count go",
                "value": "2",
                "tone": "orange"
              },
              {
                "label": "group j",
                "value": "[java]",
                "tone": "purple"
              }
            ],
            "say": {
              "text": "4 words in, 3 unique keys out.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
  "go-tiny-deterministic-map-keys": {
    "game": "hash-map",
    "animation": {
      "id": "animate",
      "label": "Sort map keys",
      "title": "Turn unordered buckets into sorted output",
      "tone": "teal",
      "body": [
        "Map iteration starts at a random bucket offset on purpose, so raw `range` order changes across runs.",
        "Collect keys into `make([]string, 0, len(m))`, run [[teal|sort.Strings(keys)]], and look up each value in [[green|canonical order]]."
      ],
      "note": "Comparable value structs also hash directly without string concatenation.",
      "scene": {
        "kind": "array",
        "headline": "Extract keys, sort once, then read values",
        "rows": [
          {
            "label": "keys",
            "values": ["west", "east", "nrth"]
          },
          {
            "label": "vals",
            "values": [0, 0, 0]
          }
        ],
        "frames": [
          {
            "hint": "Harvest keys from the map into a pre-sized slice in arbitrary bucket order.",
            "marks": [
              { "row": 0, "from": 0, "to": 2, "tone": "orange", "style": "ring" }
            ],
            "board": [
              { "label": "map len", "value": "3", "tone": "orange" },
              { "label": "order", "value": "randomized", "tone": "orange" }
            ],
            "say": { "text": "Never trust raw map range order.", "tone": "orange" }
          },
          {
            "hint": "sort.Strings(keys) orders the extracted key slice lexicographically.",
            "values": [
              ["east", "nrth", "west"],
              [0, 0, 0]
            ],
            "marks": [
              { "row": 0, "from": 0, "to": 2, "tone": "teal", "style": "fill" }
            ],
            "board": [
              { "label": "keys[0]", "value": "east", "tone": "teal" },
              { "label": "keys[2]", "value": "west", "tone": "teal" }
            ],
            "say": { "text": "Keys are now locked in A-Z order.", "tone": "teal" }
          },
          {
            "hint": "Walk the sorted keys slice and index quotas[zone] for each entry.",
            "values": [
              ["east", "nrth", "west"],
              [9, 6, 4]
            ],
            "pointers": [
              { "row": 0, "at": 2, "label": "zone", "tone": "green" }
            ],
            "marks": [
              { "row": 1, "from": 0, "to": 2, "tone": "green", "style": "fill" }
            ],
            "board": [
              { "label": "emitted", "value": "9, 6, 4", "tone": "green" }
            ]
          },
          {
            "hint": "A comparable RouteKey{Zone, Priority} struct indexes composite hits in O(1).",
            "values": [
              ["east", "nrth", "west"],
              [9, 6, 4]
            ],
            "marks": [
              { "row": 0, "from": 0, "tone": "purple", "style": "ring" }
            ],
            "board": [
              { "label": "east:p1", "value": "4 hits", "tone": "purple" },
              { "label": "east:p2", "value": "0 hits", "tone": "blue" }
            ],
            "say": { "text": "Sorted keys for output, struct keys for lookup.", "tone": "purple" }
          }
        ]
      }
    }
  },
};
