import type { CourseLessonStudy } from '@linearbits/sdk/course-practice';

export const modernPythonLessonStudy: Readonly<Record<string, CourseLessonStudy>> = {
  "python-micro-generators-iterators": {
    "game": "running-scan",
    "animation": {
      "id": "animate",
      "label": "One next() at a time",
      "title": "A generator pauses at every yield",
      "tone": "teal",
      "body": [
        "Calling **countdown(3)** builds a paused generator. Each [[teal|next(gen)]] runs the body until the following yield and hands out one value.",
        "list(gen) drains whatever is left. The generator remembers nothing it already gave away, so a [[orange|second pass]] finds it empty."
      ],
      "note": "Rebuild the generator, or keep a list, whenever you need the values twice.",
      "scene": {
        "kind": "array",
        "headline": "countdown(3): values handed out so far",
        "rows": [
          { "label": "source", "values": [3, 2, 1] },
          { "label": "handed", "values": ["-", "-", "-"] }
        ],
        "frames": [
          {
            "hint": "countdown(3) returns a paused generator; its body has not printed anything yet.",
            "marks": [{ "row": 0, "from": 0, "to": 2, "tone": "purple", "style": "ring" }],
            "board": [{ "label": "printed", "value": "nothing yet", "tone": "purple" }]
          },
          {
            "hint": "First next(gen): the body prints start 3, then pauses at yield and hands out 3.",
            "values": [[3, 2, 1], [3, "-", "-"]],
            "pointers": [{ "row": 0, "at": 0, "label": "yield", "tone": "teal" }],
            "marks": [{ "row": 1, "from": 0, "tone": "teal", "style": "fill" }],
            "board": [{ "label": "printed", "value": "start 3", "tone": "teal" }]
          },
          {
            "hint": "Second next(gen) resumes after the yield, counts down, and hands out 2.",
            "values": [[3, 2, 1], [3, 2, "-"]],
            "pointers": [{ "row": 0, "at": 1, "label": "yield", "tone": "teal" }],
            "marks": [{ "row": 1, "from": 0, "to": 1, "tone": "teal", "style": "fill" }]
          },
          {
            "hint": "list(gen) drains the rest as [1]; a second list(gen) finds nothing left: [].",
            "values": [[3, 2, 1], [3, 2, 1]],
            "marks": [{ "row": 1, "from": 2, "tone": "orange", "style": "fill" }],
            "board": [{ "label": "list(gen)", "value": "[1], then []", "tone": "orange" }],
            "say": { "text": "One pass only: a spent generator stays empty.", "tone": "orange" }
          }
        ]
      }
    }
  },
  "python-micro-context-managers": {
    "game": "brackets",
    "animation": {
      "id": "animate",
      "label": "Enter, work, exit",
      "title": "Nested with blocks close inside-out",
      "tone": "purple",
      "body": [
        "Each **section** manager logs `> label` on the way in and, in its `finally`, `< label` on the way out. The [[purple|outer]] manager opens first.",
        "Leaving the block unwinds the managers in reverse, like closing brackets: [[green|inner]] closes before outer, even when the block raises."
      ],
      "note": "Cleanup that must survive an exception belongs in finally around the yield.",
      "scene": {
        "kind": "array",
        "headline": "The shared log, one entry per step",
        "rows": [{ "label": "log", "values": ["-", "-", "-", "-", "-"] }],
        "frames": [
          {
            "hint": "Enter outer: setup appends > outer and yields depth 1 to the as target.",
            "values": [[">o", "-", "-", "-", "-"]],
            "marks": [{ "row": 0, "from": 0, "tone": "purple", "style": "fill" }],
            "board": [{ "label": "depth", "value": "1", "tone": "purple" }]
          },
          {
            "hint": "Enter inner inside the outer block: > inner joins the log.",
            "values": [[">o", ">i", "-", "-", "-"]],
            "marks": [{ "row": 0, "from": 1, "tone": "blue", "style": "fill" }]
          },
          {
            "hint": "The body runs with both managers open and logs its work at depth 1.",
            "values": [[">o", ">i", "work", "-", "-"]],
            "marks": [{ "row": 0, "from": 2, "tone": "orange", "style": "fill" }]
          },
          {
            "hint": "Leaving runs each finally inside-out: < inner first, then < outer.",
            "values": [[">o", ">i", "work", "<i", "<o"]],
            "marks": [
              { "row": 0, "from": 3, "tone": "blue", "style": "fill" },
              { "row": 0, "from": 4, "tone": "purple", "style": "fill" }
            ],
            "board": [{ "label": "exits", "value": "inner, then outer", "tone": "green" }],
            "say": { "text": "Exits run on success and on errors alike.", "tone": "green" }
          }
        ]
      }
    }
  },
  "python-micro-decorators": {
    "game": "state-machine",
    "animation": {
      "id": "animate",
      "label": "Wrap and retry",
      "title": "A retry wrapper loops around the call",
      "tone": "orange",
      "body": [
        "**@retry(times=3)** replaces fetch with a wrapper. Every call now enters the [[orange|wrapper's loop]] before the original function runs.",
        "Each ValueError is caught and reported, and the loop tries again. The first [[green|successful return]] leaves the loop with the result."
      ],
      "note": "@wraps(func) keeps the name fetch and its docstring on the wrapper.",
      "scene": {
        "kind": "array",
        "headline": "fetch() through @retry(times=3)",
        "rows": [
          { "label": "attempt", "values": [1, 2, 3] },
          { "label": "reply", "values": ["busy", "busy", "ok"] }
        ],
        "frames": [
          {
            "hint": "fetch = retry(times=3)(fetch): the name now points at the wrapper.",
            "marks": [{ "row": 0, "from": 0, "to": 2, "tone": "orange", "style": "ring" }],
            "board": [{ "label": "fetch is", "value": "wrapper", "tone": "orange" }]
          },
          {
            "hint": "Attempt 1 calls the original, which raises ValueError(busy); the wrapper prints it.",
            "pointers": [{ "row": 0, "at": 0, "label": "try", "tone": "red" }],
            "marks": [{ "row": 1, "from": 0, "tone": "red", "style": "cross" }]
          },
          {
            "hint": "Attempt 2 fails the same way, so the loop goes round once more.",
            "pointers": [{ "row": 0, "at": 1, "label": "try", "tone": "red" }],
            "marks": [{ "row": 1, "from": 0, "to": 1, "tone": "red", "style": "cross" }]
          },
          {
            "hint": "Attempt 3 returns ok, and the wrapper returns it straight to the caller.",
            "pointers": [{ "row": 0, "at": 2, "label": "try", "tone": "green" }],
            "marks": [{ "row": 1, "from": 2, "tone": "green", "style": "fill" }],
            "board": [{ "label": "fetch()", "value": "ok", "tone": "green" }],
            "say": { "text": "The caller never sees the two failures.", "tone": "green" }
          }
        ]
      }
    }
  },
  "python-micro-async-await": {
    "game": "deque",
    "animation": {
      "id": "animate",
      "label": "Take turns at await",
      "title": "gather runs tasks in turns on one thread",
      "tone": "blue",
      "body": [
        "gather turns **worker a** and **worker b** into tasks and queues them in argument order. The loop runs the task at the [[blue|front of the ready queue]].",
        "A task runs until `await asyncio.sleep(0)`, then rejoins the back of the queue. The log interleaves, but the [[green|results]] keep argument order."
      ],
      "note": "Nothing switches between awaits: a blocking call stalls every task.",
      "scene": {
        "kind": "array",
        "headline": "Ready queue and shared log",
        "rows": [
          { "label": "ready", "values": ["a", "b"] },
          { "label": "log", "values": ["-", "-", "-", "-", "-"] }
        ],
        "frames": [
          {
            "hint": "gather wraps a and b as tasks and queues them in argument order.",
            "marks": [{ "row": 0, "from": 0, "to": 1, "tone": "blue", "style": "ring" }]
          },
          {
            "hint": "a runs until its await: it logs a0, then rejoins the back of the queue.",
            "values": [["b", "a"], ["a0", "-", "-", "-", "-"]],
            "marks": [{ "row": 1, "from": 0, "tone": "blue", "style": "fill" }]
          },
          {
            "hint": "b takes its turn: it logs b0 and yields back to the loop.",
            "values": [["a", "b"], ["a0", "b0", "-", "-", "-"]],
            "marks": [{ "row": 1, "from": 1, "tone": "orange", "style": "fill" }]
          },
          {
            "hint": "Turns keep alternating: a1, b1, a2. b ends after two steps and returns 20.",
            "values": [["a", "-"], ["a0", "b0", "a1", "b1", "a2"]],
            "marks": [{ "row": 1, "from": 2, "to": 4, "tone": "teal", "style": "fill" }]
          },
          {
            "hint": "a returns 30. gather reports results in argument order: [30, 20].",
            "values": [["-", "-"], ["a0", "b0", "a1", "b1", "a2"]],
            "board": [{ "label": "results", "value": "[30, 20]", "tone": "green" }],
            "say": { "text": "Finish order can differ; result order never does.", "tone": "green" }
          }
        ]
      }
    }
  },
  "python-micro-typing-generics": {
    "game": "hash-map",
    "animation": {
      "id": "animate",
      "label": "One class, any T",
      "title": "Stack[str] fixes T for one stack",
      "tone": "purple",
      "body": [
        "**Stack(Generic[T])** is written once. The annotation `names: Stack[str]` tells a type checker that [[purple|T is str]] for this stack, so push takes a str and pop returns str | None.",
        "Python itself keeps the hints but checks nothing: [[red|push(42)]] runs fine, and only mypy or pyright reports it."
      ],
      "note": "Python 3.12 also accepts class Stack[T]: with no TypeVar line.",
      "scene": {
        "kind": "array",
        "headline": "names: Stack[str]",
        "rows": [
          { "label": "stack", "values": ["-", "-", "-"] },
          { "label": "popped", "values": ["-", "-", "-"] }
        ],
        "frames": [
          {
            "hint": "names: Stack[str] fixes T = str for this stack, which starts empty.",
            "board": [{ "label": "T", "value": "str", "tone": "purple" }]
          },
          {
            "hint": "push(\"ada\") and push(\"bob\") pass str values, so a checker accepts both.",
            "values": [["ada", "bob", "-"], ["-", "-", "-"]],
            "marks": [{ "row": 0, "from": 0, "to": 1, "tone": "green", "style": "fill" }]
          },
          {
            "hint": "pop() returns T | None: bob, then ada, then None from the empty stack.",
            "values": [["-", "-", "-"], ["bob", "ada", "None"]],
            "marks": [{ "row": 1, "from": 2, "tone": "orange", "style": "ring" }]
          },
          {
            "hint": "push(42) breaks the Stack[str] contract. A checker flags it; Python runs it.",
            "values": [[42, "-", "-"], ["bob", "ada", "None"]],
            "marks": [{ "row": 0, "from": 0, "tone": "red", "style": "cross" }],
            "board": [{ "label": "runtime", "value": "no error", "tone": "red" }],
            "say": { "text": "Hints are read by tools, not enforced by Python.", "tone": "red" }
          }
        ]
      }
    }
  },
  "python-micro-packaging-venv": {
    "game": "read-write",
    "animation": {
      "id": "animate",
      "label": "One venv per project",
      "title": "Each project keeps its own versions",
      "tone": "green",
      "body": [
        "Two projects need different versions of **requests**. In one shared site-packages, the [[red|last install wins]] and the other project breaks.",
        "`python3 -m venv .venv` gives each project its own interpreter and site-packages, and `pip install -e .` reads that project's [[green|pyproject.toml]] dependencies."
      ],
      "note": "Record exact versions with python -m pip freeze for a reproducible deploy.",
      "scene": {
        "kind": "array",
        "headline": "requests version each project sees",
        "rows": [
          { "label": "old app", "values": ["req", "2.20"] },
          { "label": "new app", "values": ["req", "2.20"] }
        ],
        "frames": [
          {
            "hint": "Without venvs both projects share one site-packages, so both see requests 2.20.",
            "marks": [{ "row": 1, "from": 1, "tone": "red", "style": "cross" }],
            "board": [{ "label": "new app", "value": "ImportError", "tone": "red" }]
          },
          {
            "hint": "python3 -m venv .venv in each project creates a separate interpreter folder.",
            "marks": [
              { "row": 0, "from": 0, "to": 1, "tone": "blue", "style": "ring" },
              { "row": 1, "from": 0, "to": 1, "tone": "purple", "style": "ring" }
            ]
          },
          {
            "hint": "pip install -e . inside each venv installs that project's own dependency range.",
            "values": [["req", "2.20"], ["req", "2.31"]],
            "marks": [{ "row": 1, "from": 1, "tone": "green", "style": "fill" }]
          },
          {
            "hint": "tomllib.loads reads the [project] table into a dict: name, version, dependencies.",
            "values": [["req", "2.20"], ["req", "2.31"]],
            "board": [{ "label": "name", "value": "grid-tools", "tone": "green" }],
            "say": { "text": "pyproject.toml is the single source of truth.", "tone": "green" }
          }
        ]
      }
    }
  },
};
