<div align="center">

<img src=".github/icon.svg" width="84" height="84" alt="A golden graduation cap above an open blue book">

# LinearBits Courses

[Discussions](https://github.com/LinearBits/linear-courses-oss/discussions) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md)

**Seven LinearBits curriculum packs with open-source tooling, notebook lessons, runnable labs, interactive animations, workbenches, flashcards, Pattern Quests, and graded checkpoints.** See the [license map](LICENSE-MAP.md) for lesson and artwork terms and earlier releases.

[![Software under AGPL-3.0-or-later](https://img.shields.io/badge/software-AGPL--3.0--or--later-2563eb)](LICENSE)
![7 courses](https://img.shields.io/badge/courses-7-0ea5e9)
![Node 24.19+](https://img.shields.io/badge/node-%3E%3D24.19.0-16a34a)

[**Browse the seven courses**](https://linearbits.github.io/linear-courses-oss/) · [Learn](https://linearbits.com/learn/map) · [Release and standalone SDK](https://github.com/LinearBits/linear-courses-oss/releases/tag/release/2026-12-15-oss)

[Algorithms syllabus](https://linearbits.github.io/linear-courses-oss/algorithms/index.html) · [Mobile screenshot](docs/screenshots/algorithms-mobile.png) · [KaTeX notice](https://linearbits.github.io/linear-courses-oss/math/assets/KaTeX-LICENSE.txt)

[![Algorithms course with its study tools and searchable syllabus](docs/screenshots/algorithms.png)](https://linearbits.github.io/linear-courses-oss/algorithms/index.html)

[Courses](#courses) · [Quick Start](#quick-start) · [Workspace Commands](#workspace-commands) · [Repository Architecture](#repository-architecture) · [Contributing](CONTRIBUTING.md)

</div>

## Courses

Each directory under `courses/` is an independently versioned `@linearbits/course-*` npm package built against `@linearbits/sdk` (`packages/sdk` in `LinearBits/linear-bits-oss`).

| Course | Package | Version | Format | Online | Source |
| --- | --- | --- | --- | --- | --- |
| **Algorithms** | `@linearbits/course-algorithms` | `1.5.1` | JSON curriculum + study suite | [linearbits.com/learn/map/algorithms](https://linearbits.com/learn/map/algorithms) | [`courses/algorithms`](courses/algorithms/README.md) |
| **Data Structures** | `@linearbits/course-data-structures` | `1.4.1` | JSON curriculum + memory cards | [linearbits.com/learn/map/data-structures](https://linearbits.com/learn/map/data-structures) | [`courses/data-structures`](courses/data-structures/README.md) |
| **System Design** | `@linearbits/course-design` | `1.5.2` | JSON curriculum + 30-problem Atlas | [linearbits.com/learn/map/design](https://linearbits.com/learn/map/design) | [`courses/design`](courses/design/README.md) |
| **Go (Micro)** | `@linearbits/course-go` | `2.3.2` | TypeScript Plugin SDK + Go labs | [linearbits.com/learn/map/golang-tiny](https://linearbits.com/learn/map/golang-tiny) | [`courses/go`](courses/go/README.md) |
| **Java (Micro)** | `@linearbits/course-java` | `2.3.2` | TypeScript Plugin SDK + Java labs | [linearbits.com/learn/map/java-micro-coding](https://linearbits.com/learn/map/java-micro-coding) | [`courses/java`](courses/java/README.md) |
| **Calculus (Mathematics)** | `@linearbits/course-math` | `2.2.1` | TypeScript Plugin SDK + Python/KaTeX labs | [linearbits.com/learn/map/ext-math-calculus](https://linearbits.com/learn/map/ext-math-calculus) | [`courses/math`](courses/math/README.md) |
| **Python (Micro)** | `@linearbits/course-python` | `2.3.2` | TypeScript Plugin SDK + Python labs | [linearbits.com/learn/map/python-micro-coding](https://linearbits.com/learn/map/python-micro-coding) | [`courses/python`](courses/python/README.md) |

## Quick Start

```bash
git clone https://github.com/LinearBits/linear-courses-oss.git
cd linear-courses-oss
npm ci
```

`npm ci` runs `prepare:sources`. Without a sibling host, it downloads the [MIT SDK bundle](https://github.com/LinearBits/linear-courses-oss/releases/download/release%2F2026-12-15-oss/linearbits-course-sdk.bundle) with curl, verifies SHA-256 and the pinned package trees, then builds locally. Node 24.19+, Git and curl are required. No GitHub credentials are needed. For offline source setup, set `LINEARBITS_SOURCE_BUNDLE` to the downloaded file before installing.

An existing `../linear-bits-oss` checkout takes precedence. Its SDK, animation runtime and architecture tools must match the pinned paths and be built. See [Contributing](CONTRIBUTING.md) for updating the pin and testing local changes.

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
| `npm run prepare:sources` | Links `@linearbits/{sdk,runtime,arch-tools}` from `../linear-bits-oss` or `.sources/linear-bits/`. |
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

`linear-bits` mounts `../linear-courses-oss` as a sibling repository (configured in `scripts/workspace/manifest.json`, `.github/workspace-revisions.json`, and `linear-bits.code-workspace`) and links `courses/*` directly into Learn and `@linear-anim/animations`.

## Licensing and governance

Tooling code in this repository is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE) with the attribution terms in [NOTICE](NOTICE). Lesson content is licensed under [CC BY-NC-SA 4.0](LICENSE-CONTENT.md) and artwork under [CC BY-NC-ND 4.0](LICENSE-CONTENT.md); see [LICENSE-MAP.md](LICENSE-MAP.md) and [COMMERCIAL-LICENSE.md](COMMERCIAL-LICENSE.md). Contributions require accepting [CLA.md](CLA.md).
