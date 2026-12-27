# Development

Set up the repository, run it every day and fix common failures. For the reasons behind the tooling, see [Architecture](ARCHITECTURE.md). To write content, see [Author a course](AUTHORING.md).

- [Prerequisites](#prerequisites)
- [Set up](#set-up)
- [Work beside a LinearBits checkout](#work-beside-a-linearbits-checkout)
- [Commands](#commands)
- [Course CLI](#course-cli)
- [Configuration](#configuration)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)

## Prerequisites

| Tool | Version | Needed for |
| --- | --- | --- |
| Node.js | 24.19.0 or later | Everything. `.nvmrc` pins the exact version, and the `make` targets require it. |
| Git and curl | any recent version | Fetching and verifying the SDK sources. |
| Go | CI uses 1.16.2 | Go labs in Algorithms, Data Structures, System Design and Go. |
| JDK | 15 or later | The Java pack, which compiles with `--release 15`. |
| Python | CI uses 3.12 | The Python and Calculus packs. |

You need only the language of the course you are changing. The preview site needs Node alone.

If Go is missing, the lab tests in the three JSON tracks are skipped and the Go pack's tests fail.

## Set up

```sh
git clone https://github.com/LinearBits/linear-courses.git
cd linear-courses
npm ci
```

`npm ci` also prepares the LinearBits SDK sources. In a clone without a sibling host, it downloads a verified bundle into `.sources/linear-bits/` and compiles the SDK. You do not need a GitHub account or token.

Check that the setup works:

```sh
npm run arch
```

The last line reports the number of courses, source files, boundary violations, cycles and broken documentation links.

### Install without a network

Download the bundle named in [`scripts/source-revisions.json`](../scripts/source-revisions.json) and pass its path. npm still needs its own cache for TypeScript and KaTeX.

```sh
LINEARBITS_SOURCE_BUNDLE=/path/to/linearbits-course-sdk.bundle npm ci
```

## Work beside a LinearBits checkout

If `../linear-bits` exists and holds the three packages, the packs build against it instead of the downloaded bundle. Its SDK, animation runtime and architecture tools must match the pinned package trees and be built:

```sh
cd ../linear-bits
npm ci
npm run build:workspaces
cd ../linear-courses
npm run prepare:sources
```

`build:workspaces` is a script in linear-bits. To try the packs against SDK changes that are not pinned, set `LINEARBITS_ALLOW_UNPINNED_SIBLINGS=1`. To make a newer SDK the default, [move the pin](ARCHITECTURE.md#move-the-pin).

## Commands

Run these from the repository root. Add `-w @linearbits/course-<slug>` to run a course script for one course.

| Command | What it does |
| --- | --- |
| `npm run preview` | Build all seven course sites and serve the hub at `http://127.0.0.1:4173/`. Use `npm run preview -- --port 4180` for another port. |
| `npm run pages:build` | Build the same sites into `preview/` without serving them. |
| `npm test` | Run the tooling tests and every course's tests. |
| `npm run test:monorepo` | Run only the tooling tests in `test/`. |
| `npm run typecheck` | Type-check the four TypeScript packs. |
| `npm run arch` | Check package metadata, versions, legal files, imports and documentation links. |
| `npm run build` | Compile the TypeScript packs and refresh the compiled study files of the JSON tracks. |
| `npm run docs:build` | Regenerate the syllabus tables in the TypeScript pack READMEs. |
| `npm run audit` | Run each course's content audit. |
| `npm run check` | Run `arch`, `typecheck`, `test`, `pages:build` and `audit`. |
| `npm run clean` | Delete `dist/` in the TypeScript packs. |
| `npm run new-course-pack -- <id> "Title"` | [Scaffold a pack](AUTHORING.md#create-a-course-pack). |
| `npm run pack:tarballs` | Pack each course into `.local/tarballs/`. Pass `-- --out <dir>` or `-- --only go,java` to change the output or the selection. |
| `npm run prepare:sources` | Verify and link the SDK sources. Other commands run it for you. |
| `npm run pin:linear-bits` | Move the SDK pin to the sibling checkout's `HEAD`. |

`make help` lists the same gates as `make` targets. They select the Node version through nvm when it is installed.

Course scripts:

| Script | TypeScript packs | JSON tracks |
| --- | --- | --- |
| `test`, `cli`, `pages:build`, `preview` | yes | yes |
| `build`, `typecheck`, `clean`, `docs:build` | yes | no |
| `study:build` | no | yes |

## Course CLI

Every pack has a CLI over its own content. Run it from the root with `-w`, or leave out `-w` inside the course directory.

```sh
npm run --silent cli -w @linearbits/course-algorithms -- stats
npm run --silent cli -w @linearbits/course-python -- search "heap" --json
npm run --silent cli -w @linearbits/course-go -- quiz --count 5
npm run --silent cli -w @linearbits/course-java -- anki > java.tsv
```

| Command | Output |
| --- | --- |
| `stats` | Counts of topics, lessons, labs, practice, flashcards and exam questions. |
| `search <text>` | Matching lessons, problems and terms. |
| `flashcards`, `anki` | The deck as a tab-separated file that Anki can import. |
| `cheatsheet` | The cheat sheet as Markdown. |
| `glossary` | The glossary as Markdown. |
| `quiz` | A random practice quiz. `--count` sets the length, from 1 to 50, and `--topic` limits it to one topic. |
| `audit` | A completeness check that exits with an error when something is missing. |

Add `--json` for structured output or `--format md`, `json` or `tsv` where a command supports it. An option or value the command does not support, or a `--topic` the course does not have, stops it with an error.

## Configuration

None of these variables is required.

| Variable | Default | Purpose |
| --- | --- | --- |
| `LINEAR_BITS_ROOT` | `../linear-bits` when present | Use a host checkout at another path. |
| `LINEARBITS_SOURCE_BUNDLE` | unset | Read the SDK bundle from a local file instead of downloading it. Its checksum is still verified. |
| `LINEARBITS_SOURCE_REMOTE` | unset | Fetch the pinned commit from this Git remote instead of using the bundle. |
| `LINEARBITS_SOURCE_TOKEN` | unset | A token for a Git fetch from the default remote. The bundle does not need one. |
| `LINEARBITS_ALLOW_UNPINNED_SIBLINGS` | unset | Set to `1` to build against a host checkout that differs from the pin. |
| `LINEARBITS_BUILD_HOST_WORKSPACES` | `0` | Set to `1` to let `prepare:sources` rebuild stale packages inside a sibling or `LINEAR_BITS_ROOT` checkout. |
| `LINEARBITS_PREPARE_SOURCES_DONE` | `0` | Set to `1` when `prepare:sources` already ran in the current command or CI job. |
| `LINEARBITS_SKIP_COURSE_BUILD` | `0` | Set to `1` when course build outputs are already up to date (for example after `npm test` inside `npm run check`). |
| `LINEARBITS_SKIP_PREPARE_SOURCES` | `0` | Set to `1` to skip source preparation after `npm ci`. |
| `LINEAR_COURSE_RUNNER_GO_ROOT` | unset | Run the Go labs with the Go installation in this directory. The Go pack still needs `go` on `PATH` and checks both. |
| `JAVA_HOME` | Homebrew's OpenJDK, then `PATH` | The JDK for the Java pack's tests. |
| `LINEAR_COURSE_PREVIEW_PORT` | `4173` | Port for `npm run preview -w <course>`, from 1024 to 65535. |
| `LINEAR_COURSES_PUBLIC_URL` | `https://courses.linearbits.com` | Site address written into canonical links and the sitemap. |
| `LINEAR_COURSES_APP_ORIGIN` | `https://linearbits.com` | App address used on the hub. |
| `LINEAR_COURSE_APP_ORIGIN` | `https://linearbits.com` | App address used on the course pages. |
| `UPDATE_ASSESSMENT_BASELINE` | unset | Set to `1` when you run a JSON track's tests to record a new assessment version. |

## Testing

Run the smallest test that covers your change first.

```sh
npm test -w @linearbits/course-go
npm run test:monorepo
npm run check
```

A course test builds the pack, runs its labs and reference solutions, and checks IDs, links, versions, study files and the CLI. The tooling tests in `test/` cover source preparation, the scaffold, the release scripts and the shared course rules.

The labs are real programs, so a toolchain problem looks like a lab failure. Compare the version in the error with [the prerequisites](#prerequisites).

CI runs `npm run check` and `npm run pack:tarballs` with Go 1.16.2, Java 15.0.2 and Python 3.12. See [`check.yml`](../.github/workflows/check.yml).

## Troubleshooting

| Message or symptom | Cause | Fix |
| --- | --- | --- |
| `Missing typescript compiler at …; run npm ci first.` | The SDK sources were prepared before the dependencies were installed. `make install` does this in a clone without a sibling host. | Run `npm ci`, which installs first and then prepares the sources. |
| `… does not match the LinearBits sources pinned in scripts/source-revisions.json` | The `../linear-bits` checkout has different SDK, runtime or architecture packages. | Check out the pinned commit there, move the pin with `npm run pin:linear-bits`, or set `LINEARBITS_ALLOW_UNPINNED_SIBLINGS=1`. |
| `The LinearBits packages in … are missing or stale` | The sibling host is not built. | In linear-bits, run `npm run build:workspaces` (or `npm ci && npm run build:workspaces` if `node_modules` is missing), or set `LINEARBITS_BUILD_HOST_WORKSPACES=1`. |
| `Incomplete LinearBits checkout at …` | The source cache, `.sources/linear-bits/`, exists but lacks the required packages. | Move the directory aside and run `npm run prepare:sources`, or point `LINEAR_BITS_ROOT` at a complete checkout. |
| `Unexpected LinearBits SDK bundle checksum.` | The downloaded or supplied bundle is not the pinned one. | Download the address in `scripts/source-revisions.json` again and check your proxy. Do not edit the checksum. |
| `The LinearBits source cache at … has local edits.` | A file under `.sources/linear-bits/` was changed. | Move the directory aside and run `npm run prepare:sources`. |
| `Refusing to replace an existing package at …` | `node_modules` holds a real SDK directory where a link belongs. | Move that directory aside and run `npm run prepare:sources`. |
| `README syllabus is stale. Run npm run docs:build.` | A TypeScript pack's lessons changed. | Run the command it names. Do not edit the table between the generated markers. |
| `Course review is stale. Run npm run build.` | `dist/` is older than `src/`. | Run `npm run build -w @linearbits/course-<slug>`. |
| `Package, course, and navigation must describe the same release.` | `package.json` and `PACK_VERSION` differ. | Set both to the same version. |
| A message that ends `bump it, then run UPDATE_ASSESSMENT_BASELINE=1 npm test` | A graded question changed without a new version. | Follow [Version your change](AUTHORING.md#version-your-change). |
| `Course has no bespoke workbench toolkit attached` | A new pack still has the bare scaffold. | [Add a toolkit](AUTHORING.md#create-a-course-pack). |
| `Invalid preview port` | The port is not a number in the allowed range. | Pass a free port, for example `npm run preview -- --port 4180`. |
| `EADDRINUSE` when the preview starts | Port 4173 is taken. | Pass another port as above. |
| `linear-courses needs Node …` | A `make` target found another Node version. | Run `nvm install` and `nvm use`, or call the npm script. |

If the message is not listed, search the [issues](https://github.com/LinearBits/linear-courses/issues) or ask in [Discussions](https://github.com/LinearBits/linear-courses/discussions). Include your operating system, Node version and the full command.
