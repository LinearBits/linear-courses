<div align="center">

# Python (Micro)

**The small Python code shapes that combine into full algorithms and data structures, one runnable lab at a time.**

[![License: AGPL-3.0-or-later code, CC BY-NC-SA 4.0 content](https://img.shields.io/badge/license-AGPL--3.0%20code%20%7C%20CC%20BY--NC--SA%204.0%20content-2563eb)](#license)
[![Version 2.4.0](https://img.shields.io/badge/version-2.4.0-0f766e)](package.json)
![50 lessons](https://img.shields.io/badge/lessons-50-f59e0b)
![50 Python labs](https://img.shields.io/badge/Python%20labs-50-3776AB?logo=python&logoColor=white)
![46 practice problems](https://img.shields.io/badge/practice%20problems-46-7c3aed)
![15 checkpoints](https://img.shields.io/badge/checkpoints-15-16a34a)
![8 workbench tools](https://img.shields.io/badge/Python%20workbench-8%20tools-0d9488)

[**Start the course on LinearBits →**](https://linearbits.com/learn/map/python-micro-coding)

[Why](#why-this-course) · [What you'll learn](#what-youll-learn) · [Study Suite & Workbench](#interactive-study-suite--python-workbench) · [Tour](#a-tour-of-the-course) · [Syllabus](#syllabus) · [Run it locally](#run-it-locally) · [Authoring](#authoring) · [Contributing](../../CONTRIBUTING.md)

<br>

<a href="https://linearbits.com/learn/map/python-micro-coding">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/course-map-dark.webp">
    <img src="docs/screenshots/course-map.webp" alt="The Python (Micro) course map on LinearBits: 12 chapters with lessons, practice problems and checkpoints" width="100%">
  </picture>
</a>

</div>

## Why this course

Solving algorithm problems in Python comes down to a handful of small code shapes used again and again: `dict.get` counting, `collections.deque` for BFS, `heapq` with priority tuples, `bisect` for bounds, a closure with `nonlocal`. This course teaches those shapes one at a time, each as a tiny program you run and change, then combines them into graphs, dynamic programming and backtracking.

- **Small on purpose.** Each lesson isolates one shape and shows it in a complete, runnable Python program.
- **Run it, then change it.** Every lab has its exact expected output and a challenge: predict what your change prints, then run it.
- **Prove it stuck.** Every chapter ends in a graded checkpoint and at least three practice problems, and a final checkpoint reviews the twelve core chapters.

## What you'll learn

| Chapter | What it covers | Lessons |
| --- | --- | ---: |
| **Values & Types** | Scripts, a sorted variable shelf, numeric behavior, sentinels, and type hints. | 4 |
| **Lists & Grids** | List construction, copying, mutation, matrices, prefix sums, and in-place slice surgery. | 5 |
| **Dictionaries & Sets** | Lookup, counting, grouping, membership, nested collections, and Counter multiset math. | 3 |
| **Control Flow** | Branches, loop forms, comprehensions, two pointers, sliding windows, and streaming `itertools` runs. | 4 |
| **Functions & Recursion** | Signatures, unpacking, closures, recursive base cases, and caching. | 3 |
| **Classes & References** | Bare nodes, linked structures, tries, dataclasses, protocols, and shared references. | 5 |
| **Stacks & Queues** | List-backed stacks, conditional deque operations, BFS frontiers, and monotonic deques. | 4 |
| **Sorting & Searching** | Key functions, deterministic tie-breakers, bisect helpers, and manual bounds. | 2 |
| **Heaps & Union-Find** | Separate min/max heap facets, bounded top-K `heapreplace`, priority tuples, and disjoint-set compression. | 4 |
| **Graphs & Traversal** | Adjacency lists, BFS, DFS, grid movement, indegrees, and topological order. | 4 |
| **DP & Backtracking** | Rolling state, memoized grids, mutable paths, snapshots, and undo steps. | 3 |
| **Bits, Math & Strings** | Masks, XOR, digit carry, Unicode, byte data, parsing, exceptions, and assertions. | 3 |
| **Iterators, Context Managers & Decorators** | Generators and the iterator protocol, `with` cleanup and `contextlib`, and decorators with `functools.wraps`. | 3 |
| **Async, Typing & Packaging** | Cooperative `asyncio` tasks, `TypeVar` generics, virtual environments, and `pyproject.toml`. | 3 |
| **Course checkpoint** | Verify the compact Python forms used by algorithm and data-structure solutions. | — |

## What's inside

| | |
| --- | --- |
| **50 lessons** | About 6 hours of reading in 14 chapters. Each is a two-page notebook: the shape and its anatomy on the left, a runnable program on the right. |
| **50 Python labs** | One complete standard-library Python 3.12 program per lesson, with its exact expected output and a change to try. |
| **46 practice problems** | At least three per chapter (23 Easy, 20 Medium, 3 Hard). Each has a statement, a sample, a step-by-step replay and a reference solution checked against extra edge cases. |
| **15 graded checkpoints** | 89 checkpoint questions (plus 150 lesson quiz items in the mock-exam bank): one checkpoint per chapter and a 15-question final. |
| **Python Workbench** | 8 interactive runtime & stdlib tools: a 14-node container decision tree, CPython `list` vs `deque`+`set` cost simulator, 13-row tradeoff matrix, 9 Pythonic idiom translators, 4-scenario `PyObject` reference tracer, 8-drill bug & performance clinic, 13-card stdlib deck, and 7 production case studies. |
| **Companion Study Suite & CLI** | Standalone HTML study companion (`roadmap`, `flashcards` + Anki TSV, timed `exam`, printable `cheatsheet`, `glossary`, `bugs`, `labs` with Predict-Stdout & Type-Along) plus `npm run cli` terminal workflows. |
| **Lesson extras** | A definition card, annotated code, a two-panel mistake-and-fix comic, a quiz, an animated scene, a doodle walkthrough and a Dojo mini-game for every lesson. |

## Interactive Study Suite & Python Workbench

Building the static review site (`npm run pages:build` or `npm run preview`) compiles a complete offline-ready study companion and the **Python Data-Model & Stdlib Workbench** (`preview/workbench.html` and `@linearbits/course-python/toolkit`):

1. **Container & Stdlib Decision Wizard** — 14-node interactive selector across `list`, `collections.deque`, `tuple`, `dict`, `defaultdict`, `Counter`, `set`, `frozenset`, `heapq`, `bisect`, `@functools.cache`, and `itertools`.
2. **CPython Container Cost Simulator** — Models `PyObject**` `memmove` shifts in `list.pop(0)` + linear `in` scans against `collections.deque` 64-pointer blocks + compact open-addressed `set`/`dict` hash probes.
3. **CPython Container Tradeoff Matrix** — Filterable 13-container matrix comparing end ops, front ops, membership (`in`), and CPython memory layout.
4. **Unpythonic → Pythonic Idiom Comparator** — 9 side-by-side pairs fixing `[[0]*cols]*rows` aliasing, mutable default args, `queue.pop(0)` BFS, `+=` string loops, late-binding closures, `heapq` tie crashes, and local slice rebinding.
5. **CPython Object & Reference Model Tracer** — Step-by-step stack/heap inspector for row aliasing, `fn.__defaults__` persistence, shallow `list.copy()` vs `copy.deepcopy()`, and `heapq` priority-tuple sifting.
6. **Semantic Trap & Performance Clinic** — 8 interactive debugging drills with instant feedback and verified fixes.
7. **Python 3.12 Stdlib Algorithm Deck** — 13 quick-reference cards with signatures, complexity bounds, and runtime gotchas.
8. **Production Engineering Case Studies** — 7 architecture deep dives (FastAPI/Pydantic, Celery/`asyncio`, NumPy/PyTorch, Instagram/Dropbox `__slots__`, Airflow DAG Kahn scheduling, `pip`/`resolvelib` backtracking, and streaming top-K telemetry).

### Study Suite Pages & Terminal CLI

- **Study pages (`preview/*.html`)**: `roadmap.html` (daily pace planner + progress export), `flashcards.html` (spaced-repetition flip deck + Anki `.tsv` export), `exam.html` (timed mock exam simulator), `cheatsheet.html` (printable/Markdown cheat sheet), `glossary.html` (searchable A–Z index), `bugs.html` (50 comic bug drills), `labs.html` (50 Predict-the-Output labs + Type-Along WPM trainer), and `⌘K` quick jump.
- **Terminal CLI (`npm run --silent cli -- <cmd>`)**. Run it from `courses/python`, or add `-w @linearbits/course-python` after `cli` at the repository root:
  ```bash
  npm run --silent cli -- stats               # Course, flashcard, exam-bank, and workbench counts (--json supported)
  npm run --silent cli -- search "heapreplace" # Search lessons, problems, chapters, and workbench tools
  npm run --silent cli -- quiz --count 5       # Generate a practice quiz with answer key
  npm run --silent cli -- flashcards           # Export Anki-compatible TSV flashcards (--format json available)
  npm run --silent cli -- cheatsheet           # Emit the master Markdown cheat sheet
  npm run --silent cli -- glossary             # Emit the A–Z Markdown glossary
  npm run --silent cli -- audit                # Verify study-suite & workbench completeness
  ```
- **JSON & Typed Subpath Exports**: Import `@linearbits/course-python/toolkit`, `@linearbits/course-python/cheatsheet`, `@linearbits/course-python/flashcards`, and `@linearbits/course-python/glossary`.

## A tour of the course

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/lesson-book.webp" alt="Direction pairs make a grid an ordinary graph: the flood-fill anatomy on the left, the runnable Python lab on the right"></td>
    <td width="50%"><img src="docs/screenshots/animation.webp" alt="An animated grid flood fill"></td>
  </tr>
  <tr>
    <td><b>Lesson book.</b> Every lesson opens like a notebook: the shape, its syntax and an annotated anatomy on the left, the runnable lab and key points on the right.</td>
    <td><b>Animated scenes.</b> Direction pairs turn a grid into a graph; watch the flood fill mark each island.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/game.webp" alt="The Letter Trail game: walk a grid letter by letter to spell a word"></td>
    <td><img src="docs/screenshots/practice.webp" alt="The Largest Field practice problem with test cases, a replay and type-along Python code"></td>
  </tr>
  <tr>
    <td><b>Letter Trail.</b> Each lesson links a Dojo game that drills its move, here a backtracking grid walk.</td>
    <td><b>Practice.</b> Each chapter's problems come with test cases, a replay of the solution and a type-along editor.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/lesson-quiz.webp" alt="A three-question lesson quiz"></td>
    <td><img src="docs/screenshots/checkpoint.webp" alt="The Dictionaries & Sets checkpoint"></td>
  </tr>
  <tr>
    <td><b>Lesson quiz.</b> Three quick questions check the idea before you move on.</td>
    <td><b>Graded checkpoints.</b> Every chapter ends in a checkpoint; the final one reviews the twelve core chapters.</td>
  </tr>
</table>

<!-- generated-syllabus:start -->

## Syllabus

v2.4.0 · 50 lessons · 50 runnable labs · 46 practice problems · 15 graded checkpoints

| Chapter | Lessons | Labs | Practice problems | Checkpoints |
| --- | ---: | ---: | ---: | ---: |
| [Values & Types](https://linearbits.com/learn/map/python-micro-coding?chapter=python-values-types) | 4 | 4 | 3 | 1 |
| [Lists & Grids](https://linearbits.com/learn/map/python-micro-coding?chapter=python-lists-grids) | 5 | 5 | 4 | 1 |
| [Dictionaries & Sets](https://linearbits.com/learn/map/python-micro-coding?chapter=python-dicts-sets) | 3 | 3 | 3 | 1 |
| [Control Flow](https://linearbits.com/learn/map/python-micro-coding?chapter=python-control-flow) | 4 | 4 | 3 | 1 |
| [Functions & Recursion](https://linearbits.com/learn/map/python-micro-coding?chapter=python-functions-recursion) | 3 | 3 | 3 | 1 |
| [Classes & References](https://linearbits.com/learn/map/python-micro-coding?chapter=python-classes-references) | 5 | 5 | 4 | 1 |
| [Stacks & Queues](https://linearbits.com/learn/map/python-micro-coding?chapter=python-stacks-queues) | 4 | 4 | 4 | 1 |
| [Sorting & Searching](https://linearbits.com/learn/map/python-micro-coding?chapter=python-sorting-searching) | 2 | 2 | 3 | 1 |
| [Heaps & Union-Find](https://linearbits.com/learn/map/python-micro-coding?chapter=python-heaps-union-find) | 4 | 4 | 3 | 1 |
| [Graphs & Traversal](https://linearbits.com/learn/map/python-micro-coding?chapter=python-graphs-traversal) | 4 | 4 | 4 | 1 |
| [DP & Backtracking](https://linearbits.com/learn/map/python-micro-coding?chapter=python-dp-backtracking) | 3 | 3 | 3 | 1 |
| [Bits, Math & Strings](https://linearbits.com/learn/map/python-micro-coding?chapter=python-bits-math-strings) | 3 | 3 | 3 | 1 |
| [Iterators, Context Managers & Decorators](https://linearbits.com/learn/map/python-micro-coding?chapter=python-iterators-resources) | 3 | 3 | 3 | 1 |
| [Async, Typing & Packaging](https://linearbits.com/learn/map/python-micro-coding?chapter=python-async-typing-packaging) | 3 | 3 | 3 | 1 |
| [Course checkpoint](https://linearbits.com/learn/map/python-micro-coding?chapter=python-micro-coding-checkpoint-topic) | 0 | 0 | 0 | 1 |

<!-- generated-syllabus:end -->

## How the course reaches learners

This directory is a course pack for [LinearBits](https://linearbits.com). The package `@linearbits/course-python` is not on npm. LinearBits pins a commit of this repository and builds the pack from it, so the course can change on its own schedule. [Architecture](../../docs/ARCHITECTURE.md#how-linearbits-reads-the-packs) describes that step.

```mermaid
flowchart LR
  A["src/<br>lessons, labs, notebooks,<br>practice, checkpoints"] -->|npm run build| B["dist/<br>@linearbits/course-python"]
  B -->|"browser entry (.)"| C["LinearBits web app<br>lesson books, replays"]
  B -->|"./curriculum"| D["LinearBits API catalog<br>checkpoints are graded here"]
  C --> E(["linearbits.com/learn"])
  D --> E
```

The web app bundles only the browser entry. The API reads `./curriculum` when it builds its course catalog and grades checkpoints on the server. `src/migrations/adopt-built-in.ts` upgrades the rows of the original built-in course and keeps its published IDs, so learner progress carries over.

## Run it locally

You need Node.js 24.19 or later and Python 3.10 or later as `python3` (CI uses 3.12).

```bash
git clone https://github.com/LinearBits/linear-courses.git
cd linear-courses
npm ci
npm run preview -w @linearbits/course-python
npm test -w @linearbits/course-python
```

Run these from the repository root. The preview serves the course at `http://127.0.0.1:4173`. Inside `courses/python`, leave out `-w @linearbits/course-python`. [Development](../../docs/DEVELOPMENT.md) covers prerequisites, settings and error messages.

`npm test` builds the pack, runs the practice reference solutions against their test cases, and checks the course rules listed under [Quality checks](#quality-checks).

Run `npm run preview` to browse the course in a standalone review site: the course, chapters, lessons, practice problems and checkpoints, with notebook figures, Doodles, solutions and answer keys. `npm run pages:build` writes the same pages to `preview/`; set `LINEAR_COURSE_APP_ORIGIN` to point its links at another LinearBits origin.

## Repository layout

| Path | What it holds |
| --- | --- |
| `src/lessons/`, `src/pythonMicroCoding.ts` | Per-chapter Python lesson specs and aggregates. |
| `src/notebooks/` | Notebook panels: definition cards, annotated anatomy, comics and quizzes. |
| `src/lessonStudy/` | Animated scenes and doodle walkthroughs per chapter (`src/lessonStudy.ts` barrel). |
| `src/course.ts`, `src/curriculum.ts` | Course assembly, lesson content versions and the curriculum export. |
| `src/practice/` | Practice prompts, examples, replays and related problems (`src/practice.ts` barrel). |
| `src/practiceReferences/` | Reference solutions and their test cases (`src/practiceReferences.ts` barrel). |
| `src/checkpoints/` | Graded chapter checkpoints (`src/chapterCheckpoints.ts` barrel). |
| `src/checkpoint.ts`, `src/checkpointMeta.ts` | The final course checkpoint. |
| `src/presentation.ts` | Chapter descriptions and colors. |
| `src/toolkit/` | Bespoke Python Data-Model & Stdlib Workbench modules (`defineCourseToolkit`). |
| `src/migrations/` | The upgrade from the original built-in course. |
| `src/index.ts`, `src/version.ts` | The browser entry, pack ID and version. |
| `scripts/course-pages.mjs` | Builds the preview site, study exports, and generated syllabus in this README. |
| `scripts/cli.mjs` | Terminal CLI for stats, search, flashcards/Anki, cheat sheet, glossary, quiz, and audit. |
| `test/` | Course rules, practice reference tests, and Python 3.12 study-suite checks. |
| `docs/screenshots/` | The screenshots in this README. |

## Authoring

- Edit lesson specs in `src/lessons/`, notebook panels in `src/notebooks/`, animations and doodles in `src/lessonStudy/`, and chapter descriptions and colors in `src/presentation.ts`. Chapters follow the course order, and new ones enter the syllabus automatically.
- Every lab is standard-library Python and prints exactly its `expectedStdout`. Copy the output from a real run.
- Edit practice prompts, example replays and related problems in `src/practice/`; the reference programs and their test cases live in `src/practiceReferences/`.
- Each chapter's checkpoint lives in `src/checkpoints/` and follows the chapter's last lesson; the final checkpoint lives in `src/checkpoint.ts` and `src/checkpointMeta.ts`. LinearBits shows checkpoint prompts, choices and explanations as plain text, so write code inline without Markdown.
- **Checkpoint pass policy.** LinearBits grades every checkpoint on the server and passes it only when every question is answered correctly (100%). Chapter checkpoints therefore author no `passPct`; the final checkpoint keeps `passPct: 100` only because the SDK's checkpoint metadata type requires the field. The tests check both, so a lower authored threshold can't creep back in.
- **Runtime.** LinearBits runs every lab and practice solution on Python 3.12. Keep runnable code within Python 3.12 and the standard library. When a lesson mentions a newer feature, label it "not runnable in Linear Pad (Python 3.12 runner)".
- Keep published IDs stable: learner progress is stored against them.
- Patch-bump a lesson's content version in `src/course.ts` when you correct its text. Bump a checkpoint's `contentVersion` only when its questions or answers change: learners' recorded grades belong to the old version.
- Animation and doodle text must fit LinearBits' doodle layout limits (for example, hints up to 90 characters and node IDs up to 4); LinearBits rejects a pack that breaks them when it builds its catalog.
- For a release, update the version in `package.json`, `package-lock.json` and `src/version.ts`, run `npm run docs:build` to refresh the syllabus above, and run `npm test`.

## Quality checks

`npm test` fails when any of these break:

- The pack ships one complete Python (Micro) course under its published identity and version.
- Every chapter ends in its own graded checkpoint and offers at least three practice problems; the final checkpoint reviews the twelve core chapters, and the later chapters are assessed by their own checkpoints.
- Every checkpoint question is plain text with exactly one correct choice and an explanation.
- Practice replays fit the Doodles layout, and every reference solution passes its test cases.
- The review index (`./review`) lists every checkpoint, the preview links resolve, and this README's syllabus is current.
- Every practice reference solution also passes edge cases beyond the sample.

## Contributing

Corrections and improvements are welcome. Read [CONTRIBUTING.md](../../CONTRIBUTING.md), and use the **Content error** issue template to report a mistake. Everyone taking part follows the [Code of Conduct](../../CODE_OF_CONDUCT.md). Report security issues as described in [SECURITY.md](../../SECURITY.md).

## License

Copyright © 2026 LinearBits. The pack's code (scripts, tests and build files) is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE), the same license as Linear Pad. Its lesson content (`src/` and the lesson data built from it) is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), and its artwork under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). Earlier grants remain in effect, including for material obtained from the [earlier AGPL release](https://github.com/LinearBits/linear-courses/tree/a207251e1c9d88586f67e4f0a845647702651ae8). See [NOTICE](NOTICE) for credit and contact licensing@linearbits.com for additional commercial rights.
