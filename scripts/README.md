# Scripts

Repository tooling for the course packs. Run the npm scripts from the repository root. The [development guide](../docs/DEVELOPMENT.md) explains daily use and the [architecture guide](../docs/ARCHITECTURE.md) explains the design.

## Entry points

| File | npm script | Purpose |
| --- | --- | --- |
| `prepare-linear-bits.mjs` | `prepare:sources` | Find or download the pinned SDK, runtime and architecture tools, verify them, link them into `node_modules` and build the SDK when it is stale. |
| `pin-linear-bits.mjs` | `pin:linear-bits` | Record a linear-bits commit and its package tree IDs in `source-revisions.json`. Accepts `-- --from <dir> --revision <rev>`. |
| `bundle-course-sdk.mjs` | none | Write a Git bundle with the three MIT package trees for standalone installs. Run it with an output path, as in [Publishing the standalone SDK](../CONTRIBUTING.md#publishing-the-standalone-sdk). |
| `check-arch.mjs` | `arch` | Check package metadata, versions, legal files, imports, cycles, script size and documentation links. |
| `new-course-pack.mjs` | `new-course-pack` | Scaffold a TypeScript pack under `courses/`. |
| `preview-hub.mjs` | `pages:build`, `preview` | Build every course site and the hub, and serve it on `127.0.0.1`. |
| `run-audit.mjs` | `audit` | Run `cli -- audit` for each course. |
| `pack-tarballs.mjs` | `pack:tarballs` | Build and pack the courses. Accepts `-- --out <dir>` and `-- --only <slug>`. |
| `site-notices.mjs` | none | Used by the preview hub to add license files and notices to the site. |

`source-revisions.json` is the pin. Change it with `pin-linear-bits.mjs`; only its `bundle` entry is edited by hand.

## Shared code

| Path | Purpose |
| --- | --- |
| `lib/arch-checks.mjs` | The rules behind `check-arch.mjs`. |
| `lib/courses.mjs` | Course discovery and display titles. |
| `lib/course-runners.mjs`, `lib/cli-helpers.mjs` | The page, study-export and CLI runners that each course's own scripts call. |
| `lib/course-pack-*.mjs` | Templates and file plan for the scaffold. |
| `lib/course-inventory.mjs` | Finds the course packages and reads the lesson IDs and titles of each pack. |
| `lib/linear-bits-source.mjs` | Reads the pin and compares a checkout with it. |
| `lib/preview-html.mjs`, `lib/preview-seo.mjs` | The hub page, sitemap, robots file and page metadata. |
| `vendor/` | Portable helpers copied from linear-bits. Change them there and sync the copies. |

A script in this directory may have at most 300 lines, which `npm run arch` enforces. Tests are in [`test/`](../test).
