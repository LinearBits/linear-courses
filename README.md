# ![LinearBits Courses](docs/showcase/cover.svg)

Seven open courses in algorithms, data structures, system design, Go, Java, Python and calculus, for people who learn by predicting what a program does and then running it.

[**Browse the courses online**](https://courses.linearbits.com/) · [Features](#features) · [Courses](#courses) · [Run locally](#quick-start) · [How it works](#how-it-works) · [Documentation](#documentation) · [First contribution](#first-contribution)

[![License: AGPL-3.0-or-later code, CC BY-NC-SA 4.0 content](https://img.shields.io/badge/license-AGPL--3.0%20code%20%7C%20CC%20BY--NC--SA%204.0%20content-2563eb)](LICENSE-MAP.md)
[![Node.js 24.19 or later](https://img.shields.io/badge/node-%3E%3D24.19-5fa04e)](.nvmrc)

<a href="https://courses.linearbits.com/math/workbench.html#calculators">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/showcase/narrow.png">
    <img src="docs/showcase/plot.png" alt="Calculus workbench with the secant step, exact derivative, midpoint sum and a plot of the function" width="100%">
  </picture>
</a>

**Move a secant line until it becomes a tangent.** In the [calculus workbench](https://courses.linearbits.com/math/workbench.html#calculators), choose Interactive Simulators, shrink the step size and compare the slope with the exact derivative.

Reading a solution is easy, and rebuilding it a week later is not. The lessons here are short. Most end in a program whose output you predict before you run it, and all of them feed flashcards, quizzes and practice problems for the days after.

This repository holds the course content and the tools that build and test it. [LinearBits](https://github.com/LinearBits/linear-bits), a source-available learning and business platform, reads the same packs into its [Learn](https://linearbits.com/learn/map) app, where it runs your code, grades checkpoints and saves your progress. You can study in the standalone preview without an account.

## Features

- <img src="docs/showcase/book.svg" width="22" height="22" alt=""> **Choose a path.** Browse [seven courses](https://courses.linearbits.com/) in algorithms, data structures, design, programming and calculus.
- <img src="docs/showcase/code.svg" width="22" height="22" alt=""> **Predict before running.** Trace a program, enter its output and compare your reasoning with the [lab](https://courses.linearbits.com/algorithms/labs.html).
- <img src="docs/showcase/chart.svg" width="22" height="22" alt=""> **Experiment visually.** Change a parameter in a simulator, compare trade-offs or trace how state changes.
- <img src="docs/showcase/check.svg" width="22" height="22" alt=""> **Check your recall.** Practice with flashcards, mock exams, review questions and graded checkpoints.

<a href="docs/showcase/workflow.svg">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/showcase/steps.svg">
    <img src="docs/showcase/workflow.svg" alt="Read a lesson → Predict output → Check the result" width="100%">
  </picture>
</a>

<details>
<summary><strong>Study tools and course formats</strong></summary>

- Search the syllabus, follow a roadmap and mark what you have mastered. Review key terms in a glossary or revisit a cheat sheet.
- Read notebook lessons with animations and replays. Work through Pattern Quests, practice sets and Bug Clinic exercises where the pack includes them.
- Use a decision wizard, compare idioms and trade-offs, trace state and memory or try a refactoring drill and a production case study.
- Search a course, print its cheat sheet or export its flashcards to Anki from the [command line](docs/DEVELOPMENT.md#course-cli).
- Study in the standalone preview or open the [Learn course map](https://linearbits.com/learn/map). Available tools vary by course.

</details>

<details>
<summary><strong>What the seven packs teach</strong></summary>

- [Algorithms](courses/algorithms/README.md) covers patterns such as binary search, backtracking and dynamic programming. [Data Structures](courses/data-structures/README.md) adds practice and memory cards.
- [System Design](courses/design/README.md) explores systems and object-oriented design with a problem atlas.
- Work through small programs and labs in [Go](courses/go/README.md), [Java](courses/java/README.md) or [Python](courses/python/README.md).
- [Calculus](courses/math/README.md) pairs mathematical notation with Python exercises and visual experiments.

</details>

<details>
<summary><strong>See the runtime simulator</strong></summary>

In the [algorithm simulator](https://courses.linearbits.com/algorithms/workbench.html#calculators), change the input size and see which growth rates fit the time budget.

![In the algorithm simulator, change the input size and see which growth rates fit the time budget.](docs/showcase/algo.png)

</details>

## Courses

| Course | Lessons | Runnable labs | Practice problems | Checkpoints | Flashcards | Mock exam questions |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [Algorithms](courses/algorithms/README.md) | 57 | 49 | 180 | 13 | 354 | 802 |
| [Data Structures](courses/data-structures/README.md) | 35 | 32 | 172 | 10 | 286 | 645 |
| [System Design](courses/design/README.md) | 25 | 13 | 30 | 2 | 119 | 99 |
| [Go (Micro)](courses/go/README.md) | 48 | 48 | 44 | 14 | 158 | 227 |
| [Java (Micro)](courses/java/README.md) | 48 | 48 | 43 | 14 | 156 | 227 |
| [Calculus](courses/math/README.md) | 20 | 20 | 26 | 6 | 54 | 134 |
| [Python (Micro)](courses/python/README.md) | 50 | 50 | 46 | 15 | 163 | 239 |

Algorithms and Data Structures also have Pattern Quests, 11 and 10 banks of 48 questions. The [course CLI](docs/DEVELOPMENT.md#course-cli) prints similar totals with `stats`. For those two courses it adds the Pattern Quests to the checkpoints and counts at most one lab per lesson, and for Algorithms it includes two lessons shared from other courses. Practice problems in the first three courses come from the LinearBits problem library, so you solve them in Learn; the other four courses include their own.

| Course | What it teaches | Lab language | Open in Learn |
| --- | --- | --- | --- |
| Algorithms | Graphs, dynamic programming, backtracking, binary search, greedy choices and 24 patterns | Go | [Course map](https://linearbits.com/learn/map/algorithms) |
| Data Structures | Arrays, strings, hash maps, linked lists, stacks, queues, trees, tries, heaps, matrices and SQL | Go | [Course map](https://linearbits.com/learn/map/data-structures) |
| System Design | Class and system design: LRU caches, rate limiters, locks, hash rings, replicas, retries and service goals, with a 30-problem atlas | Go | [Course map](https://linearbits.com/learn/map/design) |
| Go (Micro) | The small Go code shapes behind larger programs, from slices to channels and tests | Go | [Course map](https://linearbits.com/learn/map/golang-tiny) |
| Java (Micro) | The same idea in Java: collections, comparators, streams and concurrency | Java | [Course map](https://linearbits.com/learn/map/java-micro-coding) |
| Calculus | Limits, derivatives, integrals and series, with discrete math and probability | Python | [Course map](https://linearbits.com/learn/map/ext-math-calculus) |
| Python (Micro) | Python code shapes for algorithms and everyday scripts | Python | [Course map](https://linearbits.com/learn/map/python-micro-coding) |

Each course is an independently versioned package named `@linearbits/course-<slug>`. The packages are not on npm; LinearBits builds them from this repository.

## Quick start

You need Node.js 24.19.0 or later, Git and curl. You do not need a GitHub account, a database or the LinearBits app.

```sh
git clone https://github.com/LinearBits/linear-courses.git
cd linear-courses
npm ci
npm run preview
```

`npm ci` downloads a checksum-verified copy of the MIT-licensed LinearBits SDK and builds it. `npm run preview` builds all seven courses and then prints:

```text
LinearBits Courses Preview Hub listening at http://127.0.0.1:4173/
```

Open that address and pick a course. To build and open one course only, name its package:

```sh
npm run preview -w @linearbits/course-math
```

Running the tests also needs the language a course teaches: Go, a JDK (15 or later) or Python 3.12 or later. If you already have a `linear-bits` checkout beside this one, the packs build against it and it must match the pinned version. [Development](docs/DEVELOPMENT.md) covers both cases, offline installs and every setting.

## How it works

```mermaid
flowchart LR
    SRC["Course sources<br/>lessons, notebooks, practice"] --> BUILD["Build and compile<br/>study exports"]
    SDK["Pinned LinearBits SDK<br/>types, validators, pages"] --> BUILD
    BUILD --> TEST["Tests<br/>run every lab, compare output"]
    BUILD --> PAGES["Static preview<br/>courses.linearbits.com"]
    BUILD --> CLI["Course CLI<br/>search, quiz, Anki"]
    BUILD --> HOST["LinearBits Learn<br/>judge, grading, progress"]
```

You write a lesson once. The build turns its definition, annotated code, two-panel comic and quiz into flashcards, a glossary, a cheat sheet, Bug Clinic drills and mock exam questions, so the study tools cannot drift from the lesson. The tests run each lab and reference solution and compare the output with the text in the lesson.

Three courses store their content as JSON and use problems from the LinearBits library. The other four are TypeScript packs that carry their own problems and solutions. LinearBits pins one commit of this repository and builds every pack from it, so a change reaches learners when that pin moves. See [Architecture](docs/ARCHITECTURE.md) for the pack contract, the SDK pin and the host side.

## Commands

| Command | What it does |
| --- | --- |
| `npm run preview` | Build every course site and serve the hub on port 4173. |
| `npm test` | Test the tooling and every course, including all labs. |
| `npm test -w @linearbits/course-<slug>` | Test one course. |
| `npm run build` | Compile the TypeScript packs and refresh the study files. |
| `npm run docs:build` | Regenerate the syllabus tables in the course READMEs. |
| `npm run audit` | Check that every course is complete. |
| `npm run arch` | Check package metadata, imports, legal files and links. |
| `npm run check` | Run every gate that CI runs on a pull request. |
| `npm run new-course-pack -- <id> "Title"` | Scaffold a new course. |
| `npm run pin:linear-bits` | Move the SDK pin to a sibling checkout's `HEAD`. |
| `npm run pack:tarballs` | Pack the courses into `.local/tarballs/`. |

The [full list](docs/DEVELOPMENT.md#commands) includes the source and cleanup commands, and [Configuration](docs/DEVELOPMENT.md#configuration) lists the environment variables. Each course also has a CLI:

```sh
npm run --silent cli -w @linearbits/course-algorithms -- stats --json
npm run --silent cli -w @linearbits/course-python -- search "heap" --json
```

## Repository layout

| Path | Contents |
| --- | --- |
| [`courses/`](courses/README.md) | One directory per course, with its sources, tests, CLI and README. |
| `courses/{algorithms,data-structures,design}/src/` | JSON lessons, notebooks, checkpoints, quests and study files. |
| `courses/{go,java,math,python}/src/` | TypeScript lessons, notebooks, practice problems and reference solutions. |
| [`scripts/`](scripts/README.md) | Source preparation, checks, the scaffold, the preview hub and packaging. |
| `scripts/lib/`, `scripts/vendor/` | Shared helpers, and copies of portable helpers from linear-bits. |
| [`scripts/source-revisions.json`](scripts/source-revisions.json) | The pinned LinearBits SDK sources. |
| `test/` | Tests for the tooling and the rules every pack must follow. |
| [`docs/`](docs/README.md) | Guides, screenshots and showcase images. |
| `tsconfig.base.json` | Compiler options shared by the TypeScript packs. |

## Documentation

| Guide | Read it to |
| --- | --- |
| [Architecture](docs/ARCHITECTURE.md) | Understand the pack contract, the two formats, the SDK pin and how LinearBits reads packs. |
| [Development](docs/DEVELOPMENT.md) | Set up, run commands, configure tools and fix errors. |
| [Author a course](docs/AUTHORING.md) | Create a pack or add a lesson, lab, problem, quiz or flashcard. |
| [Contributing](CONTRIBUTING.md) | Report a mistake or propose a change. |
| [Documentation index](docs/README.md) | Find every document, including the seven course READMEs. |

## Testing

```sh
npm test -w @linearbits/course-go
npm run check
```

The first command tests one course. The second runs the same gates as CI: architecture rules, types, every lab and reference solution, the preview sites and the content audits. Labs run with real toolchains, so install Go, a JDK and Python before the full check.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `prepare:sources` reports that a checkout does not match the pinned sources | Check the listed package paths for local edits and make sure the pinned commit exists in the host checkout. Set `LINEARBITS_ALLOW_UNPINNED_SIBLINGS=1` for intentional development against a different SDK. |
| `Missing typescript compiler` | Run `npm ci` before any other command. |
| `README syllabus is stale` | Run `npm run docs:build` and commit the regenerated table. |
| Port 4173 is in use | Run `npm run preview -- --port 4180`. |
| Lab tests fail to start | Check that Go, Java or Python is on your `PATH`. |

[Development](docs/DEVELOPMENT.md#troubleshooting) lists the other error messages with their causes.

## First contribution

Compare one [Algorithms flashcard](https://courses.linearbits.com/algorithms/flashcards.html) with its lesson. If the answer is ambiguous, [report a content error](https://github.com/LinearBits/linear-courses/issues/new?template=content-error.yml) or correct the [lesson notebook](courses/algorithms/src/notebooks.json) that the card is compiled from. After [setup](#quick-start), rebuild the study files and run that course's tests.

```sh
npm run study:build -w @linearbits/course-algorithms
npm test -w @linearbits/course-algorithms
```

Lesson IDs are permanent, and every number and output must come from a real run. [Contributing](CONTRIBUTING.md) has the full rules.

[Contributing](CONTRIBUTING.md) · [Open an issue](https://github.com/LinearBits/linear-courses/issues/new/choose) · [Discussions](https://github.com/LinearBits/linear-courses/discussions) · [Support](SUPPORT.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [License map](LICENSE-MAP.md)

[Algorithms syllabus](https://courses.linearbits.com/algorithms/index.html) · [Study on a phone](docs/screenshots/algorithms-mobile.png) · [Releases and the standalone SDK](https://github.com/LinearBits/linear-courses/releases) · [KaTeX notice](https://courses.linearbits.com/math/assets/KaTeX-LICENSE.txt)

## Licensing and governance

Tooling code in this repository is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE) with the attribution terms in [NOTICE](NOTICE). Lesson content is licensed under [CC BY-NC-SA 4.0](LICENSE-CONTENT.md) and artwork under [CC BY-NC-ND 4.0](LICENSE-CONTENT.md); see [LICENSE-MAP.md](LICENSE-MAP.md) and [COMMERCIAL-LICENSE.md](COMMERCIAL-LICENSE.md). Contributions require accepting [CLA.md](CLA.md).
