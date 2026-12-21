# Documentation Index — `linear-courses`

Canonical documentation map for the seven `@linearbits/course-*` curriculum packages.

## Core Guides

| Concern | Document |
| --- | --- |
| Repository overview, course catalog and quick start | [README.md](../README.md) |
| Pack contract, SDK pin, host integration and gates | [ARCHITECTURE.md](ARCHITECTURE.md) |
| Setup, commands, configuration, testing and troubleshooting | [DEVELOPMENT.md](DEVELOPMENT.md) |
| Create a pack; add lessons, labs, practice, quizzes and flashcards | [AUTHORING.md](AUTHORING.md) |
| Repository scripts | [scripts/README.md](../scripts/README.md) |
| Agent & cross-repo contract | [AGENTS.md](../AGENTS.md) |
| Contributing guidelines | [CONTRIBUTING.md](../CONTRIBUTING.md) |
| License mapping (code vs content) | [LICENSE-MAP.md](../LICENSE-MAP.md) |
| Content license terms | [LICENSE-CONTENT.md](../LICENSE-CONTENT.md) |
| Security policy | [SECURITY.md](../SECURITY.md) |
| Questions and support | [SUPPORT.md](../SUPPORT.md) |

## Course Packages

Each pack lives under `courses/<id>/` with its own `README.md` and `package.json`. See the [course index](../courses/README.md) for formats and package names:

- [Algorithms](../courses/algorithms/README.md)
- [Data Structures](../courses/data-structures/README.md)
- [System Design](../courses/design/README.md)
- [Go (Micro)](../courses/go/README.md)
- [Java (Micro)](../courses/java/README.md)
- [Calculus / Math](../courses/math/README.md)
- [Python (Micro)](../courses/python/README.md)

## Verification Commands

Run `make help` from the repository root for all targets:

- `make arch` — pack boundaries, cycles, and doc links (`scripts/check-arch.mjs`)
- `make typecheck` — TypeScript checks across all course packs
- `make test` — monorepo tests, then every course's tests and labs
- `make pages-build` — static preview of every course and the hub
- `make audit` — content audit of every course
- `make check` — full verification (`arch`, `typecheck`, `test`, `pages:build`, `audit`)

## Visual Assets

- `docs/screenshots/` — rendered course preview captures
- `docs/showcase/` — repository showcase illustrations
