import type { CourseLessonStudy } from '@linearbits/plugin-sdk/course-practice';

export const mapsSetsLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  // s08-map-crud
  "java-micro-map-crud-defaults": {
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
  "java-micro-sets-frequency-groups": {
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
  "java-micro-compute-merge-maps": {
    "game": "hash-map",
    "animation": {
      "id": "animate",
      "label": "Group and prune",
      "title": "Build buckets once and evict zero counts",
      "tone": "blue",
      "body": [
        "**computeIfAbsent** allocates a neighbor list on the first edge from a vertex and reuses it on later edges.",
        "**merge** updates counts in one probe, and returning `null` deletes a zeroed key so [[green|map.size()]] stays exact."
      ],
      "note": "A key mapped to 0 still counts toward size(); returning null from merge removes it.",
      "scene": {
        "kind": "array",
        "headline": "Single-probe grouping and zero eviction",
        "rows": [
          {
            "label": "keys",
            "values": ["auth", "db", "cach", "api"]
          },
          {
            "label": "indeg",
            "values": [0, 0, 0, 0]
          }
        ],
        "frames": [
          {
            "hint": "Edge auth -> db creates auth's bucket and bumps db indegree to 1.",
            "values": [
              ["auth", "db", "cach", "api"],
              [0, 1, 0, 0]
            ],
            "pointers": [
              { "row": 0, "at": 0, "label": "from", "tone": "blue" },
              { "row": 1, "at": 1, "label": "to", "tone": "green" }
            ],
            "marks": [
              { "row": 0, "from": 0, "tone": "blue", "style": "ring" },
              { "row": 1, "from": 1, "tone": "green", "style": "fill" }
            ],
            "board": [
              { "label": "auth list", "value": "[db]", "tone": "blue" }
            ]
          },
          {
            "hint": "Edge auth -> cache reuses auth's existing list without a second put.",
            "values": [
              ["auth", "db", "cach", "api"],
              [0, 1, 1, 0]
            ],
            "pointers": [
              { "row": 0, "at": 0, "label": "reuse", "tone": "blue" },
              { "row": 1, "at": 2, "label": "to", "tone": "green" }
            ],
            "marks": [
              { "row": 0, "from": 0, "tone": "blue", "style": "fill" },
              { "row": 1, "from": 2, "tone": "green", "style": "fill" }
            ],
            "board": [
              { "label": "auth list", "value": "[db, cache]", "tone": "blue" }
            ]
          },
          {
            "hint": "Edge api -> auth seeds api at 0 with putIfAbsent and bumps auth to 1.",
            "values": [
              ["auth", "db", "cach", "api"],
              [1, 1, 1, 0]
            ],
            "pointers": [
              { "row": 1, "at": 3, "label": "root", "tone": "orange" },
              { "row": 1, "at": 0, "label": "+1", "tone": "green" }
            ],
            "marks": [
              { "row": 1, "from": 3, "tone": "orange", "style": "ring" },
              { "row": 1, "from": 0, "tone": "green", "style": "fill" }
            ],
            "board": [
              { "label": "zero root", "value": "api=0", "tone": "orange" }
            ]
          },
          {
            "hint": "In window map, merge('db', -1, ...) hits 0, returns null, and deletes db.",
            "values": [
              ["auth", "db", "cach", "api"],
              [1, 1, 1, 0]
            ],
            "marks": [
              { "row": 0, "from": 1, "tone": "purple", "style": "done" }
            ],
            "board": [
              { "label": "window", "value": "size=0", "tone": "purple" }
            ],
            "say": {
              "text": "Null from merge evicts the key cleanly.",
              "tone": "purple"
            }
          }
        ]
      }
    }
  },
  "java-micro-treemap-navigable-bounds": {
    "game": "boundary-search",
    "animation": {
      "id": "animate",
      "label": "Floor and ceiling",
      "title": "Bracket a query key in sorted tree order",
      "tone": "green",
      "body": [
        "**TreeMap** keeps keys in sorted order as entries arrive, so neighbor lookups run in [[green|O(log n)]] without re-sorting.",
        "**floorEntry(650)** finds the greatest key `<= 650`, while **ceilingEntry(650)** finds the smallest key `>= 650`."
      ],
      "note": "Always check the returned entry for null when every stored key lies on one side of the query.",
      "scene": {
        "kind": "array",
        "headline": "Sorted keys bracket target 650",
        "rows": [
          {
            "label": "keys",
            "values": [540, 630, 780]
          },
          {
            "label": "tag",
            "values": ["stnd", "dsgn", "revw"]
          }
        ],
        "frames": [
          {
            "hint": "Three meetings sit in sorted key order inside the TreeMap.",
            "marks": [
              { "row": 0, "from": 0, "to": 2, "tone": "blue", "style": "ring" }
            ],
            "board": [
              { "label": "query", "value": "650", "tone": "blue" }
            ]
          },
          {
            "hint": "floorEntry(650) picks 630, the greatest key at or before 650.",
            "pointers": [
              { "row": 0, "at": 1, "label": "flr", "tone": "orange" }
            ],
            "marks": [
              { "row": 0, "from": 1, "tone": "orange", "style": "fill" },
              { "row": 1, "from": 1, "tone": "orange", "style": "ring" }
            ],
            "board": [
              { "label": "floor", "value": "630:design", "tone": "orange" }
            ]
          },
          {
            "hint": "ceilingEntry(650) picks 780, the smallest key at or after 650.",
            "pointers": [
              { "row": 0, "at": 2, "label": "ceil", "tone": "green" }
            ],
            "marks": [
              { "row": 0, "from": 2, "tone": "green", "style": "fill" },
              { "row": 1, "from": 2, "tone": "green", "style": "ring" }
            ],
            "board": [
              { "label": "ceiling", "value": "780:review", "tone": "green" }
            ]
          },
          {
            "hint": "subMap(600, true, 800, true) exposes [630, 780] as a live range view.",
            "marks": [
              { "row": 0, "from": 1, "to": 2, "tone": "purple", "style": "fill" }
            ],
            "board": [
              { "label": "subMap", "value": "[630, 780]", "tone": "purple" }
            ],
            "say": {
              "text": "Dynamic keys stay ready for O(log n) bounds.",
              "tone": "green"
            }
          }
        ]
      }
    }
  },
};
