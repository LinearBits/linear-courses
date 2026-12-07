# Contributing to LinearBits Courses

Thank you for helping improve the LinearBits curriculum. Learners study these courses at [linearbits.com/learn/map](https://linearbits.com/learn/map), and every lesson, runnable lab, practice problem, study kit, and checkpoint comes from this repository.

## Report a mistake

Open an issue with the **Content error** template. Select the course, name the lesson, practice problem, or checkpoint (its title or its `linearbits.com` link), quote what it says now, and explain what it should say. Wrong answer keys, labs whose output diverges, misleading explanations, and typos are all worth reporting.

## Propose a change

1. Fork the repository and branch from `main`.
2. Install the prerequisites:
   - Node.js `24.19.0` or later (see `.nvmrc`)
   - Go on `PATH` for `courses/go` (CI uses Go `1.16.2`, matching the LinearBits judge; set `LINEAR_COURSE_RUNNER_GO_ROOT` to test a second Go installation alongside `PATH`)
   - JDK 15+ (`javac --release 15` / `java`) for `courses/java`
   - Python `3.12`+ for `courses/python` and `courses/math`
3. Run `npm ci` at the repository root.
4. Edit sources under `courses/<course>/`. Each course's `README.md` documents its authoring structure.
5. Run verification for the course you changed (or the full repository):
   - Single course: `npm run test -w @linearbits/course-<slug> && npm run pages:build -w @linearbits/course-<slug>`
   - Full repository: `npm run check`
   - Live local preview hub: `npm run preview` (or `npm run preview -w @linearbits/course-<slug>`)
6. Open a pull request that states what changed, why, and how you verified it.

## Ground rules

- Keep published course, topic, lesson, practice, checkpoint, and Pattern Quest IDs stable. Learner progress and deep links are stored against them.
- Every runnable lab must print its exact `expectedStdout`. Run it and paste real output; never invent output by hand.
- Keep every number true: animation frames, plots, complexity bounds, and traces must come from real runs or code.
- Write original explanations, examples, and questions. Do not copy text from books, other courses, or problem sites.
- Patch-bump a lesson's `contentVersion` when correcting its text. Bump a checkpoint's `contentVersion` only when its questions or answers change, since learners' recorded grades belong to the previous version.
- Never import across sibling courses under `courses/*` or reach into host internals (`@/`, `@erp/`, `@job/`). `npm run arch` enforces workspace boundaries.
- LinearBits consumes pinned `.tgz` tarballs synced from this repository (`packs/plugins/` in `linear-bits`), so changes reach learners after a maintainer syncs and releases.

## License of contributions

By submitting a contribution you agree that it is licensed under the [GNU Affero General Public License v3.0 or later](LICENSE), the license of this repository.

## Conduct and security

Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md). Report security problems privately as described in [SECURITY.md](SECURITY.md), not in a public issue.
