# Documentation Index — `linear-courses`

Canonical documentation map for the seven `@linearbits/course-*` curriculum packages.

## Core Guides

| Concern | Document |
| --- | --- |
| Repository overview & course catalog | [README.md](../README.md) |
| Agent & cross-repo contract | [AGENTS.md](../AGENTS.md) |
| Contributing guidelines | [CONTRIBUTING.md](../CONTRIBUTING.md) |
| License mapping (code vs content) | [LICENSE-MAP.md](../LICENSE-MAP.md) |
| Content license terms | [LICENSE-CONTENT.md](../LICENSE-CONTENT.md) |
| Security policy | [SECURITY.md](../SECURITY.md) |

## Course Packages

Each pack lives under `courses/<id>/` with its own `README.md` and `package.json`:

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
- `make test` — monorepo tests and workspace unit tests
- `make check` — full verification (`arch`, `typecheck`, `test`, `pages:build`, `audit`)

## Visual Assets

- `docs/screenshots/` — rendered course preview captures
- `docs/showcase/` — repository showcase illustrations
