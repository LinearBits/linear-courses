<div align="center">

# Java (Micro)

**The small Java code shapes that combine into full algorithms and data structures, one runnable lab at a time.**

[![License: AGPL-3.0-or-later code, CC BY-NC-SA 4.0 content](https://img.shields.io/badge/license-AGPL--3.0%20code%20%7C%20CC%20BY--NC--SA%204.0%20content-2563eb)](#license)
[![Version 2.4.0](https://img.shields.io/badge/version-2.4.0-0f766e)](package.json)
![48 lessons](https://img.shields.io/badge/lessons-48-f59e0b)
![48 Java labs](https://img.shields.io/badge/Java%20labs-48-ED8B00?logo=openjdk&logoColor=white)
![43 practice problems](https://img.shields.io/badge/practice%20problems-43-7c3aed)
![14 checkpoints](https://img.shields.io/badge/checkpoints-14-16a34a)
![8 workbench tools](https://img.shields.io/badge/Java%20workbench-8%20tools-0284c7)

[**Start the course on LinearBits →**](https://linearbits.com/learn/map/java-micro-coding)

[Why](#why-this-course) · [What you'll learn](#what-youll-learn) · [Tour](#a-tour-of-the-course) · [Syllabus](#syllabus) · [Study Suite & Workbench](#interactive-study-suite--java-workbench) · [Run it locally](#run-it-locally) · [Authoring](#authoring) · [Contributing](../../CONTRIBUTING.md)

<br>

<a href="https://linearbits.com/learn/map/java-micro-coding">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/course-map-dark.webp">
    <img src="docs/screenshots/course-map.webp" alt="The Java (Micro) course map on LinearBits: 12 chapters with lessons, practice problems and checkpoints" width="100%">
  </picture>
</a>

</div>

## Why this course

Solving algorithm problems in Java comes down to a handful of small code shapes used again and again: `getOrDefault` counting, an `ArrayDeque` used as a stack or queue, a `PriorityQueue` with a comparator, a node class with saved references. This course teaches those shapes one at a time, each as a tiny program you run and change, then combines them into graphs, dynamic programming and backtracking.

- **Small on purpose.** Each lesson isolates one shape and shows it in a complete, runnable Java program.
- **Run it, then change it.** Every lab has its exact expected output and a challenge: predict what your change prints, then run it.
- **Prove it stuck.** Every chapter ends in a graded checkpoint and at least three practice problems, and a final checkpoint reviews the twelve core chapters.

## What you'll learn

| Chapter | What it covers | Lessons |
| --- | --- | ---: |
| **Values & Types** | Program shape, a variable shelf, primitives, references, wrappers, and conversions. | 4 |
| **Arrays & Lists** | Fixed arrays, dynamic lists, grids, indexed mutation, copying, and prefixes. | 4 |
| **Maps & Sets** | Lookup, defaults, `computeIfAbsent`, `merge` zero-pruning, `TreeMap` bounds, and sets. | 4 |
| **Control Flow** | Branches, switch expressions, loop forms, two pointers, and sliding windows. | 3 |
| **Methods & Recursion** | Signatures, arrays and lists at boundaries, lambdas, base cases, and memoization. | 3 |
| **Classes & References** | Object identity, bare trees, linked lists, tries, interfaces, and comparators. | 5 |
| **Stacks & Queues** | ArrayDeque as a stack, conditional BFS queues, both deque ends, and monotonic queues. | 4 |
| **Sorting & Searching** | Array and collection sorting, overflow-safe `Comparator` chaining, and binary-search bounds. | 3 |
| **Heaps & Union-Find** | Separate min/max priority queues and disjoint sets with path compression. | 3 |
| **Graphs & Traversal** | Adjacency lists, BFS families, grid flood fill, DFS, and topological order. | 4 |
| **DP & Backtracking** | Rolling states, memoized grids, snapshots, pruning, and undo steps. | 3 |
| **Bits, Math & Strings** | Bit operations, `BitSet` word sets, wide arithmetic, Unicode text, parsing, and I/O. | 4 |
| **Streams, Generics & Concurrency** | Generic classes and bounded methods, stream pipelines and collectors, thread pools with futures, `synchronized`, atomics, and `ConcurrentHashMap`. | 4 |
| **Course checkpoint** | Verify the compact Java syntax used by algorithm and data-structure solutions. | — |

## What's inside

| | |
| --- | --- |
| **48 lessons** | About 6½ hours of reading in 13 chapters. Each is a two-page notebook: the shape and its anatomy on the left, a runnable program on the right. |
| **48 Java labs** | One complete Java 15 program per lesson, with its exact expected output and a change to try. |
| **43 practice problems** | At least three per chapter (19 Easy, 22 Medium, 2 Hard). Each has a statement, a sample, a step-by-step replay and a reference solution checked against extra test cases. |
| **14 graded checkpoints** | 83 questions: one checkpoint per chapter and a 15-question final. |
| **Lesson extras** | A definition card, annotated code, a two-panel mistake-and-fix comic, a quiz, an animated scene, a doodle walkthrough and a Dojo mini-game for every lesson. |
| **Study Suite & Workbench** | 156 spaced-repetition flashcards, a 227-question mock exam simulator, a 60-term searchable glossary, 48 bug-hunt drills, 8 bespoke Java & JVM Workbench simulators, and a study CLI. |

## A tour of the course

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/lesson-book.webp" alt="Linked lists change by rewiring saved references: the reversal anatomy on the left, the runnable Java lab on the right"></td>
    <td width="50%"><img src="docs/screenshots/animation.webp" alt="Reversing a list one saved link at a time"></td>
  </tr>
  <tr>
    <td><b>Lesson book.</b> Every lesson opens like a notebook: the shape, its syntax and an annotated anatomy on the left, the runnable lab and key points on the right.</td>
    <td><b>Animated scenes.</b> Save, flip, advance: reverse a linked list one saved link at a time.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/game.webp" alt="The Chain Gang game: rewire a linked list step by step"></td>
    <td><img src="docs/screenshots/practice.webp" alt="The Count Rescue Zones practice problem with test cases, a replay and type-along Java code"></td>
  </tr>
  <tr>
    <td><b>Chain Gang.</b> Each lesson links a Dojo game that drills its move, here rewiring list links.</td>
    <td><b>Practice.</b> Each chapter's problems come with test cases, a replay of the solution and a type-along editor.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/lesson-quiz.webp" alt="A three-question lesson quiz"></td>
    <td><img src="docs/screenshots/checkpoint.webp" alt="The Java (Micro) course checkpoint"></td>
  </tr>
  <tr>
    <td><b>Lesson quiz.</b> Three quick questions check the idea before you move on.</td>
    <td><b>Graded checkpoints.</b> Every chapter ends in a checkpoint; the final one reviews the twelve core chapters.</td>
  </tr>
</table>

<!-- generated-syllabus:start -->

## Syllabus

v2.4.0 · 48 lessons · 48 runnable labs · 43 practice problems · 14 graded checkpoints

| Chapter | Lessons | Labs | Practice problems | Checkpoints |
| --- | ---: | ---: | ---: | ---: |
| [Values & Types](https://linearbits.com/learn/map/java-micro-coding?chapter=java-values-types) | 4 | 4 | 3 | 1 |
| [Arrays & Lists](https://linearbits.com/learn/map/java-micro-coding?chapter=java-arrays-lists) | 4 | 4 | 3 | 1 |
| [Maps & Sets](https://linearbits.com/learn/map/java-micro-coding?chapter=java-maps-sets) | 4 | 4 | 4 | 1 |
| [Control Flow](https://linearbits.com/learn/map/java-micro-coding?chapter=java-control-flow) | 3 | 3 | 3 | 1 |
| [Methods & Recursion](https://linearbits.com/learn/map/java-micro-coding?chapter=java-methods-recursion) | 3 | 3 | 3 | 1 |
| [Classes & References](https://linearbits.com/learn/map/java-micro-coding?chapter=java-classes-references) | 5 | 5 | 4 | 1 |
| [Stacks & Queues](https://linearbits.com/learn/map/java-micro-coding?chapter=java-stacks-queues) | 4 | 4 | 3 | 1 |
| [Sorting & Searching](https://linearbits.com/learn/map/java-micro-coding?chapter=java-sorting-searching) | 3 | 3 | 3 | 1 |
| [Heaps & Union-Find](https://linearbits.com/learn/map/java-micro-coding?chapter=java-heaps-union-find) | 3 | 3 | 3 | 1 |
| [Graphs & Traversal](https://linearbits.com/learn/map/java-micro-coding?chapter=java-graphs-traversal) | 4 | 4 | 4 | 1 |
| [DP & Backtracking](https://linearbits.com/learn/map/java-micro-coding?chapter=java-dp-backtracking) | 3 | 3 | 3 | 1 |
| [Bits, Math & Strings](https://linearbits.com/learn/map/java-micro-coding?chapter=java-bits-math-strings) | 4 | 4 | 4 | 1 |
| [Streams, Generics & Concurrency](https://linearbits.com/learn/map/java-micro-coding?chapter=java-streams-generics-concurrency) | 4 | 4 | 3 | 1 |
| [Course checkpoint](https://linearbits.com/learn/map/java-micro-coding?chapter=java-micro-coding-checkpoint-topic) | 0 | 0 | 0 | 1 |

<!-- generated-syllabus:end -->

## Interactive Study Suite & Java Workbench

Running `npm run preview` (or `npm run pages:build`) generates a full offline-capable study suite alongside the chapter review pages, powered by `src/toolkit.ts` (`@linearbits/course-java/toolkit`):

| Companion Tool | What it provides |
| --- | --- |
| **Java & JVM Workbench** (`workbench.html`) | 8 interactive JVM & collections tools: an 11-node **Collection & Primitive Decision Wizard**, a **HotSpot Heap & Boxing Footprint Simulator** (`int[]` vs `ArrayList<Integer>` vs `ArrayDeque` vs `LinkedList`), a 13-row **JDK Collections Tradeoff Matrix**, 8 **Bug-Prone vs. Idiomatic Java 15 Translators**, a 4-scenario **JVM Stack & Heap Memory Tracer** (`IntegerCache`, `ArrayDeque` wrap-around, `HashMap` collision bins, `int[][]` shallow `.clone()`), 8 **Refactoring Clinic Drills**, a 12-card **Algorithms Reference Deck**, and 6 **Production JVM Case Studies** (Kafka, Netty, Lucene/Cassandra, `ConcurrentHashMap`, Spring/Jackson, LMAX Disruptor). |
| **Active-Recall Flashcards** (`flashcards.html`) | 156 spaced-repetition cards synthesized from definitions, code anatomy, mistake-and-fix comics, and collection reference cards, with keyboard ratings (`1`–`4`) and one-click Anki `.tsv` export. |
| **Mock Exam Simulator** (`exam.html`) | Timed or untimed randomized assessments drawn from 227 checkpoint and lesson questions with instant grading and missed-question retry. |
| **Master Cheat Sheet & Glossary** (`cheatsheet.html`, `glossary.html`) | Print-ready chapter invariants, Markdown download, and a live-filtered 60-term A–Z Java glossary. |
| **Mistake Clinic & Lab Predictor** (`bugs.html`, `labs.html`, `roadmap.html`) | 48 interactive bug-diagnosis cards, 48 line-by-line stdout prediction workbenches with type-along trainers, a daily pace planner, and `⌘K` / `/` quick-jump search. |

You can also query study artifacts from the terminal or import them as JSON subpaths (`./toolkit`, `./cheatsheet`, `./flashcards`, `./glossary`):

Run these from `courses/java`, or add `-w @linearbits/course-java` after `cli` at the repository root.

```bash
npm run --silent cli -- stats
npm run --silent cli -- search "TreeMap"
npm run --silent cli -- quiz --count 5
npm run --silent cli -- flashcards --format tsv > java-micro-anki.tsv
npm run --silent cli -- cheatsheet > java-cheatsheet.md
npm run --silent cli -- audit
```

## How the course reaches learners

This directory is a course pack for [LinearBits](https://linearbits.com). The package `@linearbits/course-java` is not on npm. LinearBits pins a commit of this repository and builds the pack from it, so the course can change on its own schedule. [Architecture](../../docs/ARCHITECTURE.md#how-linearbits-reads-the-packs) describes that step.

```mermaid
flowchart LR
  A["src/<br>lessons, labs, notebooks,<br>practice, checkpoints"] -->|npm run build| B["dist/<br>@linearbits/course-java"]
  B -->|"browser entry (.)"| C["LinearBits web app<br>lesson books, replays"]
  B -->|"./curriculum"| D["LinearBits API catalog<br>checkpoints are graded here"]
  C --> E(["linearbits.com/learn"])
  D --> E
```

The web app bundles only the browser entry. The API reads `./curriculum` when it builds its course catalog and grades checkpoints on the server. `src/migrations/adopt-built-in.ts` upgrades the rows of the original built-in course and keeps its published IDs, so learner progress carries over.

## Run it locally

You need Node.js 24.19 or later and a JDK. CI pins Java 15, the version LinearBits runs; `JAVA_HOME`, Homebrew `openjdk` or `PATH` all work.

```bash
git clone https://github.com/LinearBits/linear-courses.git
cd linear-courses
npm ci
npm run preview -w @linearbits/course-java
npm test -w @linearbits/course-java
```

Run these from the repository root. The preview serves the course at `http://127.0.0.1:4173`. Inside `courses/java`, leave out `-w @linearbits/course-java`. [Development](../../docs/DEVELOPMENT.md) covers prerequisites, settings and error messages.

`npm test` builds the pack, runs the practice reference solutions against their test cases, and checks the course rules listed under [Quality checks](#quality-checks).

Run `npm run preview` to browse the course in a standalone review site: the course, chapters, lessons, practice problems and checkpoints, with notebook figures, Doodles, solutions and answer keys. `npm run pages:build` writes the same pages to `preview/`; set `LINEAR_COURSE_APP_ORIGIN` to point its links at another LinearBits origin.

## Repository layout

| Path | What it holds |
| --- | --- |
| `src/lessons/`, `src/javaMicroCoding.ts` | Per-chapter Java lesson specs, shared wrapper helper, and aggregates. |
| `src/notebooks/` | Notebook panels: definition cards, annotated anatomy, comics and quizzes. |
| `src/lessonStudy/` | Animated scenes and doodle walkthroughs per chapter (`src/lessonStudy.ts` barrel). |
| `src/course.ts`, `src/curriculum.ts` | Course assembly, lesson content versions and the curriculum export. |
| `src/practice/` | Practice prompts, examples, replays and related problems (`src/practice.ts` barrel). |
| `src/practiceReferences/` | Reference solutions and their test cases (`src/practiceReferences.ts` barrel). |
| `src/checkpoints/` | Graded chapter checkpoints (`src/chapterCheckpoints.ts` barrel). |
| `src/checkpoint.ts`, `src/checkpointMeta.ts` | The final course checkpoint. |
| `src/toolkit/` | Bespoke Java & JVM Collections Workbench modules (`./toolkit`). |
| `src/presentation.ts` | Chapter descriptions and colors. |
| `src/migrations/` | The upgrade from the original built-in course. |
| `src/index.ts`, `src/version.ts` | The browser entry, pack ID and version. |
| `scripts/course-pages.mjs` | Builds the preview site, study JSON exports, and generated syllabus. |
| `scripts/cli.mjs` | Terminal CLI for course stats, search, Anki flashcards, quizzes, and audits. |
| `test/` | Course rules, Java 15 compilation, practice reference, and study-suite tests. |
| `docs/screenshots/` | The screenshots in this README. |

## Authoring

- Edit lesson specs in `src/lessons/`, notebook panels in `src/notebooks/`, animations and doodles in `src/lessonStudy/`, and chapter descriptions and colors in `src/presentation.ts`. Chapters follow the course order, and new ones enter the syllabus automatically.
- Every lab compiles and prints exactly its `expectedStdout`; the tests compile and run all of them. Copy the output from a real run.
- Edit practice prompts, example replays and related problems in `src/practice/`; the reference programs and their test cases live in `src/practiceReferences/`.
- Each chapter's checkpoint lives in `src/checkpoints/` and follows the chapter's last lesson; the final checkpoint lives in `src/checkpoint.ts` and `src/checkpointMeta.ts`. LinearBits shows checkpoint prompts, choices and explanations as plain text, so write code inline without Markdown.
- **Checkpoint pass policy.** LinearBits grades every checkpoint on the server and passes it only when every question is answered correctly (100%). Chapter checkpoints therefore author no `passPct`; the final checkpoint keeps `passPct: 100` only because the SDK's checkpoint metadata type requires the field. The tests check both, so a lower authored threshold can't creep back in.
- **Runtime.** LinearBits compiles and runs every lab and practice solution on Java 15. Keep runnable code within Java 15 (`javac --release 15`): no records, no pattern matching for `instanceof` or `switch`, no sealed types and no `Stream.toList()`. When a lesson mentions a newer feature, label it "not runnable in Linear Pad (Java 15 runner)" and show the Java 15 spelling beside it.
- Keep published IDs stable: learner progress is stored against them.
- Patch-bump a lesson's content version in `src/course.ts` when you correct its text. Bump a checkpoint's `contentVersion` only when its questions or answers change: learners' recorded grades belong to the old version.
- Animation and doodle text must fit LinearBits' doodle layout limits (for example, hints up to 90 characters and node IDs up to 4); LinearBits rejects a pack that breaks them when it builds its catalog.
- For a release, update the version in `package.json`, `package-lock.json` and `src/version.ts`, run `npm run docs:build` to refresh the syllabus above, and run `npm test`.

## Quality checks

`npm test` fails when any of these break:

- The pack ships one complete Java (Micro) course under its published identity and version.
- Every chapter ends in its own graded checkpoint and offers at least three practice problems; the final checkpoint reviews the twelve core chapters, and Streams, Generics & Concurrency is assessed by its own checkpoint.
- Every checkpoint question is plain text with exactly one correct choice and an explanation.
- Practice replays fit the Doodles layout, and every reference solution passes its test cases.
- The review index (`./review`), synthesized study JSONs (`./cheatsheet`, `./flashcards`, `./glossary`), and the Java & JVM Workbench (`./toolkit`) are valid, preview links resolve, and this README's syllabus is current.
- The tests compile and run all 48 lesson labs and all 43 practice reference solutions against Java 15 (`javac --release 15`).

## Contributing

Corrections and improvements are welcome. Read [CONTRIBUTING.md](../../CONTRIBUTING.md), and use the **Content error** issue template to report a mistake. Everyone taking part follows the [Code of Conduct](../../CODE_OF_CONDUCT.md). Report security issues as described in [SECURITY.md](../../SECURITY.md).

## License

Copyright © 2026 LinearBits. The pack's code (scripts, tests and build files) is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE), the same license as Linear Pad. Its lesson content (`src/` and the lesson data built from it) is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), and its artwork under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). Earlier grants remain in effect, including for material obtained from the [earlier AGPL release](https://github.com/LinearBits/linear-courses/tree/a207251e1c9d88586f67e4f0a845647702651ae8). See [NOTICE](NOTICE) for credit and contact licensing@linearbits.com for additional commercial rights.
