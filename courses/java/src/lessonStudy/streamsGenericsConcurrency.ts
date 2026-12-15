import type { CourseLessonStudy } from '@linearbits/sdk/course-practice';

export const streamsGenericsConcurrencyLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  "java-micro-generic-classes-methods": {
    "game": "running-scan",
    "animation": {
      "id": "animate",
      "label": "Scan with a bound",
      "title": "maxOf keeps the best T so far",
      "tone": "purple",
      "body": [
        "`maxOf` knows nothing about Integer, only that **T extends Comparable<T>**. That bound is what lets it call `value.compareTo(best)`.",
        "It keeps a running [[green|best]] and replaces it only when compareTo reports a larger value."
      ],
      "note": "Without the bound, T offers only Object methods and compareTo does not compile.",
      "scene": {
        "kind": "array",
        "headline": "One generic method, checked for each T",
        "rows": [
          {
            "label": "values",
            "values": [4, 9, 2]
          },
          {
            "label": "best",
            "values": ["-", "-", "-"]
          }
        ],
        "frames": [
          {
            "hint": "Called with List<Integer>, so T is Integer. best starts at values.get(0) = 4.",
            "values": [
              [4, 9, 2],
              [4, "-", "-"]
            ],
            "pointers": [
              { "row": 0, "at": 0, "label": "start", "tone": "purple" }
            ],
            "board": [
              { "label": "T", "value": "Integer", "tone": "purple" }
            ]
          },
          {
            "hint": "9.compareTo(4) is positive, so 9 replaces the best.",
            "values": [
              [4, 9, 2],
              [4, 9, "-"]
            ],
            "pointers": [
              { "row": 0, "at": 1, "label": "value", "tone": "green" }
            ],
            "marks": [
              { "row": 1, "from": 1, "tone": "green", "style": "fill" }
            ]
          },
          {
            "hint": "2.compareTo(9) is negative, so best stays 9 and maxOf returns it.",
            "values": [
              [4, 9, 2],
              [4, 9, 9]
            ],
            "pointers": [
              { "row": 0, "at": 2, "label": "value", "tone": "orange" }
            ],
            "board": [
              { "label": "returns", "value": "9", "tone": "green" }
            ],
            "say": { "text": "The same bytecode runs for String: it returns pear.", "tone": "purple" }
          }
        ]
      }
    }
  },
  "java-micro-stream-pipelines-collectors": {
    "game": "frequency-count",
    "animation": {
      "id": "animate",
      "label": "Pull through the pipe",
      "title": "collect pulls words through the pipe",
      "tone": "blue",
      "body": [
        "`filter` and `map` only describe work. The terminal [[green|collect]] pulls one word at a time through both steps.",
        "Words of length 4 survive the filter and come out uppercased; the others never reach map."
      ],
      "note": "A stream runs once; build a new one from the list for each pipeline.",
      "scene": {
        "kind": "array",
        "headline": "Lengths of the six words, and what collect keeps",
        "rows": [
          {
            "label": "length",
            "values": [4, 4, 5, 4, 5, 5]
          },
          {
            "label": "kept",
            "values": ["-", "-", "-", "-", "-", "-"]
          }
        ],
        "frames": [
          {
            "hint": "stream(), filter and map are lazy: no lambda has run yet.",
            "board": [
              { "label": "steps", "value": "filter, map", "tone": "blue" },
              { "label": "terminal", "value": "not yet", "tone": "orange" }
            ]
          },
          {
            "hint": "collect pulls tree and heap: both have length 4, so map uppercases them.",
            "values": [
              [4, 4, 5, 4, 5, 5],
              ["TREE", "HEAP", "-", "-", "-", "-"]
            ],
            "marks": [
              { "row": 1, "from": 0, "to": 1, "tone": "green", "style": "fill" }
            ]
          },
          {
            "hint": "graph, deque and stack fail the filter; trie passes. The list is [TREE, HEAP, TRIE].",
            "values": [
              [4, 4, 5, 4, 5, 5],
              ["TREE", "HEAP", "-", "TRIE", "-", "-"]
            ],
            "marks": [
              { "row": 0, "from": 2, "tone": "pink", "style": "ring" },
              { "row": 0, "from": 4, "to": 5, "tone": "pink", "style": "ring" },
              { "row": 1, "from": 3, "tone": "green", "style": "fill" }
            ]
          },
          {
            "hint": "A new pipeline: mapToInt(String::length).sum() adds every length.",
            "marks": [
              { "row": 0, "from": 0, "to": 5, "tone": "teal", "style": "fill" }
            ],
            "board": [
              { "label": "sum", "value": "27", "tone": "teal" },
              { "label": "by initial", "value": "t=2, others 1", "tone": "purple" }
            ],
            "say": { "text": "groupingBy into TreeMap::new prints keys in order.", "tone": "purple" }
          }
        ]
      }
    }
  },
  "java-micro-executor-futures": {
    "game": "state-machine",
    "animation": {
      "id": "animate",
      "label": "Fan out, read in order",
      "title": "Any finish order, one read order",
      "tone": "purple",
      "body": [
        "Each `submit` hands a range to the pool and returns a **Future** at once.",
        "The loop calls [[green|get()]] on the futures in submission order, so it waits for a slow part and never prints out of order."
      ],
      "note": "Shut the pool down in finally, or its threads keep the program alive.",
      "scene": {
        "kind": "array",
        "headline": "Range sums by part, 25 values each",
        "rows": [
          {
            "label": "part",
            "values": [0, 1, 2, 3]
          },
          {
            "label": "sum",
            "values": ["-", "-", "-", "-"]
          }
        ],
        "frames": [
          {
            "hint": "Four submits return four pending futures; three workers start on parts 0 to 2.",
            "marks": [
              { "row": 0, "from": 0, "to": 3, "tone": "purple", "style": "ring" }
            ],
            "board": [
              { "label": "workers", "value": "3", "tone": "purple" },
              { "label": "futures", "value": "4 pending", "tone": "blue" }
            ]
          },
          {
            "hint": "Parts 2 and 0 finish first. get() on part 0 returns 300 at once.",
            "values": [
              [0, 1, 2, 3],
              [300, "-", 1550, "-"]
            ],
            "pointers": [
              { "row": 1, "at": 0, "label": "get", "tone": "green" }
            ],
            "marks": [
              { "row": 1, "from": 0, "tone": "green", "style": "fill" },
              { "row": 1, "from": 2, "tone": "teal", "style": "fill" }
            ]
          },
          {
            "hint": "get() on part 1 waits until its worker finishes, then returns 925.",
            "values": [
              [0, 1, 2, 3],
              [300, 925, 1550, "-"]
            ],
            "pointers": [
              { "row": 1, "at": 1, "label": "wait", "tone": "orange" }
            ]
          },
          {
            "hint": "Part 3 ran on the freed worker. Every part read in order: total 4950.",
            "values": [
              [0, 1, 2, 3],
              [300, 925, 1550, 2175]
            ],
            "marks": [
              { "row": 1, "from": 0, "to": 3, "tone": "green", "style": "fill" }
            ],
            "board": [
              { "label": "total", "value": "4950", "tone": "green" },
              { "label": "pool", "value": "shut down", "tone": "purple" }
            ],
            "say": { "text": "Finish order varied; the printed order did not.", "tone": "green" }
          }
        ]
      }
    }
  },
  "java-micro-synchronized-concurrent-maps": {
    "game": "hash-map",
    "animation": {
      "id": "animate",
      "label": "Merge, don't race",
      "title": "Four workers count page views with merge",
      "tone": "blue",
      "body": [
        "Each worker visits home, docs, home and blog. `hits.merge(page, 1, Integer::sum)` reads and writes one key as a **single atomic step**.",
        "A separate get and put can interleave, so two workers write the same count and a view is lost."
      ],
      "note": "ConcurrentHashMap makes each call safe, not a sequence of calls.",
      "scene": {
        "kind": "array",
        "headline": "Views per page after each worker",
        "rows": [
          {
            "label": "page",
            "values": ["home", "docs", "blog"]
          },
          {
            "label": "hits",
            "values": [0, 0, 0]
          }
        ],
        "frames": [
          {
            "hint": "One worker merges home, docs, home and blog: home reaches 2.",
            "values": [
              ["home", "docs", "blog"],
              [2, 1, 1]
            ],
            "marks": [
              { "row": 1, "from": 0, "to": 2, "tone": "blue", "style": "fill" }
            ],
            "board": [
              { "label": "workers done", "value": "1 of 4", "tone": "blue" }
            ]
          },
          {
            "hint": "Race: two workers read home = 4 with get and both put 5. One view is lost.",
            "values": [
              ["home", "docs", "blog"],
              [5, 2, 2]
            ],
            "marks": [
              { "row": 1, "from": 0, "tone": "red", "style": "ring" }
            ],
            "say": { "text": "get then put is two steps another thread can split.", "tone": "red" }
          },
          {
            "hint": "With merge, every update lands: home 8, docs 4, blog 4 after four workers.",
            "values": [
              ["home", "docs", "blog"],
              [8, 4, 4]
            ],
            "marks": [
              { "row": 1, "from": 0, "to": 2, "tone": "green", "style": "fill" }
            ],
            "board": [
              { "label": "counter", "value": "4000", "tone": "purple" },
              { "label": "atomic", "value": "4000", "tone": "teal" }
            ],
            "say": { "text": "Locked, atomic, or one map call: no update is lost.", "tone": "green" }
          }
        ]
      }
    }
  },
};
