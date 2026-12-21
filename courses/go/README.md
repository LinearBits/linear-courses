<div align="center">

# Go (Micro)

**The small Go code shapes that combine into full algorithms and data structures, one runnable lab at a time.**

[![License: AGPL-3.0-or-later code, CC BY-NC-SA 4.0 content](https://img.shields.io/badge/license-AGPL--3.0%20code%20%7C%20CC%20BY--NC--SA%204.0%20content-2563eb)](#license)
[![Version 2.4.0](https://img.shields.io/badge/version-2.4.0-0f766e)](package.json)
![48 lessons](https://img.shields.io/badge/lessons-48-f59e0b)
![48 Go labs](https://img.shields.io/badge/Go%20labs-48-00ADD8?logo=go&logoColor=white)
![44 practice problems](https://img.shields.io/badge/practice%20problems-44-7c3aed)
![14 checkpoints](https://img.shields.io/badge/checkpoints-14-16a34a)
![8 workbench tools](https://img.shields.io/badge/Go%20workbench-8%20tools-ec4899)

[**Start the course on LinearBits →**](https://linearbits.com/learn/map/golang-tiny)

[Why](#why-this-course) · [What you'll learn](#what-youll-learn) · [Tour](#a-tour-of-the-course) · [Syllabus](#syllabus) · [Study Suite & Workbench](#interactive-study-suite--go-workbench) · [Run it locally](#run-it-locally) · [Authoring](#authoring) · [Contributing](../../CONTRIBUTING.md)

<br>

<a href="https://linearbits.com/learn/map/golang-tiny">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/course-map-dark.webp">
    <img src="docs/screenshots/course-map.webp" alt="The Go (Micro) course map on LinearBits: 12 chapters with lessons, practice problems and checkpoints" width="100%">
  </picture>
</a>

</div>

## Why this course

Solving algorithm problems in Go comes down to a handful of small code shapes used again and again: a comma-ok map lookup, a slice used as a stack, a BFS queue with a head index, a heap behind `container/heap`, a closure that carries state. This course teaches those shapes one at a time, each as a tiny program you run and change, then combines them into graphs, dynamic programming and backtracking.

- **Small on purpose.** Each lesson isolates one shape and shows it in a complete, runnable Go program.
- **Run it, then change it.** Every lab has its exact expected output and a challenge: predict what your change prints, then run it.
- **Prove it stuck.** Every chapter ends in a graded checkpoint and three or four practice problems, and a final checkpoint reviews the twelve core chapters.

## What you'll learn

| Chapter | What it covers | Lessons |
| --- | --- | ---: |
| **Values & Types** | A sorted variable shelf, zero values, numeric conversions, constants, and types. | 4 |
| **Arrays & Slices** | Fixed dimensions, slice growth, capacity isolation with `s[:n:n]`, copying, range, and prefix sums. | 5 |
| **Maps & Sets** | Map CRUD, presence checks, sorted keys, struct keys, sets, frequencies, and nested maps. | 3 |
| **Control Flow** | Scoped branches, every form of for, two pointers, and sliding windows. | 3 |
| **Functions & Recursion** | Explicit signatures, multiple returns, closures, `WaitGroup` worker fan-in, base cases, and memoization. | 4 |
| **Structs & Pointers** | Bare trees, linked nodes, nil-safe traversal, methods, receivers, and interfaces. | 5 |
| **Stacks & Queues** | Conditional push/pop, slice-backed LIFO, BFS queues, and monotonic deques. | 4 |
| **Sorting & Searching** | Standard sorting helpers, custom comparators, and monotonic binary search. | 2 |
| **Heaps & Union-Find** | Bare min/max heaps, priority queues, path compression, and union by size. | 3 |
| **Graphs & Traversal** | Adjacency lists, BFS families, recursive DFS, and topological order. | 4 |
| **DP & Backtracking** | Tables, rolling states, memoized recursion, safe snapshots, and undo steps. | 3 |
| **Bits, Math & Strings** | Masks, wide arithmetic, bytes, runes, `strings.Builder`, parsing, I/O, errors, and tests. | 4 |
| **Concurrency & Testing** | Channels and `select`, `sync.Mutex`-guarded state, `context` cancellation and deadlines, and table-driven tests with the `testing` package. | 4 |
| **Course checkpoint** | Verify the small Go code shapes from the twelve core chapters that combine into complete algorithm implementations. | — |

## What's inside

| | |
| --- | --- |
| **48 lessons** | About 6.5 hours of reading in 13 chapters. Each is a two-page notebook: the shape and its anatomy on the left, a runnable program on the right. |
| **48 Go labs** | One complete program per lesson, with its exact expected output and a change to try. |
| **44 practice problems** | Three or four per chapter (24 Easy, 19 Medium, 1 Hard). Each has a statement, a sample, a step-by-step replay and a reference solution checked against extra test cases. |
| **14 graded checkpoints** | 83 questions: one checkpoint per chapter and a 15-question final. |
| **Go Workbench & Study Suite** | 8 bespoke interactive Go runtime tools, 158 spaced-repetition flashcards, a 227-question mock exam simulator, 48 bug-hunt drills, a 62-term glossary, a printable cheat sheet, and a terminal study CLI. |
| **Lesson extras** | A definition card, annotated code, a two-panel mistake-and-fix comic, a quiz, an animated scene, a doodle walkthrough and a Dojo mini-game for every lesson. |

## A tour of the course

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/lesson-book.webp" alt="Single-source, level and multi-source BFS: the anatomy of the loop on the left, the runnable Go lab on the right"></td>
    <td width="50%"><img src="docs/screenshots/animation.webp" alt="Two BFS sources in opposite corners of a grid, each at distance 0"></td>
  </tr>
  <tr>
    <td><b>Lesson book.</b> Every lesson opens like a notebook: the shape, its syntax and an annotated anatomy on the left, the runnable lab and key points on the right.</td>
    <td><b>Animated scenes.</b> Seed every source at distance 0 and watch two BFS waves meet across the grid.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/game.webp" alt="The Flood Gate game: expand the head of a FIFO queue until the star is discovered"></td>
    <td><img src="docs/screenshots/practice.webp" alt="The Count the Ponds practice problem with test cases, a replay and type-along Go code"></td>
  </tr>
  <tr>
    <td><b>Flood Gate.</b> Each lesson links a Dojo game that drills its move, here expanding a BFS queue.</td>
    <td><b>Practice.</b> Each chapter's problems come with test cases, a replay of the solution and a type-along editor.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/lesson-quiz.webp" alt="A three-question lesson quiz"></td>
    <td><img src="docs/screenshots/checkpoint.webp" alt="The Graphs & Traversal checkpoint"></td>
  </tr>
  <tr>
    <td><b>Lesson quiz.</b> Three quick questions check the idea before you move on.</td>
    <td><b>Graded checkpoints.</b> Every chapter ends in a checkpoint; the final one reviews the twelve core chapters.</td>
  </tr>
</table>

<!-- generated-syllabus:start -->

## Syllabus

v2.4.0 · 48 lessons · 48 runnable labs · 44 practice problems · 14 graded checkpoints

| Chapter | Lessons | Labs | Practice problems | Checkpoints |
| --- | ---: | ---: | ---: | ---: |
| [Values & Types](https://linearbits.com/learn/map/golang-tiny?chapter=go-values-types) | 4 | 4 | 3 | 1 |
| [Arrays & Slices](https://linearbits.com/learn/map/golang-tiny?chapter=go-arrays-slices) | 5 | 5 | 4 | 1 |
| [Maps & Sets](https://linearbits.com/learn/map/golang-tiny?chapter=go-maps-sets) | 3 | 3 | 3 | 1 |
| [Control Flow](https://linearbits.com/learn/map/golang-tiny?chapter=go-control-flow) | 3 | 3 | 3 | 1 |
| [Functions & Recursion](https://linearbits.com/learn/map/golang-tiny?chapter=go-functions-recursion) | 4 | 4 | 3 | 1 |
| [Structs & Pointers](https://linearbits.com/learn/map/golang-tiny?chapter=go-structs-pointers) | 5 | 5 | 4 | 1 |
| [Stacks & Queues](https://linearbits.com/learn/map/golang-tiny?chapter=go-stacks-queues) | 4 | 4 | 3 | 1 |
| [Sorting & Searching](https://linearbits.com/learn/map/golang-tiny?chapter=go-sorting-searching) | 2 | 2 | 3 | 1 |
| [Heaps & Union-Find](https://linearbits.com/learn/map/golang-tiny?chapter=go-heaps-union-find) | 3 | 3 | 3 | 1 |
| [Graphs & Traversal](https://linearbits.com/learn/map/golang-tiny?chapter=go-graphs-traversal) | 4 | 4 | 4 | 1 |
| [DP & Backtracking](https://linearbits.com/learn/map/golang-tiny?chapter=go-dp-backtracking) | 3 | 3 | 3 | 1 |
| [Bits, Math & Strings](https://linearbits.com/learn/map/golang-tiny?chapter=go-bits-math-strings) | 4 | 4 | 4 | 1 |
| [Concurrency & Testing](https://linearbits.com/learn/map/golang-tiny?chapter=go-concurrency-testing) | 4 | 4 | 4 | 1 |
| [Course checkpoint](https://linearbits.com/learn/map/golang-tiny?chapter=golang-tiny-checkpoint-topic) | 0 | 0 | 0 | 1 |

<!-- generated-syllabus:end -->

## Interactive Study Suite & Go Workbench

Alongside the LinearBits curriculum, v2.4.0 ships a standalone **Study Suite** (`npm run preview` / `npm run pages:build`) and a bespoke **Go Runtime & Idiom Workbench** exported at `@linearbits/course-go/toolkit`:

- **Go Shape Decision Wizard** — 11-node decision tree choosing `[N]T` vs `make([]T, 0, n)` vs `s[:n:n]`, `map[K]struct{}` vs struct keys, value vs pointer receivers, `strings.Builder`, `sync.Mutex` vs channels, and `context` / `errors.Is`.
- **Go Slice Growth & Aliasing Simulator** — interactive `append` / `initialCap` capacity calculator modeling `<1024` doubling, `~1.25x` large growth, backing-array copy counts, and `s[:len:len]` aliasing safety.
- **13-Row Go Construct Tradeoff Matrix** — compares memory headers, zero values, primary costs, and runtime traps across slices, arrays, maps, `strings.Builder`, receivers, mutexes, channels, `defer`, and `bufio`.
- **9 Go Idiom Translators** — side-by-side bug-prone Go vs production idioms (nil-map panics, subslice `append` clobbering, Go <=1.21 loop-variable closure capture, quadratic `+=`, unbuffered goroutine leaks, UTF-8 rune iteration, `scanner.Err()`, deterministic `sort.Slice` ties, and 64-bit pre-widening).
- **4 Go Runtime Memory Scenarios** — step-by-step stack and heap tracers for the 24-byte slice header, eager `defer` evaluation + LIFO unwind, `hmap` comma-ok buckets, and `hchan` buffered ring queues.
- **8 Refactor Clinic Drills** — Go 1.16-verified interactive bug hunts with targeted diagnostics and `gofmt`-clean fixes.
- **14 Stdlib & Micro-Shape Reference Cards + 6 Production Case Studies** — quick-reference cards (`container/heap`, `sort.Search`, `&^`, `bufio`, `WaitGroup`) paired with architecture lessons from Docker/`containerd`, Kubernetes Informers, Prometheus TSDB, `etcd`/CockroachDB Raft, Caddy/`net/http`, and `esbuild`.
- **Active-Recall Study Pages & Terminal CLI** — spaced-repetition flashcards (`flashcards.html` + Anki TSV export), timed mock exam simulator (`exam.html`), predict-the-stdout lab bench (`labs.html`), mistake clinic (`bugs.html`), printable cheat sheet (`cheatsheet.html`), searchable glossary (`glossary.html`), pace planner (`roadmap.html`), and CLI (`npm run --silent cli -- stats | search | flashcards | anki | cheatsheet | glossary | quiz | audit`).

## How the course reaches learners

This directory is a course pack for [LinearBits](https://linearbits.com). The package `@linearbits/course-go` is not on npm. LinearBits pins a commit of this repository and builds the pack from it, so the course can change on its own schedule. [Architecture](../../docs/ARCHITECTURE.md#how-linearbits-reads-the-packs) describes that step.

```mermaid
flowchart LR
  A["src/<br>lessons, labs, notebooks,<br>practice, checkpoints"] -->|npm run build| B["dist/<br>@linearbits/course-go"]
  B -->|"browser entry (.)"| C["LinearBits web app<br>lesson books, replays"]
  B -->|"./curriculum"| D["LinearBits API catalog<br>checkpoints are graded here"]
  C --> E(["linearbits.com/learn"])
  D --> E
```

The web app bundles only the browser entry. The API reads `./curriculum` when it builds its course catalog and grades checkpoints on the server. `src/migrations/adopt-built-in.ts` upgrades the rows of the original built-in course and keeps its published IDs, so learner progress carries over.

## Run it locally

You need Node.js 24.19 or later and Go on your `PATH`. CI pins Go 1.16.2, the version LinearBits runs, and every lab also runs on current Go.

```bash
git clone https://github.com/LinearBits/linear-courses.git
cd linear-courses
npm ci
npm run preview -w @linearbits/course-go
npm test -w @linearbits/course-go
```

Run these from the repository root. The preview serves the course at `http://127.0.0.1:4173`. Inside `courses/go`, leave out `-w @linearbits/course-go`. [Development](../../docs/DEVELOPMENT.md) covers prerequisites, settings and error messages.

`npm test` builds the pack, runs the practice reference solutions against their test cases, and checks the course rules listed under [Quality checks](#quality-checks).

Run `npm run preview` to browse the course in a standalone review site: the course, chapters, lessons, practice problems and checkpoints, with notebook figures, Doodles, solutions and answer keys. `npm run pages:build` writes the same pages to `preview/`; set `LINEAR_COURSE_APP_ORIGIN` to point its links at another LinearBits origin.

## Repository layout

| Path | What it holds |
| --- | --- |
| `src/lessons/`, `src/goLangTiny*.ts` | Per-chapter lesson specs, shared lesson builder, and lesson aggregates. |
| `src/notebooks/` | Notebook panels: definition cards, annotated anatomy, comics and quizzes. |
| `src/lessonStudy/` | Animated scenes and doodle walkthroughs per chapter (`src/lessonStudy.ts` barrel). |
| `src/course.ts`, `src/curriculum.ts` | Course assembly, lesson content versions and the curriculum export. |
| `src/practice/` | Practice prompts, examples, replays and related problems (`src/practice.ts` barrel). |
| `src/practiceReferences/` | Reference solutions and their test cases (`src/practiceReferences.ts` barrel). |
| `src/checkpoints/` | Graded chapter checkpoints (`src/chapterCheckpoints.ts` barrel). |
| `src/checkpoint.ts`, `src/checkpointMeta.ts` | The final course checkpoint. |
| `src/presentation.ts` | Chapter descriptions and colors. |
| `src/toolkit/` | Bespoke Go Runtime & Idiom Workbench modules (`./toolkit` export). |
| `src/migrations/` | The upgrade from the original built-in course. |
| `src/index.ts`, `src/version.ts` | The browser entry, pack ID and version. |
| `scripts/course-pages.mjs` | Builds the preview site, study JSON exports, and the generated syllabus in this README. |
| `scripts/cli.mjs` | Course study CLI (`stats`, `search`, `flashcards`, `anki`, `cheatsheet`, `glossary`, `quiz`, `audit`). |
| `test/` | Course rules, practice reference tests, and Go runner + study-suite checks. |
| `docs/screenshots/` | The screenshots in this README. |

## Authoring

- Edit lesson specs in `src/lessons/`, notebook panels in `src/notebooks/`, animations and doodles in `src/lessonStudy/`, and chapter descriptions and colors in `src/presentation.ts`. Chapters follow the course order, and new ones enter the syllabus automatically.
- Every lab is `gofmt`-clean and prints byte-for-byte its `expectedStdout`. Copy the output from a real run.
- Edit practice prompts, example replays and related problems in `src/practice/`; the reference programs and their test cases live in `src/practiceReferences/`.
- Each chapter's checkpoint lives in `src/checkpoints/` and follows the chapter's last lesson; the final checkpoint lives in `src/checkpoint.ts` and `src/checkpointMeta.ts`. LinearBits shows checkpoint prompts, choices and explanations as plain text, so write code inline without Markdown.
- **Checkpoint pass policy.** LinearBits grades every checkpoint on the server and passes it only when every question is answered correctly (100%). Chapter checkpoints therefore author no `passPct`; the final checkpoint keeps `passPct: 100` only because the SDK's checkpoint metadata type requires the field. The tests check both, so a lower authored threshold can't creep back in.
- **Runtime.** LinearBits builds and runs every lab and practice solution with Go 1.16.2. Keep runnable code on Go 1.16: no generics or `any`, no `slices` or `maps` packages, and no `min`, `max` or `clear` builtins. When a lesson mentions a newer feature, label it "not runnable in Linear Pad (Go 1.16 runner)" and show the Go 1.16 spelling beside it.
- Keep published IDs stable: learner progress is stored against them.
- Patch-bump a lesson's content version in `src/course.ts` when you correct its text. Bump a checkpoint's `contentVersion` only when its questions or answers change: learners' recorded grades belong to the old version.
- Animation and doodle text must fit LinearBits' doodle layout limits (for example, hints up to 90 characters and node IDs up to 4); LinearBits rejects a pack that breaks them when it builds its catalog.
- For a release, update the version in `package.json`, `package-lock.json` and `src/version.ts`, run `npm run docs:build` to refresh the syllabus above, and run `npm test`.

## Quality checks

`npm test` fails when any of these break:

- The pack ships one complete Go (Micro) course under its published identity and version.
- Every chapter ends in its own graded checkpoint and offers at least three practice problems; the final checkpoint reviews the twelve core chapters, and Concurrency & Testing is assessed by its own checkpoint.
- Every checkpoint question is plain text with exactly one correct choice and an explanation.
- Practice replays fit the Doodles layout, and every reference solution passes its test cases.
- The review index (`./review`) lists every checkpoint, the preview links resolve, and this README's syllabus is current.
- Every lab and practice solution is `gofmt`-clean and runs on both Go 1.16.2 and current Go.

## Contributing

Corrections and improvements are welcome. Read [CONTRIBUTING.md](../../CONTRIBUTING.md), and use the **Content error** issue template to report a mistake. Everyone taking part follows the [Code of Conduct](../../CODE_OF_CONDUCT.md). Report security issues as described in [SECURITY.md](../../SECURITY.md).

## License

Copyright © 2026 LinearBits. The pack's code (scripts, tests and build files) is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE), the same license as Linear Pad. Its lesson content (`src/` and the lesson data built from it) is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), and its artwork under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). Earlier grants remain in effect, including for material obtained from the [earlier AGPL release](https://github.com/LinearBits/linear-courses/tree/a207251e1c9d88586f67e4f0a845647702651ae8). See [NOTICE](NOTICE) for credit and contact licensing@linearbits.com for additional commercial rights.
