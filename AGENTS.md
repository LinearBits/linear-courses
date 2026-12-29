# linear-courses agent contract

These instructions apply to every AI or automation agent working in this repository. The host platform's [agent contract](https://github.com/LinearBits/linear-bits/blob/main/AGENTS.md) also applies.

This repository owns the LinearBits curriculum packs: each directory under `courses/` is an independently versioned `@linearbits/course-*` package built against `@linearbits/sdk` (`packages/sdk` in linear-bits). Read [`README.md`](README.md) and [`CONTRIBUTING.md`](CONTRIBUTING.md) before changing a pack.

## Cross-repository boundaries

- Keep this checkout beside `../linear-bits`. `npm run prepare:sources` builds against that checkout; never edit host files from here.
- Build packs on the pack contract only (`@linearbits/sdk/plugin`, `@linearbits/sdk/course-*`). Don't import host internals (`@/…`).
- The host reads packs from the sibling checkout. Use `npm run pack:tarballs` to validate standalone package contents before distribution.
- Lesson text and artwork are licensed separately from the code; check [`LICENSE-MAP.md`](LICENSE-MAP.md) before moving content between packs or repositories.

## Verification

- During iteration run the smallest focused test, then `npm run typecheck`, `npm test` and `npm run build` before handoff (`make check` / `npm run check` runs the full set; `make help` lists all root targets). See [`docs/README.md`](docs/README.md).
- Use Node 24.19 or later (`.nvmrc`).

## Git hygiene

- Preserve unrelated work: other sessions share these checkouts. Stage by explicit path, never `git add -A`.
- Never commit secrets, and never push or publish packages without the maintainer's go-ahead.

## Cross-repo engineering standards

Follow the canonical [LinearBits cross-repo standards](https://github.com/LinearBits/.github/blob/main/standards/INDEX.md) (local sibling path: `../.github/standards/INDEX.md`).

- Before any non-trivial change or refactor (>1 file, core/shared code, public contract, DB schema, or dependency), read `LLM-PLAYBOOK.md` and write the pre-refactor Change Contract.
- Follow the matching `languages/*.md` guide, `ARCHITECTURE-AND-EXTENSIBILITY.md`, `LOGGING-ERRORS-AND-OBSERVABILITY.md`, and `CANONICAL-LIBRARIES.md`.
- Repo-specific rules in this file narrow or override org defaults only where explicitly stated. Never add unapproved libraries, bypass extension points, or drive-by rewrite unrelated files.
