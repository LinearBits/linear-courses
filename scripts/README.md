# Scripts Index (`linear-courses/scripts/`)

| Path | Purpose |
| --- | --- |
| `check-arch.mjs` | Course pack boundary isolation, cycle detection, and doc link checks (`npm run arch`) |
| `prepare-linear-bits.mjs` | Stages pinned `@linearbits/sdk` and `@linearbits/arch-tools` sources (`npm run prepare:sources`) |
| `pin-linear-bits.mjs` | Updates `source-revisions.json` to current `../linear-bits` revision (`npm run pin:linear-bits`) |
| `bundle-course-sdk.mjs` | Compiles standalone SDK artifacts for course packs |
| `preview-hub.mjs` | Builds and previews the static course hub (`npm run pages:build`, `npm run preview`) |
| `run-audit.mjs` | Audits all course packs (`npm run audit`) |
| `pack-tarballs.mjs` | Packs and validates distributable `@linearbits/course-*` tarballs (`npm run pack:tarballs`) |
| `new-course-pack.mjs` | Scaffolds a new course pack under `courses/` (`npm run new-course-pack`) |
| `site-notices.mjs` | Emits third-party license notices for previews |
| `lib/` | Shared helpers (`arch-checks.mjs`, `course-inventory.mjs`, `courses.mjs`, `linear-bits-source.mjs`, `preview-html.mjs`) |
| `vendor/` | Vendored portable helpers synced from `linear-bits/scripts/portable/` |
