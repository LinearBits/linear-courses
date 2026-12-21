# ![LinearBits Courses](docs/showcase/cover.svg)

**Move a secant line until it becomes a tangent.** In the calculus workbench, choose Interactive Simulators, shrink the step size and compare the slope with the exact derivative.

[**Try the calculus workbench**](https://courses.linearbits.com/math/workbench.html#calculators) · [Features](#features) · [First contribution](#first-contribution) · [Run locally](#quick-start)

<a href="https://courses.linearbits.com/math/workbench.html#calculators">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/showcase/narrow.png">
    <img src="docs/showcase/plot.png" alt="Calculus workbench with the secant step, exact derivative, midpoint sum and a plot of the function" width="100%">
  </picture>
</a>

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

## First contribution

Compare one [Algorithms flashcard](courses/algorithms/src/flashcards.json) with its lesson. If the answer is ambiguous, [report a content error](https://github.com/LinearBits/linear-courses/issues/new?template=content-error.yml) or send a corrected example. After [setup](#quick-start), run just that course’s tests.

```sh
npm test -w @linearbits/course-algorithms
```

[Contributing](CONTRIBUTING.md) · [Open an issue](https://github.com/LinearBits/linear-courses/issues/new/choose) · [Discussions](https://github.com/LinearBits/linear-courses/discussions) · [Support](SUPPORT.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [License map](LICENSE-MAP.md)

<details>
<summary><strong>Setup help</strong></summary>

If `prepare:sources` reports a mismatch, compare the sibling host with [the pinned package trees](scripts/source-revisions.json). The standalone setup below works in a directory without a sibling host.

</details>

[Algorithms syllabus](https://courses.linearbits.com/algorithms/index.html) · [Study on a phone](docs/screenshots/algorithms-mobile.png) · [Release and standalone SDK](https://github.com/LinearBits/linear-courses/releases/tag/release/2026-12-15-oss) · [KaTeX notice](https://courses.linearbits.com/math/assets/KaTeX-LICENSE.txt)

## Courses

Each directory under `courses/` is an independently versioned `@linearbits/course-*` npm package built against `@linearbits/sdk` (`packages/sdk` in `LinearBits/linear-bits`).

| Course | Package | Version | Format | Online | Source |
| --- | --- | --- | --- | --- | --- |
| **Algorithms** | `@linearbits/course-algorithms` | [Manifest](courses/algorithms/package.json) | JSON curriculum + study suite | [linearbits.com/learn/map/algorithms](https://linearbits.com/learn/map/algorithms) | [`courses/algorithms`](courses/algorithms/README.md) |
| **Data Structures** | `@linearbits/course-data-structures` | [Manifest](courses/data-structures/package.json) | JSON curriculum + memory cards | [linearbits.com/learn/map/data-structures](https://linearbits.com/learn/map/data-structures) | [`courses/data-structures`](courses/data-structures/README.md) |
| **System Design** | `@linearbits/course-design` | [Manifest](courses/design/package.json) | JSON curriculum + 30-problem Atlas | [linearbits.com/learn/map/design](https://linearbits.com/learn/map/design) | [`courses/design`](courses/design/README.md) |
| **Go (Micro)** | `@linearbits/course-go` | [Manifest](courses/go/package.json) | TypeScript Plugin SDK + Go labs | [linearbits.com/learn/map/golang-tiny](https://linearbits.com/learn/map/golang-tiny) | [`courses/go`](courses/go/README.md) |
| **Java (Micro)** | `@linearbits/course-java` | [Manifest](courses/java/package.json) | TypeScript Plugin SDK + Java labs | [linearbits.com/learn/map/java-micro-coding](https://linearbits.com/learn/map/java-micro-coding) | [`courses/java`](courses/java/README.md) |
| **Calculus (Mathematics)** | `@linearbits/course-math` | [Manifest](courses/math/package.json) | TypeScript Plugin SDK + Python/KaTeX labs | [linearbits.com/learn/map/ext-math-calculus](https://linearbits.com/learn/map/ext-math-calculus) | [`courses/math`](courses/math/README.md) |
| **Python (Micro)** | `@linearbits/course-python` | [Manifest](courses/python/package.json) | TypeScript Plugin SDK + Python labs | [linearbits.com/learn/map/python-micro-coding](https://linearbits.com/learn/map/python-micro-coding) | [`courses/python`](courses/python/README.md) |

## Quick Start

```bash
git clone https://github.com/LinearBits/linear-courses.git
cd linear-courses
npm ci
```

`npm ci` runs `prepare:sources`. Without a sibling host, it downloads the [MIT SDK bundle](https://github.com/LinearBits/linear-courses/releases/download/release%2F2026-12-21-course-sdk/linearbits-course-sdk.bundle) with curl, verifies SHA-256 and the pinned package trees, then builds locally. Node 24.19+, Git and curl are required. No GitHub credentials are needed. For offline source setup, set `LINEARBITS_SOURCE_BUNDLE` to the downloaded file before installing.

An existing `../linear-bits` checkout takes precedence. Its SDK, animation runtime and architecture tools must match the pinned paths and be built. See [Contributing](CONTRIBUTING.md) for updating the pin and testing local changes.

Run the full verification suite (architecture boundaries, TypeScript checks, unit + runnable-lab tests, static preview hub, and course audits):

```bash
npm run check
```

Build and browse all 7 course Study Suites in one local preview hub:

```bash
npm run preview
```

## Workspace Commands

Run commands across the whole monorepo from the root, or scope any command to one course with `-w @linearbits/course-<slug>`:

| Command | What it runs |
| --- | --- |
| `npm run prepare:sources` | Links `@linearbits/{sdk,runtime,arch-tools}` from `../linear-bits` or `.sources/linear-bits/`. |
| `npm run clean` | Cleans compiled `dist/` artifacts across TypeScript course workspaces. |
| `npm run arch` | Enforces package metadata, version parity, `LICENSE` parity, zero cross-course imports, and zero circular imports (`scripts/check-arch.mjs`). |
| `npm run typecheck` | Runs `tsc --noEmit` on all TypeScript courses (`go`, `java`, `math`, `python`). |
| `npm run build` | Builds all TypeScript courses and compiles JSON study exports (`toolkit`, `cheatsheet`, `flashcards`, `glossary`). |
| `npm run docs:build` | Rebuilds generated README syllabus tables for TypeScript courses. |
| `npm run test:monorepo` | Runs root monorepo tooling, scaffold, & architecture unit tests (`test/*.test.mjs`). |
| `npm test` | Runs `test:monorepo` plus every course's test suite, including Go, Java (`--release 15`), and Python runnable lab verification. |
| `npm run pages:build` | Builds every course's standalone `preview/` site plus the unified hub at `preview/index.html` (also published by [Courses Preview Pages](.github/workflows/pages.yml)). |
| `npm run preview` | Builds and serves the unified preview hub locally. |
| `npm run audit` | Runs `cli -- audit` for every course pack. |
| `npm run new-course-pack -- <id> "Title"` | Scaffolds a new `@linearbits/course-<id>` package under `courses/<id>/`. |
| `npm run pack:tarballs` | Builds and packs all `@linearbits/course-*.tgz` tarballs into `.local/tarballs/` (pass `-- --out <dir>` to customize output). |
| `npm run check` | Runs `arch`, `typecheck`, `test`, `pages:build`, and `audit` end to end. |

### Single-course examples

```bash
npm run test -w @linearbits/course-go
npm run preview -w @linearbits/course-math
npm run --silent cli -w @linearbits/course-algorithms -- stats --json
npm run --silent cli -w @linearbits/course-python -- search "heap" --json
```

## Repository Architecture

```text
linear-courses/
├── courses/
│   ├── algorithms/       # @linearbits/course-algorithms (JSON track)
│   ├── data-structures/  # @linearbits/course-data-structures (JSON track)
│   ├── design/           # @linearbits/course-design (JSON track)
│   ├── go/               # @linearbits/course-go (TypeScript Plugin SDK)
│   ├── java/             # @linearbits/course-java (TypeScript Plugin SDK)
│   ├── math/             # @linearbits/course-math (TypeScript Plugin SDK + KaTeX)
│   └── python/           # @linearbits/course-python (TypeScript Plugin SDK)
├── scripts/
│   ├── lib/
│   │   ├── arch-checks.mjs
│   │   ├── cli-helpers.mjs
│   │   ├── course-pack-books.mjs
│   │   ├── course-pack-plan.mjs
│   │   ├── course-pack-templates.mjs
│   │   ├── course-runners.mjs
│   │   ├── courses.mjs
│   │   └── preview-html.mjs
│   ├── check-arch.mjs
│   ├── new-course-pack.mjs
│   ├── pack-tarballs.mjs
│   ├── prepare-linear-bits.mjs
│   ├── preview-hub.mjs
│   ├── run-audit.mjs
│   └── source-revisions.json
├── test/
│   ├── monorepo.test.mjs
│   └── new-course-pack.test.mjs
└── tsconfig.base.json
```

### Integration with `linear-bits`

`linear-bits` mounts `../linear-courses` as a sibling repository (configured in `scripts/workspace/manifest.json`, `.github/workspace-revisions.json`, and `linear-bits.code-workspace`) and links `courses/*` directly into Learn and `@linear-anim/animations`.

## Licensing and governance

Tooling code in this repository is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE) with the attribution terms in [NOTICE](NOTICE). Lesson content is licensed under [CC BY-NC-SA 4.0](LICENSE-CONTENT.md) and artwork under [CC BY-NC-ND 4.0](LICENSE-CONTENT.md); see [LICENSE-MAP.md](LICENSE-MAP.md) and [COMMERCIAL-LICENSE.md](COMMERCIAL-LICENSE.md). Contributions require accepting [CLA.md](CLA.md).
