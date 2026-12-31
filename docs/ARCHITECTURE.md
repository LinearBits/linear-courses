# Architecture

This guide explains how the seven course packs are built, checked and read by the LinearBits app. Read it before you change the tooling, the package exports or the source pin. To write a lesson, start with the [authoring guide](AUTHORING.md).

- [Terms](#terms)
- [The pack contract](#the-pack-contract)
- [Two pack formats](#two-pack-formats)
- [Study exports](#study-exports)
- [Source preparation](#source-preparation)
- [The preview site](#the-preview-site)
- [How LinearBits reads the packs](#how-linearbits-reads-the-packs)
- [Checks](#checks)
- [IDs and versions](#ids-and-versions)

Pack paths such as `src/version.ts` are relative to `courses/<slug>/`. Paths that start with `scripts/lib/` or `docs/` are relative to the repository root.

## Terms

| Term | Meaning |
| --- | --- |
| Pack | One directory under `courses/`, built as one npm workspace package named `@linearbits/course-<slug>`. |
| Host | The [LinearBits app](https://github.com/LinearBits/linear-bits). It serves the packs in Learn and grades checkpoints. |
| SDK | `@linearbits/sdk`, the MIT package in the host repository that defines the pack types, validators, preview pages and course CLI. |
| Lab | A code block in a lesson that has a `run` field with the exact expected output. |
| Checkpoint | A graded quiz that closes a topic or a chapter. |
| Study exports | The cheat sheet, flashcards and glossary compiled from lessons. |

## The pack contract

A pack is an npm workspace with an independent version. The architecture check, `npm run arch`, reads every `package.json` and requires:

- the name `@linearbits/course-<slug>`, where `<slug>` is the directory name
- `linearbits.kind` set to `plugin`
- `repository` and `bugs` pointing at this repository
- the license and six legal files (`NOTICE`, `LICENSE-CONTENT.md`, `LICENSE-MAP.md`, `CLA.md`, `COMMERCIAL-LICENSE.md`, `TRADEMARKS.md`) identical to the root copies, with the six legal files listed in `files`
- the same version in `package.json`, in `package-lock.json` and, for TypeScript packs, in `PACK_VERSION` in `src/version.ts`

A pack may import its own files, its declared dependencies and the SDK. It must not import another pack or a host-internal path such as `@/` or `@erp/`, and it must not import a path outside its own directory. Imports must not form a cycle.

Both formats export these subpaths, which are the ones the host relies on:

| Export | Contents |
| --- | --- |
| `./navigation` | The course tree: courses, topics and ordered items. |
| `./review` | An inventory of every lesson, problem and checkpoint, with the assets each one carries. |
| `./toolkit` | The workbench: decision tree, calculators, comparison tables, reference decks and exercises. |
| `./cheatsheet`, `./flashcards`, `./glossary` | The compiled study exports. |

A published export or ID is a contract. Add to it; do not rename or remove it without a migration.

## Two pack formats

| | JSON track | TypeScript pack |
| --- | --- | --- |
| Courses | Algorithms, Data Structures, System Design | Go, Java, Calculus, Python |
| `linearbits.pack` | `false` | `true` |
| Sources | JSON files in `src/` | TypeScript modules in `src/` |
| Build | None. The JSON files are the package. `study:build` refreshes the compiled study exports in `src/`. | `tsc` writes `dist/`, then `scripts/course-pages.mjs` writes the JSON exports beside it. |
| Extra exports | `./lessons`, `./checkpoints`, `./quests`, `./notebooks`, memory cards and course-specific practice data | `.` (the plugin) and `./curriculum`. Calculus also exports `./continuity`. |
| Problem ownership | Problems belong to the host's library. The pack stores IDs, memory cards and similarity links. | The pack owns its practice problems, their tests and reference solutions. |
| Host integration | Imported by the host's content modules. | Registered as a plugin and added to the host's pack catalog. |

Use the TypeScript format for a new course. The JSON track exists for the three subjects whose problems live in the host library, and [`npm run new-course-pack`](AUTHORING.md#create-a-course-pack) creates only TypeScript packs.

### JSON track files

| File in `src/` | Contents |
| --- | --- |
| `navigation.json` | The track, its categories, and courses with topics and items. |
| `lessons.json` | `entries` (lesson records made of blocks), plus `order` and `groups`, which the host uses to place each lesson. |
| `notebooks.json` | One notebook per lesson ID: a definition, an annotated code anatomy, a two-panel comic and a quiz. |
| `checkpoints.json` | Graded checkpoints with questions, choices and explanations. |
| `quests.json` | Pattern Quests: banks of 48 questions from which a round draws 10. The System Design file holds an empty list. |
| `toolkit.json` | The workbench definition. |
| `review.json` | The hand-maintained asset inventory. |
| `practice/` | Lesson animations and doodles, lesson games, memory cards and similarity data. |
| `cheatsheet.json`, `flashcards.json`, `glossary.json` | Compiled. Do not edit them. |

### TypeScript pack files

The Go, Java and Python packs share one layout:

| Path in `src/` | Contents |
| --- | --- |
| `lessons/` | One file per chapter with typed lesson specs. |
| `notebooks/`, `lessonStudy/` | The notebook, animation and game for each lesson, keyed by lesson ID. |
| `practice/`, `practiceReferences/` | Problem statements with traces, and the reference solutions with their test cases. |
| `checkpoints/` | Chapter checkpoints. |
| `toolkit/` | Workbench sections, combined in `toolkit.ts`. |
| `presentation.ts` | Chapter introductions and descriptions. |
| `course.ts`, `curriculum.ts` | Versions, ordering and final assembly through the SDK's `buildLanguageCurriculum`. |
| `index.ts` | The plugin that the host registers. |
| `version.ts` | `PACK_VERSION`. |
| `migrations/` | Code or data that keeps learner progress when content moves. |

Calculus has no `lessons/`, `notebooks/`, `lessonStudy/` or `checkpoints/`. Its `topics/` files hold the lesson text and the checkpoints, and its `books/` files hold each lesson's lab, quiz, animation, doodles and other study parts.

## Study exports

Flashcards, cheat sheets and glossaries are compiled from the content. The SDK's [study compiler](https://github.com/LinearBits/linear-bits/blob/main/packages/sdk/course/course-study-compiler.mjs) reads these sources:

| Output | Compiled from |
| --- | --- |
| Definition cards | The `definition` of each lesson notebook. |
| Code Anatomy cards | The first annotated line of each `anatomy`. |
| Mistake & Fix cards and Bug Clinic drills | The two-panel `comic`. |
| Pattern Recall cards | A problem's memory card. |
| Domain Reference cards | The toolkit's `referenceDecks`. |
| Glossary | Definitions and reference cards. |
| Mock exam | Lesson quizzes, checkpoint questions and quest questions. |
| Lab catalog | The first runnable code block of each lesson. |

To correct a flashcard, correct the lesson, notebook or reference deck that it came from and rebuild. A JSON track stores the result in `src/`, so commit the regenerated files. A TypeScript pack writes them to `dist/`, which Git ignores.

## Source preparation

The packs compile against three packages from the host repository: `@linearbits/sdk`, the animation runtime (`@linearbits/runtime`, also linked as `@linear-anim/runtime`) and `@linearbits/arch-tools`. They are linked from a verified source checkout instead of being installed from a registry.

[`scripts/source-revisions.json`](../scripts/source-revisions.json) pins that source: a host commit, the Git tree ID of each package directory and a downloadable Git bundle with its SHA-256. Tree IDs make the pin precise. A checkout matches when these package directories match, even if the rest of the host repository has moved on.

`npm run prepare:sources` runs after `npm ci` and before the build, type check, architecture check and tests. [`scripts/prepare-linear-bits.mjs`](../scripts/prepare-linear-bits.mjs) looks for a source in this order:

```mermaid
flowchart TD
    A["npm run prepare:sources"] --> B{"LINEAR_BITS_ROOT set?"}
    B -- yes --> H["Validate configured package trees"]
    B -- no --> C{"Sibling host checkout"}
    C -- matching trees --> H
    C -- clean with pinned commit --> D["Verify cache or populate it from local Git"]
    C -- absent --> E["Verify cache or fetch published sources"]
    C -- incompatible --> M["Report differing package paths"]
    D --> K["Pinned source cache"]
    E --> K
    H --> G["Link packages and build the SDK if stale"]
    K --> G
```

- **Host checkout.** Matching package trees use the host’s SDK. When a clean sibling has moved ahead and still contains the pinned commit, its Git history supplies the verified source cache. Edited package trees and unavailable pins produce a diagnostic.
- **Source cache.** The bundle holds one commit with the three package trees and their licenses. The script unpacks it into `.sources/linear-bits/` and compiles the SDK there with this repository's TypeScript. The cache is refreshed when the pin moves. The script refuses to replace a cache that contains local edits.

The bundle needs no GitHub credentials. The [development guide](DEVELOPMENT.md#configuration) lists the environment variables that change this behavior.

### Move the pin

The host and this repository can change together. To build the packs against a newer SDK:

1. Commit the SDK change in `../linear-bits`.
2. Run `npm run pin:linear-bits`. It records the sibling's `HEAD` and tree IDs. Use `npm run pin:linear-bits -- --from <dir> --revision <rev>` for another checkout or commit. Changing the revision removes the old `bundle` entry, because that bundle no longer matches.
3. Publish a new bundle as described in [Publishing the standalone SDK](../CONTRIBUTING.md#publishing-the-standalone-sdk) and fill in `bundle`. A clone without a sibling host cannot install until this is done.
4. Run `npm run check`.

[Tech Encyclopedia](https://github.com/LinearBits/linear-encyclopedia/blob/main/docs/ARCHITECTURE.md) keeps its own pin and downloads its bundle from this repository's releases, so coordinate the two.

## The preview site

`npm run pages:build` builds a static site for each course in `courses/<slug>/preview/` and one hub in `preview/`. The hub is assembled in a temporary directory and swapped in at the end, so a failed build leaves the previous preview in place.

Each course site has a home page, a roadmap, lesson pages, labs, flashcards, a mock exam, a cheat sheet, a glossary, a Bug Clinic and a workbench. [Course Preview Pages](../.github/workflows/pages.yml) publishes the hub from `main` to [courses.linearbits.com](https://courses.linearbits.com/).

The preview has no server-side grading and no account. Graded checkpoints and saved progress need the LinearBits app.

## How LinearBits reads the packs

Packs are not published to npm. The host pins one commit of this repository in its [`workspace-revisions.json`](https://github.com/LinearBits/linear-bits/blob/main/.github/workspace-revisions.json), and a change reaches learners when the host moves that pin and ships a release.

```mermaid
flowchart LR
    subgraph courses["linear-courses"]
      JSON["JSON tracks<br/>src/*.json"]
      TS["TypeScript packs<br/>dist/"]
    end
    subgraph host["linear-bits"]
      SYNC["ensure-content-sync<br/>builds and links packs"]
      WEB["Learn web app<br/>lessons, labs, study kits"]
      CAT["Pack catalog<br/>curriculum and checkpoints"]
      API["Go API<br/>grading and progress"]
    end
    JSON --> SYNC
    TS --> SYNC
    SYNC --> WEB
    SYNC --> CAT
    CAT --> API
    WEB <--> API
```

1. Before the host's web app starts, builds, type-checks or tests, its [`ensure-content-sync.mjs`](https://github.com/LinearBits/linear-bits/blob/main/scripts/ensure-content-sync.mjs) script finds `../linear-courses/courses/*`, builds packs that are out of date and links them into `node_modules`. Set `LINEARBITS_COURSES_DIR` in the host to use another location.
2. The host registers each pack by its exports. A pack that exports `./toolkit`, `./flashcards`, `./glossary` and `./cheatsheet` also becomes a study kit.
3. The host's `build-pack-catalog` script writes the curriculum of the TypeScript packs to the host's `backend/packs/catalog.json`. The API applies that catalog and grades checkpoints on the server, so the browser never decides a result.
4. JSON tracks are imported by the host's content modules and exported to its content tables.
5. The host's `check:course-review` compares each pack's `./review` inventory with the content the app would show.

See [Ship a first-party course pack](https://github.com/LinearBits/linear-bits/blob/main/docs/EXTENDING.md#ship-a-first-party-course-pack) in the host guide for the steps on that side.

## Checks

`npm run check` runs every gate in this order. CI runs the same command and then packs the tarballs.

| Gate | What it proves |
| --- | --- |
| `npm run arch` | Package metadata, version parity, legal files, import boundaries, no import cycles, working links in the README, contributing and license files, and root scripts of at most 300 lines. |
| `npm run typecheck` | The four TypeScript packs match the SDK types. |
| `npm test` | Tooling tests, then each course's tests. Labs and reference solutions are run and their output is compared with the recorded output. |
| `npm run pages:build` | Every page renders and every internal link and practice reference resolves. |
| `npm run audit` | Every course CLI reports a complete curriculum, toolkit, flashcard deck, glossary and lab catalog. |

Course tests also hold rules that are easy to break by hand:

- A changed checkpoint or Pattern Quest question needs a new `contentVersion`. JSON tracks compare a hash with `test/assessment-versions.json`; [the authoring guide](AUTHORING.md#version-your-change) covers the update.
- README counts in the JSON tracks must match the data. Refresh them with `node test/readme-counts.test.mjs --write` from the course directory.
- The syllabus tables in the TypeScript pack READMEs are generated. Refresh them with `npm run docs:build`.

After a push, an optional CI job checks the packs inside the pinned host. It runs only when the `LINEARBITS_HOST_CHECKS` repository variable is `true`.

## IDs and versions

Learner progress and links are stored against course, topic, lesson, problem, checkpoint and quest IDs. Treat a released ID as permanent.

- Problem and course IDs never change.
- To rename a lesson or checkpoint in a TypeScript pack, add a `rename-items` migration under `src/migrations/`, list it in the curriculum's `migrations` and export it from a `./continuity` entry, as [Calculus](../courses/math/package.json) does for its migration. The API moves saved progress to the new ID. The host's catalog build fails when a released ID disappears without a migration, or when `./continuity` and the curriculum disagree.
- Practice IDs in a TypeScript pack start with `ext-<pack-id>-`, so they cannot collide with the host's library. The SDK's pack validator rejects other prefixes.
- `PACK_VERSION`, `package.json` and the root lockfile change together.
