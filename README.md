<div align="center">

# LinearBits Courses

**All seven open-source LinearBits curriculum packs in one npm workspaces monorepo — notebook lessons, runnable labs, interactive animations, workbenches, flashcards, Pattern Quests, and graded checkpoints.**

[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-2563eb)](LICENSE)
![7 courses](https://img.shields.io/badge/courses-7-0ea5e9)
![Node 24.19+](https://img.shields.io/badge/node-%3E%3D24.19.0-16a34a)

[**Explore all courses on LinearBits →**](https://linearbits.com/learn/map)

[Courses](#courses) · [Quick Start](#quick-start) · [Workspace Commands](#workspace-commands) · [Repository Architecture](#repository-architecture) · [Contributing](CONTRIBUTING.md)

</div>

## Courses

Each directory under `courses/` is an independently versioned `@linearbits/course-*` npm package built against `@linearbits/plugin-sdk` and `@linearbits/runtime`.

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
git clone https://github.com/LinearBits/linear-courses.git
cd linear-courses
npm ci
```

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
| `npm run clean` | Cleans compiled `dist/` artifacts across TypeScript course workspaces. |
| `npm run arch` | Enforces package metadata, version parity, `LICENSE` parity, zero cross-course imports, and zero circular imports (`scripts/check-arch.mjs`). |
| `npm run typecheck` | Runs `tsc --noEmit` on all TypeScript courses (`go`, `java`, `math`, `python`). |
| `npm run build` | Builds all TypeScript courses and compiles JSON study exports (`toolkit`, `cheatsheet`, `flashcards`, `glossary`). |
| `npm run docs:build` | Rebuilds generated README syllabus tables for TypeScript courses. |
| `npm run test:monorepo` | Runs root monorepo tooling & architecture unit tests (`test/monorepo.test.mjs`). |
| `npm test` | Runs `test:monorepo` plus every course's test suite, including Go, Java (`--release 15`), and Python runnable lab verification. |
| `npm run pages:build` | Builds every course's standalone `preview/` site plus the unified hub at `preview/index.html`. |
| `npm run preview` | Builds and serves the unified preview hub locally. |
| `npm run audit` | Runs `cli -- audit` for every course pack. |
| `npm run pack:tarballs` | Builds and packs all 7 `@linearbits/course-*.tgz` tarballs (pass `-- --out <dir>` to customize output, used by `linear-bits`'s `npm run workspace:sync`). |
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
├── dev-packs/            # Vendored @linearbits/plugin-sdk & @linearbits/runtime tarballs
├── scripts/
│   ├── lib/
│   │   ├── arch-checks.mjs
│   │   ├── cli-helpers.mjs
│   │   ├── course-runners.mjs
│   │   ├── courses.mjs
│   │   ├── import-graph.mjs
│   │   └── preview-html.mjs
│   ├── check-arch.mjs
│   ├── pack-tarballs.mjs
│   ├── preview-hub.mjs
│   └── run-audit.mjs
├── test/
│   └── monorepo.test.mjs
└── tsconfig.base.json
```

### Integration with `linear-bits`

`linear-bits` registers this repository in `scripts/workspace/manifest.json` under `id: "linear-courses"` with `packWorkspaces` covering all 7 packages. From the sibling `linear-bits` checkout:

```bash
npm run workspace:sync -- --only linear-courses
npm run workspace:verify -- --only linear-courses --check-sync
```

To scaffold a new course directly into `linear-courses/courses/<id>`, run from `linear-bits`:

```bash
npm --prefix web run new-course-pack -- <pack-id> "Display Name" --lang python
```

## License

Licensed under the [GNU Affero General Public License v3.0 or later](LICENSE).
