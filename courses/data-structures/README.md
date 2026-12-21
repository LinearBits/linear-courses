<div align="center">

# Data Structures

**Arrays, strings, hash maps, linked lists, stacks and queues, trees, tries, heaps, matrices and SQL, taught as notebook lessons with animations, Memory Cards, quests and graded checkpoints.**

[![License: AGPL-3.0-or-later code, CC BY-NC-SA 4.0 content](https://img.shields.io/badge/license-AGPL--3.0%20code%20%7C%20CC%20BY--NC--SA%204.0%20content-2563eb)](#license)
[![Version 1.5.0](https://img.shields.io/badge/version-1.5.0-0f766e)](package.json)
![10 topics](https://img.shields.io/badge/topics-10-0ea5e9)
![35 lessons](https://img.shields.io/badge/lessons-35-f59e0b)
![172 practice problems](https://img.shields.io/badge/practice%20problems-172-7c3aed)
![10 checkpoints](https://img.shields.io/badge/checkpoints-10-16a34a)
![10 pattern quests](https://img.shields.io/badge/pattern%20quests-10-db2777)

[**Start the course on LinearBits →**](https://linearbits.com/learn/map/data-structures)

[Why](#why-this-course) · [What you'll learn](#what-youll-learn) · [Tour](#a-tour-of-the-course) · [Study Suite & Workbench](#interactive-study-suite--engineering-workbench) · [Run it locally](#run-it-locally) · [Authoring](#authoring) · [Contributing](../../CONTRIBUTING.md)

<br>

<a href="https://linearbits.com/learn/map/data-structures">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/course-map-dark.webp">
    <img src="docs/screenshots/course-map.webp" alt="The Data Structures course on LinearBits: 10 topics with lessons, practice and checks" width="100%">
  </picture>
</a>

</div>

## Why this course

Every efficient algorithm stands on a data structure that keeps one promise: a hash map answers "have I seen this?" in constant time, a heap keeps the smallest item on top, a trie shares prefixes, a linked list rewires in place. This course teaches each structure through the invariant it keeps, shows that invariant moving in an animation, and then has you apply it across real practice problems. It is the recommended starting point on LinearBits.

- **Invariants first.** Each lesson names the rule the structure maintains and the mistake that breaks it.
- **See it run.** Animations, doodle explainers and step-by-step replays show every pointer move and every swap.
- **Remember it.** Memory Cards, illustrated Memory Rooms and Dojo games bring each idea back later.

## What you'll learn

| Topic | What it covers | Sections |
| --- | --- | --- |
| **Arrays** | Dynamic arrays and amortized growth, searching, two pointers, fixed and sliding windows. | Searching · Sliding window |
| **Strings** | Reason about character sequences with invariants, counts and two pointers; match patterns with KMP and rolling hashes. | Foundation |
| **Hash maps** | How hash tables work inside, then turn repeated lookup and counting work into direct key-based access. | Foundation |
| **Linked lists** | Rewire pointers on chained nodes; find cycles and middles with fast and slow pointers. | Rewiring · Fast & slow pointers |
| **Stacks & queues** | Use order-aware containers to preserve pending work, nested structure and breadth-first frontiers. | Foundation |
| **Trees** | Recursive node structures: traverse them, and search, insert, delete and validate binary search trees. | Traversal · Prefix trees |
| **Tries** | Store shared prefixes as paths for predictable insert and lookup. | Foundation |
| **Heaps** | Complete binary trees that keep the minimum (or maximum) at the root. | Operations |
| **Matrices** | Exploit row and column structure to search, rotate and traverse grids without wasted work. | Foundation |
| **Database** | Start from SELECT, GROUP BY and NULL logic, then express joins, grouped filters and rankings directly in relational queries. | Foundation |

Every topic also ends in its own checkpoint and Pattern Quest.

## What's inside

| | |
| --- | --- |
| **35 lessons** | About four hours of reading across 10 topics and 23 sections. Each opens as a two-page notebook; code is Go and SQL, with 32 runnable labs. |
| **A study set per lesson** | A definition card, annotated code, a two-panel mistake-and-fix comic, a 3-question quiz (105 questions in all), an animated walkthrough (130 frames), a doodle explainer (175 steps) and a Dojo drill (21 different games). |
| **172 practice problems** | Each with a step-by-step replay; 20 add an alternative-solution replay. |
| **10 graded checkpoints** | 60 questions, six per topic, each with exactly one correct choice. |
| **10 Pattern Quests** | 480 recognition questions; each run draws 10. |
| **Memory aids** | 185 Memory Cards in 8 families, plus 27 illustrated Arrays Memory Rooms and 27 second-solution rooms. |

## A tour of the course

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/topic-map.webp" alt="The Trees topic map: traversal and prefix-tree sections with lessons, practice and a checkpoint"></td>
    <td width="50%"><img src="docs/screenshots/lesson-book.webp" alt="The four traversals lesson open as a two-page notebook with Go code and a comic"></td>
  </tr>
  <tr>
    <td><b>Topic map.</b> Each topic lays out its sections, lessons, practice and checkpoint, unlocking in order.</td>
    <td><b>Lesson book.</b> Every lesson opens like a notebook: the idea and its rules of thumb on the left, code and a mistake-and-fix comic on the right.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/animation.webp" alt="An animation comparing three DFS visit moments with one BFS queue on a binary search tree"></td>
    <td><img src="docs/screenshots/doodles.webp" alt="A doodle explainer step: draining one queue batch per tree level"></td>
  </tr>
  <tr>
    <td><b>Animations.</b> Step through the structure frame by frame. Here preorder, inorder and postorder visit one tree in different orders.</td>
    <td><b>Doodles.</b> A short illustrated story walks through the move, here level-order traversal one queue batch at a time.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/practice.webp" alt="The Reverse Linked List practice problem with its brief, invariant, test cases, replay and code"></td>
    <td><img src="docs/screenshots/game.webp" alt="A Dojo game that drills tree walks"></td>
  </tr>
  <tr>
    <td><b>Practice.</b> Problems come with a brief, the invariant to keep, test cases, a replay of the solution and a type-along editor.</td>
    <td><b>Dojo games.</b> Each lesson links a game that drills its move with the keyboard.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/lesson-quiz.webp" alt="A three-question lesson quiz about tree traversal orders"></td>
    <td><img src="docs/screenshots/checkpoint.webp" alt="The Trees checkpoint, question 1 of 6"></td>
  </tr>
  <tr>
    <td><b>Lesson quiz.</b> Three quick questions check the idea before you move on.</td>
    <td><b>Graded checkpoints.</b> Every topic ends in a checkpoint that unlocks after its lessons and practice.</td>
  </tr>
</table>

## How the course reaches learners

This directory is a course pack for [LinearBits](https://linearbits.com). The package `@linearbits/course-data-structures` is not on npm. LinearBits pins a commit of this repository and reads the pack's JSON exports when it builds a release. [Architecture](../../docs/ARCHITECTURE.md#how-linearbits-reads-the-packs) describes that step.

```mermaid
flowchart LR
  A["src/*.json<br>navigation, lessons, checkpoints,<br>quests, notebooks, practice"] -->|"pinned commit<br>@linearbits/course-data-structures"| B["LinearBits build"]
  B --> C["content seed<br>courses, lessons, checkpoints"]
  B --> D["web app<br>lesson books, replays, games"]
  C --> E(["linearbits.com/learn"])
  D --> E
```

Shared practice problems keep their canonical Learn pages; this course owns their placement, Memory Cards, Memory Rooms, similarity rules and replay variants.

## Interactive Study Suite & Engineering Workbench

The standalone review site, the package exports and the command line add **22 interactive study, simulation, and CLI capabilities**:

### Study Suite Pages & Learner Controls

1. **Study Roadmap & Daily Pace Planner (`preview/roadmap.html`)** — Calculates session counts and completion weeks from daily study minutes and days/week across all 10 topics (~50 hours), with per-topic mastery bars.
2. **Local Mastery, Bookmarks, Notes & JSON Backup** — Mark lessons, problems, and checkpoints completed, bookmark items, write browser-persisted personal notes on any page, and export/reset progress JSON.
3. **Spaced-Repetition Flashcards (`preview/flashcards.html`)** — 286 active-recall cards synthesized across *Definition*, *Code Anatomy*, *Mistake & Fix*, *Pattern Recall*, and *Domain Reference* decks with `Space` flip and `1`–`4` interval scheduling.
4. **One-Click Anki TSV Export** — Download HTML-formatted, tag-indexed Anki decks directly from `flashcards.html` or the CLI.
5. **Timed Mock Assessment Simulator (`preview/exam.html`)** — Draw randomized 10/20/30-question exams from 645 graded items (lesson quizzes, checkpoints, and Pattern Quests) with optional countdown timer, per-topic breakdown, and missed-question retry.
6. **Print-Ready Master Cheat Sheet (`preview/cheatsheet.html`)** — Consolidates every topic's definitions, invariants, and reference cards with print styling and `.md` export.
7. **Searchable A–Z Concept Glossary (`preview/glossary.html`)** — Live-filtered glossary of 49 core Data Structures & SQL terms, concrete examples, and direct lesson links.
8. **Mistake Clinic & Bug Hunt (`preview/bugs.html`)** — 35 interactive pitfall drills where learners diagnose off-by-one and invariant bugs before revealing the verified fix.
9. **Predict-the-Output Lab Workbench (`preview/labs.html`)** — Hand-trace 28 runnable Go and SQL programs and check exact `stdout` line-by-line (also attached inline to runnable lesson figures).
10. **Code Toolbar & Type-Along Muscle-Memory Trainer** — Copy, toggle line numbers, and practice retyping Go/SQL implementations with live WPM and accuracy feedback.
11. **Guided Step-by-Step Walkthrough Mode** — Focus animations and doodle explainers one step at a time on lesson pages.
12. **Command Palette (`⌘K` / `/`), Theme Switcher & Keyboard Shortcuts (`?`)** — Instant global jump across topics, lessons, practice problems, glossary entries, and workbench tabs.

### Data Structures & SQL Engineering Workbench (`preview/workbench.html`)

13. **Decision Wizard (14 Nodes)** — Guides container and SQL access-method selection across contiguous `O(1)` indexing, fixed/variable sliding windows, LIFO/FIFO/monotonic frontiers, pointer chains, hash maps, balanced BSTs, tries, binary/dual heaps, 2D matrices, and relational SQL joins/windows.
14. **Hash Linear-Probing & Implicit Heap Layout Simulator (`ds-operations`)** — Interactive calculator modeling power-of-two hash bucket sizing, Knuth expected linear-probe counts under load factor $\alpha$, implicit array heap indices (`2i + 1`, `2i + 2`, `⌊(i - 1)/2⌋`), and balanced vs. skewed BST height.
15. **15-Row Access, Locality & SQL Index Tradeoff Matrix** — Filterable comparison of Static/Dynamic Arrays, Singly/Doubly Linked Lists, Open-Addressed/Chained Hash Maps, Array Stacks, Ring-Buffer Queues, Monotonic Deques, Balanced BSTs, Binary/Two Heaps, Prefix Tries, 2D Row-Major Matrices, and SQL B+ Tree Indexes.
16. **Naive vs. Cache & Invariant Optimal Idiom Comparator (8 Pairs)** — Side-by-side Go and SQL upgrades covering ring-buffer dequeue, 3-pointer linked-list reversal, `strings.Builder`, SQL window functions, sargable B+ Tree timestamp ranges, explicit iterative tree stacks, size-K min-heaps, and immutable value-struct map keys.
17. **Stack, Pointer & Backing-Array State Tracer (4 Multi-Step Scenarios)** — Step-by-step stack + heap inspector for (a) Singly-Linked List in-place reversal, (b) LRU Cache Doubly-Linked List + HashMap `O(1)` promotion & eviction, (c) Implicit Array Binary Min-Heap sift-up, and (d) Prefix Trie shared-node insertion (`"cat"`, `"car"`, `"cart"`).
18. **Interactive Invariant Refactoring Clinic (8 Drills)** — Diagnose and fix missing dummy-head sentinels, local-parent BST validation traps, SQL `NOT IN` + `NULL` emptiness, `LEFT JOIN` + `COUNT(*)` inflation, single-child heap sift-down bugs, `if`-vs-`for` window contraction, dequeue-time BFS `visited` blowups, and Trie prefix-vs-word checks.
19. **14-Card Invariant & Big-O Reference Deck** — Rapid-recall signatures, complexities, rules, and gotchas spanning all 10 course topics.
20. **6 Production Storage & Runtime Case Studies** — Architectural breakdowns of PostgreSQL 8 KB B+ Tree pages & MVCC, Redis incremental `dict` rehashing & `listpack`, RocksDB LSM-Trees + Bloom filters + heap compaction, Browser DOM trees & undo/redo stacks, Search-bar Radix/Trie typeahead, and Go 4-ary timer heaps & timer wheels.

### Structured Study Exports & Course CLI

21. **Published Study JSON Exports** — `@linearbits/course-data-structures/toolkit`, `./cheatsheet`, `./flashcards`, and `./glossary` generated deterministically via `npm run study:build`.
22. **Headless Study & Audit CLI (`npm run cli`)** — Inspect metrics, search content, export Anki/Markdown study artifacts, generate practice quizzes, and audit curriculum health from the terminal:

Run these from `courses/data-structures`, or add `-w @linearbits/course-data-structures` after `cli` at the repository root.

```bash
npm run --silent cli -- stats
npm run --silent cli -- search "sliding window"
npm run --silent cli -- quiz --topic heaps --count 5
npm run --silent cli -- flashcards --format tsv > data-structures-anki.tsv
npm run --silent cli -- cheatsheet > cheatsheet.md
npm run --silent cli -- glossary > glossary.md
npm run --silent cli -- audit
```

## Run it locally

You need Node.js 24.19 or later.

```bash
git clone https://github.com/LinearBits/linear-courses.git
cd linear-courses
npm ci
npm run preview -w @linearbits/course-data-structures
npm test -w @linearbits/course-data-structures
```

Run these from the repository root. The preview serves the course at `http://127.0.0.1:4173`. Inside `courses/data-structures`, leave out `-w @linearbits/course-data-structures`. [Development](../../docs/DEVELOPMENT.md) covers prerequisites, settings and error messages.

`npm run pages:build` compiles the structured study exports (`src/cheatsheet.json`, `src/flashcards.json`, `src/glossary.json`) and writes the standalone review site and interactive study suite to `preview/`; open `preview/index.html` or `preview/workbench.html`, or run `npm run preview` to serve it on loopback. The review site includes every topic, lesson and checkpoint with its complete question bank, and shared practice pages link to their Learn problems.

## Repository layout

| Path | What it holds |
| --- | --- |
| `src/navigation.json` | Topics, sections and the order of lessons, practice and checkpoints. |
| `src/lessons.json` | Lesson bodies and lesson groups. |
| `src/checkpoints.json` | Checkpoint questions, answers and explanations. |
| `src/quests.json` | Pattern Quest question banks. |
| `src/notebooks.json` | Each lesson's notebook study set: definition, anatomy, comic and quiz. |
| `src/toolkit.json` | Bespoke Data Structures & SQL Engineering Workbench (`CourseToolkit` schema v1). |
| `src/cheatsheet.json` | Compiled structured cheat sheet and invariant reference deck. |
| `src/flashcards.json` | Compiled 286-card active-recall flashcard deck. |
| `src/glossary.json` | Compiled A–Z glossary of course definitions and domain cards. |
| `src/practice/lesson-study.json` | Each lesson's animation and doodle explainer. |
| `src/practice/lesson-games.json` | The Dojo drill linked from each lesson. |
| `src/practice/memory-cards/` | Memory Cards, one file per family. |
| `src/practice/memory-rooms/` | The illustrated Arrays Memory Rooms and their second-solution rooms. |
| `src/practice/` | Diagrams, similarity rules, replay variants and practice references. |
| `src/review.json` | The inventory of lessons, checkpoints and verified practice features. |
| `scripts/course-pages.mjs` | Loads track content + toolkit and builds the standalone review site. |
| `scripts/build-study-exports.mjs` | Synthesizes `src/cheatsheet.json`, `src/flashcards.json`, and `src/glossary.json`. |
| `scripts/cli.mjs` | Terminal CLI for stats, search, flashcards/Anki, cheat sheet, glossary, quizzes, and audits. |
| `preview-references.json` | Practice placements for the standalone review. |
| `test/` | Course integrity, review, notebook, toolkit, study-suite, and CLI tests. |

## Authoring

Edit the curriculum layout in `src/navigation.json` and its lesson, checkpoint and Pattern Quest entries in `src/`. Keep published IDs stable so existing links and learner progress keep working.

Every lesson ships a notebook study set in `src/notebooks.json` (definition, anatomy, a two-panel comic and a three-question quiz), an animation and doodle explainer in `src/practice/lesson-study.json`, and a Dojo drill in `src/practice/lesson-games.json`. Every checkpoint asks at least six questions. The tests enforce all of these.

`src/review.json` records the lessons, checkpoints and verified practice features. `preview-references.json` supplies the shared practice placements for standalone review, and `src/practice/library-references.json` resolves their labels, related links and replay IDs. A lesson can also link to practice from another track. Memory Room records live in `src/practice/memory-rooms/`; Learn renders them with its room renderer and asset catalog.

When you change graded content, bump the `contentVersion` of that checkpoint or quest: learners' recorded results belong to the old version. Animation and doodle text must fit LinearBits' doodle layout limits (for example, hints up to 90 characters).

## Quality checks

`npm test` fails when any of these break:

- Every notebook is a complete, well-formed study set, and the review inventory matches the notebooks and lesson games.
- Every topic checkpoint asks at least six questions with exactly one correct answer, and keeps its published pass score.
- Every topic and authored lesson is reachable in the standalone review.
- Shared practice pages keep canonical Learn links, and every lesson, checkpoint and practice reference has one review row.
- Memory Cards and replay alternatives keep exact owner indexes, and every practice problem links a Memory Card.
- `src/toolkit.json` passes `validateCourseToolkit`, all 8 interactive study suite pages (`roadmap.html`, `flashcards.html`, `exam.html`, `cheatsheet.html`, `glossary.html`, `bugs.html`, `labs.html`, `workbench.html`) build cleanly, exported study JSONs match compiled curriculum output, and all CLI commands pass.

## Contributing

Corrections and improvements are welcome. Read [CONTRIBUTING.md](../../CONTRIBUTING.md), and use the **Content error** issue template to report a mistake. Everyone taking part follows the [Code of Conduct](../../CODE_OF_CONDUCT.md). Report security issues as described in [SECURITY.md](../../SECURITY.md).

## License

Copyright © 2026 LinearBits. The pack's code (scripts, tests and build files) is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE), the same license as Linear Pad. Its lesson content (`src/` and the lesson data built from it) is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), and its artwork under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). Earlier grants remain in effect, including for material obtained from the [earlier AGPL release](https://github.com/LinearBits/linear-courses/tree/a207251e1c9d88586f67e4f0a845647702651ae8). See [NOTICE](NOTICE) for credit and contact licensing@linearbits.com for additional commercial rights.
