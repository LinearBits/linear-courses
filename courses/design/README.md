<div align="center">

# System Design

**Design data structures and APIs that keep their promises: LRU caches, rate limiters, versioned state, iterators and interval sets, then carry the same invariants to locks, caches, hash rings, replicas, retries and SLOs, taught as notebook lessons and practiced on the 30-problem Design Atlas.**

[![License: AGPL-3.0-or-later code, CC BY-NC-SA 4.0 content](https://img.shields.io/badge/license-AGPL--3.0%20code%20%7C%20CC%20BY--NC--SA%204.0%20content-2563eb)](#license)
[![Version 1.6.0](https://img.shields.io/badge/version-1.6.0-0f766e)](package.json)
![25 lessons](https://img.shields.io/badge/lessons-25-f59e0b)
![30 Atlas problems](https://img.shields.io/badge/Design%20Atlas-30%20problems-7c3aed)
![2 checkpoints, 24 questions](https://img.shields.io/badge/checkpoints-2%20%C2%B7%2024%20questions-16a34a)
![System Design Workbench](https://img.shields.io/badge/Workbench-8%20interactive%20tools-0284c7)

[**Start the course on LinearBits →**](https://linearbits.com/learn/map/design)

[Why](#why-this-course) · [What you'll learn](#what-youll-learn) · [Study Suite & Workbench](#interactive-study-suite--system-design-workbench) · [Tour](#a-tour-of-the-course) · [Run it locally](#run-it-locally) · [CLI](#course-cli--study-exports) · [Authoring](#authoring) · [Contributing](../../CONTRIBUTING.md)

<br>

<a href="https://linearbits.com/learn/map/design">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/course-map-dark.webp">
    <img src="docs/screenshots/course-map.webp" alt="The System Design course map on LinearBits: Foundation lessons, the Design checkpoint and the Design Atlas" width="100%">
  </picture>
</a>

</div>

## Why this course

Design problems such as "implement an LRU cache" or "build a rate limiter" are not about memorizing a class diagram. They are about an operation contract — every method must meet its promised cost — and the invariants that keep two or three data structures in agreement as the state changes. This course teaches those invariants first, then lets you apply each one across the Design Atlas: real design problems with diagrams, blueprints, puzzles and illustrated Memory Rooms.

- **Contract first.** Each lesson starts from the operations and their costs, then picks the structures that can meet them.
- **Keep the state consistent.** Every lesson names the invariant that ties its structures together and the update that breaks it.
- **Practice on real designs.** The Design Atlas turns each idea into problems you can trace, diagram and test.
- **From one process to many machines.** The second half applies the same method to concurrent calls, capacity estimates, caches, partitions, replicas, retries, rate limits and SLOs, the ground a system design interview covers.

## What you'll learn

| Lesson | The idea |
| --- | --- |
| **Designing an O(1) LRU cache** | Pair direct lookup with explicit recency order and keep both structures synchronized. |
| **Answer queries from running counters** | Update a small aggregate on every write so each read is a lookup instead of a scan. |
| **O(1) insert, delete, and getRandom** | Keep values dense in an array, map each value to its slot, and delete by moving the last value into the hole. |
| **Rate limiting with per-key timestamps** | Store only the time facts the rule needs, change them only on accepted calls, and match the window to the contract. |
| **Versioned state and time-travel reads** | Record per-key histories in version order and answer past reads with a binary search for the last version at or before the query. |
| **Iterators that resume between calls** | Keep the cursor and any buffered leftovers in fields so each call continues exactly where the last one stopped. |
| **Interval sets that stay disjoint** | Use half-open intervals, a strict overlap test, and a sorted disjoint list so bookings, coverage, and painting follow one rule. |
| **Tries and stacks as structured state** | Model path-shaped data as a trie and nested or postfix work as a stack so each operation touches only its own path. |
| **Assigning requests to servers** | Rotate a cursor for round robin, release finished servers by end time, and choose the next free server by rule. |
| **Choosing invariants and testing an API** | State the contract, write the invariant every method restores, and test call sequences that cross every boundary. |
| **Thread-safe designs and atomic updates** | Guard each check-then-act sequence with one lock so concurrent calls never see or break a half-restored invariant. |
| **Back-of-the-envelope capacity estimates** | Turn users and actions into requests per second, storage, and cache size, then let those numbers choose the design. |
| **Caching reads and invalidating on writes** | Serve reads from a cache, delete the cached copy after each committed write, and let a TTL bound whatever slips through. |
| **Partitioning keys with consistent hashing** | Place servers and keys on one hash ring so each key belongs to the next server clockwise and a pool change moves only nearby keys. |
| **Replicas, versions, and quorum reads** | Stamp every write with a version, make write and read quorums overlap, and return the newest version a read quorum sees. |
| **Retries, queues, and idempotency keys** | Expect messages to arrive at least once, claim each idempotency key before the effect, and acknowledge only after its result is recorded. |
| **Token buckets and distributed rate limits** | Refill tokens from elapsed time, cap the bucket at its burst size, and spend each token with one atomic check. |
| **Metrics, percentiles, and error budgets** | Count good and total events, read latency from percentiles instead of the mean, and spend an error budget instead of chasing 100%. |
| **Queues, workers, and back-pressure** | Put a queue between producers and workers, lease each message until it is acknowledged, and push back before a backlog grows without bound. |
| **Sharding data by key range or hash** | Choose the shard key from the queries you must serve, and know what hot keys, secondary indexes and resharding cost. |
| **Consistency models and the CAP trade-off** | Name the guarantee a read gets, from linearizable down to eventual, and state CAP precisely: during a partition, choose consistency or availability. |
| **Leader election, terms, and fencing tokens** | Elect one leader per term with majority votes, commit once a majority stores an entry, and fence off a deposed leader. |
| **B-trees, LSM trees, and the write-ahead log** | Rewrite pages in place or append and merge, and pick the engine whose write, read and space costs the workload can afford. |
| **Blob storage, CDNs, and versioned URLs** | Keep large files in object storage and metadata in a database, hand out presigned URLs, and let a CDN cache bytes that never change under their key. |
| **A URL shortener from requirements to monitoring** | One design interview end to end, with each part justified by a number. |

The first ten lessons end in the 12-question Design checkpoint; the next eight, on concurrency and scale, end in the 12-question Design at scale checkpoint. The seven distributed-systems lessons that follow (queues through the end-to-end walkthrough) each carry a runnable Go lab and are not graded by a checkpoint yet.

## What's inside

| | |
| --- | --- |
| **25 lessons** | About four hours of reading. Each opens as a two-page notebook with pseudocode, callouts and comparison tables, with 13 runnable Go labs. |
| **A study set per lesson** | A definition card, annotated Go anatomy, a two-panel comic, a 3-question quiz, an animation, a doodle explainer and a Dojo game (75 questions in all, 104 animation frames, 125 doodle steps). |
| **The Design Atlas** | 30 problems with full study assets: 24 in this course and 6 shared with other courses (4 Easy, 17 Medium, 9 Hard). |
| **Per Atlas problem** | An animated replay, three pages of design diagrams, three Mermaid blueprints, an insight jigsaw, a Memory Card, an illustrated Memory Room and a practice quiz (129 questions in all). |
| **2 graded checkpoints** | 24 questions covering the first 18 lessons, each with exactly one correct choice. |
| **System Design Workbench** | 8 bespoke interactive architecture simulators, tradeoff matrices, resilience blueprints, state tracers and SPOF triage drills. |
| **Companion Study Suite** | 119 active-recall flashcards (with Anki TSV export), 99-item timed mock exam, 39-term A–Z glossary, 25-case bug clinic and printable cheat sheet. |

## Interactive Study Suite & System Design Workbench

Building `preview/` (`npm run pages:build`) compiles 21+ interactive study features alongside the full lesson books and 30-problem Design Atlas:

### Companion Study Pages & Shell Tools
1. **Study Roadmap & Daily Pace Calculator (`roadmap.html`)** — Estimate completion sessions and weeks from minutes/day and days/week sliders with per-topic mastery meters.
2. **Local Progress Export & Restore** — Export or reset completion, bookmarks, notes and spaced-repetition state as portable JSON.
3. **Spaced-Repetition Flashcards (`flashcards.html`)** — 119 active-recall cards across *Definition*, *Code Anatomy*, *Mistake & Fix*, *Pattern Recall* and *Domain Reference*, with keyboard flip (`Space`) and `1`–`4` recall scheduling.
4. **One-Click Anki Deck Export** — Download tab-separated Anki `.tsv` decks from the browser or CLI.
5. **Timed Mock Assessment Simulator (`exam.html`)** — Randomized 10/20/30-question exams drawn from the 99-question bank with countdown timer, per-topic score diagnostics and **Retry missed questions**.
6. **Master Printable Cheat Sheet (`cheatsheet.html`)** — Print-ready invariants, signatures and reference decks with one-click Markdown (`.md`) download.
7. **Searchable A–Z Concept Glossary (`glossary.html`)** — Instant filtering across 39 core OOD invariants and distributed systems terms.
8. **Mistake Clinic & Bug Hunt (`bugs.html`)** — Diagnose 25 classic state-synchronization, concurrency and boundary bugs before revealing the invariant fix.
9. **Global Command Palette (`⌘K` / `/`) & Shortcuts Overlay (`?`)** — Instant fuzzy navigation across lessons, Atlas problems, glossary terms and Workbench tools.
10. **Multi-Theme Reader (`Auto` / `Light` / `Dark` / `Calm`)** — Persistent theme switcher that live-repaints canvas state diagrams.
11. **Per-Item Mastery Controls & Personal Notes** — Mark items completed, star bookmarks, save local browser notes and step sequentially (`←` / `→`).
12. **Interactive Animation Transport Player** — Play/pause, frame scrubber, frame selector and `0.5x` / `1x` / `2x` playback speed controls.
13. **Guided Doodle Stepper & Code Type-Along Trainer** — Step-by-step guided doodle mode plus code copy, line numbers and live WPM/accuracy type-along practice.

### 8-Tool System & Object-Oriented Design Workbench (`workbench.html`)
14. **Architecture & Data-Structure Decision Wizard** — 13-node interactive decision tree routing across ACID ledgers, LSM wide-column stores, versioned snapshots, CDN/Cache-Aside + Singleflight, Kafka vs SQS/RabbitMQ, Token Bucket vs Sliding Window, Consistent Hashing vs Salted Shards, and CAP/PACELC partition tradeoffs.
15. **Back-of-the-Envelope System Capacity Simulator (`system-capacity`)** — Interactive sliders for DAU (1M–100M), reads/day, writes/day and payload KB computing average/peak QPS, annual TB storage and 20% Pareto hot-cache RAM.
16. **Composite Microservice SLA & Error-Budget Simulator (`sla-availability`)** — Model serial synchronous hops (1–10), per-service nines (`99%`–`99.99%`) and `none` vs `active-active` failover redundancy against annual/monthly downtime budgets.
17. **14-Row Architecture Tradeoff Matrix** — Filterable comparison across Relational Primary+Replica, Quorum KV, Kafka, SQS/RabbitMQ, Cache-Aside, Write-Through, Token Bucket, Sliding-Window Log, Consistent Hashing, Fan-Out-on-Write/Read, Saga, 2PC and MVCC.
18. **Fragile vs. Resilient Production Blueprints** — 8 side-by-side transformations (Transactional Outbox, Singleflight + Jittered TTL, Idempotency-Key Ledger, Full-Jitter Backoff + Circuit Breaker, Hot-Key Salting, Keyset Pagination, Coarse-Grained BFF Projections and Virtual-Node Consistent Hashing).
19. **System State-Machine & Concurrency Tracer** — Multi-step stack/heap walkthroughs for Circuit Breakers (`Closed → Open → Half-Open → Closed`), Cache-Aside + Singleflight, Token-Bucket Refill & Cooldown Invariants and Transactional Outbox Idempotent Delivery.
20. **SPOF & Bottleneck Triage Clinic** — 8 interactive incident drills with instant diagnostic feedback and production-hardened fixes.
21. **14-Card System Design Reference Deck & 6 Production Case Studies** — Latency numbers, QPS/SLA/quorum math, API idempotency, sharding invariants, RED/USE observability metrics, plus real-world engineering breakdowns from **Stripe**, **Discord**, **Twitter/X**, **Uber (H3)**, **Cloudflare** and **Netflix**.

## A tour of the course

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/lesson-book.webp" alt="The O(1) LRU cache lesson open as a two-page notebook"></td>
    <td width="50%"><img src="docs/screenshots/animation.webp" alt="An animation: a capacity-2 LRU cache promotes on hit and evicts from both structures"></td>
  </tr>
  <tr>
    <td><b>Lesson book.</b> Every lesson opens like a notebook: the contract and the invariant on the left, the operations on the right.</td>
    <td><b>Animations.</b> Step through the state frame by frame. Here the map and the recency list stay in sync through a hit and an eviction.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/doodles.webp" alt="A doodle explainer step tracing put, hit and overflow in an LRU cache"></td>
    <td><img src="docs/screenshots/practice.webp" alt="The LRU Cache practice problem with its brief, invariant, test cases, replay and Java code"></td>
  </tr>
  <tr>
    <td><b>Doodles.</b> A short illustrated story traces the operations call by call.</td>
    <td><b>Practice.</b> Atlas problems come with a brief, the invariant to keep, test cases, a replay, a Memory Room and a type-along editor.</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/lesson-quiz.webp" alt="A three-question lesson quiz about LRU eviction"></td>
    <td><img src="docs/screenshots/checkpoint.webp" alt="The Design checkpoint, question 1 of 12"></td>
  </tr>
  <tr>
    <td><b>Lesson quiz.</b> Three quick questions check the idea before you move on.</td>
    <td><b>Graded checkpoints.</b> Two twelve-question checkpoints cover every lesson.</td>
  </tr>
</table>

## How the course reaches learners

This directory is a course pack for [LinearBits](https://linearbits.com). The package `@linearbits/course-design` is not on npm. LinearBits pins a commit of this repository and reads the pack's JSON exports when it builds a release. [Architecture](../../docs/ARCHITECTURE.md#how-linearbits-reads-the-packs) describes that step.

```mermaid
flowchart LR
  A["src/*.json<br>navigation, lessons, checkpoint,<br>notebooks, Design Atlas"] -->|"pinned commit<br>@linearbits/course-design"| B["LinearBits build"]
  B --> C["content seed<br>course, lessons, checkpoint"]
  B --> D["web app<br>lesson books, replays, Memory Rooms"]
  C --> E(["linearbits.com/learn"])
  D --> E
```

Each Atlas problem's quiz bank has its own package export, so a Learn problem loads exactly the bank it needs. Replay bindings name the canonical simulators in Learn's shared problem library.

## Run it locally

You need Node.js 24.19 or later.

```bash
git clone https://github.com/LinearBits/linear-courses.git
cd linear-courses
npm ci
npm run preview -w @linearbits/course-design
npm test -w @linearbits/course-design
```

Run these from the repository root. The preview serves the course at `http://127.0.0.1:4173`. Inside `courses/design`, leave out `-w @linearbits/course-design`. [Development](../../docs/DEVELOPMENT.md) covers prerequisites, settings and error messages.

`npm run pages:build` compiles the JSON study exports (`src/cheatsheet.json`, `src/flashcards.json`, `src/glossary.json`) and writes the standalone review site + interactive Study Suite (`roadmap.html`, `flashcards.html`, `exam.html`, `cheatsheet.html`, `glossary.html`, `bugs.html`, `workbench.html`) to `preview/`; open `preview/index.html`, or run `npm run preview` to serve it on loopback. Each of the 30 Atlas pages includes its diagrams, Mermaid blueprints, puzzle, Memory Card, practice quiz, replay link and Memory Room link; the six Atlas problems also taught in other courses appear under **Design Atlas across courses**.

## Course CLI & Study Exports

Query, audit, and export course study materials directly from the terminal with `npm run cli`:

Run these from `courses/design`, or add `-w @linearbits/course-design` after `cli` at the repository root.

```bash
npm run --silent cli -- stats                   # Summary counts, workbench tools & estimated study hours
npm run --silent cli -- search "consistent"     # Fuzzy-search lessons, Atlas problems & Workbench tools
npm run --silent cli -- flashcards              # Stream Anki-ready TSV deck (or --format json)
npm run --silent cli -- cheatsheet              # Render Master Cheat Sheet + Reference Decks as Markdown
npm run --silent cli -- glossary                # Render A–Z Concept Glossary as Markdown
npm run --silent cli -- quiz --count 10         # Generate a randomized practice quiz with answer key
npm run --silent cli -- audit                   # Verify lessons, flashcards, glossary, exam bank & toolkit
```

In addition to curriculum and Design Atlas exports, `@linearbits/course-design` publishes `@linearbits/course-design/toolkit`, `@linearbits/course-design/cheatsheet`, `@linearbits/course-design/flashcards`, and `@linearbits/course-design/glossary`.

## Repository layout

| Path | What it holds |
| --- | --- |
| `src/navigation.json` | The Foundation and Checkpoint sections and the order of their items. |
| `src/lessons.json` | Lesson bodies. |
| `src/checkpoints.json` | The Design and Design at scale checkpoints. |
| `src/notebooks.json` | Each lesson's notebook study set: definition, anatomy, comic and quiz. |
| `src/practice/lesson-study.json` | Each lesson's animation and doodle explainer. |
| `src/practice/lesson-games.json` | The Dojo game linked from each lesson. |
| `src/practice/atlas.json`, `diagrams.json`, `mermaids.json`, `jigsaws.json` | The Design Atlas: problem pages, design diagrams, Mermaid blueprints and insight jigsaws. |
| `src/practice/memory-cards-design.json`, `memory-rooms-*.json` | Memory Cards and Memory Room specifications. |
| `src/practice/quizzes/` | One practice quiz bank per Atlas problem. |
| `src/practice/` | Replay bindings, animations and reviewed similarity rules. |
| `src/review.json` | The inventory of lesson, checkpoint and practice placements Learn consumes. |
| `src/toolkit.json` | The 8-tool System & Object-Oriented Design Workbench specification (`CourseToolkit`). |
| `src/cheatsheet.json`, `src/flashcards.json`, `src/glossary.json` | Compiled study-suite JSON exports generated by `npm run study:build`. |
| `scripts/` | The standalone review site (`course-pages.mjs`), Design Atlas renderer (`design-practice.mjs`), study export builder (`build-study-exports.mjs`) and CLI (`cli.mjs`). |
| `*-references.json` | Practice links and labels for the standalone review. |
| `test/` | Lesson, Design Atlas review, and Study Suite / Workbench / CLI contract tests. |

## Authoring

Edit the curriculum layout in `src/navigation.json` and its lesson and checkpoint entries in `src/`. Keep published IDs stable so existing links and learner progress keep working.

A new lesson goes in `entries` in `src/lessons.json`, with an `order` and an ID in the `foundationTopicLessons` group, and as a `reading` item in the `design-foundation` topic of `src/navigation.json`. Give it a notebook study set in `src/notebooks.json`, an animation and doodle explainer in `src/practice/lesson-study.json`, a Dojo game ID in `src/practice/lesson-games.json`, and a row in `src/review.json` whose `assets` name what the lesson has and whose `similarIds` match its `problemRef` blocks. The tests check that these files agree.

The course has no Pattern Quest yet. Learn registers each Pattern Quest by its group name, so a Design quest also needs a matching registration in LinearBits.

A new checkpoint goes in `entries` in `src/checkpoints.json` with an `order` and an ID in the `foundationTopicCheckpoints` group, as a `quiz` item in the `design-assessment` topic, and in the review inventory's `checkpoints`. When you change a checkpoint's questions or answers, bump its `contentVersion`: learners' recorded results belong to the old version, so prefer a new checkpoint for new material. Animation and doodle text must fit LinearBits' doodle layout limits (for example, hints up to 90 characters), and each lesson keeps exactly one `warn` callout for its notebook comic.

## Quality checks

`npm test` fails when any of these break:

- Lessons follow the Learn lesson contract, link existing practice, and have the full study set the review inventory records.
- Each Design checkpoint has one correct answer per question, unique question IDs, and its published pass score.
- Lesson books fit LinearBits' doodle and notebook limits (for example, at most 8 anatomy lines and three four-choice quiz questions), keep one warn callout for the notebook comic, and end their doodles on one of the lesson's code blocks.
- Every Design simulation has study assets and a complete practice quiz.
- The review inventory matches primary placement and keeps lesson and Similar links.
- Every topic and authored lesson is reachable in the standalone review, and shared practice pages keep canonical Learn links.

## Contributing

Corrections and improvements are welcome. Read [CONTRIBUTING.md](../../CONTRIBUTING.md), and use the **Content error** issue template to report a mistake. Everyone taking part follows the [Code of Conduct](../../CODE_OF_CONDUCT.md). Report security issues as described in [SECURITY.md](../../SECURITY.md).

## License

Copyright © 2026 LinearBits. The pack's code (scripts, tests and build files) is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE), the same license as Linear Pad. Its lesson content (`src/` and the lesson data built from it) is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), and its artwork under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). Earlier grants remain in effect, including for material obtained from the [earlier AGPL release](https://github.com/LinearBits/linear-courses/tree/a207251e1c9d88586f67e4f0a845647702651ae8). See [NOTICE](NOTICE) for credit and contact licensing@linearbits.com for additional commercial rights.
