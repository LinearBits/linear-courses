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
3. Run `npm ci` at the repository root. It installs the dependencies and prepares the pinned LinearBits SDK. In a clone on its own, that is all you need. If you keep a `../linear-bits` checkout beside this one, read [Work beside a LinearBits checkout](docs/DEVELOPMENT.md#work-beside-a-linearbits-checkout) first, because the packs then build against it.
4. Edit sources under `courses/<course>/`, or scaffold a new course pack with `npm run new-course-pack -- <pack-id> "Display Name" --lang python`. [Author a course](docs/AUTHORING.md) shows which file to change for a lesson, lab, quiz, problem or flashcard, and each course's `README.md` describes its own structure.
5. Run verification for the course you changed (or the full repository):
   - Single course: `npm run test -w @linearbits/course-<slug> && npm run pages:build -w @linearbits/course-<slug>`
   - Full repository: `npm run check`
   - Live local preview hub: `npm run preview` (or `npm run preview -w @linearbits/course-<slug>`)
6. Open a pull request that states what changed, why, and how you verified it.

If a command fails, look for its message in [Troubleshooting](docs/DEVELOPMENT.md#troubleshooting).

## Ground rules

- Keep published course, topic, lesson, practice, checkpoint, and Pattern Quest IDs stable. Learner progress and deep links are stored against them. To rename a released lesson or checkpoint, add a `rename-items` migration in the pack's `courses/<course>/src/migrations/` directory, mapping the old ID to the new one; the API moves learner progress to it. [IDs and versions](docs/ARCHITECTURE.md#ids-and-versions) lists the steps. Problem and course IDs are permanent. A released ID that disappears without such a migration fails the LinearBits catalog build, which the `host-consumer-checks` job runs on pushes when `LINEARBITS_HOST_CHECKS` is enabled with host access.
- Every runnable lab must print its exact `expectedStdout`. Run it and paste real output; never invent output by hand.
- Keep every number true: animation frames, plots, complexity bounds, and traces must come from real runs or code.
- Write original explanations, examples, and questions. Do not copy text from books, other courses, or problem sites.
- Patch-bump a lesson's `contentVersion` when correcting its text. Bump a checkpoint's `contentVersion` only when its questions or answers change, since learners' recorded grades belong to the previous version.
- Never import across sibling courses under `courses/*` or reach into host internals (`@/`, `@erp/`, `@job/`). `npm run arch` enforces workspace boundaries.
- Packs are not published to npm. LinearBits builds them from a `linear-courses` commit pinned in its [`workspace-revisions.json`](https://github.com/LinearBits/linear-bits/blob/main/.github/workspace-revisions.json), so a change reaches learners once LinearBits moves that pin and releases.

## Contributor agreement and license

Contributions are accepted under the [LinearBits Contributor Assignment Agreement](CLA.md). Read the acceptance instructions in the agreement before contributing. See [LICENSE-MAP.md](LICENSE-MAP.md) for the code ([AGPL-3.0-or-later](LICENSE)), content (`CC-BY-NC-SA-4.0`), and artwork (`CC-BY-NC-ND-4.0`) licenses, and [COMMERCIAL-LICENSE.md](COMMERCIAL-LICENSE.md) for commercial licensing.

If no bot responds, follow the **How to accept** section of [CLA.md](CLA.md) and link to your acceptance comment or arrange a paper signature as described there. Maintainers verify the agreement before merging a contribution.

## Conduct and security

Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md). Report security problems privately as described in [SECURITY.md](SECURITY.md), not in a public issue.

## Publishing the standalone SDK

Maintainers do this after they [move the SDK pin](docs/ARCHITECTURE.md#move-the-pin). After a host revision change, run `node scripts/bundle-course-sdk.mjs /tmp/linearbits-course-sdk.bundle` from this checkout with the pinned host beside it. The bundle contains one root commit with only the three MIT package trees and their licenses. Copy the printed commit ID and SHA-256 and the intended GitHub Release download URL into `bundle` in `scripts/source-revisions.json`. Check a clean standalone install with `LINEARBITS_SOURCE_BUNDLE=/tmp/linearbits-course-sdk.bundle npm ci`, then attach that exact bundle to the release. Coordinate the pin with the Encyclopedia.

## Review and merge

Open a focused pull request against `main`. Use a title that will make sense in the commit history. Link the issue, explain the trade-offs and include the checks you ran, their results and any gaps.

- A [code owner](.github/CODEOWNERS) reviews the change. A new change to the diff dismisses stale approvals.
- Resolve review conversations before merging. If an administrator is the only eligible reviewer and wrote the change, they can use the review exception on the pull request and record the reason there.
- Squash the pull request into one commit. GitHub removes the merged branch in this repository. Direct pushes, force pushes and deletion of the default branch are blocked.
- Treat `v*` and `release/*` tags as permanent. Publish a new version to correct a release.

See [Support](SUPPORT.md) for questions, the [code of conduct](CODE_OF_CONDUCT.md) for participation standards and the [security policy](SECURITY.md) for confidential reports.
