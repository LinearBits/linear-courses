<div align="center">

# Algorithms

**Graphs, dynamic programming, backtracking, binary search, greedy and 24 reusable algorithm patterns, taught as notebook lessons with animations, replays, quests and graded checkpoints.**

[![License: AGPL-3.0-or-later code, CC BY-NC-SA 4.0 content](https://img.shields.io/badge/license-AGPL--3.0%20code%20%7C%20CC%20BY--NC--SA%204.0%20content-2563eb)](#license)
[![Version 1.6.0](https://img.shields.io/badge/version-1.6.0-0f766e)](package.json)
![13 topics](https://img.shields.io/badge/topics-13-0ea5e9)
![57 lessons](https://img.shields.io/badge/lessons-57-f59e0b)
![180 practice problems](https://img.shields.io/badge/practice%20problems-180-7c3aed)
![13 checkpoints](https://img.shields.io/badge/checkpoints-13-16a34a)
![11 pattern quests](https://img.shields.io/badge/pattern%20quests-11-db2777)

[**Start the course on LinearBits →**](https://linearbits.com/learn/map/algorithms)

[Why](#why-this-course) · [What you'll learn](#what-youll-learn) · [Study Suite & Workbench](#interactive-study-suite--algorithm-workbench) · [Tour](#a-tour-of-the-course) · [Run it locally](#run-it-locally) · [Authoring](#authoring) · [Contributing](../../CONTRIBUTING.md)

<br>

<a href="https://linearbits.com/learn/map/algorithms">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/course-map-dark.webp">
    <img src="docs/screenshots/course-map.webp" alt="The Algorithms course on LinearBits: 13 topics with lessons, practice and checks" width="100%">
  </picture>
</a>

</div>

## Why this course

Most interview and production algorithm problems are a small set of ideas wearing different clothes: a frontier you expand in the right order, a table of overlapping subproblems, a choice you make and undo, a monotonic predicate you can binary search. This course teaches each idea as a short notebook lesson, shows it moving in an animation, and then has you recognize and apply it across real practice problems.

- **Recognize the pattern.** Every lesson names the cue that should make you reach for the technique, and Pattern Quests drill exactly that recognition.
- **See it run.** Animations, doodle explainers and step-by-step replays show the invariant at every step, not just the final answer.
- **Prove it stuck.** Every topic ends in a graded checkpoint, and Memory Cards and Dojo games bring the ideas back later.

## What you'll learn

| Topic | What it covers | Sections |
| --- | --- | --- |
| **Backtracking** | Explore a decision tree depth-first, undoing choices that lead to dead ends. | Enumeration · Constraint placement |
| **Graphs** | Model and store relationships as nodes and edges, then traverse, color and search them, including negative weights and all-pairs paths. | Traversal & coloring · Ordering & cycles · Weighted graphs |
| **Binary search** | Shrink a sorted search space with a monotonic predicate. | Fundamentals |
| **Dynamic programming** | Break a problem into overlapping subproblems and fill a table bottom-up: 1-D tables, LIS, edit distance and 0/1 knapsack. | 1-D tables · 2-D tables |
| **Greedy** | Make the locally optimal choice at each step and prove it stays optimal. | Scheduling |
| **Algorithm Patterns** | The reusable moves behind interview problems: recognize each pattern, run it, and prove why it works. | Scanning & windows · Search & ordering · Pointers, tries & bits · Graph traversal · Connectivity & shortest paths · Choices & tables |
| **Two-Pointer Memory Class** | A short inference course from LCA III through 24 related pointer problems. | Infer the next move |
| **Sliding window** | Maintain just enough state while a contiguous range expands and contracts. | Foundation |
| **Sorting** | Use ordering to expose structure, remove duplicates and enable two-pointer scans. | Foundation · Sorting algorithms |
| **Intervals** | Sort ranges by start time and reason about overlap at their boundaries. | Foundation |
| **Prefix sum** | Convert range sums into differences between remembered running totals. | Foundation |
| **Math** | Count the work an algorithm does (Big-O), then translate arithmetic structure into safe, efficient algorithms: fast exponentiation, GCD, primes and modular arithmetic. | Foundation |
| **Streams & I/O** | Process data incrementally without loading an entire source into memory. | Foundation |

Every topic also ends in its own checkpoint.

## What's inside

| | |
| --- | --- |
| **57 lessons** | About eight hours of reading across 13 topics and 36 sections. Each opens as a two-page notebook; lesson code is Go, with 49 runnable labs. |
| **A study set per lesson** | A definition card, annotated code, a two-panel bug comic, a 3-question quiz (171 questions in all), an animated walkthrough (238 frames), a doodle explainer (285 steps) and a Dojo game (34 different games). |
| **180 practice problems** | Each with a step-by-step replay; 72 problems add alternative-solution replays. |
| **13 graded checkpoints** | 103 questions, at least six per topic, each with exactly one correct choice. |
| **11 Pattern Quests** | 528 recognition questions; each run draws 10. |
| **Memory aids** | 174 Memory Cards in 7 families and 22 illustrated Dynamic Programming Memory Rooms. |
| **Pattern reference** | 15 patterns with Go implementations and Python and Java ports. |
| **Study Suite & Workbench** | 8 companion web apps (`roadmap`, `flashcards`, `exam`, `cheatsheet`, `glossary`, `bugs`, `labs`, `workbench`), 354 spaced-repetition flashcards, 71 glossary terms, 802 mock-exam items, 8 bespoke Algorithm Workbench simulators, and a local CLI. |

## Interactive Study Suite & Algorithm Workbench

Running `npm run pages:build` compiles the full **21+ feature Study Suite & Algorithm Workbench** into `preview/` alongside compiled package exports (`./toolkit`, `./cheatsheet`, `./flashcards`, `./glossary`):

### 13 Interactive Study Modes

1. **Study Roadmap & Daily Pace Planner (`roadmap.html`)** — Estimate completion sessions and weeks from minutes/day and days/week sliders, track per-topic mastery bars, and export/reset local study progress JSON.
2. **Spaced-Repetition Flashcards (`flashcards.html`)** — Drill **354 active-recall cards** (*Definition*, *Code Anatomy*, *Mistake & Fix*, *Pattern Recall*, and *Domain Reference*) with `Space` flip, `1`–`4` recall scheduling, topic/queue filters, and one-click **Anki `.tsv` export**.
3. **Timed Mock Assessment Simulator (`exam.html`)** — Draw randomized 10/20/30-question exams from **802 checkpoint, quest, and lesson questions** with optional countdown timers, per-topic score breakdowns, and **Retry Missed Questions**.
4. **Master Printable Cheat Sheet (`cheatsheet.html`)** — Print/PDF-ready synthesis of core definitions, loop invariants, and canonical pattern cards, plus `.md` Markdown download.
5. **Searchable A–Z Concept Glossary (`glossary.html`)** — Live-filter **71 indexed algorithm terms**, complexities, and code forms linked back to their source lessons.
6. **Mistake Clinic & Bug Hunt (`bugs.html`)** — Diagnose **57 real off-by-one and invariant bugs** before revealing the corrected implementation and verified output.
7. **Predict-the-Output Lab Workbench (`labs.html` & inline lesson labs)** — Trace **51 runnable Go programs** by hand and verify exact stdout line by line.
8. **Interactive Animation Transport Player** — Scrub frames, jump to named steps, and play/pause algorithm animations at `0.5x`, `1x`, or `2x`.
9. **Guided Step-by-Step Doodle Mode** — Focus on one visual explainer step at a time (`← Step` / `Step →`) or expand the full story deck.
10. **Type-Along Code Memory Trainer** — Practice muscle memory on any code block with live WPM, accuracy, line numbers, and clipboard copy.
11. **Local Progress, Bookmarks & Personal Notes** — Mark items completed, star bookmarks, navigate sequentially (`[` / `]`), and save per-lesson/problem notes in `localStorage`.
12. **Global Command Palette (`⌘K` / `/`) & Shortcut Guide (`?`)** — Instant fuzzy jump across every topic, lesson, problem, glossary term, and workbench tool.
13. **Multi-Theme Reader** — Switch between *Auto*, *Light*, *Dark*, and *Calm* themes with automatic canvas scene redrawing.

### 8 Algorithm Workbench Tools (`workbench.html` & `src/toolkit.json`)

1. **Pattern Decision Wizard** — 13-node constraint router mapping sorted arrays, contiguous windows, graph edge weights, DAG dependencies, intervals, streams, and overlapping subproblems to Big-O bounds, Go snippets, and lessons.
2. **Asymptotic Runtime & TLE Budget Simulator** — Interactive $N = 10^k$ ($10^1 \dots 10^7$) vs ops/sec (`10^7`, `10^8`, `5×10^8`) calculator showing which complexity classes pass in `<1s` or hit TLE.
3. **16-Row Algorithm Tradeoff Matrix** — Filter BFS, DFS, Dijkstra, Bellman-Ford, Kahn Topo Sort, Half-Open Binary Search, Two Pointers, Sliding Window, Merge Sort, QuickSelect, Monotonic Stack, Prefix Sum, Backtracking, 1D/2D DP, Union-Find, and Bounded Heaps across Time, Space, Preconditions, and Engineering Takeaways.
4. **Brute-Force → Invariant-Driven Go Idiom Comparator** — 9 side-by-side refactors eliminating nested rescans, inclusive binary-search infinite loops, stack-BFS bugs, slice aliasing, and exponential recursion.
5. **State & Invariant Memory Tracer** — 4 multi-step stack-and-heap scenarios tracing Sliding Window frequency maps, Dijkstra min-heap relaxation, 1-D rolling 0/1 Knapsack backwards updates, and Converging Two Pointers.
6. **Algorithm Invariant Bug & TLE Clinic** — 8 interactive bug-diagnosis drills with instant grading, root-cause explanations, and patched Go code.
7. **Canonical Pattern Quick-Reference Deck** — 14 high-signal pattern cards with Go signatures, complexity badges, rules of thumb, and subtle gotchas.
8. **Production Engineering Case Studies** — 7 real systems breakdowns: Git Myers diff, OSPF/IS-IS SPF routing, RocksDB LSM binary search & k-way merge, Envoy/CDN consistent hashing, Bazel/LLVM build DAGs & register coloring, API gateway sliding-window rate limiters, and PostgreSQL subset-DP join ordering.

### Terminal Study CLI (`npm run cli`)

Query, practice, export decks, and audit course health straight from the terminal:

Run these from `courses/algorithms`, or add `-w @linearbits/course-algorithms` after `cli` at the repository root.

```bash
npm run --silent cli -- stats                  # Course & study-suite metrics (--json supported)
npm run --silent cli -- search "binary"        # Fuzzy search across lessons, problems, and tools (--json)
npm run --silent cli -- quiz --count 10        # Generate a terminal practice quiz with answer key
npm run --silent cli -- anki > algorithms.tsv  # Export all 354 flashcards as an Anki-ready TSV deck
npm run --silent cli -- cheatsheet             # Print the full Markdown master cheat sheet
npm run --silent cli -- glossary               # Print the A-Z Markdown glossary
npm run --silent cli -- audit                  # Verify lessons, flashcards, glossary, exam bank, and workbench
```

## A tour of the course

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/topic-map.webp" alt="The Graphs topic map: traversal and coloring, ordering and cycles, weighted graphs and a checkpoint"></td>
    <td width="50%"><img src="docs/screenshots/lesson-book.webp" alt="The BFS vs DFS lesson open as a two-page notebook with Go code"></td>
  </tr>
  <tr>
    <td><b>Topic map.</b> Each topic lays out its sections, lessons, practice and checkpoint, unlocking in order.</td>
    <td><b>Lesson book.</b> Every lesson opens like a notebook: the idea and its rules of thumb on the left, code and a bug comic on the right.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/animation.webp" alt="An animation showing BFS expanding concentric distance rings"></td>
    <td><img src="docs/screenshots/doodles.webp" alt="A doodle explainer step: popping the back of the queue ruins BFS distances"></td>
  </tr>
  <tr>
    <td><b>Animations.</b> Step through the algorithm frame by frame. Here BFS finds fewest-edge paths ring by ring.</td>
    <td><b>Doodles.</b> A short illustrated story contrasts the naive move with the right one, here a stack where BFS needs a queue.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/practice.webp" alt="The Number of Islands practice problem with its brief, invariant, test cases, replay and code"></td>
    <td><img src="docs/screenshots/game.webp" alt="A Dojo game that drills level-order traversal"></td>
  </tr>
  <tr>
    <td><b>Practice.</b> Problems come with a brief, the invariant to keep, test cases, a replay of the solution and a type-along editor.</td>
    <td><b>Dojo games.</b> Each lesson links a game that drills its move with the keyboard.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/lesson-quiz.webp" alt="A three-question lesson quiz about BFS"></td>
    <td><img src="docs/screenshots/checkpoint.webp" alt="The Graphs checkpoint, question 1 of 10"></td>
  </tr>
  <tr>
    <td><b>Lesson quiz.</b> Three quick questions check the idea before you move on.</td>
    <td><b>Graded checkpoints.</b> Every topic ends in a checkpoint that unlocks after its lessons and practice.</td>
  </tr>
</table>

## How the course reaches learners

This directory is a course pack for [LinearBits](https://linearbits.com). The package `@linearbits/course-algorithms` is not on npm. LinearBits pins a commit of this repository and reads the pack's JSON exports when it builds a release. [Architecture](../../docs/ARCHITECTURE.md#how-linearbits-reads-the-packs) describes that step.

```mermaid
flowchart LR
  A["src/*.json<br>navigation, lessons, checkpoints,<br>quests, notebooks, practice"] -->|"pinned commit<br>@linearbits/course-algorithms"| B["LinearBits build"]
  B --> C["content seed<br>courses, lessons, checkpoints"]
  B --> D["web app<br>lesson books, replays, games"]
  C --> E(["linearbits.com/learn"])
  D --> E
```

Shared practice problems keep their canonical Learn pages; this course owns their placement, Memory Cards, similarity rules and replay variants. `src/migrations/` keeps the course's database upgrades.

## Run it locally

You need Node.js 24.19 or later.

```bash
git clone https://github.com/LinearBits/linear-courses.git
cd linear-courses
npm ci
npm run preview -w @linearbits/course-algorithms
npm test -w @linearbits/course-algorithms
```

Run these from the repository root. The preview serves the course at `http://127.0.0.1:4173`. Inside `courses/algorithms`, leave out `-w @linearbits/course-algorithms`. [Development](../../docs/DEVELOPMENT.md) covers prerequisites, settings and error messages.

`npm run pages:build` writes a standalone review site to `preview/`; open `preview/index.html`, or run `npm run preview` to serve it on loopback. The review site includes every topic, lesson and checkpoint with its complete question bank, and shared practice pages link to their Learn problems.

## Repository layout

| Path | What it holds |
| --- | --- |
| `src/navigation.json` | Topics, sections and the order of lessons, practice and checkpoints. |
| `src/lessons.json` | Lesson bodies and lesson groups. |
| `src/checkpoints.json` | Checkpoint questions, answers and explanations. |
| `src/quests.json` | Pattern Quest question banks. |
| `src/notebooks.json` | Each lesson's notebook study set: definition, anatomy, comic and quiz. |
| `src/practice/lesson-study.json` | Each lesson's animation and doodle explainer. |
| `src/practice/lesson-games.json` | The Dojo game linked from each lesson. |
| `src/practice/` | Memory Cards, the Dynamic Programming Memory Rooms, similarity rules, replay variants and practice references. |
| `src/pattern-reference.json` | Reusable pattern examples and their language ports. |
| `src/two-pointer.json` | The Two-Pointer Memory Class inference sequence. |
| `src/story-worlds.json` | The Graphs and Backtracking story regions. |
| `src/toolkit.json` | The 8-module Algorithm Pattern & Complexity Workbench specification. |
| `src/cheatsheet.json` | Compiled master cheat-sheet sections and canonical pattern deck. |
| `src/flashcards.json` | Compiled 354-card active-recall flashcard deck. |
| `src/glossary.json` | Compiled 71-term searchable A–Z concept glossary. |
| `src/review.json` | The inventory of lessons, checkpoints and verified practice features. |
| `src/migrations/` | Database upgrades for this course. |
| `scripts/authoring/` | The Pattern lesson authoring tool. |
| `scripts/build-study-exports.mjs` | Compiles `src/cheatsheet.json`, `src/flashcards.json`, and `src/glossary.json`. |
| `scripts/cli.mjs` | Terminal study, search, quiz, Anki export, and audit CLI (`npm run cli`). |
| `scripts/course-pages.mjs` | Builds the standalone review site and companion study pages. |
| `preview-references.json` | Practice placements for the standalone review. |
| `test/` | The course rules. |

## Authoring

Edit the curriculum layout in `src/navigation.json` and its lesson, checkpoint and Pattern Quest entries in `src/`. Keep published IDs stable so existing links and learner progress keep working.

Every lesson ships a notebook study set in `src/notebooks.json` (definition, anatomy, a two-panel comic and a three-question quiz), an animation and doodle explainer in `src/practice/lesson-study.json`, and a Dojo game in `src/practice/lesson-games.json`. Every checkpoint asks at least six questions. The tests enforce all of these.

`src/review.json` records the lessons, checkpoints and verified practice features. `preview-references.json` supplies the shared practice placements for standalone review, and `src/practice/library-references.json` resolves their labels, related links and replay IDs. A lesson can also link to practice from another track.

For a new Pattern lesson, write a JSON spec using the `PatternStudioLessonSpec` fields in [the lesson authoring tool](scripts/authoring/patternStudioLessons.mjs) and generate the lesson record:

```bash
node scripts/authoring/patternStudioLessons.mjs ./pattern-lesson.json
```

Add its output to `entries` in `src/lessons.json`, give its ID an `order`, and add it to the matching lesson group (such as `patternsScanningLessons`). Register the lesson in its topic in `src/navigation.json`, add its notebook, study set, game and `src/review.json` row, then run the tests and the review build.

When you change graded content, bump the `contentVersion` of that checkpoint or quest: learners' recorded results belong to the old version. Animation and doodle text must fit LinearBits' doodle layout limits (for example, hints up to 90 characters).

## Quality checks

`npm test` fails when any of these break:

- Every lesson ships the full study set, and the review inventory matches it.
- Notebooks keep the shape Learn renders.
- Every checkpoint asks at least six questions with exactly one correct choice, and keeps its published pass score.
- The Pattern lesson authoring tool reproduces a published lesson exactly.
- Every topic and authored lesson is reachable in the standalone review, and the Algorithms and Pattern topics keep their Learn entry points.
- Shared practice pages keep canonical Learn links, and every lesson, checkpoint and practice reference has one review row.
- Memory Cards and replay alternatives keep exact owner indexes, and every practice problem links a Memory Card.

## Contributing

Corrections and improvements are welcome. Read [CONTRIBUTING.md](../../CONTRIBUTING.md), and use the **Content error** issue template to report a mistake. Everyone taking part follows the [Code of Conduct](../../CODE_OF_CONDUCT.md). Report security issues as described in [SECURITY.md](../../SECURITY.md).

## License

Copyright © 2026 LinearBits. The pack's code (scripts, tests and build files) is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE), the same license as Linear Pad. Its lesson content (`src/` and the lesson data built from it) is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), and its artwork under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). Earlier grants remain in effect, including for material obtained from the [earlier AGPL release](https://github.com/LinearBits/linear-courses/tree/a207251e1c9d88586f67e4f0a845647702651ae8). See [NOTICE](NOTICE) for credit and contact licensing@linearbits.com for additional commercial rights.
